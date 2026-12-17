import { z } from "zod";

export const ideaVoteSchema = z.object({
  params: z
    .object({
      id: z.uuid("Invalid idea ID"),
    })
    .strict(),
});
