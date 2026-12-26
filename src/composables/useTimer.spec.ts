import { useTimer } from './useTimer';
import { afterEach, beforeEach, describe, it, vi, expect } from 'vitest';

describe('useTimer', () => {

  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('should modify counter over time when started', async () => {
    const { intervalCounter, startInterval, stopInterval } = useTimer();

    startInterval();

    expect(intervalCounter.value).toBe(0);

    vi.advanceTimersByTime(30 * 60 * 1000);
    expect(intervalCounter.value).toBe(30 * 60);

  })
});
