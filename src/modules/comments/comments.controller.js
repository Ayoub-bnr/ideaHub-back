import {
  createComment as createCommentService,
  getIdeaComments as getIdeaCommentsService,
  updateComment as updateCommentService,
  deleteComment as deleteCommentService,
} from "./comments.service.js";

export const createComment = async (req, res, next) => {
  try {
    const comment = await createCommentService(
      req.params.ideaId,
      req.user.id,
      req.body.content,
    );

    res.status(201).json({
      status: "success",
      message: "Comment created successfully",
      data: comment,
    });
  } catch (error) {
    next(error);
  }
};

export const getIdeaComments = async (req, res, next) => {
  try {
    const comments = await getIdeaCommentsService(req.params.ideaId);

    res.status(200).json({
      status: "success",
      data: comments,
    });
  } catch (error) {
    next(error);
  }
};

export const updateComment = async (req, res, next) => {
  try {
    const comment = await updateCommentService(
      req.params.id,
      req.user.id,
      req.body.content,
    );

    res.status(200).json({
      status: "success",
      message: "Comment updated successfully",
      data: comment,
    });
  } catch (error) {
    next(error);
  }
};

export const deleteComment = async (req, res, next) => {
  try {
    await deleteCommentService(req.params.id, req.user.id, req.user.role);

    res.status(200).json({
      status: "success",
      message: "Comment deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};
