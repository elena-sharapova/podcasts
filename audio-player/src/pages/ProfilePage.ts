import { el } from "redom";
import { store } from "../state/store.ts";
import type { AppState } from "../types/index.ts";

export class ProfilePage {
  el: HTMLElement;
  private username: HTMLElement;
  private favoritesCount: HTMLElement;
  private tracksCount: HTMLElement;

  constructor() {
    this.username = el("h1.profile__name", "username");
    this.favoritesCount = el("dd.profile__value", "0");
    this.tracksCount = el("dd.profile__value", "0");

    this.el = el(
      "section.profile",
      el("h2.profile__title", "Профиль пользователя"),
      el(
        "div.profile__card",
        el("div.profile__avatar", { "aria-hidden": "true" }),
        el(
          "div.profile__info",
          this.username,
          el("p.profile__caption", "Слушатель VibeCast Studio"),
          el(
            "dl.profile__stats",
            el("dt.profile__label", "Избранных треков"),
            this.favoritesCount,
            el("dt.profile__label", "Доступно треков"),
            this.tracksCount
          ),
          el(
            "button.profile__logout",
            {
              type: "button",
              onclick: () => store.logout(),
            },
            "Выйти из аккаунта"
          )
        )
      )
    );
  }

  update(state: AppState): void {
    this.username.textContent = state.user?.username ?? "username";
    this.favoritesCount.textContent = String(state.favorites.length);
    this.tracksCount.textContent = String(state.tracks.length);
  }
}
