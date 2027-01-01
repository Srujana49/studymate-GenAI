
import { Router } from "express";
import { validate, requireAuth } from "./middleware.js";
import { searchSchema } from "./search.schema.js";
import { answerQuestion } from "./chat.js";
import { sendAiError } from "./ai.js";

const router = Router();
router.use(requireAuth);

// POST /api/search - Generate answers from uploaded PDF notes
router.post("/", validate(searchSchema), async (req, res) => {
  const { query } = req.body;

  try {
    const { answer, sources } = await answerQuestion(
      req.userId,
      query,
      []
    );

    res.json({
      query,
      answer,
      sources,
    });
  } catch (error) {
    sendAiError(res, error);
  }
});

export default router;



