import { Router } from "express";
import { otpController } from "./controller.js";

export const router: Router = Router();

router.post("/verify", otpController.verify);
