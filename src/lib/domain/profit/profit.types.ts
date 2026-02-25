export interface ProfitInput {
	productCost: number;
	shippingCost: number;
	exchangeRate: number;
	platformFee: number;
	sellingPrice: number;
}

export interface ProfitResult {
	totalCost: number;
	netProfit: number;
	profitMargin: number;
}

export interface ProfitSettings {
	exchangeRate: string;
	platformFee: string;
}
