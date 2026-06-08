import mongoose from 'mongoose'; // info: mongoose is an odm

const connectDB = async () => { // returns a promise that resolves when the connection is successful, or rejects if there's an error
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`MongoDB connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);  // stop the server if DB fails — no point running without it
  }
};

export default connectDB; //this is imported to and called in server.js 