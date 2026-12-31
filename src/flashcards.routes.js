import { Router } from "express";
import { createFlashcardsSchema } from "./flashcards.schema.js";
import { findDocumentById } from "./documents.model.js";
import { validate, requireAuth } from "./middleware.js";
import { generateFlashcards } from "./flashcards.js";
import { sendAiError } from "./ai.js";

const router = Router();
router.use(requireAuth);

// POST /api/flashcards   { "documentId": 1, "count": 6 }
router.post("/", validate(createFlashcardsSchema), async (req, res) => {
  const { documentId, count } = req.body;
  const document = findDocumentById(req.userId, documentId);
  if (!document) return res.status(404).json({ error: `Document with id ${documentId} not found` });
  try {
    const flashcards = await generateFlashcards(document.text, count);
    res.status(201).json({ filename: document.filename, flashcards });
  } catch (error) {
    sendAiError(res, error);
  }
});

export default router;
