const demoId = "dQw4w9WgXcQ";
const review = document.querySelector("#review");
const notice = document.querySelector("#notice");
const input = document.querySelector("#youtube-url");
const slider = document.querySelector("#score-slider");
const number = document.querySelector("#score-number");
const scoreValue = document.querySelector("#score-value");
const submit = document.querySelector("#submit-score");
const scoreMessage = document.querySelector("#score-message");
let selectedScore = 0;
let currentKey = `video:${demoId}`;

function target(value) {
  try {
    const url = new URL(value);
    if (!["youtube.com", "www.youtube.com", "m.youtube.com", "youtu.be"].includes(url.hostname)) return null;
    const video = url.hostname === "youtu.be" ? url.pathname.slice(1).split("/")[0] : url.searchParams.get("v") || url.pathname.match(/^\/(?:shorts|embed|live)\/([^/]+)/)?.[1];
    if (/^[A-Za-z0-9_-]{11}$/.test(video || "")) return { kind: "video", id: video };
    const handle = url.pathname.match(/^\/@([\w.-]{3,30})/)?.[1] || url.pathname.match(/^\/user\/([\w.-]{1,100})/)?.[1];
    const channelId = url.pathname.match(/^\/channel\/(UC[\w-]{22})/)?.[1];
    if (channelId) return { kind: "channel", id: channelId, label: channelId };
    if (handle) return { kind: "channel", id: handle, label: `@${handle}` };
  } catch { return null; }
  return null;
}

function showNotice(message) { notice.textContent = message; notice.hidden = false; }
function setScore(value) {
  selectedScore = Math.min(10, Math.max(1, Math.round(Number(value) * 10) / 10));
  slider.value = selectedScore;
  number.value = selectedScore.toFixed(1).replace(".", ",");
  scoreValue.innerHTML = `${number.value}<small>/ 10</small>`;
  submit.disabled = false;
  scoreMessage.hidden = true;
}
function showReview(item) {
  const key = `${item.kind}:${item.id}`;
  currentKey = key;
  const isVideo = item.kind === "video";
  document.querySelector("#review-kind").textContent = isVideo ? "YouTube video" : "YouTube channel";
  document.querySelector("#review-title").textContent = isVideo ? "Video preview" : item.label;
  document.querySelector("#review-channel").textContent = isVideo ? "YouTube" : "Channel preview";
  document.querySelector("#review-thumb").src = isVideo ? `https://i.ytimg.com/vi/${item.id}/hqdefault.jpg` : "";
  document.querySelector("#review-thumb").style.display = isVideo ? "block" : "none";
  document.querySelector("#watch-link").href = isVideo ? `https://www.youtube.com/watch?v=${item.id}` : item.id.startsWith("UC") ? `https://www.youtube.com/channel/${item.id}` : `https://www.youtube.com/@${item.id}`;
  const stored = window.localStorage.getItem(`tuberate-preview-rating:${key}`);
  if (stored) { setScore(stored); submit.disabled = true; scoreMessage.textContent = "You already rated this preview in this browser."; scoreMessage.hidden = false; }
  else { selectedScore = 0; slider.value = 1; number.value = ""; scoreValue.innerHTML = "—<small>/ 10</small>"; submit.disabled = true; }
  review.hidden = false;
  history.pushState({ key }, "", `?${isVideo ? "video" : "channel"}=${encodeURIComponent(item.id)}`);
  review.scrollIntoView({ behavior: "smooth", block: "start" });
}

document.querySelector("#lookup").addEventListener("submit", (event) => {
  event.preventDefault();
  const item = target(input.value);
  if (!item) return showNotice("Enter a valid YouTube video or channel link.");
  notice.hidden = true;
  showReview(item);
});
document.querySelectorAll("[data-demo]").forEach((card) => card.addEventListener("click", () => showReview({ kind: "video", id: card.dataset.demo })));
document.querySelectorAll('[data-action="notice"]').forEach((button) => button.addEventListener("click", () => showNotice("Paste a YouTube link above to open its ratings preview.")));
slider.addEventListener("input", () => setScore(slider.value));
number.addEventListener("input", () => { const raw = number.value; const parsed = Number(raw.replace(",", ".")); if (!Number.isNaN(parsed) && parsed >= 1 && parsed <= 10) setScore(parsed); else scoreMessage.hidden = true; });
submit.addEventListener("click", () => { if (!selectedScore) return; window.localStorage.setItem(`tuberate-preview-rating:${currentKey}`, String(selectedScore)); scoreMessage.textContent = `Saved in this browser: ${selectedScore.toFixed(1).replace(".", ",")}/10.`; scoreMessage.hidden = false; submit.disabled = true; });
window.addEventListener("popstate", () => { review.hidden = true; window.scrollTo({ top: 0, behavior: "smooth" }); });
