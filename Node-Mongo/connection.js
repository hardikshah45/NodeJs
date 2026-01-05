import mongoose from "mongoose";

export const connectMongoDb = async (conncectionUrl) => {
  const connection = await mongoose.connect(conncectionUrl);
  return connection;
};
