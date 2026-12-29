import express, {type Express} from "express";

import authRoutes from "./routes/auth.route.js";
import otpRoutes from "./routes/otp.route.js";
import userRoutes from "./routes/user.route.js";
import { logger } from "@buyuldawevv/logger";

const app: Express = express();

app.use("/api/auth", authRoutes);
app.use("/api/order", userRoutes);
app.use("/api/otp", otpRoutes)

app.use(express.json());

app.get("/health", (_req, res) => {
  logger({message: "[AUTH] health endpoind..."})

  return res.status(200).json({
    success: true,
    service: "auth"
  });
});

export default app;