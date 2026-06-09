const SAMPLE_TRACKS_COUNT = 16;

export const getTrackAudioUrl = (trackId: number): string => {
  const index = ((trackId - 1) % SAMPLE_TRACKS_COUNT) + 1;
  return `https://www.soundhelix.com/examples/mp3/SoundHelix-Song-${index}.mp3`;
};
