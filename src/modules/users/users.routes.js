import { Router } from "express";
import authenticate from "../../middlewares/auth.middleware.js";
import validate from "../../middlewares/validate.middleware.js";

import { updateMyProfileSchema } from "./users.validation.js";

import { getMyProfile, updateMyProfile } from "./users.controller.js";

const router = Router();

router.get("/me", authenticate, getMyProfile);

router.patch(
  "/me",
  authenticate,
  validate(updateMyProfileSchema),
  updateMyProfile,
);

export default router;
