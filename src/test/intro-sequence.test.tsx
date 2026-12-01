import { act, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { useIntroSequence } from "@/hooks/use-intro-sequence";

describe("Intro sequence", () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it("starts dissolving at 1.5 seconds", () => {
    const { result } = renderHook(() => useIntroSequence(0));
    act(() => vi.advanceTimersByTime(1499));
    expect(result.current).toBe("arrival");
    act(() => vi.advanceTimersByTime(1));
    expect(result.current).toBe("dissolve");
  });
  it("starts zooming at 3 seconds", () => {
    const { result } = renderHook(() => useIntroSequence(0));
    act(() => vi.advanceTimersByTime(2999));
    expect(result.current).toBe("dissolve");
    act(() => vi.advanceTimersByTime(1));
    expect(result.current).toBe("zoom");
  });
  it("finishes at 5.5 seconds", () => {
    const { result } = renderHook(() => useIntroSequence(0));
    act(() => vi.advanceTimersByTime(5499));
    expect(result.current).toBe("zoom");
    act(() => vi.advanceTimersByTime(1));
    expect(result.current).toBe("complete");
  });
  it("restarts the whole sequence on replay", () => {
    const { result, rerender } = renderHook(({ replay }) => useIntroSequence(replay), {
      initialProps: { replay: 0 },
    });
    act(() => vi.advanceTimersByTime(5500));
    rerender({ replay: 1 });
    expect(result.current).toBe("arrival");
    act(() => vi.advanceTimersByTime(5500));
    expect(result.current).toBe("complete");
  });
});
