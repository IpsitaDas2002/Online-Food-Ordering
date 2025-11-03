import mongoose from "mongoose";

export const connectDB = async () => {
  console.log("Connecting to MongoDB at:", process.env.MONGO_URL);
  await mongoose
    .connect(process.env.MONGO_URL)
    .then(() => console.log("DB Connected"))
    .catch((err) => console.error("DB Connection Error:", err));
};