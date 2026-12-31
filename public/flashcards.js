import { api } from "./api.js";

const intro = document.querySelector("#flashcards-intro");
const grid = document.querySelector("#flashcards-grid");

export async function loadFlashcards(doc) {
  intro.textContent = `Generating OS flashcards from ${doc.filename}...`;
  grid.replaceChildren();
  try {
    const { flashcards } = await api("/flashcards", {
      method: "POST",
      json: { documentId: doc.id, count: 6 },
    });
    intro.textContent = `${flashcards.length} flashcards from ${doc.filename} — click "Show answer" to flip.`;
    renderFlashcards(flashcards);
  } catch (error) {
    intro.textContent = "Could not generate flashcards this time.";
    throw error;
  }
}

function renderFlashcards(flashcards) {
  grid.replaceChildren();
  for (const [index, cardData] of flashcards.entries()) {
    const card = document.createElement("article");
    card.className = "flashcard";

    const badge = document.createElement("span");
    badge.className = "badge";
    badge.textContent = `${index + 1}. ${cardData.topic}`;

    const question = document.createElement("p");
    question.className = "flashcard-question";
    question.textContent = cardData.question;

    const answer = document.createElement("p");
    answer.className = "flashcard-answer";
    answer.textContent = cardData.answer;
    answer.hidden = true;

    const toggle = document.createElement("button");
    toggle.type = "button";
    toggle.className = "secondary";
    toggle.textContent = "Show answer";
    toggle.addEventListener("click", () => {
      const showing = !answer.hidden;
      answer.hidden = showing;
      card.classList.toggle("flipped", !showing);
      toggle.textContent = showing ? "Show answer" : "Hide answer";
    });

    card.append(badge, question, answer, toggle);
    grid.append(card);
  }
}
