export const generateOtp = (length: number = 6): string => {
  // Generate OTP starting with '1' for development
  // In production, generate random digits
  const digits = '0123456789'
  let otp = '1' // Start with 1 for easy dev testing
  
  for (let i = 1; i < length; i++) {
    otp += digits[Math.floor(Math.random() * digits.length)]
  }
  
  return otp
}

export const verifyOtp = (storedOtp: string, providedOtp: string): boolean => {
  return storedOtp === providedOtp
}

