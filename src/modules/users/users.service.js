import prisma from "../../config/prisma.js";

export const getMyProfile = async (userId) => {
  const user = await prisma.user.findUnique({
    where: {
      id: userId,
    },
    select: {
      id: true,
      name: true,
      username: true,
      email: true,
      fullName: true,
      bio: true,
      avatarUrl: true,
      role: true,
      createdAt: true,
    },
  });

  if (!user) {
    const error = new Error("User not found");
    error.statusCode = 404;
    throw error;
  }

  return user;
};
export const updateMyProfile = async (userId, data) => {
  const username = data.username?.trim().toLowerCase();

  // Check whether another user already owns this username.
  if (username) {
    const existing = await prisma.user.findUnique({
      where: { username },
      select: { id: true },
    });

    if (existing && existing.id !== userId) {
      const error = new Error("Username is already taken");
      error.statusCode = 409;
      throw error;
    }
  }

  try {
    return await prisma.user.update({
      where: {
        id: userId,
      },
      data: {
        name: data.name,
        username,
        fullName: data.fullName,
        bio: data.bio,
      },
      select: {
        id: true,
        name: true,
        username: true,
        email: true,
        fullName: true,
        bio: true,
        avatarUrl: true,
        role: true,
        updatedAt: true,
      },
    });
  } catch (err) {
    if (
      err.code === "P2002" &&
      (Array.isArray(err.meta?.target)
        ? err.meta.target.includes("username")
        : String(err.meta?.target).toLowerCase().includes("username"))
    ) {
      const error = new Error("Username is already taken");
      error.statusCode = 409;
      throw error;
    }

    throw err;
  }
};

// TODO: Add profile picture upload.
