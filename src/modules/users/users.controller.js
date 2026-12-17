import {
  getMyProfile as getMyProfileService,
  updateMyProfile as updateMyProfileService,
} from "./users.service.js";
export const getMyProfile = async (req, res, next) => {
  try {
    const user = await getMyProfileService(req.user.id);

    res.status(200).json({
      status: "success",
      data: user,
    });
  } catch (error) {
    next(error);
  }
};
export const updateMyProfile = async (req, res, next) => {
  try {
    const user = await updateMyProfileService(req.user.id, req.body);

    res.status(200).json({
      status: "success",
      message: "Profile updated successfully",
      data: user,
    });
  } catch (error) {
    next(error);
  }
};
// TODO: Implement password change using Better Auth.

// TODO: Implement profile picture upload and storage.
