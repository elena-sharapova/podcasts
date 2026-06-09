import { api } from "../api/client.ts";
import { AudioService } from "../services/audio.ts";
import type {
  AppState,
  PlayerState,
  RouteName,
  StateListener,
  Track,
} from "../types/index.ts";

const TOKEN_KEY = "vibecast_token";
const USER_KEY = "vibecast_user";
const DESKTOP_PAGE_SIZE = 8;
const MOBILE_PAGE_SIZE = 6;

const createInitialPlayer = (): PlayerState => ({
  currentTrack: null,
  isPlaying: false,
  currentTime: 0,
  duration: 0,
  volume: 0.7,
  shuffle: false,
  repeat: "off",
});

const createInitialState = (): AppState => ({
  user: null,
  token: null,
  tracks: [],
  favorites: [],
  favoriteIds: new Set(),
  searchQuery: "",
  currentRoute: "login",
  player: createInitialPlayer(),
  tracksPage: 1,
  mobileVisibleCount: MOBILE_PAGE_SIZE,
  selectedTrack: null,
  isLoading: false,
  error: null,
});

class Store {
  private state: AppState = createInitialState();
  private listeners: StateListener[] = [];
  private audio: AudioService;

  constructor() {
    this.audio = new AudioService({
      onTimeUpdate: (currentTime, duration) => {
        this.patchPlayer({ currentTime, duration });
      },
      onEnded: () => {
        void this.handleTrackEnded();
      },
      onPlayStateChange: (isPlaying) => {
        this.patchPlayer({ isPlaying });
      },
    });

    this.restoreSession();
  }

  subscribe(listener: StateListener): () => void {
    this.listeners.push(listener);
    listener(this.state);
    return () => {
      this.listeners = this.listeners.filter((item) => item !== listener);
    };
  }

  getState(): AppState {
    return this.state;
  }

  private emit(): void {
    this.listeners.forEach((listener) => listener(this.state));
  }

  private setState(partial: Partial<AppState>): void {
    this.state = { ...this.state, ...partial };
    this.emit();
  }

  private patchPlayer(partial: Partial<PlayerState>): void {
    this.state = {
      ...this.state,
      player: { ...this.state.player, ...partial },
    };
    this.emit();
  }

  private restoreSession(): void {
    const token = localStorage.getItem(TOKEN_KEY);
    const username = localStorage.getItem(USER_KEY);

    if (token && username) {
      this.setState({
        token,
        user: { username },
        currentRoute: "tracks",
      });
      void this.bootstrapData();
    }
  }

  private persistSession(token: string, username: string): void {
    localStorage.setItem(TOKEN_KEY, token);
    localStorage.setItem(USER_KEY, username);
  }

  private clearSession(): void {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
  }

  private getActivePlaylist(): Track[] {
    if (this.state.currentRoute === "favorites") {
      return this.filterTracks(this.state.favorites);
    }
    return this.filterTracks(this.state.tracks);
  }

  filterTracks(tracks: Track[]): Track[] {
    const query = this.state.searchQuery.trim().toLowerCase();
    if (!query) {
      return tracks;
    }

    return tracks.filter(
      (track) =>
        track.title.toLowerCase().includes(query) ||
        track.artist.toLowerCase().includes(query)
    );
  }

  getPaginatedTracks(tracks: Track[]): Track[] {
    const filtered = this.filterTracks(tracks);

    if (window.matchMedia("(max-width: 768px)").matches) {
      return filtered.slice(0, this.state.mobileVisibleCount);
    }

    const start = (this.state.tracksPage - 1) * DESKTOP_PAGE_SIZE;
    return filtered.slice(start, start + DESKTOP_PAGE_SIZE);
  }

  getTotalPages(tracks: Track[]): number {
    const filtered = this.filterTracks(tracks);
    return Math.max(1, Math.ceil(filtered.length / DESKTOP_PAGE_SIZE));
  }

  async bootstrapData(): Promise<void> {
    const needsTracks = this.state.tracks.length === 0;
    const needsFavorites = Boolean(this.state.token) && this.state.favorites.length === 0;

    if (!needsTracks && !needsFavorites) {
      return;
    }

    this.setState({ isLoading: true, error: null });

    try {
      const [tracks, favorites] = await Promise.all([
        needsTracks ? api.getTracks() : Promise.resolve(this.state.tracks),
        needsFavorites && this.state.token
          ? api.getFavorites(this.state.token)
          : Promise.resolve(this.state.favorites),
      ]);

      this.setState({
        tracks,
        favorites,
        favoriteIds: new Set(favorites.map((track) => track.id)),
        isLoading: false,
      });
    } catch (error) {
      this.setState({
        isLoading: false,
        error: error instanceof Error ? error.message : "Ошибка загрузки данных",
      });
    }
  }

  navigate(route: RouteName): void {
    if (
      !this.state.token &&
      route !== "login" &&
      route !== "register"
    ) {
      this.setState({ currentRoute: "login" });
      return;
    }

    this.setState({
      currentRoute: route,
      tracksPage: 1,
      mobileVisibleCount: MOBILE_PAGE_SIZE,
      selectedTrack: null,
      error: null,
    });

    if (route === "tracks" || route === "favorites") {
      void this.bootstrapData();
    }
  }

  setSearchQuery(query: string): void {
    this.setState({
      searchQuery: query,
      tracksPage: 1,
      mobileVisibleCount: MOBILE_PAGE_SIZE,
    });
  }

