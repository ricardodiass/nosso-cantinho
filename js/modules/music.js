import { $, createElement } from "../utils/helpers.js";

export function initMusic(data) {
  const card = $("#music-card");
  const frame = $("#music-video");
  const title = $("#song-title");
  const artist = $("#song-artist");
  const link = $("#music-youtube-link");

  if (!card || !frame || !title || !artist || !link) return;

  const music = data.music || {};

  title.textContent = music.title || "Nossa música";
  artist.textContent = music.artist || "";

  const videoId = music.youtubeVideoId || "";

  if (!/^[A-Za-z0-9_-]{11}$/.test(videoId)) {
    card.classList.add("music-card--unavailable");
    link.hidden = true;
    return;
  }

  const label = `${music.title || "Nossa música"} — ${music.artist || ""}`;
  frame.title = label;
  link.href = `https://www.youtube.com/watch?v=${videoId}`;

  // O vídeo só é carregado quando a pessoa toca na capa.
  const cover = createElement("button", "music-cover");
  cover.type = "button";
  cover.setAttribute("aria-label", `Reproduzir: ${label}`);
  cover.style.backgroundImage = `url("https://i.ytimg.com/vi/${videoId}/hqdefault.jpg")`;
  cover.append(createElement("span", "music-cover__play", "▶"));
  cover.firstChild.setAttribute("aria-hidden", "true");
  cover.addEventListener("click", () => {
    frame.src = `https://www.youtube-nocookie.com/embed/${videoId}?rel=0&playsinline=1&autoplay=1`;
    cover.remove();
  }, { once: true });
  frame.parentElement.append(cover);
}
