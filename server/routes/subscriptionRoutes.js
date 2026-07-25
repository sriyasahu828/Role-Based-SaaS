import express from "express";

import {
  subscribe,
  getSubscription,
} from "../controllers/subscriptionController.js";

import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", protect, subscribe);

router.get("/", protect, getSubscription);

export default router;