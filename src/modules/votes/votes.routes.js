import { Router } from "express";
import authenticate from "../../middlewares/auth.middleware.js";
import authorize from "../../middlewares/authorize.middleware.js";
import validate from "../../middlewares/validate.middleware.js";
import { ideaVoteSchema } from "./votes.validation.js";
import { addVote, removeVote, getIdeaVotes } from "./votes.controller.js";

const router = Router();

// Add a vote
router.post(
  "/:id/vote",
  authenticate,
  authorize("Member", "Admin"),
  validate(ideaVoteSchema),
  addVote,
);

// Withdraw a vote
router.delete(
  "/:id/vote",
  authenticate,
  authorize("Member", "Admin"),
  validate(ideaVoteSchema),
  removeVote,
);

// Get the vote count (public)
router.get("/:id/votes", validate(ideaVoteSchema), getIdeaVotes);

export default router;
