import { calculateProfit } from './profit-calculator';
import { readSettings } from './profit-reader';
import { writeSettings } from './profit-writer';
import type { ProfitInput, ProfitResult, ProfitSettings } from './profit.types';

export function loadSettings(): ProfitSettings {
	return readSettings();
}

export function saveSettings(settings: ProfitSettings): void {
	writeSettings(settings);
}

export function compute(input: ProfitInput): ProfitResult {
	return calculateProfit(input);
}
