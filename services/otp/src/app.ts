import "./events/index.js"
import { logger } from "@buyuldawevv/logger";
import express, { type Express } from "express";
import {router as otpRouter} from "./moduls/route.js";

const app: Express = express();

app.use(express.json());

app.use("/", otpRouter)

app.get("/health", (_req, res) => {
  logger({message: "[OTP] health endpoind..."})
  return res.status(200).json({
    success: true,
    service: "auth"
  });
});

export default app;