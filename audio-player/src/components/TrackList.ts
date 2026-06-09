import { el, list, type List, type RedomComponentConstructor } from "redom";
import { store } from "../state/store.ts";
import type { AppState } from "../types/index.ts";
import { iconCalendar, iconClock } from "./icons.ts";
import { Pagination } from "./Pagination.ts";
import { TrackRow, type TrackRowData } from "./TrackRow.ts";

export class TrackList {
  el: HTMLElement;
  private title: HTMLElement;
  private trackList: List;
  private pagination: Pagination;
  private sentinel: HTMLElement;
  private emptyMessage: HTMLElement;

  constructor() {
    this.title = el("h1.track-list__title", "Аудиофайлы и треки");
    this.emptyMessage = el("p.track-list__empty", "Треки не найдены");
    this.pagination = new Pagination();

    this.trackList = list(
      el("div.track-list__body"),
      TrackRow as unknown as RedomComponentConstructor,
      "id"
    );

    this.sentinel = el("div.track-list__sentinel");

    this.el = el(
      "section.track-list",
      this.title,
      el(
        "div.track-list__table",
        el(
          "div.track-list__head",
          el("span.track-list__head-cell.track-list__head-cell--index", "№"),
          el("span.track-list__head-cell.track-list__head-cell--title", "НАЗВАНИЕ"),
          el("span.track-list__head-cell.track-list__head-cell--album", "АЛЬБОМ"),
          el("span.track-list__head-cell.track-list__head-cell--date", iconCalendar()),
          el("span.track-list__head-cell.track-list__head-cell--favorite"),
          el("span.track-list__head-cell.track-list__head-cell--duration", iconClock()),
          el("span.track-list__head-cell.track-list__head-cell--actions")
        ),
        this.trackList.el,
        this.emptyMessage,
        this.sentinel
      ),
      this.pagination.el
    );

    this.setupObserver();
  }

  private setupObserver(): void {
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry?.isIntersecting) {
          return;
        }

        if (!window.matchMedia("(max-width: 768px)").matches) {
          return;
        }

        store.loadMoreMobile();
      },
      { rootMargin: "120px" }
    );

    observer.observe(this.sentinel);
  }

  update(state: AppState): void {
    const sourceTracks =
      state.currentRoute === "favorites" ? state.favorites : state.tracks;

    this.title.textContent =
      state.currentRoute === "favorites"
        ? "Избранные композиции"
        : "Аудиофайлы и треки";

    const paginated = store.getPaginatedTracks(sourceTracks);
    const filtered = store.filterTracks(sourceTracks);

    this.emptyMessage.style.display = filtered.length === 0 ? "block" : "none";

    const rows: TrackRowData[] = paginated.map((track, index) => {
      const absoluteIndex =
        window.matchMedia("(max-width: 768px)").matches
          ? index + 1
          : (state.tracksPage - 1) * 8 + index + 1;

      return { id: track.id, track, index: absoluteIndex };
    });

    this.trackList.update(rows);

    this.pagination.update(state.tracksPage, store.getTotalPages(sourceTracks));
    this.sentinel.style.display =
      window.matchMedia("(max-width: 768px)").matches &&
      paginated.length < filtered.length
        ? "block"
        : "none";
  }
}
