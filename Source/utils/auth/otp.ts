/**
 * Generates a secure 6-digit OTP
 */
export function generateOTP(): string {
  if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
    const array = new Uint32Array(1);
    crypto.getRandomValues(array);
    const otp = (array[0] % 900000) + 100000;
    return otp.toString();
  }
  return Math.floor(100000 + Math.random() * 900000).toString();
}

/**
 * Validates OTP format (6 digits)
 */
export function isValidOTPFormat(otp: string): boolean {
  return /^\d{6}$/.test(otp);
}
