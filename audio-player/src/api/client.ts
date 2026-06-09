import type {
  AuthResponse,
  MessageResponse,
  Track,
} from "../types/index.ts";

const API_BASE = "/api";

interface RequestOptions {
  method?: string;
  body?: unknown;
  token?: string | null;
}

const request = async <T>(
  endpoint: string,
  options: RequestOptions = {}
): Promise<T> => {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };

  if (options.token) {
    headers.Authorization = `Bearer ${options.token}`;
  }

  const response = await fetch(`${API_BASE}${endpoint}`, {
    method: options.method ?? "GET",
    headers,
    body: options.body ? JSON.stringify(options.body) : undefined,
  });

  const data = (await response.json()) as T & { message?: string };

  if (!response.ok) {
    throw new Error(data.message ?? "Произошла ошибка запроса");
  }

  return data;
};

export const api = {
  register: (username: string, password: string): Promise<AuthResponse> =>
    request<AuthResponse>("/register", {
      method: "POST",
      body: { username, password },
    }),

  login: (username: string, password: string): Promise<AuthResponse> =>
    request<AuthResponse>("/login", {
      method: "POST",
      body: { username, password },
    }),

  getTracks: (): Promise<Track[]> => request<Track[]>("/tracks"),

  getFavorites: (token: string): Promise<Track[]> =>
    request<Track[]>("/favorites", { token }),

  addFavorite: (token: string, trackId: number): Promise<MessageResponse> =>
    request<MessageResponse>("/favorites", {
      method: "POST",
      token,
      body: { trackId },
    }),

  removeFavorite: (token: string, trackId: number): Promise<MessageResponse> =>
    request<MessageResponse>("/favorites", {
      method: "DELETE",
      token,
      body: { trackId },
    }),
};
