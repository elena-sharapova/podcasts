import { el } from "redom";
import { store } from "../state/store.ts";
import type { AppState } from "../types/index.ts";
import { formatDuration, formatSeconds, getCoverGradient } from "../utils/format.ts";
import {
  iconHeart,
  iconNext,
  iconPause,
  iconPlay,
  iconPrev,
  iconRepeat,
  iconShuffle,
  iconVolume,
} from "./icons.ts";

export class PlayerBar {
  el: HTMLElement;
  private cover: HTMLElement;
  private title: HTMLElement;
  private artist: HTMLElement;
  private currentTime: HTMLElement;
  private totalTime: HTMLElement;
  private progressFill: HTMLElement;
  private progressBar: HTMLElement;
  private playButton: HTMLButtonElement;
  private playIcon: Element;
  private pauseIcon: Element;
  private volumeInput: HTMLInputElement;
  private shuffleButton: HTMLButtonElement;
  private repeatButton: HTMLButtonElement;
  private favoriteButton: HTMLButtonElement;
  private heartIcon: SVGElement;

  constructor() {
    this.cover = el("div.player__cover");
    this.title = el("h3.player__title", "Выберите трек");
    this.artist = el("p.player__artist", "VibeCast Studio");
    this.heartIcon = iconHeart({ className: "player__heart-icon" });

    this.favoriteButton = el(
      "button.player__favorite",
      {
        type: "button",
        "aria-label": "Избранное",
        onclick: () => {
          const track = store.getState().player.currentTrack;
          if (track) {
            void store.toggleFavorite(track.id);
          }
        },
      },
      this.heartIcon
    ) as HTMLButtonElement;

    this.playIcon = iconPlay({ className: "player__play-icon-svg" });
    this.pauseIcon = iconPause({ className: "player__play-icon-svg" });

    this.playButton = el(
      "button.player__play",
      {
        type: "button",
        "aria-label": "Воспроизвести",
        onclick: () => store.togglePlay(),
      },
      this.playIcon,
      this.pauseIcon
    ) as HTMLButtonElement;

    this.progressFill = el("div.player__progress-fill");
    this.progressBar = el(
      "div.player__progress",
      {
        onclick: (event: MouseEvent) => {
          const rect = this.progressBar.getBoundingClientRect();
          const percent = (event.clientX - rect.left) / rect.width;
          store.seekToPercent(Math.max(0, Math.min(1, percent)));
        },
      },
      this.progressFill
    );

    this.currentTime = el("span.player__time", "0:00");
    this.totalTime = el("span.player__time", "0:00");

    this.shuffleButton = el(
      "button.player__control",
      {
        type: "button",
        "aria-label": "Случайный порядок",
        onclick: () => store.toggleShuffle(),
      },
      iconShuffle({ className: "player__control-icon" })
    ) as HTMLButtonElement;

    this.repeatButton = el(
      "button.player__control",
      {
        type: "button",
        "aria-label": "Повтор",
        onclick: () => store.cycleRepeat(),
      },
      iconRepeat({ className: "player__control-icon" })
    ) as HTMLButtonElement;

    (this.playIcon as HTMLElement).style.display = "";
    (this.pauseIcon as HTMLElement).style.display = "none";

    this.volumeInput = el("input.player__volume", {
      type: "range",
      min: "0",
      max: "100",
      value: "70",
      "aria-label": "Громкость",
      oninput: (event: Event) => {
        const target = event.target as HTMLInputElement;
        store.setVolume(Number(target.value) / 100);
      },
    }) as HTMLInputElement;

    this.el = el(
      "footer.player",
      el(
        "div.player__track",
        this.cover,
        el(
          "div.player__meta",
          el("div.player__meta-top", this.title, this.favoriteButton),
          this.artist
        )
      ),
      el(
        "div.player__controls",
        el(
          "div.player__buttons",
          this.shuffleButton,
          el(
            "button.player__control",
            {
              type: "button",
              "aria-label": "Предыдущий трек",
              onclick: () => store.playPrevious(),
            },
            iconPrev({ className: "player__control-icon" })
          ),
          this.playButton,
          el(
            "button.player__control",
            {
              type: "button",
              "aria-label": "Следующий трек",
              onclick: () => store.playNext(),
            },
            iconNext({ className: "player__control-icon" })
          ),
          this.repeatButton
        ),
        el(
          "div.player__timeline",
          this.currentTime,
          this.progressBar,
          this.totalTime
        )
      ),
      el(
        "div.player__volume-wrap",
        iconVolume({ className: "player__volume-icon" }),
        this.volumeInput
      )
    );
  }

  update(state: AppState): void {
    const { player } = state;
    const track = player.currentTrack;

    if (track) {
      this.cover.style.background = getCoverGradient(track.id);
      this.title.textContent = track.title;
      this.artist.textContent = track.artist;
      this.totalTime.textContent = formatDuration(track.duration);
    } else {
      this.cover.style.background = "linear-gradient(135deg, #d9d9d9, #bfbfbf)";
      this.title.textContent = "Выберите трек";
      this.artist.textContent = "VibeCast Studio";
      this.totalTime.textContent = "0:00";
    }

    this.currentTime.textContent = formatSeconds(player.currentTime);

    const duration = player.duration || (track ? track.duration * 60 : 0);
    const progress = duration > 0 ? (player.currentTime / duration) * 100 : 0;
    this.progressFill.style.width = `${Math.min(100, progress)}%`;

    (this.playIcon as HTMLElement).style.display = player.isPlaying ? "none" : "block";
    (this.pauseIcon as HTMLElement).style.display = player.isPlaying ? "block" : "none";

    this.playButton.setAttribute(
      "aria-label",
      player.isPlaying ? "Пауза" : "Воспроизвести"
    );

    this.shuffleButton.classList.toggle("player__control--active", player.shuffle);
    this.repeatButton.classList.toggle("player__control--active", player.repeat !== "off");
    this.repeatButton.setAttribute(
      "aria-label",
      player.repeat === "one" ? "Повтор одного трека" : "Повтор плейлиста"
    );

    const isFavorite = track ? state.favoriteIds.has(track.id) : false;
    this.heartIcon.classList.toggle("player__heart-icon--active", isFavorite);
    this.favoriteButton.style.visibility = track ? "visible" : "hidden";

    this.volumeInput.value = String(Math.round(player.volume * 100));
    const volumePercent = Math.round(player.volume * 100);
    this.volumeInput.style.background = `linear-gradient(to right, #ff4f01 0%, #ff4f01 ${volumePercent}%, #e0e0e0 ${volumePercent}%, #e0e0e0 100%)`;
  }
}
