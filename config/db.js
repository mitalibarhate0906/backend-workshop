const mongoose = require("mongoose");

const connectDB = async () => {
  const mongoUrl = process.env.MONGODB_URL || process.env.MONGO_URL;

  if (!mongoUrl) {
    console.error("MongoDB connection error: MONGODB_URL is not defined in .env");
    process.exit(1);
  }

  try {
    const conn = await mongoose.connect(mongoUrl);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error("MongoDB connection error:", error.message);
    process.exit(1);
  }
};

module.exports = connectDB;
