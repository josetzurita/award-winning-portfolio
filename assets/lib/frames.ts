/**
 * An image sequence that can be scrubbed without stalls. Compressed frames are all kept
 * in memory; only those around the playhead are decoded, off the main thread.
 */
export class Frames {
  private files = new Map<number, Blob>();
  private decoded = new Map<number, ImageBitmap>();
  private pending = new Set<number>();
  private closed = false;

  constructor(
    private folder: string,
    private keep: number, // most decoded frames held at once
    private signal: AbortSignal,
  ) {}

  /** Downloads the listed frames, in order, a few at a time. */
  async download(numbers: number[], onProgress?: (done: number) => void) {
    let next = 0;
    let done = 0;
    const worker = async () => {
      while (next < numbers.length) {
        const n = numbers[next++];
        if (!this.files.has(n)) {
          const url = `${this.folder}/${String(n).padStart(4, "0")}.webp`;
          const res = await fetch(url, { signal: this.signal });
          if (!res.ok) throw new Error(`Request for ${url} failed: ${res.status}`);
          this.files.set(n, await res.blob());
        }
        onProgress?.(++done);
      }
    };
    await Promise.all(Array.from({ length: 8 }, worker));
  }

  /** Queues decoding around `at`, mostly ahead of the direction of travel. */
  prepare(at: number, direction: number) {
    const ahead = Math.floor(this.keep * 0.65);
    const behind = Math.floor(this.keep * 0.2);
    for (let step = 0; step <= ahead && this.pending.size < 6; step++) {
      this.decode(at + step * direction, at);
      if (step && step <= behind) this.decode(at - step * direction, at);
    }
  }

  private decode(n: number, at: number) {
    const file = this.files.get(n);
    if (!file || this.decoded.has(n) || this.pending.has(n) || this.pending.size >= 6) return;
    this.pending.add(n);
    createImageBitmap(file)
      .then((bitmap) => {
        if (this.closed) return bitmap.close();
        this.decoded.set(n, bitmap);
        this.trim(at);
      })
      .catch((err) => console.error(err))
      .finally(() => this.pending.delete(n));
  }

  private trim(at: number) {
    while (this.decoded.size > this.keep) {
      let far = at;
      for (const n of this.decoded.keys()) if (Math.abs(n - at) > Math.abs(far - at)) far = n;
      this.decoded.get(far)?.close();
      this.decoded.delete(far);
    }
  }

  /** The decoded frame closest to `at`. */
  nearest(at: number): [number, ImageBitmap] | null {
    let best: [number, ImageBitmap] | null = null;
    for (const entry of this.decoded) {
      if (!best || Math.abs(entry[0] - at) < Math.abs(best[0] - at)) best = entry;
    }
    return best;
  }

  close() {
    this.closed = true;
    this.decoded.forEach((b) => b.close());
    this.decoded.clear();
    this.files.clear();
  }
}
