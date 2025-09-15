import mongoose from 'mongoose';

export const connectDB = async () => {
  try {
    const conn=await mongoose.connect(process.env.MONGODB_URI);
    console.log(`database is connected`);
  }catch(error){
    console.log("error while connecting to db",error);
  }
}