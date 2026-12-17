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
  return prisma.user.update({
    where: {
      id: userId,
    },
    data: {
      name: data.name,
      username: data.username,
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
};
// TODO: Add profile picture upload.
