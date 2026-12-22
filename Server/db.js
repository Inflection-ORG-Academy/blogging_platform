import mongoose from "mongoose";

const connectDB = async () => {
  try {
    // Replace with your MongoDB Atlas URI or local connection string
    const conn = await mongoose.connect(process.env.DATABASE_URL);
    console.log(`Database Connected`);
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1); // Exit process with failure
  }
};

export default connectDB;
