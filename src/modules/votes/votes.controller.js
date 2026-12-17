import {
  addVote as addVoteService,
  removeVote as removeVoteService,
  getIdeaVotes as getIdeaVotesService,
} from "./votes.service.js";

export const addVote = async (req, res, next) => {
  try {
    const vote = await addVoteService(req.params.id, req.user.id);

    res.status(201).json({
      status: "success",
      message: "Vote added successfully",
      data: vote,
    });
  } catch (error) {
    next(error);
  }
};

export const removeVote = async (req, res, next) => {
  try {
    await removeVoteService(req.params.id, req.user.id);

    res.status(200).json({
      status: "success",
      message: "Vote removed successfully",
    });
  } catch (error) {
    next(error);
  }
};

export const getIdeaVotes = async (req, res, next) => {
  try {
    const votes = await getIdeaVotesService(req.params.id);

    res.status(200).json({
      status: "success",
      data: votes,
    });
  } catch (error) {
    next(error);
  }
};
