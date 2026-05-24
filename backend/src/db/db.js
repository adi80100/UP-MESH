import mongoose from "mongoose";

const connectDB = async ()=>{
    try {
       await mongoose.connect(process.env.MONGODB_URL);
       console.log("Connect DB")
    } catch (error) {
        console.log({message:error.message});
        process.exit(1);
    }
}

export default connectDB;