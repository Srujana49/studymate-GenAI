import { z } from "zod";
import { askGeminiJson } from "./ai.js";

const flashcardsSchema = z.object({
  flashcards: z.array(
    z.object({
      topic: z.string().min(1),
      question: z.string().min(1),
      answer: z.string().min(1),
    })
  ),
});

const FLASHCARDS_INSTRUCTION = `You are OS Study Buddy, an Operating Systems tutor for engineering students.
Create concise study flashcards from the student's Operating Systems notes.
Rules:
- Base every flashcard strictly on the provided notes.
- topic: short Operating Systems topic label (e.g. "Processes", "Deadlocks", "Paging", "CPU Scheduling").
- question: a clear concept, definition, or "how/why" prompt on the front of the card.
- answer: a concise, accurate explanation (1-3 sentences) for the back of the card.`;

const MAX_CHARACTERS = 20000;

export async function generateFlashcards(text, count) {
  const notes = text.slice(0, MAX_CHARACTERS);
  const input = `Create exactly ${count} flashcards.\nNotes:\n"""\n${notes}\n"""`;
  const { flashcards } = await askGeminiJson(input, FLASHCARDS_INSTRUCTION, flashcardsSchema);
  return flashcards.slice(0, count);
}
