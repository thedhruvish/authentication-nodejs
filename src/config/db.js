import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    const connstr = process.env.MONGO_URL;
    if (!connstr) {
      throw new Error("Enter Mongodb url");
    }
    await mongoose.connect(connstr);
    console.log("mongo db connted....✔");
  } catch (error) {
    console.dir(error);
    process.exit()
  }
};
