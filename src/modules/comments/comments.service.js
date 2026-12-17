import prisma from "../../config/prisma.js";

export const createComment = async (ideaId, userId, content) => {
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

  // 2. Create the comment.
  return prisma.comment.create({
    data: {
      ideaId,
      userId,
      content,
    },
  });
};
export const getIdeaComments = async (ideaId) => {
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

  // 2. Retrieve comments, including their authors.
  return prisma.comment.findMany({
    where: {
      ideaId,
    },
    include: {
      user: {
        select: {
          id: true,
          username: true,
          fullName: true,
          avatarUrl: true,
        },
      },
    },
    orderBy: {
      createdAt: "asc",
    },
  });
};
export const updateComment = async (commentId, userId, content) => {
  // 1. Find the comment.
  const comment = await prisma.comment.findUnique({
    where: {
      id: commentId,
    },
  });

  if (!comment) {
    const error = new Error("Comment not found");
    error.statusCode = 404;
    throw error;
  }

  // 2. Check ownership.
  if (comment.userId !== userId) {
    const error = new Error("You can only edit your own comments");
    error.statusCode = 403;
    throw error;
  }

  // 3. Prevent editing comments on archived ideas.
  const idea = await prisma.idea.findUnique({
    where: {
      id: comment.ideaId,
    },
  });

  if (idea.status === "Archived") {
    const error = new Error("Comments on archived ideas cannot be edited");
    error.statusCode = 400;
    throw error;
  }

  // 4. Update the comment.
  return prisma.comment.update({
    where: {
      id: commentId,
    },
    data: {
      content,
    },
  });
};
export const deleteComment = async (commentId, userId, userRole) => {
  // 1. Find the comment.
  const comment = await prisma.comment.findUnique({
    where: {
      id: commentId,
    },
  });

  if (!comment) {
    const error = new Error("Comment not found");
    error.statusCode = 404;
    throw error;
  }

  // 2. Check permissions.
  // Members can delete only their own comments.
  // Admins can delete any comment.
  if (userRole !== "Admin" && comment.userId !== userId) {
    const error = new Error("You can only delete your own comments");
    error.statusCode = 403;
    throw error;
  }

  // 3. Delete the comment.
  return prisma.comment.delete({
    where: {
      id: commentId,
    },
  });
};
