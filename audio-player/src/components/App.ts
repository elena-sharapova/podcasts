import { el } from "redom";
import { navigateTo } from "../router/router.ts";
import type { AppState } from "../types/index.ts";
import { Header } from "./Header.ts";
import { PlayerBar } from "./PlayerBar.ts";
import { Sidebar } from "./Sidebar.ts";
import { TrackList } from "./TrackList.ts";
import { TrackModal } from "./TrackModal.ts";
import { AuthPage } from "../pages/AuthPage.ts";
import { ProfilePage } from "../pages/ProfilePage.ts";

export class App {
  el: HTMLElement;
  private sidebar: Sidebar;
  private header: Header;
  private trackList: TrackList;
  private profilePage: ProfilePage;
  private loginPage: AuthPage;
  private registerPage: AuthPage;
  private playerBar: PlayerBar;
  private trackModal: TrackModal;
  private mainContent: HTMLElement;
  private loader: HTMLElement;
  private isAuthenticated = false;

  constructor() {
    this.sidebar = new Sidebar();
    this.header = new Header();
    this.trackList = new TrackList();
    this.profilePage = new ProfilePage();
    this.loginPage = new AuthPage("login");
    this.registerPage = new AuthPage("register");
    this.playerBar = new PlayerBar();
    this.trackModal = new TrackModal();
    this.loader = el("p.app__loader", "Загрузка...");
    this.mainContent = el("div.app__page");

    this.el = el(
      "div.app",
      el(
        "div.app__shell",
        this.sidebar.el,
        el(
          "div.app__main",
          this.header.el,
          el("main.app__content", this.loader, this.mainContent)
        )
      ),
      this.playerBar.el,
      this.trackModal.el
    );
  }

  update(state: AppState): void {
    const authenticated = Boolean(state.token);
    const route = state.currentRoute;

    if (authenticated !== this.isAuthenticated) {
      this.isAuthenticated = authenticated;
      this.el.classList.toggle("app--guest", !authenticated);
    }

    if (!authenticated) {
      this.mainContent.innerHTML = "";
      if (route === "register") {
        this.mainContent.appendChild(this.registerPage.el);
        this.registerPage.update(state);
      } else {
        this.mainContent.appendChild(this.loginPage.el);
        this.loginPage.update(state);
      }
      this.playerBar.el.style.display = "none";
      return;
    }

    this.playerBar.el.style.display = "";
    this.sidebar.update(state);
    this.header.update(state);
    this.playerBar.update(state);
    this.trackModal.update(state);

    this.loader.style.display = state.isLoading ? "block" : "none";

    if (route === "profile") {
      this.mainContent.innerHTML = "";
      this.mainContent.appendChild(this.profilePage.el);
      this.profilePage.update(state);
      return;
    }

    if (route === "tracks" || route === "favorites") {
      if (!this.mainContent.contains(this.trackList.el)) {
        this.mainContent.innerHTML = "";
        this.mainContent.appendChild(this.trackList.el);
      }
      this.trackList.update(state);
      return;
    }

    navigateTo("tracks");
  }
}
