import { IUserRepository, MockUserRepository } from '../repositories/user.repository';
import { ISessionRepository, MockSessionRepository } from '../repositories/session.repository';
import { IOTPRepository, MockOTPRepository } from '../repositories/otp.repository';
import { StaffLoginSchema, OTPSendSchema, OTPVerifySchema } from '../validations/auth.schema';
import { comparePassword } from '@/utils/auth/hash';
import { signAccessToken, signRefreshToken, verifyToken } from '@/utils/auth/jwt';
import { generateOTP } from '@/utils/auth/otp';
import { UserRole } from '@/types/auth';

export class AuthService {
  constructor(
    private readonly userRepo: IUserRepository,
    private readonly sessionRepo: ISessionRepository,
    private readonly otpRepo: IOTPRepository
  ) {}

  async login(payload: any) {
    const { email, password } = StaffLoginSchema.parse(payload);
    
    const user = await this.userRepo.findByEmail(email);
    if (!user || !user.isActive || !user.password) {
      throw new Error('Invalid credentials or account inactive');
    }

    if (user.role === UserRole.PATIENT) {
      throw new Error('Patients must use OTP login');
    }

    const isValid = await comparePassword(password, user.password);
    if (!isValid) {
      throw new Error('Invalid credentials');
    }

    return this.createSessionAndTokens(user.id, user.role, user.hospitalId);
  }

  async sendOTP(payload: any) {
    const { mobile } = OTPSendSchema.parse(payload);
    
    let user = await this.userRepo.findByMobile(mobile);
    if (!user) {
      // Auto-register patient if they don't exist
      user = await this.userRepo.create({
        mobile,
        role: UserRole.PATIENT,
        isActive: true,
      });
    }

    const otp = generateOTP();
    const expiresAt = new Date(Date.now() + 5 * 60 * 1000); // 5 mins
    await this.otpRepo.create(mobile, otp, expiresAt);
    
    // In production, this would trigger an SMS/WhatsApp service
    console.log(`[DEV] OTP for ${mobile}: ${otp}`);
    return { success: true, message: 'OTP sent successfully' };
  }

  async verifyOTP(payload: any) {
    const { mobile, code } = OTPVerifySchema.parse(payload);
    
    const user = await this.userRepo.findByMobile(mobile);
    if (!user || user.role !== UserRole.PATIENT) {
      throw new Error('User not found or invalid role');
    }

    const otpRecord = await this.otpRepo.findLatestUnused(mobile);
    if (!otpRecord) {
      throw new Error('No valid OTP found');
    }

    if (otpRecord.attempts >= 3) {
      throw new Error('Maximum OTP attempts exceeded. Request a new OTP.');
    }

    if (otpRecord.code !== code) {
      await this.otpRepo.incrementAttempts(otpRecord.id);
      throw new Error('Invalid OTP');
    }

    await this.otpRepo.markAsUsed(otpRecord.id);
    return this.createSessionAndTokens(user.id, user.role, user.hospitalId);
  }

  async refreshToken(token: string) {
    const payload = await verifyToken(token); // Verify format
    if (!payload || !payload.sessionId) throw new Error('Invalid refresh token');

    const session = await this.sessionRepo.findByToken(token);
    if (!session || session.isRevoked || session.expiresAt < new Date()) {
      throw new Error('Session expired or invalid');
    }

    const user = await this.userRepo.findById(session.userId);
    if (!user || !user.isActive) {
      throw new Error('User inactive or deleted');
    }

    await this.sessionRepo.revoke(session.id);
    return this.createSessionAndTokens(user.id, user.role, user.hospitalId);
  }

  async logout(sessionId: string) {
    await this.sessionRepo.revoke(sessionId);
  }

  private async createSessionAndTokens(userId: string, role: UserRole, hospitalId?: string | null) {
    const refreshTokenString = crypto.randomUUID() + crypto.randomUUID();
    const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000); // 7 days
    
    const session = await this.sessionRepo.create(userId, refreshTokenString, expiresAt);
    
    const accessToken = await signAccessToken({
      userId,
      role,
      hospitalId,
      sessionId: session.id,
    });
    
    const refreshToken = await signRefreshToken({
      userId,
      sessionId: session.id,
    });

    return {
      accessToken,
      refreshToken,
      user: {
        id: userId,
        role,
        hospitalId,
      }
    };
  }
}

// Global instances for DI
const userRepository = new MockUserRepository();
const sessionRepository = new MockSessionRepository();
const otpRepository = new MockOTPRepository();

export const authService = new AuthService(userRepository, sessionRepository, otpRepository);
