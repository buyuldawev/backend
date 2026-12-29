import {connectMongo} from "@backend/database"
import { logger } from "@buyuldawevv/logger";
import { getBrokerStatus } from "@backend/messages";
import {connectRedis} from "@backend/redis"

import { env } from "./configs/env.config.js";

import app from "./app.js";

const startServer = async () => {
  try {
    getBrokerStatus();
    connectRedis();

    app.listen(env.PORT, '0.0.0.0', () => {
      logger({
        message: `[OTP] Running on port ${env.PORT}`,
        type: "success"
      });
    });

  } catch (error) {
    logger({
      message: `[AUTH] Startup failed: ${
        error instanceof Error ? error.message : String(error)
      }`,
      type: "error"
    }); 

    process.exit(1);
  }
};

void startServer();