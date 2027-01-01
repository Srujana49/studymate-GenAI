import { api } from "./api.js";

const results = document.querySelector("#search-results");

// Create a readable source item from the uploaded PDF
function sourceItem(source) {
  const item = document.createElement("li");

  const heading = document.createElement("strong");
  heading.textContent = `📄 ${source.filename}`;

  const text = document.createElement("p");
  text.textContent = source.text;

  item.append(heading, text);
  return item;
}

// Display the AI-generated answer and its sources
function displayAnswer(data) {
  const answerItem = document.createElement("li");

  const heading = document.createElement("strong");
  heading.textContent = "Answer";

  const answerText = document.createElement("p");
  answerText.textContent = data.answer;

  answerItem.append(heading, answerText);

  if (data.sources && data.sources.length > 0) {
    const sourceHeading = document.createElement("li");
    const sourceTitle = document.createElement("strong");
    sourceTitle.textContent = "Sources used";
    sourceHeading.append(sourceTitle);

    const sourceList = document.createElement("ul");
    sourceList.append(...data.sources.map(sourceItem));

    results.replaceChildren(answerItem, sourceHeading, sourceList);
  } else {
    results.replaceChildren(answerItem);
  }
}

// Search uploaded PDFs and generate an AI answer
export async function searchNotes(query) {
  const loading = document.createElement("li");
  loading.className = "muted";
  loading.textContent =
    "Searching your notes and generating an answer...";

  results.replaceChildren(loading);

  try {
    const data = await api("/search", {
      method: "POST",
      json: { query, limit: 5 },
    });

    displayAnswer(data);
  } catch (error) {
    loading.textContent =
      error.message || "Unable to search your notes. Please try again.";
  }
}