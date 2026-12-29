import { NextFunction, Request, Response } from "express";
import { otpService } from "./service.js";

class OtpController {
  async verify(req: Request, res: Response, next: NextFunction) {
    try {
      const { email, code } = req.body;

      if (!email || !code) {
        return res.status(400).json({
          success: false,
          message: "Email va OTP code talab qilinadi",
        });
      }

      const isVerified = await otpService.verifyOtp({
        email,
        code,
      });

      if (!isVerified) {
        return res.status(400).json({
          success: false,
          message: "OTP code noto'g'ri yoki muddati tugagan",
        });
      }

      return res.status(200).json({
        success: true,
        message: "Email muvaffaqiyatli tasdiqlandi",
      });
    } catch (error) {
      next(error);
    }
  }
}

export const otpController =  new OtpController();