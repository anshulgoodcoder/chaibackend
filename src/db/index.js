import mongoose from "mongoose";
import { DB_NAME} from "../constant.js";

const connectDB = async () => {
  try {
    const connectionInstance = await mongoose.connect(
      `${process.env.MONGODB_URI}/${DB_NAME}`
    );
    console.log(`MongoDB connected: ${connectionInstance.connection.host}`);
  } catch (err) {
    console.error("MongoDB connection Error : ", err);
    process.exit(1); // Exit the process with an error code
  }
};

export default connectDB;
