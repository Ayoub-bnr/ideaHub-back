import { Router } from "express";
import healthRoutes from "./health.routes.js";
import ideasRoutes from "../modules/ideas/ideas.routes.js";
import votesRoutes from "../modules/votes/votes.routes.js";
const router = Router();

// Health routes
router.use("/health", healthRoutes);
// ideas routes
router.use("/ideas", ideasRoutes);
router.use("/ideas", votesRoutes);
export default router;
