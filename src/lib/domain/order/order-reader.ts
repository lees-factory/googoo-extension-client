import { getJSON, STORAGE_KEYS } from '@/lib/api/storage.api';
import type { Order } from './order.types';

export function loadOrders(): Order[] | null {
	return getJSON<Order[]>(STORAGE_KEYS.ORDERS);
}
