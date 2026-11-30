import * as THREE from 'three';

export interface PerformanceSnapshot {
  fps: number;
  frameTimeMs: number;
  minFps: number;
  maxFps: number;
  spikesCount: number; // frames taking > 33.3ms
  drawCalls: number;
  triangles: number;
  points: number;
  lines: number;
  geometries: number;
  textures: number;
  shaderPrograms: number;
  timestamp: number;
}

export interface PerformanceAggregate {
  sampleDurationSec: number;
  averageFps: number;
  minFps: number;
  maxFps: number;
  p95FrameTimeMs: number;
  spikeRatePercent: number;
  drawCalls: number;
  triangles: number;
  geometries: number;
  textures: number;
  shaderPrograms: number;
}

class PerformanceProfiler {
  private readonly bufferSize = 300;
  private frameTimes = new Float64Array(300);
  private writeIndex = 0;
  private sampleCount = 0;
  private runningSum = 0;
  private totalFrames = 0;
  private lastTime = performance.now();
  private sampleStartTime = performance.now();
  private spikesCount = 0;
  private cachedEl: HTMLElement | null = null;
  private currentSnapshot: PerformanceSnapshot = {
    fps: 60,
    frameTimeMs: 16.6,
    minFps: 60,
    maxFps: 60,
    spikesCount: 0,
    drawCalls: 0,
    triangles: 0,
    points: 0,
    lines: 0,
    geometries: 0,
    textures: 0,
    shaderPrograms: 0,
    timestamp: performance.now(),
  };

  public recordFrame(gl: THREE.WebGLRenderer) {
    this.totalFrames++;
    const now = performance.now();
    const delta = now - this.lastTime;
    this.lastTime = now;

    if (delta > 0 && delta < 500) {
      if (this.sampleCount < this.bufferSize) {
        this.frameTimes[this.writeIndex] = delta;
        this.runningSum += delta;
        this.sampleCount++;
      } else {
        this.runningSum -= this.frameTimes[this.writeIndex];
        this.frameTimes[this.writeIndex] = delta;
        this.runningSum += delta;
      }
      this.writeIndex = (this.writeIndex + 1) % this.bufferSize;
      if (delta > 33.33) {
        this.spikesCount++;
      }
    }

    const count = this.sampleCount;
    const avgDelta = count > 0 ? this.runningSum / count : 16.6;
    const avgFps = 1000 / avgDelta;

    let minDelta = avgDelta;
    let maxDelta = avgDelta;
    if (count > 0) {
      minDelta = this.frameTimes[0];
      maxDelta = this.frameTimes[0];
      for (let i = 1; i < count; i++) {
        const d = this.frameTimes[i];
        if (d < minDelta) minDelta = d;
        if (d > maxDelta) maxDelta = d;
      }
    }

    const info = gl.info;
    this.currentSnapshot.fps = Math.round(avgFps * 10) / 10;
    this.currentSnapshot.frameTimeMs = Math.round(avgDelta * 100) / 100;
    this.currentSnapshot.minFps = Math.round((1000 / maxDelta) * 10) / 10;
    this.currentSnapshot.maxFps = Math.round((1000 / minDelta) * 10) / 10;
    this.currentSnapshot.spikesCount = this.spikesCount;
    this.currentSnapshot.drawCalls = info.render.calls;
    this.currentSnapshot.triangles = info.render.triangles;
    this.currentSnapshot.points = info.render.points;
    this.currentSnapshot.lines = info.render.lines;
    this.currentSnapshot.geometries = info.memory.geometries;
    this.currentSnapshot.textures = info.memory.textures;
    this.currentSnapshot.shaderPrograms = info.programs?.length ?? 0;
    this.currentSnapshot.timestamp = now;

    // Lightweight DOM telemetry sync throttled to every 30 frames (~0.5-1s)
    if (typeof document !== 'undefined' && this.totalFrames % 30 === 0) {
      if (!this.cachedEl) {
        this.cachedEl = document.getElementById('techfest-profiler-data');
        if (!this.cachedEl) {
          const el = document.createElement('div');
          el.id = 'techfest-profiler-data';
          el.style.position = 'fixed';
          el.style.bottom = '0';
          el.style.left = '0';
          el.style.pointerEvents = 'none';
          el.style.opacity = '0';
          el.style.zIndex = '-1';
          document.body.appendChild(el);
          this.cachedEl = el;
        }
      }
      this.cachedEl.setAttribute('data-fps', String(this.currentSnapshot.fps));
      this.cachedEl.setAttribute('data-draw-calls', String(this.currentSnapshot.drawCalls));
      this.cachedEl.setAttribute('data-triangles', String(this.currentSnapshot.triangles));
    }
  }

  public getSnapshot(): PerformanceSnapshot {
    return { ...this.currentSnapshot };
  }

  public getAggregate(): PerformanceAggregate {
    const duration = (performance.now() - this.sampleStartTime) / 1000;
    const count = this.sampleCount;
    let p95 = 16.6;
    if (count > 0) {
      const sortedDeltas = Array.from(this.frameTimes.subarray(0, count)).sort((a, b) => a - b);
      const p95Index = Math.min(count - 1, Math.floor(count * 0.95));
      p95 = sortedDeltas[p95Index] || 16.6;
    }
    const spikeRate = count > 0 ? (this.spikesCount / count) * 100 : 0;

    return {
      sampleDurationSec: Math.round(duration * 10) / 10,
      averageFps: this.currentSnapshot.fps,
      minFps: this.currentSnapshot.minFps,
      maxFps: this.currentSnapshot.maxFps,
      p95FrameTimeMs: Math.round(p95 * 100) / 100,
      spikeRatePercent: Math.round(spikeRate * 10) / 10,
      drawCalls: this.currentSnapshot.drawCalls,
      triangles: this.currentSnapshot.triangles,
      geometries: this.currentSnapshot.geometries,
      textures: this.currentSnapshot.textures,
      shaderPrograms: this.currentSnapshot.shaderPrograms,
    };
  }

  public resetSample() {
    this.sampleCount = 0;
    this.writeIndex = 0;
    this.runningSum = 0;
    this.spikesCount = 0;
    this.sampleStartTime = performance.now();
    this.lastTime = performance.now();
  }
}

export const performanceProfiler = new PerformanceProfiler();

if (typeof window !== 'undefined') {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  (window as any).__TECHFEST_PROFILER__ = {
    getSnapshot: () => performanceProfiler.getSnapshot(),
    getAggregate: () => performanceProfiler.getAggregate(),
    reset: () => performanceProfiler.resetSample(),
  };
}
