import { redis } from "@backend/redis";
import { gen } from "@buyuldawevv/gen";
import { logger } from "@buyuldawevv/logger";

class OtpService {
  async sendOtp({ email }: { email: string }): Promise<void> {
    const code = gen.numeric(6);

    const key = `otp:email:${email}`;

    await redis.set(key, code, {
      EX: 7200,
    });

    // EmailService orqali yuborish
    // await EmailService.send({ email, code });

    logger({
      message: `OTP generated for ${email} - code ${code}`,
      type: "success",
    });
  }

  async verifyOtp({
    email,
    code,
  }: {
    email: string;
    code: string;
  }): Promise<boolean> {
    const key = `otp:email:${email}`;

    const storedCode = await redis.get(key);

    if (!storedCode || storedCode !== code) {
      return false;
    }

    await redis.del(key);

    return true;
  }
}

export const otpService = new OtpService();