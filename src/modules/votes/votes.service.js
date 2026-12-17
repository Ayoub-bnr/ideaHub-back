import prisma from "../../config/prisma.js";

export const addVote = async (ideaId, userId) => {
  // 1. Check that the idea exists and is approved.
  const idea = await prisma.idea.findFirst({
    where: {
      id: ideaId,
      status: "Approved",
    },
  });

  if (!idea) {
    const error = new Error("Approved idea not found");
    error.statusCode = 404;
    throw error;
  }

  // 2. Check whether this user has already voted.
  const existingVote = await prisma.vote.findUnique({
    where: {
      userId_ideaId: {
        userId,
        ideaId,
      },
    },
  });

  if (existingVote) {
    const error = new Error("You have already voted for this idea");
    error.statusCode = 409;
    throw error;
  }

  // 3. Create the vote.
  return prisma.vote.create({
    data: {
      userId,
      ideaId,
    },
  });
};
export const removeVote = async (ideaId, userId) => {
  // 1. Find this user's vote for this idea.
  const vote = await prisma.vote.findUnique({
    where: {
      userId_ideaId: {
        userId,
        ideaId,
      },
    },
  });

  // 2. Ensure the vote exists.
  if (!vote) {
    const error = new Error("Vote not found");
    error.statusCode = 404;
    throw error;
  }

  // 3. Delete the vote.
  return prisma.vote.delete({
    where: {
      userId_ideaId: {
        userId,
        ideaId,
      },
    },
  });
};
export const getIdeaVotes = async (ideaId) => {
  // 1. Check that the idea is publicly available.
  const idea = await prisma.idea.findFirst({
    where: {
      id: ideaId,
      status: "Approved",
    },
  });

  if (!idea) {
    const error = new Error("Approved idea not found");
    error.statusCode = 404;
    throw error;
  }

  // 2. Count the votes.
  const voteCount = await prisma.vote.count({
    where: {
      ideaId,
    },
  });

  return { voteCount };
};
