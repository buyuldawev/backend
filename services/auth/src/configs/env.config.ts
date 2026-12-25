// env.config.ts
import { logger } from "@buyuldawevv/logger";
import dotenv from "dotenv";
import { z } from "zod";

dotenv.config();

const envSchema = z.object({
    NODE_ENV: z
        .enum(["development", "production", "test"])
        .default("development"),

    PORT: z.coerce.number().default(3001),

    MONGODB_URI: z.string().min(1, "MONGODB_URI is required"),

    MONGODB_DATABASE: z.string().min(1, "MONGODB_DATABASE is required")
});

const parsedEnv = envSchema.safeParse(process.env);

if (!parsedEnv.success) {
    logger({ message: "Invalid environment variables:", type: "error" })

    logger({ message: z.treeifyError(parsedEnv.error), type: "error" })

    process.exit(1);
}

export const env = parsedEnv.data;