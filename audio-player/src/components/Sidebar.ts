import { el } from "redom";
import { navigateTo } from "../router/router.ts";
import type { AppState } from "../types/index.ts";
import { iconLogo, iconNote } from "./icons.ts";

export class Sidebar {
  el: HTMLElement;
  private favoritesLink: HTMLAnchorElement;
  private tracksLink: HTMLAnchorElement;

  constructor() {
    this.favoritesLink = el("a.sidebar__link", {
      href: "#/favorites",
      onclick: (event: Event) => {
        event.preventDefault();
        navigateTo("favorites");
      },
    }, iconNote({ className: "sidebar__link-icon" }), "Избранное") as HTMLAnchorElement;

    this.tracksLink = el("a.sidebar__link", {
      href: "#/tracks",
      onclick: (event: Event) => {
        event.preventDefault();
        navigateTo("tracks");
      },
    }, iconNote({ className: "sidebar__link-icon" }), "Аудиокомпозиции") as HTMLAnchorElement;

    this.el = el(
      "aside.sidebar",
      el("div.sidebar__brand", iconLogo(), el("span.sidebar__title", "VibeCast Studio")),
      el(
        "nav.sidebar__nav",
        el("ul.sidebar__list", el("li.sidebar__item", this.favoritesLink), el("li.sidebar__item", this.tracksLink))
      )
    );
  }

  update(state: AppState): void {
    this.favoritesLink.classList.toggle(
      "sidebar__link--active",
      state.currentRoute === "favorites"
    );
    this.tracksLink.classList.toggle(
      "sidebar__link--active",
      state.currentRoute === "tracks"
    );
  }
}
