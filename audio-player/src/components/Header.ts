import { el } from "redom";
import { navigateTo } from "../router/router.ts";
import { store } from "../state/store.ts";
import type { AppState } from "../types/index.ts";
import { iconChevron, iconSearch } from "./icons.ts";

export class Header {
  el: HTMLElement;
  private searchInput: HTMLInputElement;
  private username: HTMLElement;

  constructor() {
    this.searchInput = el("input.header__search-input", {
      type: "search",
      placeholder: "ЧТО БУДЕМ ИСКАТЬ?",
      oninput: (event: Event) => {
        const target = event.target as HTMLInputElement;
        store.setSearchQuery(target.value);
      },
    }) as HTMLInputElement;

    this.username = el("span.header__username", "username");

    const profileButton = el(
      "button.header__profile",
      {
        type: "button",
        onclick: () => navigateTo("profile"),
      },
      el("span.header__avatar", { "aria-hidden": "true" }),
      this.username,
      iconChevron({ className: "header__chevron" })
    );

    const mobileNav = el(
      "nav.header__mobile-nav",
      el(
        "a.header__mobile-link",
        {
          href: "#/tracks",
          onclick: (event: Event) => {
            event.preventDefault();
            navigateTo("tracks");
          },
        },
        "Треки"
      ),
      el(
        "a.header__mobile-link",
        {
          href: "#/favorites",
          onclick: (event: Event) => {
            event.preventDefault();
            navigateTo("favorites");
          },
        },
        "Избранное"
      )
    );

    this.el = el(
      "header.header",
      mobileNav,
      el(
        "div.header__search",
        iconSearch({ className: "header__search-icon" }),
        this.searchInput
      ),
      profileButton
    );
  }

  update(state: AppState): void {
    this.username.textContent = state.user?.username ?? "username";
    if (this.searchInput.value !== state.searchQuery) {
      this.searchInput.value = state.searchQuery;
    }

    const links = this.el.querySelectorAll(".header__mobile-link");
    links.forEach((link) => {
      const anchor = link as HTMLAnchorElement;
      const route = anchor.getAttribute("href")?.replace("#/", "");
      anchor.classList.toggle(
        "header__mobile-link--active",
        route === state.currentRoute
      );
    });
  }
}
