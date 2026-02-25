import { getItem, setItem, STORAGE_KEYS } from '@/lib/api/storage.api';
import { calculateProfit } from '../tools/profit-calculator';
import type { ProfitInput, ProfitResult, ProfitSettings } from '../models/profit.types';

export function loadSettings(): ProfitSettings {
	return {
		exchangeRate: getItem(STORAGE_KEYS.EXCHANGE_RATE) ?? '1430',
		platformFee: getItem(STORAGE_KEYS.PLATFORM_FEE) ?? '10'
	};
}

export function saveSettings(settings: ProfitSettings): void {
	setItem(STORAGE_KEYS.EXCHANGE_RATE, settings.exchangeRate);
	setItem(STORAGE_KEYS.PLATFORM_FEE, settings.platformFee);
}

export function compute(input: ProfitInput): ProfitResult {
	return calculateProfit(input);
}
