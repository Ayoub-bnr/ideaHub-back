import { z } from "zod";

export const updateMyProfileSchema = z.object({
  body: z
    .object({
      name: z
        .string()
        .trim()
        .min(2, "Name must contain at least 2 characters")
        .max(100, "Name cannot exceed 100 characters")
        .optional(),

      username: z
        .string()
        .trim()
        .min(3, "Username must contain at least 3 characters")
        .max(30, "Username cannot exceed 30 characters")
        .regex(
          /^[a-zA-Z0-9_]+$/,
          "Username can only contain letters, numbers, and underscores",
        )
        .optional(),

      fullName: z
        .string()
        .trim()
        .max(100, "Full name cannot exceed 100 characters")
        .nullable()
        .optional(),

      bio: z
        .string()
        .trim()
        .max(500, "Bio cannot exceed 500 characters")
        .nullable()
        .optional(),
    })
    .strict()
    .refine(
      (data) => Object.keys(data).length > 0,
      "At least one field must be provided",
    ),
});
