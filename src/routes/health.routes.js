import { Router } from "express";

import authorize from "../middlewares/authorize.middleware.js";
import authenticate from "../middlewares/auth.middleware.js";
const router = Router();

router.get("/", (req, res) => {
  res.status(200).json({
    status: "success",
    message: "IdeaHub API is running",
  });
});

export default router;
