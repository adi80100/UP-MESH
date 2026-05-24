import mesh from "./meshSimulatorService.js";
import { ingest } from "./bridgeIngestionService.js";
import { privateKey } from "../config/Keys.js";

// Bridge uploads packets to backend
export const flushBridge = async () => {
  const packets = mesh.getBridgePackets();
  const results = [];

  for (const packet of packets) {
    try {
      const res = await ingest(packet, privateKey);
      results.push(res);
    } catch (err) {
      results.push({
        outcome: "ERROR",
        message: err.message
      });
    }
  }

  return results;
};