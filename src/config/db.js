import mongoose from "mongoose";

const connectDB = async () => {
    try {
        const db = await mongoose.connect(process.env.MONGO_URL);
        console.log('MongoDB connected successfully !');

    } catch (error) {
        console.log('something went wrong' + error);
    }
};

export default connectDB;