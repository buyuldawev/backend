import { logger } from "@buyuldawevv/logger";
import express, { type Express } from "express";

const app: Express = express();

app.use(express.json());

app.get("/health", (_req, res) => {
  logger({message: "[USER] health endpoind..."});

  return res.status(200).json({
    success: true,
    service: "order"
  });
});

export default app;