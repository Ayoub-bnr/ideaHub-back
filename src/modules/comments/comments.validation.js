import { z } from "zod";

export const createCommentSchema = z.object({
  params: z
    .object({
      ideaId: z.uuid("Invalid idea ID"),
    })
    .strict(),

  body: z
    .object({
      content: z
        .string({ error: "Comment content is required" })
        .trim()
        .min(1, "Comment cannot be empty")
        .max(2000, "Comment cannot exceed 2000 characters"),
    })
    .strict(),
});

export const ideaIdSchema = z.object({
  params: z
    .object({
      ideaId: z.uuid("Invalid idea ID"),
    })
    .strict(),
});

export const commentIdSchema = z.object({
  params: z
    .object({
      id: z.uuid("Invalid comment ID"),
    })
    .strict(),
});

export const updateCommentSchema = z.object({
  params: z
    .object({
      id: z.uuid("Invalid comment ID"),
    })
    .strict(),

  body: z
    .object({
      content: z
        .string()
        .trim()
        .min(1, "Comment cannot be empty")
        .max(2000, "Comment cannot exceed 2000 characters"),
    })
    .strict(),
});
