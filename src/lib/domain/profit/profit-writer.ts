import { setItem, STORAGE_KEYS } from '@/lib/storage/local-storage';
import type { ProfitSettings } from './profit.types';

export function writeSettings(settings: ProfitSettings): void {
	setItem(STORAGE_KEYS.EXCHANGE_RATE, settings.exchangeRate);
	setItem(STORAGE_KEYS.PLATFORM_FEE, settings.platformFee);
}
