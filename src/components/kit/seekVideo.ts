export function loadedTime(video: HTMLVideoElement, time: number): number {
  const duration = video.duration;
  if (!Number.isFinite(duration) || duration <= 0) return 0;
  const target = Math.min(duration, Math.max(0, time));
  const { buffered } = video;
  if (!buffered || buffered.length === 0) return target;

  for (let i = 0; i < buffered.length; i += 1) {
    if (target >= buffered.start(i) && target <= buffered.end(i)) {
      return target;
    }
  }

  let closest = target;
  let bestDistance = Infinity;
  for (let i = 0; i < buffered.length; i += 1) {
    const start = buffered.start(i);
    const end = buffered.end(i);
    const candidate = target < start ? start : end;
    const distance = Math.abs(target - candidate);
    if (distance < bestDistance) {
      bestDistance = distance;
      closest = candidate;
    }
  }
  return Math.min(duration, Math.max(0, closest));
}
