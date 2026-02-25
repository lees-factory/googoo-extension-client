/**
 * Service worker (MV3) — 백그라운드에서 실행
 */
chrome.runtime.onInstalled.addListener(() => {
  console.log('[Googoo] Extension installed.');
});
