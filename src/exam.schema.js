import { z } from "zod";

// POST /api/exam-questions   { "documentId": 1, "count": 5 }
export const createExamQuestionsSchema = z.object({
  documentId: z.number({ error: "documentId must be a number" }).int().positive(),
  count: z
    .number({ error: "count must be a number" })
    .int()
    .min(3, "count must be between 3 and 10")
    .max(10, "count must be between 3 and 10")
    .default(5),
});
