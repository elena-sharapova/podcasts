import { el, type RedomComponent } from "redom";
import { store } from "../state/store.ts";
import type { Track } from "../types/index.ts";
import {
  formatDuration,
  getAlbumName,
  getCoverGradient,
  getRelativeDate,
} from "../utils/format.ts";
import { iconCalendar, iconClock, iconHeart, iconMore } from "./icons.ts";

export interface TrackRowData {
  id: number;
  track: Track;
  index: number;
}

export class TrackRow implements RedomComponent {
  el: HTMLElement;
  private favoriteButton: HTMLButtonElement;
  private heartIcon: SVGElement;

  constructor(_initData: unknown, data: TrackRowData) {
    this.heartIcon = iconHeart({ className: "track-row__heart-icon" });
    this.favoriteButton = el(
      "button.track-row__favorite",
      {
        type: "button",
        "aria-label": "Добавить в избранное",
        onclick: (event: Event) => {
          event.stopPropagation();
          void store.toggleFavorite(data.track.id);
        },
      },
      this.heartIcon
    ) as HTMLButtonElement;

    const cover = el("div.track-row__cover", {
      style: { background: getCoverGradient(data.track.id) },
    });

    this.el = el(
      "article.track-row",
      {
        onclick: () => {
          void store.playTrack(data.track);
        },
      },
      el("div.track-row__cell.track-row__cell--index", String(data.index)),
      el(
        "div.track-row__cell.track-row__cell--title",
        cover,
        el(
          "div.track-row__info",
          el("h3.track-row__name", data.track.title),
          el("p.track-row__artist", data.track.artist)
        )
      ),
      el("div.track-row__cell.track-row__cell--album", getAlbumName(data.track)),
      el(
        "div.track-row__cell.track-row__cell--date",
        iconCalendar({ className: "track-row__meta-icon" }),
        el("span.track-row__date", getRelativeDate(data.track.id))
      ),
      el("div.track-row__cell.track-row__cell--favorite", this.favoriteButton),
      el(
        "div.track-row__cell.track-row__cell--duration",
        iconClock({ className: "track-row__meta-icon" }),
        el("span.track-row__duration", formatDuration(data.track.duration))
      ),
      el(
        "div.track-row__cell.track-row__cell--actions",
        el(
          "button.track-row__more",
          {
            type: "button",
            "aria-label": "Подробнее о треке",
            onclick: (event: Event) => {
              event.stopPropagation();
              store.selectTrack(data.track);
            },
          },
          iconMore({ className: "track-row__more-icon" })
        )
      )
    );

    this.update(data);
  }

  update(data: TrackRowData): void {
    const state = store.getState();
    const { track, index } = data;
    const isFavorite = state.favoriteIds.has(track.id);
    const isPlaying = state.player.currentTrack?.id === track.id;

    const indexCell = this.el.querySelector(".track-row__cell--index");
    if (indexCell) {
      indexCell.textContent = String(index);
    }

    const name = this.el.querySelector(".track-row__name");
    if (name) {
      name.textContent = track.title;
    }

    const artist = this.el.querySelector(".track-row__artist");
    if (artist) {
      artist.textContent = track.artist;
    }

    const album = this.el.querySelector(".track-row__cell--album");
    if (album) {
      album.textContent = getAlbumName(track);
    }

    const date = this.el.querySelector(".track-row__date");
    if (date) {
      date.textContent = getRelativeDate(track.id);
    }

    const duration = this.el.querySelector(".track-row__duration");
    if (duration) {
      duration.textContent = formatDuration(track.duration);
    }

    const cover = this.el.querySelector(".track-row__cover") as HTMLElement | null;
    if (cover) {
      cover.style.background = getCoverGradient(track.id);
    }

    this.heartIcon.classList.toggle("track-row__heart-icon--active", isFavorite);
    this.favoriteButton.setAttribute(
      "aria-label",
      isFavorite ? "Убрать из избранного" : "Добавить в избранное"
    );

    this.el.classList.toggle("track-row--playing", isPlaying);
  }
}
