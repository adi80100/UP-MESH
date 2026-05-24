import { encryptPayload } from "../crypto/hybridCrypto.js";
import { publicKey } from "../config/Keys.js";
import mesh from "./meshSimulatorService.js";
import { v4 as uuidv4 } from "uuid";

export const sendPayment = (
  sender = "A",
  receiver = "B",
  amount = 100
) => {

  // 🔥 FIX: ensure number
  amount = Number(amount);

  if (!amount || amount <= 0) {
    throw new Error("Invalid amount");
  }

  const payload = {
    sender,
    receiver,
    amount, // ✅ always number now
    signedAt: Date.now(),
    nonce: uuidv4()
  };

  console.log("PAYLOAD BEFORE ENCRYPT:", payload); // 🔍 debug

  const ciphertext = encryptPayload(payload, publicKey);

  const packet = {
    packetId: uuidv4(),
    ttl: 5,
    createdAt: Date.now(),
    ciphertext
  };

  mesh.inject(packet);
};