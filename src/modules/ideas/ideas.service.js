import prisma from "../../config/prisma.js";

export const createIdea = async (ideaData, userId) => {
  const idea = await prisma.idea.create({
    data: {
      title: ideaData.title,
      description: ideaData.description,
      category: ideaData.category,
      userId,
    },
  });

  return idea;
};

export const getApprovedIdeas = async (filters = {}) => {
  const { search, category, sort = "recent" } = filters;

  // Build the database filters dynamically
  const where = {
    status: "Approved",
  };

  // Search in the idea title or description
  if (search) {
    where.OR = [
      {
        title: {
          contains: search,
          mode: "insensitive",
        },
      },
      {
        description: {
          contains: search,
          mode: "insensitive",
        },
      },
    ];
  }

  // Filter by category
  if (category) {
    where.category = category;
  }

  // Featured ideas always appear first
  const orderBy = [
    { isFeatured: "desc" },
    ...(sort === "popular"
      ? [{ votes: { _count: "desc" } }, { createdAt: "desc" }]
      : [{ createdAt: "desc" }]),
  ];

  const ideas = await prisma.idea.findMany({
    where,
    orderBy,
    include: {
      _count: {
        select: {
          votes: true,
          comments: true,
        },
      },
    },
  });

  return ideas;
};

export const getApprovedIdeaById = async (ideaId) => {
  const idea = await prisma.idea.findFirst({
    where: {
      id: ideaId,
      status: "Approved",
    },
  });

  return idea;
};
export const getMyIdeas = async (userId) => {
  const ideas = await prisma.idea.findMany({
    where: {
      userId,
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  return ideas;
};
export const updateIdea = async (ideaId, ideaData, userId) => {
  // Find the idea first
  const existingIdea = await prisma.idea.findUnique({
    where: {
      id: ideaId,
    },
  });

  // Check whether the idea exists
  if (!existingIdea) {
    const error = new Error("Idea not found");
    error.statusCode = 404;
    throw error;
  }

  // Check ownership
  if (existingIdea.userId !== userId) {
    const error = new Error("You can only edit your own ideas");
    error.statusCode = 403;
    throw error;
  }

  // Prevent editing archived ideas
  if (existingIdea.status === "Archived") {
    const error = new Error("Archived ideas cannot be edited");
    error.statusCode = 400;
    throw error;
  }

  // Update the idea
  const updatedIdea = await prisma.idea.update({
    where: {
      id: ideaId,
    },
    data: {
      title: ideaData.title,
      description: ideaData.description,
      category: ideaData.category,
      status: "Pending",
      isFeatured: false,
      rejectionReason: null,
      publishedAt: null,
    },
  });

  return updatedIdea;
};
export const deleteIdea = async (ideaId, userId) => {
  // Find the idea first
  const existingIdea = await prisma.idea.findUnique({
    where: {
      id: ideaId,
    },
  });

  // Check whether the idea exists
  if (!existingIdea) {
    const error = new Error("Idea not found");
    error.statusCode = 404;
    throw error;
  }

  // Check ownership
  if (existingIdea.userId !== userId) {
    const error = new Error("You can only delete your own ideas");
    error.statusCode = 403;
    throw error;
  }

  // Delete the idea
  await prisma.idea.delete({
    where: {
      id: ideaId,
    },
  });
};
export const approveIdea = async (ideaId) => {
  const existingIdea = await prisma.idea.findUnique({
    where: {
      id: ideaId,
    },
  });

  if (!existingIdea) {
    const error = new Error("Idea not found");
    error.statusCode = 404;
    throw error;
  }

  if (existingIdea.status !== "Pending") {
    const error = new Error("Only pending ideas can be approved");
    error.statusCode = 400;
    throw error;
  }

  const approvedIdea = await prisma.idea.update({
    where: {
      id: ideaId,
    },
    data: {
      status: "Approved",
      publishedAt: new Date(),
      rejectionReason: null,
    },
  });

  return approvedIdea;
};
export const rejectIdea = async (ideaId, rejectionReason) => {
  const existingIdea = await prisma.idea.findUnique({
    where: {
      id: ideaId,
    },
  });

  // Check whether the idea exists
  if (!existingIdea) {
    const error = new Error("Idea not found");
    error.statusCode = 404;
    throw error;
  }

  // Only pending ideas can be rejected
  if (existingIdea.status !== "Pending") {
    const error = new Error("Only pending ideas can be rejected");
    error.statusCode = 400;
    throw error;
  }

  // Update the idea
  const rejectedIdea = await prisma.idea.update({
    where: {
      id: ideaId,
    },
    data: {
      status: "Rejected",
      rejectionReason,
      publishedAt: null,
      isFeatured: false,
    },
  });

  return rejectedIdea;
};
export const archiveIdea = async (ideaId) => {
  const existingIdea = await prisma.idea.findUnique({
    where: {
      id: ideaId,
    },
  });

  if (!existingIdea) {
    const error = new Error("Idea not found");
    error.statusCode = 404;
    throw error;
  }

  if (existingIdea.status !== "Approved") {
    const error = new Error("Only approved ideas can be archived");
    error.statusCode = 400;
    throw error;
  }

  const archivedIdea = await prisma.idea.update({
    where: {
      id: ideaId,
    },
    data: {
      status: "Archived",
      isFeatured: false,
    },
  });

  return archivedIdea;
};
export const updateIdeaFeature = async (ideaId, isFeatured) => {
  const existingIdea = await prisma.idea.findUnique({
    where: {
      id: ideaId,
    },
  });

  // Check whether the idea exists
  if (!existingIdea) {
    const error = new Error("Idea not found");
    error.statusCode = 404;
    throw error;
  }

  // Only approved ideas can be featured or unfeatured
  if (existingIdea.status !== "Approved") {
    const error = new Error("Only approved ideas can be featured");
    error.statusCode = 400;
    throw error;
  }

  // Update the featured status
  const updatedIdea = await prisma.idea.update({
    where: {
      id: ideaId,
    },
    data: {
      isFeatured,
    },
  });

  return updatedIdea;
};

export const getPendingIdeas = async () => {
  const ideas = await prisma.idea.findMany({
    where: {
      status: "Pending",
    },
    orderBy: {
      createdAt: "asc",
    },
  });

  return ideas;
};
// TODO: Add pagination.
