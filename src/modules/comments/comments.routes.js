import { Router } from "express";
import authenticate from "../../middlewares/auth.middleware.js";
import authorize from "../../middlewares/authorize.middleware.js";
import validate from "../../middlewares/validate.middleware.js";

import {
  createCommentSchema,
  ideaIdSchema,
  commentIdSchema,
  updateCommentSchema,
} from "./comments.validation.js";

import {
  createComment,
  getIdeaComments,
  updateComment,
  deleteComment,
} from "./comments.controller.js";

const router = Router();

// Create a comment
router.post(
  "/ideas/:ideaId/comments",
  authenticate,
  authorize("Member", "Admin"),
  validate(createCommentSchema),
  createComment,
);

// Get comments for an idea (public)
router.get("/ideas/:ideaId/comments", validate(ideaIdSchema), getIdeaComments);

// Update a comment
router.put(
  "/comments/:id",
  authenticate,
  authorize("Member", "Admin"),
  validate(updateCommentSchema),
  updateComment,
);

// Delete a comment
router.delete(
  "/comments/:id",
  authenticate,
  authorize("Member", "Admin"),
  validate(commentIdSchema),
  deleteComment,
);

export default router;
