import mesh from "../services/meshSimulatorService.js";
import { sendPayment } from "../services/demoService.js";
import { flushBridge } from "../services/bridgeService.js";
import Account from "../models/Account.js"; // 🔥 NEW

// SEND
export const inject = (req, res) => {
  try {
    const { sender, receiver, amount } = req.body || {};

    sendPayment(sender, receiver, Number(amount));

    res.json({ message: "Injected into mesh" });
  } catch (err) {
    console.error("ERROR IN INJECT:", err);
    res.status(500).json({ error: err.message });
  }
};

// GOSSIP
export const gossip = (req, res) => {
  try {
    mesh.gossip();
    res.json({ message: "Gossip round complete" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// FLUSH
export const flush = async (req, res) => {
  try {
    const result = await flushBridge();
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// RESET
import { resetIdempotency } from "../services/idempotencyService.js";

export const reset = (req, res) => {
  try {
    mesh.reset();
    resetIdempotency(); // 🔥 IMPORTANT

    res.json({ message: "Mesh + Idempotency reset" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/////////////////////////////////////////////////////
// 🔥 NEW APIs FOR UI
/////////////////////////////////////////////////////

// GET ACCOUNTS
export const getAccounts = async (req, res) => {
  try {
    const accounts = await Account.find();
    res.json(accounts);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET MESH STATE
export const getMesh = (req, res) => {
  try {
    res.json(mesh.devices);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};