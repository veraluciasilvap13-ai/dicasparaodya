export const OFFER_DELAY_SECONDS = 34 * 60 + 28;

export function hasReachedOfferTime(currentTime: number): boolean {
  return Number.isFinite(currentTime) && currentTime >= OFFER_DELAY_SECONDS;
}

// Listen to VTurb's playback events as well as its clock. Mobile browsers can
// suspend page timers while the video plays in fullscreen or in the background.
export function observeOfferPlayback(host: HTMLElement, reveal: () => void): () => void {
  let revealed = false;
  let player: (HTMLElement & { currentTime?: number }) | null = null;
  const revealAt = (time: unknown) => {
    if (revealed || typeof time !== "number" || !hasReachedOfferTime(time)) return;
    revealed = true;
    reveal();
  };
  const checkClock = () => {
    try {
      revealAt(player?.currentTime);
    } catch {
      // VTurb's getter is not available until its internal player is ready.
    }
  };
  const onPlayback = (event: Event) => {
    const detail: unknown = (event as CustomEvent<unknown>).detail;
    if (detail && typeof detail === "object" && "time" in detail) revealAt(detail.time);
    checkClock();
  };
  const events = ["video:timeupdate", "video:timeupdate-ms", "video:seeked", "video:play", "player:ready", "timeupdate", "seeked"];
  const attachPlayer = () => {
    const next = host.querySelector<HTMLElement & { currentTime?: number }>("vturb-smartplayer");
    if (next === player) return;
    if (player) events.forEach(name => player?.removeEventListener(name, onPlayback));
    player = next;
    if (player) events.forEach(name => player?.addEventListener(name, onPlayback));
    checkClock();
  };
  const observer = new MutationObserver(attachPlayer);
  observer.observe(host, { childList: true, subtree: true });
  attachPlayer();
  const timer = window.setInterval(() => { attachPlayer(); checkClock(); }, 250);
  document.addEventListener("visibilitychange", checkClock);
  document.addEventListener("fullscreenchange", checkClock);
  window.addEventListener("pageshow", checkClock);
  window.addEventListener("focus", checkClock);
  return () => {
    observer.disconnect();
    window.clearInterval(timer);
    events.forEach(name => player?.removeEventListener(name, onPlayback));
    document.removeEventListener("visibilitychange", checkClock);
    document.removeEventListener("fullscreenchange", checkClock);
    window.removeEventListener("pageshow", checkClock);
    window.removeEventListener("focus", checkClock);
  };
}
