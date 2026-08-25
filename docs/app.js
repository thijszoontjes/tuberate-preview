const demoId = "dQw4w9WgXcQ";
const review = document.querySelector("#review");
const notice = document.querySelector("#notice");
const input = document.querySelector("#youtube-url");
const picker = document.querySelector("#score-picker");
const submit = document.querySelector("#submit-score");
const scoreMessage = document.querySelector("#score-message");
let selectedScore = 0;

function videoId(value) {
  try {
    const url = new URL(value);
    if (!["youtube.com", "www.youtube.com", "m.youtube.com", "youtu.be"].includes(url.hostname)) return null;
    return url.hostname === "youtu.be" ? url.pathname.slice(1).split("/")[0] : url.searchParams.get("v") || url.pathname.match(/^\/(?:shorts|embed|live)\/([^/]+)/)?.[1];
  } catch { return null; }
}

function showReview(id) {
  const validId = /^[A-Za-z0-9_-]{11}$/.test(id || "") ? id : demoId;
  document.querySelector("#review-thumb").src = `https://i.ytimg.com/vi/${validId}/hqdefault.jpg`;
  document.querySelector("#watch-link").href = `https://www.youtube.com/watch?v=${validId}`;
  review.hidden = false;
  review.scrollIntoView({ behavior: "smooth", block: "start" });
}

function showNotice(message) {
  notice.textContent = message;
  notice.hidden = false;
}

document.querySelector("#lookup").addEventListener("submit", (event) => {
  event.preventDefault();
  const id = videoId(input.value);
  if (!id) return showNotice("Paste a valid YouTube video link to view its preview ratings.");
  notice.hidden = true;
  showReview(id);
});

document.querySelectorAll("[data-demo]").forEach((card) => card.addEventListener("click", () => showReview(card.dataset.demo)));
document.querySelectorAll('[data-action="login"]').forEach((button) => button.addEventListener("click", () => showNotice("Accounts will be enabled when the Supabase connection is configured.")));
document.querySelectorAll('[data-action="notice"]').forEach((button) => button.addEventListener("click", () => showNotice("Paste a YouTube link above to open its ratings preview.")));

for (let score = 1; score <= 10; score += 1) {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = score;
  button.addEventListener("click", () => {
    selectedScore = score;
    picker.querySelectorAll("button").forEach((item) => item.classList.toggle("selected", item === button));
    submit.disabled = false;
    scoreMessage.hidden = true;
  });
  picker.append(button);
}
submit.addEventListener("click", () => {
  scoreMessage.textContent = `Preview rating selected: ${selectedScore}/10.`;
  scoreMessage.hidden = false;
});
