import mongoose from "mongoose";

const schema = new mongoose.Schema({
  packetHash: { type: String, unique: true },
  sender: String,
  receiver: String,
  amount: Number
});

export default mongoose.model("Transaction", schema);