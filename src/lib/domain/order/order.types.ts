export interface Order {
	id: string;
	storeOrderNumber: string;
	supplierOrderNumber: string;
	timestamp: number;
}

export const DEMO_ORDERS: Order[] = [
	{
		id: '1',
		storeOrderNumber: 'KR20260220001',
		supplierOrderNumber: 'AE8402618375930',
		timestamp: Date.now() - 86400000
	},
	{
		id: '2',
		storeOrderNumber: 'KR20260220002',
		supplierOrderNumber: 'AE8402618375931',
		timestamp: Date.now() - 172800000
	}
];
