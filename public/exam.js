import { api } from "./api.js";

const intro = document.querySelector("#exam-intro");
const list = document.querySelector("#exam-list");

export async function loadExamQuestions(doc) {
  intro.textContent = `Finding important OS exam questions in ${doc.filename}...`;
  list.replaceChildren();
  try {
    const { questions } = await api("/exam-questions", {
      method: "POST",
      json: { documentId: doc.id, count: 5 },
    });
    intro.textContent = `Top ${questions.length} likely exam questions from ${doc.filename}:`;
    renderExamQuestions(questions);
  } catch (error) {
    intro.textContent = "Could not generate exam questions this time.";
    throw error;
  }
}

function renderExamQuestions(questions) {
  list.replaceChildren();
  for (const item of questions) {
    const li = document.createElement("li");
    li.className = "exam-item";

    const header = document.createElement("div");
    header.className = "exam-meta";

    const marksBadge = document.createElement("span");
    marksBadge.className = "badge marks";
    marksBadge.textContent = `${item.marks} Marks`;

    const topicBadge = document.createElement("span");
    topicBadge.className = "badge";
    topicBadge.textContent = item.topic;

    header.append(marksBadge, topicBadge);

    const questionText = document.createElement("p");
    questionText.className = "exam-question";
    questionText.textContent = item.question;

    const details = document.createElement("details");
    const summary = document.createElement("summary");
    summary.textContent = "Show key points for full marks";
    const pointsList = document.createElement("ul");
    pointsList.className = "exam-points";
    for (const point of item.keyPoints) {
      const pointItem = document.createElement("li");
      pointItem.textContent = point;
      pointsList.append(pointItem);
    }
    details.append(summary, pointsList);

    li.append(header, questionText, details);
    list.append(li);
  }
}
