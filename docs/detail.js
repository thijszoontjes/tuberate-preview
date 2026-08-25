const params = new URLSearchParams(window.location.search);
const kind = document.body.dataset.kind;
const id = params.get(kind === "video" ? "video" : "channel");
const validVideo = /^[A-Za-z0-9_-]{11}$/.test(id || "");
const selectedId = id || "unknown";
const key = `tuberate-preview-rating:${kind}:${selectedId}`;
const title = document.querySelector("#detail-title");
const thumbnail = document.querySelector("#detail-thumb");
const watch = document.querySelector("#watch-link");
const slider = document.querySelector("#score-slider");
const number = document.querySelector("#score-number");
const valueLabel = document.querySelector("#score-value");
const submit = document.querySelector("#submit-score");
const message = document.querySelector("#score-message");
const notice = document.querySelector("#notice");
let score = 0;

if (kind === "video" && validVideo) { title.textContent = "Video rating"; thumbnail.src = `https://i.ytimg.com/vi/${id}/hqdefault.jpg`; watch.href = `https://www.youtube.com/watch?v=${id}`; }
else if (kind === "channel" && id) { title.textContent = id.startsWith("@") ? id : `Channel ${id}`; }
else { notice.textContent = `No ${kind} was selected. Paste a YouTube link on the homepage.`; notice.hidden = false; }

function renderScore() { const shown = score ? score.toFixed(1).replace(".", ",") : "—"; valueLabel.innerHTML = `${shown}<small>/ 10</small>`; if (score) submit.disabled = false; }
function setScore(next) { score = Math.min(10, Math.max(1, Math.round(Number(next) * 10) / 10)); slider.value = score; number.value = score.toFixed(1).replace(".", ","); renderScore(); message.hidden = true; }
slider.addEventListener("input", () => setScore(slider.value));
number.addEventListener("input", () => { const raw = number.value; const parsed = Number(raw.replace(",", ".")); if (!Number.isNaN(parsed) && parsed >= 1 && parsed <= 10) { score = Math.round(parsed * 10) / 10; slider.value = score; renderScore(); } message.hidden = true; });
number.addEventListener("blur", () => { if (score) number.value = score.toFixed(1).replace(".", ","); });
submit.addEventListener("click", () => { if (!score) return; localStorage.setItem(key, String(score)); message.textContent = `Saved in this browser: ${score.toFixed(1).replace(".", ",")}/10.`; message.hidden = false; submit.disabled = true; });
const saved = localStorage.getItem(key); if (saved) { setScore(saved); message.textContent = "You already rated this page in this browser."; message.hidden = false; submit.disabled = true; }
document.querySelector("#login-button").addEventListener("click", () => { notice.textContent = "Log in becomes available when the Supabase connection is configured."; notice.hidden = false; });
