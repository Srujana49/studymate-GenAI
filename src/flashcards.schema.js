import { z } from "zod";

// POST /api/flashcards   { "documentId": 1, "count": 6 }
export const createFlashcardsSchema = z.object({
  documentId: z.number({ error: "documentId must be a number" }).int().positive(),
  count: z
    .number({ error: "count must be a number" })
    .int()
    .min(3, "count must be between 3 and 12")
    .max(12, "count must be between 3 and 12")
    .default(6),
});
