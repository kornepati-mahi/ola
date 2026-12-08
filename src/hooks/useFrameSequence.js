import { useCallback, useEffect, useState } from 'react';
import { getFrameUrl, TOTAL_FRAMES } from '../data/scooterData';

const KEYFRAME_STRIDE = 8;
const CONCURRENCY = 6;

const sharedFrames = new Array(TOTAL_FRAMES).fill(null);
let sharedLoadedCount = 0;
let sharedFirstFrameReady = false;
let preloadStarted = false;
const subscribers = new Set();

const pendingSet = new Set();
const priorityQueue = [];

function notifySubscribers() {
  subscribers.forEach((cb) => cb());
}

async function decodeFrame(url) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Failed to fetch ${url}: ${response.status}`);
  }
  const blob = await response.blob();
  if (typeof createImageBitmap === 'function') {
    return createImageBitmap(blob);
  }
  return new Promise((resolve, reject) => {
    const objectUrl = URL.createObjectURL(blob);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(objectUrl);
      resolve(img);
    };
    img.onerror = (err) => {
      URL.revokeObjectURL(objectUrl);
      reject(err);
    };
    img.src = objectUrl;
  });
}

function enqueueInitialOrder() {
  const keySet = new Set([0, 49, 96, 144, TOTAL_FRAMES - 1]);
  for (let i = KEYFRAME_STRIDE; i < TOTAL_FRAMES; i += KEYFRAME_STRIDE) {
    keySet.add(i);
  }

  const keys = Array.from(keySet).sort((a, b) => a - b);
  for (const idx of keys) {
    if (idx !== 0) {
      pendingSet.add(idx);
      priorityQueue.push(idx);
    }
  }
  for (let i = 1; i < TOTAL_FRAMES; i += 1) {
    if (!keySet.has(i)) {
      pendingSet.add(i);
      priorityQueue.push(i);
    }
  }
}

function prioritizeFrameRange(minIndex, maxIndex) {
  const toFront = [];
  for (let i = minIndex; i <= maxIndex; i += 1) {
    if (pendingSet.has(i)) {
      toFront.push(i);
    }
  }
  if (!toFront.length) return;
  const frontSet = new Set(toFront);
  const remaining = priorityQueue.filter((idx) => !frontSet.has(idx));
  priorityQueue.length = 0;
  priorityQueue.push(...toFront, ...remaining);
}

function startPreloadOnce() {
  if (preloadStarted) return;
  preloadStarted = true;
  enqueueInitialOrder();

  async function worker() {
    while (priorityQueue.length > 0) {
      const frameIdx = priorityQueue.shift();
      if (frameIdx === undefined) break;
      pendingSet.delete(frameIdx);
      if (sharedFrames[frameIdx]) continue;

      try {
        const decoded = await decodeFrame(getFrameUrl(frameIdx));
        sharedFrames[frameIdx] = decoded;
        sharedLoadedCount += 1;

        if (frameIdx === 0) {
          sharedFirstFrameReady = true;
        }
        // Keep React state updates sparse to avoid UI stutter during background decoding
        if (
          sharedLoadedCount === 1 ||
          sharedLoadedCount % 16 === 0 ||
          sharedLoadedCount === TOTAL_FRAMES
        ) {
          notifySubscribers();
        }
      } catch {
        // Continue loading remaining frames
      }
    }
  }

  (async () => {
    try {
      const first = await decodeFrame(getFrameUrl(0));
      sharedFrames[0] = first;
      sharedLoadedCount = 1;
      sharedFirstFrameReady = true;
      notifySubscribers();
    } catch {
      // Worker pool continues
    }

    const workers = Array.from({ length: CONCURRENCY }, () => worker());
    await Promise.all(workers);
  })();
}

export function useFrameSequence() {
  const [, setTick] = useState(0);

  useEffect(() => {
    const onUpdate = () => setTick((n) => n + 1);
    subscribers.add(onUpdate);
    startPreloadOnce();
    return () => {
      subscribers.delete(onUpdate);
    };
  }, []);

  const getClosestFrame = useCallback((targetIndex) => {
    const clamped = Math.max(0, Math.min(TOTAL_FRAMES - 1, Math.round(targetIndex)));
    if (sharedFrames[clamped]) return sharedFrames[clamped];

    for (let offset = 1; offset < TOTAL_FRAMES; offset += 1) {
      if (clamped - offset >= 0 && sharedFrames[clamped - offset]) {
        return sharedFrames[clamped - offset];
      }
      if (clamped + offset < TOTAL_FRAMES && sharedFrames[clamped + offset]) {
        return sharedFrames[clamped + offset];
      }
    }
    return null;
  }, []);

  const getExactFrame = useCallback((index) => {
    const clamped = Math.max(0, Math.min(TOTAL_FRAMES - 1, index));
    return sharedFrames[clamped] || null;
  }, []);

  const getClosestFrameInRange = useCallback((targetIndex, minIndex, maxIndex) => {
    const clamped = Math.max(minIndex, Math.min(maxIndex, Math.round(targetIndex)));
    if (sharedFrames[clamped]) return sharedFrames[clamped];

    const span = maxIndex - minIndex;
    for (let offset = 1; offset <= span; offset += 1) {
      if (clamped - offset >= minIndex && sharedFrames[clamped - offset]) {
        return sharedFrames[clamped - offset];
      }
      if (clamped + offset <= maxIndex && sharedFrames[clamped + offset]) {
        return sharedFrames[clamped + offset];
      }
    }
    return null;
  }, []);

  const prioritizeRange = useCallback((minIndex, maxIndex) => {
    prioritizeFrameRange(minIndex, maxIndex);
  }, []);

  const progress = Math.min(100, Math.round((sharedLoadedCount / TOTAL_FRAMES) * 100));

  return {
    firstFrameReady: sharedFirstFrameReady,
    loadedCount: sharedLoadedCount,
    progress,
    isFullyLoaded: sharedLoadedCount >= TOTAL_FRAMES,
    getClosestFrame,
    getExactFrame,
    getClosestFrameInRange,
    prioritizeRange,
  };
}
