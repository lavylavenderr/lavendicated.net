import mongoose from 'mongoose';
export const mongoClient = await mongoose.connect(process.env.MONGO_URI!);
