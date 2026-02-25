import type { Order } from '../models/order.types';

export function filterOrders(orders: Order[], query: string): Order[] {
	if (!query) return orders;
	const q = query.toLowerCase();
	return orders.filter(
		(order) =>
			order.storeOrderNumber.toLowerCase().includes(q) ||
			order.supplierOrderNumber.toLowerCase().includes(q)
	);
}
