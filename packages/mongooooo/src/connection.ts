import { logger } from "@buyuldawevv/logger";
import mongoose, {
  type Connection
} from "mongoose";

export interface MongoConnectionOptions {
  uri: string;
  dbName: string;
}

export const connectMongo = async ({
  uri,
  dbName
}: MongoConnectionOptions): Promise<Connection> => {
  try {
    await mongoose.connect(uri, {
      dbName,
      autoIndex: false,
      maxPoolSize: 10,
      serverSelectionTimeoutMS: 5000,
      allowPartialTrustChain: undefined,
      ALPNProtocols: undefined,
      ca: undefined,
      cert: undefined,
      checkServerIdentity: undefined,
      ciphers: undefined,
      crl: undefined,
      ecdhCurve: undefined,
      key: undefined,
      minDHSize: undefined,
      passphrase: undefined,
      pfx: undefined,
      rejectUnauthorized: undefined,
      secureContext: undefined,
      secureProtocol: undefined,
      servername: undefined,
      session: undefined,
      autoSelectFamily: undefined,
      autoSelectFamilyAttemptTimeout: undefined,
      keepAliveInitialDelay: undefined,
      family: undefined,
      hints: undefined,
      localAddress: undefined,
      localPort: undefined,
      lookup: undefined
    });

    logger({
      message: `[${dbName}] Connected to ${dbName}`,
      type: "success"
    });
    return mongoose.connection;

  } catch (error) {
    logger({
      message: `[${dbName}] connection failed...`,
      type: "error"
    });
    await mongoose.disconnect().catch(() => undefined);
    throw error;
  }
};