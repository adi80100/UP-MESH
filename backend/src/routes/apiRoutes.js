import { Router } from "express";
import {
  inject,
  gossip,
  flush,
  reset,
  getAccounts,
  getMesh
} from "../controllers/meshController.js";

const router = Router();

router.route("/send").post(inject);
router.route("/gossip").post(gossip);
router.route("/flush").post(flush);
router.route("/reset").post(reset);

// 🔥 NEW ROUTES
router.route("/accounts").get(getAccounts);
router.route("/mesh").get(getMesh);

export default router;