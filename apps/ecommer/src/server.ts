import dotenv from "dotenv";
import app from "./app.js";
import { logger } from "@buyuldawevv/logger";

dotenv.config();

const PORT = Number(process.env.PORT ?? 3000);

app.listen(PORT, () => {
  logger({
    message: `[BLOG] Running on port ${PORT}`,
    type: "success"
  });
});