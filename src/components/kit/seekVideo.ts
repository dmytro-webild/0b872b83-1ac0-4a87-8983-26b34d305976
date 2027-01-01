export function loadedTime(video: HTMLVideoElement, target: number): number {
  const duration = Number.isFinite(video.duration) && video.duration > 0 ? video.duration : 0;
  if (duration === 0) return 0;

  const safeEnd = Math.max(0, duration - 0.001);
  const clamped = Math.max(0, Math.min(safeEnd, Number.isFinite(target) ? target : 0));

  const buffered = video.buffered;
  for (let i = 0; i < buffered.length; i += 1) {
    if (clamped >= buffered.start(i) && clamped <= buffered.end(i)) {
      return clamped;
    }
  }

  const seekable = video.seekable;
  if (seekable.length === 0) return clamped;

  let nearest = clamped;
  let bestDist = Infinity;
  for (let i = 0; i < seekable.length; i += 1) {
    const start = seekable.start(i);
    const end = Math.min(seekable.end(i), safeEnd);
    if (clamped >= start && clamped <= end) return clamped;

    const distStart = Math.abs(clamped - start);
    if (distStart < bestDist) {
      bestDist = distStart;
      nearest = start;
    }

    const distEnd = Math.abs(clamped - end);
    if (distEnd < bestDist) {
      bestDist = distEnd;
      nearest = end;
    }
  }

  return nearest;
}
