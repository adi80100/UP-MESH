import mongoose from "mongoose";

const meshPacketSchema = new mongoose.Schema({
  packetId: {
    type: String,
    required: true,
    unique: true
  },
  ttl: {
    type: Number,
    default: 5
  },
  createdAt: {
    type: Number,
    required: true
  },
  ciphertext: {
    type: String,
    required: true
  }
});

export default mongoose.model("MeshPacket", meshPacketSchema);