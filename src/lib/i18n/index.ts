/**
 * Chrome Extension 네이티브 i18n 래퍼.
 * chrome.i18n.getMessage()를 사용하며 언어는 Chrome UI 언어를 자동 감지한다.
 */
export function t(key: string, substitution?: string): string {
	if (typeof chrome !== 'undefined' && chrome.i18n) {
		return chrome.i18n.getMessage(key, substitution) || key;
	}
	return key;
}
