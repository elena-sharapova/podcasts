export interface Track {
  id: number;
  title: string;
  artist: string;
  duration: number;
  size_mb: number;
  encoded_audio: string;
}

export interface User {
  username: string;
}

export interface AuthResponse {
  message: string;
  token?: string;
  user?: User;
}

export interface MessageResponse {
  message: string;
}

export type RouteName =
  | "tracks"
  | "favorites"
  | "profile"
  | "login"
  | "register";

export type RepeatMode = "off" | "all" | "one";

export interface PlayerState {
  currentTrack: Track | null;
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  volume: number;
  shuffle: boolean;
  repeat: RepeatMode;
}

export interface AppState {
  user: User | null;
  token: string | null;
  tracks: Track[];
  favorites: Track[];
  favoriteIds: Set<number>;
  searchQuery: string;
  currentRoute: RouteName;
  player: PlayerState;
  tracksPage: number;
  mobileVisibleCount: number;
  selectedTrack: Track | null;
  isLoading: boolean;
  error: string | null;
}

export type StateListener = (state: AppState) => void;
