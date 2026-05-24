import { decryptPayload, hashCiphertext } from "../crypto/hybridCrypto.js";
import { claim } from "./idempotencyService.js";
import { settle } from "./settlementService.js";

export const ingest = async (packet, privateKey) => {
  const hash = hashCiphertext(packet.ciphertext);

  if (!claim(hash)) return { outcome: "DUPLICATE" };

  const data = decryptPayload(packet.ciphertext, privateKey);

  if (Date.now() - data.signedAt > 86400000)
    return { outcome: "EXPIRED" };

  const tx = await settle(data, hash);

  return { outcome: "SETTLED", tx };
};