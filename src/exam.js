import { z } from "zod";
import { askGeminiJson } from "./ai.js";

const examQuestionsSchema = z.object({
  questions: z.array(
    z.object({
      topic: z.string().min(1),
      marks: z.union([z.literal(2), z.literal(5), z.literal(10)]),
      question: z.string().min(1),
      keyPoints: z.array(z.string().min(1)).min(2).max(5),
    })
  ),
});

const EXAM_INSTRUCTION = `You are OS Study Buddy, an Operating Systems university examiner.
Identify likely university exam questions from the student's Operating Systems notes.
Rules:
- Every question must be grounded in the provided notes.
- Include a mix of short (2 marks), medium (5 marks), and long (10 marks) questions when possible.
- topic: short OS topic tag (e.g. "System Calls", "Threads", "Memory Management").
- keyPoints: 2 to 5 bullet points summarizing what a student must write to score full marks.`;

const MAX_CHARACTERS = 20000;

export async function generateExamQuestions(text, count) {
  const notes = text.slice(0, MAX_CHARACTERS);
  const input = `Generate exactly ${count} important exam questions.\nNotes:\n"""\n${notes}\n"""`;
  const { questions } = await askGeminiJson(input, EXAM_INSTRUCTION, examQuestionsSchema);
  return questions.slice(0, count);
}
