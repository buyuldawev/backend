import { connectMongo } from "@backend/database";
import { logger } from "@buyuldawevv/logger";

import app from "./app.js";
import { env } from "./configs/env.config.js";

const startServer = async () => {
  try {
    const connection = await connectMongo({
      uri: env.MONGODB_URI,
      dbName: env.MONGODB_DATABASE
    });

    logger({
      message: `[AUTH] Connected to ${connection.name}`,
      type: "success"
    });

    app.listen(env.PORT, () => {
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