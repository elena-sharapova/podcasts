import { el } from "redom";
import { navigateTo } from "../router/router.ts";
import { store } from "../state/store.ts";
import type { AppState } from "../types/index.ts";
import { iconLogo } from "../components/icons.ts";

type AuthMode = "login" | "register";

export class AuthPage {
  el: HTMLElement;
  private mode: AuthMode;
  private title: HTMLElement;
  private subtitle: HTMLElement;
  private error: HTMLElement;
  private submitButton: HTMLButtonElement;
  private switchText: HTMLElement;
  private switchButton: HTMLButtonElement;
  private usernameInput: HTMLInputElement;
  private passwordInput: HTMLInputElement;

  constructor(mode: AuthMode) {
    this.mode = mode;

    this.title = el("h1.auth__title", mode === "login" ? "Вход" : "Регистрация");
    this.subtitle = el(
      "p.auth__subtitle",
      mode === "login"
        ? "Войдите, чтобы слушать музыку и сохранять избранное"
        : "Создайте аккаунт для доступа к аудиоплееру"
    );
    this.error = el("p.auth__error");

    this.usernameInput = el("input.auth__input", {
      type: "text",
      name: "username",
      placeholder: "Имя пользователя",
      required: true,
      autocomplete: "username",
    }) as HTMLInputElement;

    this.passwordInput = el("input.auth__input", {
      type: "password",
      name: "password",
      placeholder: "Пароль",
      required: true,
      autocomplete: mode === "login" ? "current-password" : "new-password",
    }) as HTMLInputElement;

    this.submitButton = el(
      "button.auth__submit",
      {
        type: "submit",
        onclick: (event: Event) => {
          event.preventDefault();
          void this.handleSubmit();
        },
      },
      mode === "login" ? "Войти" : "Зарегистрироваться"
    ) as HTMLButtonElement;

    this.switchText = el("span.auth__switch-text", "");
    this.switchButton = el(
      "button.auth__switch",
      {
        type: "button",
        onclick: () => navigateTo(mode === "login" ? "register" : "login"),
      },
      ""
    ) as HTMLButtonElement;

    this.el = el(
      "section.auth",
      el(
        "div.auth__card",
        el("div.auth__brand", iconLogo(), el("span", "VibeCast Studio")),
        this.title,
        this.subtitle,
        this.error,
        el(
          "form.auth__form",
          el("label.auth__field", "Логин", this.usernameInput),
          el("label.auth__field", "Пароль", this.passwordInput),
          this.submitButton
        ),
        el("div.auth__footer", this.switchText, this.switchButton)
      )
    );
  }

  private async handleSubmit(): Promise<void> {
    const username = this.usernameInput.value.trim();
    const password = this.passwordInput.value;

    if (!username || !password) {
      return;
    }

    if (this.mode === "login") {
      await store.login(username, password);
    } else {
      await store.register(username, password);
    }
  }

  update(state: AppState): void {
    this.error.textContent = state.error ?? "";
    this.error.style.display = state.error ? "block" : "none";
    this.submitButton.disabled = state.isLoading;
    this.submitButton.textContent = state.isLoading
      ? "Загрузка..."
      : this.mode === "login"
        ? "Войти"
        : "Зарегистрироваться";

    if (this.mode === "login") {
      this.switchText.textContent = "Нет аккаунта?";
      this.switchButton.textContent = "Зарегистрироваться";
    } else {
      this.switchText.textContent = "Уже есть аккаунт?";
      this.switchButton.textContent = "Войти";
    }
  }
}
