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
  const connection = mongoose.createConnection(uri, {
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

  try {
    await connection.asPromise();

    return connection;
  } catch (error) {
    await connection.close().catch(() => undefined);
    throw error;
  }
};