export const STORAGE_KEYS = {
	ORDERS: 'orders',
	EXCHANGE_RATE: 'exchangeRate',
	PLATFORM_FEE: 'platformFee'
} as const;

export function getItem(key: string): string | null {
	return localStorage.getItem(key);
}

export function setItem(key: string, value: string): void {
	localStorage.setItem(key, value);
}

export function getJSON<T>(key: string): T | null {
	const raw = getItem(key);
	if (!raw) return null;
	try {
		return JSON.parse(raw) as T;
	} catch {
		return null;
	}
}

export function setJSON<T>(key: string, value: T): void {
	setItem(key, JSON.stringify(value));
}
