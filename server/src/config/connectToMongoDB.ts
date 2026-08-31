import mongoose from "mongoose";

export const connectToMongoDB = async (): Promise<void> => {
  const mongoURI = process.env.MONGODB_URI;

  if (!mongoURI) {
    throw new Error("MONGODB_URI environment variable is required.");
  }

  try {
    await mongoose.connect(mongoURI);

    console.log("✅ MongoDB connected successfully!");
  } catch (error: unknown) {
    if (error instanceof Error) {
      console.error("❌ MongoDB connection failed:", error.message);
    } else {
      console.error("❌ MongoDB connection failed:", error);
    }

    throw error;
  }
};