  setTracksPage(page: number): void {
    this.setState({ tracksPage: page });
  }

  loadMoreMobile(): void {
    this.setState({
      mobileVisibleCount: this.state.mobileVisibleCount + MOBILE_PAGE_SIZE,
    });
  }

  async register(username: string, password: string): Promise<void> {
    this.setState({ isLoading: true, error: null });

    try {
      await api.register(username, password);
      await this.login(username, password);
    } catch (error) {
      this.setState({
        isLoading: false,
        error: error instanceof Error ? error.message : "Ошибка регистрации",
      });
    }
  }

  async login(username: string, password: string): Promise<void> {
    this.setState({ isLoading: true, error: null });

    try {
      const response = await api.login(username, password);
      if (!response.token) {
        throw new Error("Токен не получен");
      }

      this.persistSession(response.token, username);
      this.setState({
        token: response.token,
        user: { username },
        currentRoute: "tracks",
        isLoading: false,
      });
      await this.bootstrapData();
    } catch (error) {
      this.setState({
        isLoading: false,
        error: error instanceof Error ? error.message : "Ошибка авторизации",
      });
    }
  }

  logout(): void {
    this.audio.pause();
    this.clearSession();
    this.setState({
      ...createInitialState(),
      currentRoute: "login",
    });
  }

  async toggleFavorite(trackId: number): Promise<void> {
    const { token, favoriteIds } = this.state;
    if (!token) {
      return;
    }

    const isFavorite = favoriteIds.has(trackId);

    try {
      if (isFavorite) {
        await api.removeFavorite(token, trackId);
      } else {
        await api.addFavorite(token, trackId);
      }

      const favorites = await api.getFavorites(token);
      this.setState({
        favorites,
        favoriteIds: new Set(favorites.map((track) => track.id)),
      });
    } catch (error) {
      this.setState({
        error:
          error instanceof Error
            ? error.message
            : "Не удалось обновить избранное",
      });
    }
  }

  selectTrack(track: Track | null): void {
    this.setState({ selectedTrack: track });
  }

  async playTrack(track: Track): Promise<void> {
    const isSameTrack = this.state.player.currentTrack?.id === track.id;

    if (isSameTrack) {
      this.audio.togglePlay();
      return;
    }

    this.audio.loadTrack(track);
    this.patchPlayer({
      currentTrack: track,
      currentTime: 0,
      duration: track.duration * 60,
      isPlaying: true,
    });

    try {
      await this.audio.play();
    } catch {
      this.patchPlayer({ isPlaying: false });
    }
  }

  togglePlay(): void {
    if (!this.state.player.currentTrack) {
      const playlist = this.getActivePlaylist();
      const first = playlist[0];
      if (first) {
        void this.playTrack(first);
      }
      return;
    }

    this.audio.togglePlay();
  }

  playNext(): void {
    const { currentTrack } = this.state.player;
    if (!currentTrack) {
      return;
    }

    const playlist = this.getActivePlaylist();
    const next = this.audio.getNextTrack(
      playlist,
      currentTrack,
      this.state.player.shuffle
    );

    if (next) {
      void this.playTrack(next);
    }
  }

  playPrevious(): void {
    const { currentTrack, currentTime } = this.state.player;
    if (!currentTrack) {
      return;
    }

    if (currentTime > 3) {
      this.audio.seekTo(0);
      return;
    }

    const playlist = this.getActivePlaylist();
    const previous = this.audio.getPreviousTrack(playlist, currentTrack);
    if (previous) {
      void this.playTrack(previous);
    }
  }

  seekBy(delta: number): void {
    this.audio.seekBy(delta);
  }

  seekToPercent(percent: number): void {
    this.audio.seekByPercent(percent);
  }

  setVolume(volume: number): void {
    this.audio.setVolume(volume);
    this.patchPlayer({ volume });
  }

  toggleShuffle(): void {
    this.patchPlayer({ shuffle: !this.state.player.shuffle });
  }

  cycleRepeat(): void {
    const order = ["off", "all", "one"] as const;
    const currentIndex = order.indexOf(this.state.player.repeat);
    const next = order[(currentIndex + 1) % order.length] ?? "off";
    this.patchPlayer({ repeat: next });
  }

  private async handleTrackEnded(): Promise<void> {
    const { currentTrack, shuffle, repeat } = this.state.player;
    if (!currentTrack) {
      return;
    }

    const playlist = this.getActivePlaylist();
    const next = this.audio.resolveEndedTrack(
      playlist,
      currentTrack,
      shuffle,
      repeat
    );

    if (!next) {
      this.patchPlayer({ isPlaying: false, currentTime: 0 });
      return;
    }

    if (repeat === "one") {
      this.audio.seekTo(0);
      await this.audio.play();
      return;
    }

    await this.playTrack(next);
  }

  handleKeyboard(event: KeyboardEvent): void {
    if (
      event.target instanceof HTMLInputElement ||
      event.target instanceof HTMLTextAreaElement
    ) {
      return;
    }

    if (event.code === "Space") {
      event.preventDefault();
      this.togglePlay();
    }

    if (event.code === "ArrowRight") {
      event.preventDefault();
      this.seekBy(10);
    }

    if (event.code === "ArrowLeft") {
      event.preventDefault();
      this.seekBy(-10);
    }
  }
}

export const store = new Store();
export const DESKTOP_TRACKS_PER_PAGE = DESKTOP_PAGE_SIZE;
