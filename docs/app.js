function parseTarget(value) {
  try {
    const url = new URL(value);
    if (!["youtube.com", "www.youtube.com", "m.youtube.com", "youtu.be"].includes(url.hostname)) return null;
    const video = url.hostname === "youtu.be" ? url.pathname.slice(1).split("/")[0] : url.searchParams.get("v") || url.pathname.match(/^\/(?:shorts|embed|live)\/([^/]+)/)?.[1];
    if (/^[A-Za-z0-9_-]{11}$/.test(video || "")) return { kind: "video", id: video };
    const channelId = url.pathname.match(/^\/channel\/(UC[\w-]{22})/)?.[1];
    const handle = url.pathname.match(/^\/@([\w.-]{3,30})/)?.[1] || url.pathname.match(/^\/user\/([\w.-]{1,100})/)?.[1];
    if (channelId) return { kind: "channel", id: channelId };
    if (handle) return { kind: "channel", id: `@${handle}` };
  } catch { return null; }
  return null;
}

function showNotice(message) { const notice = document.querySelector("#notice"); notice.textContent = message; notice.hidden = false; }
function openTarget(target) { window.location.href = target.kind === "video" ? `./review.html?video=${encodeURIComponent(target.id)}` : `./channel.html?channel=${encodeURIComponent(target.id)}`; }

document.querySelector("#lookup").addEventListener("submit", (event) => {
  event.preventDefault();
  const target = parseTarget(document.querySelector("#youtube-url").value);
  if (!target) return showNotice("Enter a valid YouTube video or channel link.");
  openTarget(target);
});
document.querySelectorAll("[data-demo]").forEach((card) => card.addEventListener("click", () => openTarget({ kind: "video", id: card.dataset.demo })));
document.querySelector("#login-button").addEventListener("click", () => showNotice("Log in becomes available when the Supabase connection is configured."));
