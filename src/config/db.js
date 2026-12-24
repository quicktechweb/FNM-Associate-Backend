import mongoose from "mongoose";

let cached = globalThis.__mongooseConn;

export async function connectDB() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error("MONGODB_URI is not defined in environment variables");
  }
  if (mongoose.connection.readyState === 1) return mongoose.connection;
  if (!cached) {
    cached = mongoose.connect(uri).then((m) => {
      console.log(`MongoDB connected: ${m.connection.host}`);
      return m.connection;
    });
    globalThis.__mongooseConn = cached;
  }
  return cached;
}
