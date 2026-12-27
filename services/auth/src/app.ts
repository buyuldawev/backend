import { logger } from "@buyuldawevv/logger";
import express, { type Express } from "express";
import {router as authRouter} from "./moduls/route.js";

const app: Express = express();

app.use(express.json());

app.use("/", authRouter)

app.get("/health", (_req, res) => {
  logger({message: "[AUTH] health endpoind..."})
  return res.status(200).json({
    success: true,
    service: "auth"
  });
});

export default app;