export const loadedTime = (video: HTMLVideoElement, time: number) => {
  if (video.networkState !== HTMLMediaElement.NETWORK_LOADING) return time;
  const now = video.currentTime;
  for (let i = 0; i < video.buffered.length; i++) {
    if (video.buffered.start(i) <= now + 0.05 && video.buffered.end(i) >= now) return Math.min(time, Math.max(now, video.buffered.end(i) - 0.1));
  }
  return Math.min(time, now);
};

const wanted = new WeakMap<HTMLVideoElement, number>();

const follow = (video: HTMLVideoElement) => {
  const time = wanted.get(video);
  if (time === undefined || video.seeking) return;
  const next = loadedTime(video, time);
  if (Math.abs(video.currentTime - next) > 0.01) video.currentTime = next;
};

export const seekVideo = (video: HTMLVideoElement, time: number) => {
  if (!wanted.has(video)) ["progress", "suspend", "seeked"].forEach((type) => video.addEventListener(type, () => follow(video)));
  wanted.set(video, time);
  follow(video);
};
