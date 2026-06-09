export const formatDuration = (minutes: number): string => {
  const totalSeconds = Math.round(minutes * 60);
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${mins}:${secs.toString().padStart(2, "0")}`;
};

export const formatSeconds = (seconds: number): string => {
  const safe = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${mins}:${secs.toString().padStart(2, "0")}`;
};

const DAY_MS = 86_400_000;

export const getRelativeDate = (trackId: number): string => {
  const daysAgo = (trackId % 14) + 1;
  const lastDigit = daysAgo % 10;
  const lastTwo = daysAgo % 100;

  if (lastTwo >= 11 && lastTwo <= 14) {
    return `${daysAgo} дней назад`;
  }
  if (lastDigit === 1) {
    return `${daysAgo} день назад`;
  }
  if (lastDigit >= 2 && lastDigit <= 4) {
    return `${daysAgo} дня назад`;
  }
  return `${daysAgo} дней назад`;
};

export const getAlbumName = (track: { artist: string; title: string }): string => {
  return track.artist.split(" ")[0] ?? track.title;
};

export const getCoverGradient = (id: number): string => {
  const hue = (id * 47) % 360;
  const hue2 = (hue + 40) % 360;
  return `linear-gradient(135deg, hsl(${hue}, 65%, 55%), hsl(${hue2}, 70%, 45%))`;
};

export const getAddedTimestamp = (trackId: number): number => {
  const daysAgo = (trackId % 14) + 1;
  return Date.now() - daysAgo * DAY_MS;
};
