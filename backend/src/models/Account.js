import mongoose from "mongoose";

const accountSchema = new mongoose.Schema({
  accountId: { type: String, required: true, unique: true },
  balance: { type: Number, default: 1000 },
});

export default mongoose.model("Account", accountSchema);