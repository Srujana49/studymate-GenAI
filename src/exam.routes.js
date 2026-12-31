import { Router } from "express";
import { createExamQuestionsSchema } from "./exam.schema.js";
import { findDocumentById } from "./documents.model.js";
import { validate, requireAuth } from "./middleware.js";
import { generateExamQuestions } from "./exam.js";
import { sendAiError } from "./ai.js";

const router = Router();
router.use(requireAuth);

// POST /api/exam-questions   { "documentId": 1, "count": 5 }
router.post("/", validate(createExamQuestionsSchema), async (req, res) => {
  const { documentId, count } = req.body;
  const document = findDocumentById(req.userId, documentId);
  if (!document) return res.status(404).json({ error: `Document with id ${documentId} not found` });
  try {
    const questions = await generateExamQuestions(document.text, count);
    res.status(201).json({ filename: document.filename, questions });
  } catch (error) {
    sendAiError(res, error);
  }
});

export default router;
