import { mount } from "redom";
import { App } from "./components/App.ts";
import { navigateTo, subscribeToRoute } from "./router/router.ts";
import { store } from "./state/store.ts";
import "./styles/main.css";

const appRoot = document.getElementById("app");

if (!appRoot) {
  throw new Error("Корневой элемент #app не найден");
}

const app = new App();
mount(appRoot, app);

store.subscribe((state) => {
  app.update(state);
});

subscribeToRoute((route) => {
  store.navigate(route);
});

document.addEventListener("keydown", (event) => {
  store.handleKeyboard(event);
});

if (!window.location.hash) {
  const state = store.getState();
  navigateTo(state.token ? "tracks" : "login");
}
