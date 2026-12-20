import { betterAuth } from "better-auth";
import { prismaAdapter } from "@better-auth/prisma-adapter";
import { username } from "better-auth/plugins";
import { createAuthMiddleware, APIError } from "better-auth/api";
import prisma from "./prisma.js";
import env from "./env.js";

const auth = betterAuth({
  baseURL: env.betterAuthUrl,
  secret: env.betterAuthSecret,
  trustedOrigins: [env.clientUrl],

  database: prismaAdapter(prisma, {
    provider: "postgresql",
  }),

  advanced: {
    database: {
      generateId: "uuid",
    },
  },

  user: {
    fields: {
      image: "avatarUrl",
    },
    additionalFields: {
      role: {
        type: "string",
        required: false,
        defaultValue: "Member",
        input: false,
      },
    },
  },

  emailAndPassword: {
    enabled: true,
  },

  // The Prisma schema requires a username, but Better Auth treats it as optional.
  // Reject sign-ups without one so users get a clear 400 instead of a database error.
  hooks: {
    before: createAuthMiddleware(async (ctx) => {
      if (ctx.path !== "/sign-up/email") return;

      const value = ctx.body?.username;
      if (typeof value !== "string" || value.trim() === "") {
        throw new APIError("BAD_REQUEST", {
          message: "Username is required",
        });
      }
    }),
  },

  plugins: [
    username({
      displayUsername: false,
    }),
  ],
});

export default auth;
