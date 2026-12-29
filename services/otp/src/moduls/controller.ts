import { logger } from "@buyuldawevv/logger";
import { NextFunction, Request, Response } from "express";
import { authService } from "./service.js";

class AuthController {
    async register(req: Request, res: Response, next: NextFunction) {
        try {
            const { phone_number, pid, email } = req.body;
            logger({ message: `req body: ${phone_number}`, type: "debug" });

            const exist = await authService.checkme({ phone_number, pid, email });
            logger({ message: `Exist user status: ${exist}` })

            if (exist) {
                return res.status(409).json({
                    message: "User already exists",
                    is_success: false
                })
            }

            const user = await authService.register({
                phone_number,
                pid,
                email
            });

            return res.status(201).json({
                success: true,
                message: "User successfully registered",
                data: user
            });

        } catch (error) {
            logger({ message: error, type: "error" });
            next(error);
        }
    }

    async checkme(req: Request, res: Response, next: NextFunction) {
        try {
            const { phone_number, email } = req.query;
    
            logger({message: `user info: ${phone_number}`, type: "debug"});

            const exist = await authService.checkme({
                phone_number: phone_number as string,
                email: email as string
            });

            return res.status(200).json({
                success: true,
                exists: exist,
                message: exist
                    ? "User already exists"
                    : "User does not exist"
            });

        } catch (error) {
            logger({ message: error, type: "error" });
            next(error);
        }
    }
}

export const authController = new AuthController();