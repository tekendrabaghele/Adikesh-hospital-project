export interface OTPRecord {
  id: string;
  mobile: string;
  code: string;
  expiresAt: Date;
  isUsed: boolean;
  attempts: number;
}

export interface IOTPRepository {
  create(mobile: string, code: string, expiresAt: Date): Promise<OTPRecord>;
  findLatestUnused(mobile: string): Promise<OTPRecord | null>;
  markAsUsed(id: string): Promise<void>;
  incrementAttempts(id: string): Promise<void>;
}

export class MockOTPRepository implements IOTPRepository {
  private otps: OTPRecord[] = [];

  async create(mobile: string, code: string, expiresAt: Date): Promise<OTPRecord> {
    const newOtp: OTPRecord = {
      id: crypto.randomUUID(),
      mobile,
      code,
      expiresAt,
      isUsed: false,
      attempts: 0,
    };
    this.otps.push(newOtp);
    return newOtp;
  }

  async findLatestUnused(mobile: string): Promise<OTPRecord | null> {
    const records = this.otps
      .filter((o) => o.mobile === mobile && !o.isUsed && o.expiresAt > new Date())
      .sort((a, b) => b.expiresAt.getTime() - a.expiresAt.getTime());
    return records.length > 0 ? records[0] : null;
  }

  async markAsUsed(id: string): Promise<void> {
    const otp = this.otps.find((o) => o.id === id);
    if (otp) otp.isUsed = true;
  }

  async incrementAttempts(id: string): Promise<void> {
    const otp = this.otps.find((o) => o.id === id);
    if (otp) otp.attempts += 1;
  }
}
