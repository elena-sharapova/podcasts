import { el } from "redom";
import { store } from "../state/store.ts";

export class Pagination {
  el: HTMLElement;
  private buttonsContainer: HTMLElement;

  constructor() {
    this.buttonsContainer = el("div.pagination__buttons");
    this.el = el(
      "nav.pagination",
      { "aria-label": "Навигация по страницам" },
      el("button.pagination__arrow", {
        type: "button",
        "aria-label": "Предыдущая страница",
        onclick: () => {
          const state = store.getState();
          if (state.tracksPage > 1) {
            store.setTracksPage(state.tracksPage - 1);
          }
        },
      }, "‹"),
      this.buttonsContainer,
      el("button.pagination__arrow", {
        type: "button",
        "aria-label": "Следующая страница",
        onclick: () => {
          const state = store.getState();
          store.setTracksPage(state.tracksPage + 1);
        },
      }, "›")
    );
  }

  update(currentPage: number, totalPages: number): void {
    this.el.style.display = totalPages <= 1 ? "none" : "flex";

    while (this.buttonsContainer.firstChild) {
      this.buttonsContainer.removeChild(this.buttonsContainer.firstChild);
    }

    for (let page = 1; page <= totalPages; page += 1) {
      const button = el(
        "button.pagination__page",
        {
          type: "button",
          class: page === currentPage ? "pagination__page pagination__page--active" : "pagination__page",
          onclick: () => store.setTracksPage(page),
        },
        String(page)
      );
      this.buttonsContainer.appendChild(button);
    }
  }
}
