import { z } from "zod";

export const createIdeaSchema = z.object({
  body: z
    .object({
      title: z
        .string({ error: "Title is required" })
        .trim()
        .min(5, "Title must contain at least 5 characters")
        .max(150, "Title cannot exceed 150 characters"),

      description: z
        .string({ error: "Description is required" })
        .trim()
        .min(30, "Description must contain at least 30 characters")
        .max(5000, "Description cannot exceed 5000 characters"),

      category: z
        .string({ error: "Category is required" })
        .trim()
        .min(2, "Category must contain at least 2 characters")
        .max(50, "Category cannot exceed 50 characters"),
    })
    .strict(),
});

export const updateIdeaSchema = z.object({
  params: z
    .object({
      id: z.uuid("Invalid idea ID"),
    })
    .strict(),

  body: z
    .object({
      title: z
        .string()
        .trim()
        .min(5, "Title must contain at least 5 characters")
        .max(150, "Title cannot exceed 150 characters"),

      description: z
        .string()
        .trim()
        .min(30, "Description must contain at least 30 characters")
        .max(5000, "Description cannot exceed 5000 characters"),

      category: z
        .string()
        .trim()
        .min(2, "Category must contain at least 2 characters")
        .max(50, "Category cannot exceed 50 characters"),
    })
    .strict(),
});

export const ideaIdSchema = z.object({
  params: z
    .object({
      id: z.uuid("Invalid idea ID"),
    })
    .strict(),
});

export const rejectIdeaSchema = z.object({
  params: z
    .object({
      id: z.uuid("Invalid idea ID"),
    })
    .strict(),

  body: z
    .object({
      rejectionReason: z.string().trim().min(1, "Rejection reason is required"),
    })
    .strict(),
});

export const featureIdeaSchema = z.object({
  params: z
    .object({
      id: z.uuid("Invalid idea ID"),
    })
    .strict(),

  body: z
    .object({
      isFeatured: z.boolean({
        error: "isFeatured must be a boolean",
      }),
    })
    .strict(),
});

export const getApprovedIdeasSchema = z.object({
  query: z
    .object({
      search: z
        .string()
        .trim()
        .min(1, "Search cannot be empty")
        .max(100, "Search cannot exceed 100 characters")
        .optional(),

      category: z
        .string()
        .trim()
        .min(1, "Category cannot be empty")
        .max(50, "Category cannot exceed 50 characters")
        .optional(),

      sort: z
        .enum(["recent", "popular"], {
          error: "Sort must be either recent or popular",
        })
        .optional(),
    })
    .strict(),
});
