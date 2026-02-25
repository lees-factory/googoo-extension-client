import { setJSON, STORAGE_KEYS } from '@/lib/api/storage.api';
import type { Order } from '../models/order.types';

export function saveOrders(orders: Order[]): void {
	setJSON(STORAGE_KEYS.ORDERS, orders);
}

export function createOrder(storeOrder: string, supplierOrder: string): Order {
	return {
		id: Date.now().toString(),
		storeOrderNumber: storeOrder,
		supplierOrderNumber: supplierOrder,
		timestamp: Date.now()
	};
}

export function removeOrder(orders: Order[], id: string): Order[] {
	return orders.filter((o) => o.id !== id);
}
