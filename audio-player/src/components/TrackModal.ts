import { el } from "redom";
import { store } from "../state/store.ts";
import type { AppState } from "../types/index.ts";
import {
  formatDuration,
  getAlbumName,
  getCoverGradient,
  getRelativeDate,
} from "../utils/format.ts";

export class TrackModal {
  el: HTMLElement;
  private title: HTMLElement;
  private artist: HTMLElement;
  private album: HTMLElement;
  private duration: HTMLElement;
  private date: HTMLElement;
  private size: HTMLElement;
  private cover: HTMLElement;

  constructor() {
    this.cover = el("div.track-modal__cover");
    this.title = el("h2.track-modal__title", "");
    this.artist = el("p.track-modal__artist", "");
    this.album = el("dd.track-modal__value", "");
    this.duration = el("dd.track-modal__value", "");
    this.date = el("dd.track-modal__value", "");
    this.size = el("dd.track-modal__value", "");

    const closeButton = el(
      "button.track-modal__close",
      {
        type: "button",
        "aria-label": "Закрыть",
        onclick: () => store.selectTrack(null),
      },
      "×"
    );

    const playButton = el(
      "button.track-modal__play",
      {
        type: "button",
        onclick: () => {
          const track = store.getState().selectedTrack;
          if (track) {
            void store.playTrack(track);
          }
        },
      },
      "Слушать"
    );

    this.el = el(
      "div.track-modal",
      {
        onclick: (event: Event) => {
          if (event.target === this.el) {
            store.selectTrack(null);
          }
        },
      },
      el(
        "div.track-modal__dialog",
        { onclick: (event: Event) => event.stopPropagation() },
        closeButton,
        this.cover,
        this.title,
        this.artist,
        el(
          "dl.track-modal__details",
          el("dt.track-modal__label", "Альбом"),
          this.album,
          el("dt.track-modal__label", "Длительность"),
          this.duration,
          el("dt.track-modal__label", "Добавлен"),
          this.date,
          el("dt.track-modal__label", "Размер"),
          this.size
        ),
        playButton
      )
    );
  }

  update(state: AppState): void {
    const track = state.selectedTrack;
    const isOpen = Boolean(track);

    this.el.classList.toggle("track-modal--open", isOpen);
    this.el.setAttribute("aria-hidden", isOpen ? "false" : "true");

    if (!track) {
      return;
    }

    this.cover.style.background = getCoverGradient(track.id);
    this.title.textContent = track.title;
    this.artist.textContent = track.artist;
    this.album.textContent = getAlbumName(track);
    this.duration.textContent = formatDuration(track.duration);
    this.date.textContent = getRelativeDate(track.id);
    this.size.textContent = `${track.size_mb.toFixed(1)} МБ`;
  }
}
