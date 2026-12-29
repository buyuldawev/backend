import {connectMongo} from "@backend/database"
import { logger } from "@buyuldawevv/logger";
import { getBrokerStatus } from "@backend/messages";

import { env } from "./configs/env.config.js";

import app from "./app.js";

const startServer = async () => {
  try {
    await getBrokerStatus();
    await connectMongo({uri: env.MONGODB_URI, dbName: env.MONGODB_DATABASE});

    app.listen(env.PORT, '0.0.0.0', () => {
      logger({
        message: `[AUTH] Running on port ${env.PORT}`,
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