import { getItem, STORAGE_KEYS } from '@/lib/storage/local-storage';
import type { ProfitSettings } from './profit.types';

export function readSettings(): ProfitSettings {
	return {
		exchangeRate: getItem(STORAGE_KEYS.EXCHANGE_RATE) ?? '1430',
		platformFee: getItem(STORAGE_KEYS.PLATFORM_FEE) ?? '10'
	};
}
