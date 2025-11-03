import mongoose from "mongoose";

let cached = global.mongoose;

if (!cached) {
  cached = global.mongoose = { conn: null, promise: null };
}

async function connectDB() {
  if (cached.conn) {
    return cached.conn;
  }

  if (!cached.promise) {
    const opts = {
      bufferCommands: false,
    };

    cached.promise = mongoose
      .connect(
        "mongodb+srv://madhureddy2019cse_db_user:EQ4kzl6PhgsoNXDN@uni-link-db.vdaplne.mongodb.net/uni-link-db?retryWrites=true&w=majority&appName=uni-link-db",
        opts
      )
      .then((mongoose) => {
        console.log("Db Connected!");
        return mongoose;
      });
  }
  cached.conn = await cached.promise;
  return cached.conn;
}

export default connectDB;
