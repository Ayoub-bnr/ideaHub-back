import { Router } from "express";
import authenticate from "../../middlewares/auth.middleware.js";
import authorize from "../../middlewares/authorize.middleware.js";
import validate from "../../middlewares/validate.middleware.js";
import {
  createIdeaSchema,
  updateIdeaSchema,
  ideaIdSchema,
  rejectIdeaSchema,
  featureIdeaSchema,
  getApprovedIdeasSchema,
} from "./ideas.validation.js";
import {
  createIdea,
  getApprovedIdeas,
  getApprovedIdeaById,
  getMyIdeas,
  updateIdea,
  deleteIdea,
  approveIdea,
  rejectIdea,
  archiveIdea,
  updateIdeaFeature,
  getPendingIdeas,
} from "./ideas.controller.js";

const router = Router();

router.post(
  "/",
  authenticate,
  authorize("Member", "Admin"),
  validate(createIdeaSchema),
  createIdea,
);
router.get("/", validate(getApprovedIdeasSchema), getApprovedIdeas);
router.get("/mine", authenticate, authorize("Member", "Admin"), getMyIdeas);
// Update an idea
router.put(
  "/:id",
  authenticate,
  authorize("Member", "Admin"),
  validate(updateIdeaSchema),
  updateIdea,
);
router.delete(
  "/:id",
  authenticate,
  authorize("Member", "Admin"),
  validate(updateIdeaSchema.pick({ params: true })),
  deleteIdea,
);
router.patch(
  "/:id/approve",
  authenticate,
  authorize("Admin"),
  validate(ideaIdSchema),
  approveIdea,
);
router.patch(
  "/:id/reject",
  authenticate,
  authorize("Admin"),
  validate(rejectIdeaSchema),
  rejectIdea,
);
router.patch(
  "/:id/archive",
  authenticate,
  authorize("Admin"),
  validate(ideaIdSchema),
  archiveIdea,
);

router.patch(
  "/:id/feature",
  authenticate,
  authorize("Admin"),
  validate(featureIdeaSchema),
  updateIdeaFeature,
);
router.get("/pending", authenticate, authorize("Admin"), getPendingIdeas);
router.get("/:id", validate(ideaIdSchema), getApprovedIdeaById);
export default router;
