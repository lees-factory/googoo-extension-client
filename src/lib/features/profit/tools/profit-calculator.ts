import type { ProfitInput, ProfitResult } from '../models/profit.types';

export function calculateProfit(input: ProfitInput): ProfitResult {
	const totalCost = (input.productCost + input.shippingCost) * input.exchangeRate;
	const platformFeeAmount = (input.sellingPrice * input.platformFee) / 100;
	const netProfit = input.sellingPrice - totalCost - platformFeeAmount;
	const profitMargin = input.sellingPrice > 0 ? (netProfit / input.sellingPrice) * 100 : 0;

	return { totalCost, netProfit, profitMargin };
}
