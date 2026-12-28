import {connectMongo} from "@backend/database"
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
      message: `[ORDER] Connected to ${connection.name}`,
      type: "success"
    });

    app.listen(env.PORT, "0.0.0.0", () => {
      logger({
        message: `[ORDER] Running on port ${env.PORT}`,
        type: "success"
      });
    });
  } catch (error) {
    logger({
      message: `[ORDER] Startup failed: ${
        error instanceof Error ? error.message : String(error)
      }`,
      type: "error"
    });

    process.exit(1);
  }
};

void startServer();