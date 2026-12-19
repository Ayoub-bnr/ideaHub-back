import {
  createIdea as createIdeaService,
  getApprovedIdeas as getApprovedIdeasService,
  getApprovedIdeaById as getApprovedIdeaByIdService,
  getMyIdeas as getMyIdeasService,
  updateIdea as updateIdeaService,
  deleteIdea as deleteIdeaService,
  approveIdea as approveIdeaService,
  rejectIdea as rejectIdeaService,
  archiveIdea as archiveIdeaService,
  updateIdeaFeature as updateIdeaFeatureService,
  getPendingIdeas as getPendingIdeasService,
} from "./ideas.service.js";

export const createIdea = async (req, res, next) => {
  try {
    const idea = await createIdeaService(req.body, req.user.id);

    res.status(201).json({
      status: "success",
      message: "Idea submitted successfully",
      data: idea,
    });
  } catch (error) {
    next(error);
  }
};

export const getApprovedIdeas = async (req, res, next) => {
  try {
    const ideas = await getApprovedIdeasService(req.validatedQuery);

    res.status(200).json({
      status: "success",
      results: ideas.length,
      data: ideas,
    });
  } catch (error) {
    next(error);
  }
};

export const getApprovedIdeaById = async (req, res, next) => {
  try {
    const idea = await getApprovedIdeaByIdService(req.params.id);

    if (!idea) {
      return res.status(404).json({
        status: "error",
        message: "Idea not found",
      });
    }

    res.status(200).json({
      status: "success",
      data: idea,
    });
  } catch (error) {
    next(error);
  }
};
export const getMyIdeas = async (req, res, next) => {
  try {
    const ideas = await getMyIdeasService(req.user.id);

    res.status(200).json({
      status: "success",
      results: ideas.length,
      data: ideas,
    });
  } catch (error) {
    next(error);
  }
};
export const updateIdea = async (req, res, next) => {
  try {
    const idea = await updateIdeaService(req.params.id, req.body, req.user.id);

    res.status(200).json({
      status: "success",
      message: "Idea updated successfully",
      data: idea,
    });
  } catch (error) {
    next(error);
  }
};
export const deleteIdea = async (req, res, next) => {
  try {
    await deleteIdeaService(req.params.id, req.user.id);

    res.status(200).json({
      status: "success",
      message: "Idea deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};

export const approveIdea = async (req, res, next) => {
  try {
    const idea = await approveIdeaService(req.params.id);

    res.status(200).json({
      status: "success",
      message: "Idea approved successfully",
      data: idea,
    });
  } catch (error) {
    next(error);
  }
};
export const rejectIdea = async (req, res, next) => {
  try {
    const idea = await rejectIdeaService(
      req.params.id,
      req.body.rejectionReason,
    );

    res.status(200).json({
      status: "success",
      message: "Idea rejected successfully",
      data: idea,
    });
  } catch (error) {
    next(error);
  }
};
export const archiveIdea = async (req, res, next) => {
  try {
    const idea = await archiveIdeaService(req.params.id);

    res.status(200).json({
      status: "success",
      message: "Idea archived successfully",
      data: idea,
    });
  } catch (error) {
    next(error);
  }
};
export const updateIdeaFeature = async (req, res, next) => {
  try {
    const idea = await updateIdeaFeatureService(
      req.params.id,
      req.body.isFeatured,
    );

    res.status(200).json({
      status: "success",
      message: idea.isFeatured
        ? "Idea featured successfully"
        : "Idea unfeatured successfully",
      data: idea,
    });
  } catch (error) {
    next(error);
  }
};
export const getPendingIdeas = async (req, res, next) => {
  try {
    const ideas = await getPendingIdeasService();

    res.status(200).json({
      status: "success",
      results: ideas.length,
      data: ideas,
    });
  } catch (error) {
    next(error);
  }
};
