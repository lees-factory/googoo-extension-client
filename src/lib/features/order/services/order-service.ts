import { loadOrders } from '../tools/order-reader';
import { saveOrders, createOrder, removeOrder } from '../tools/order-writer';
import { filterOrders } from '../tools/order-finder';
import { ordersToCSV, csvToOrders, downloadCSV } from '../tools/csv-formatter';
import { DEMO_ORDERS } from '../models/order.types';
import type { Order } from '../models/order.types';

export function getOrders(): Order[] {
	return loadOrders() ?? DEMO_ORDERS;
}

export function persistOrders(orders: Order[]): void {
	saveOrders(orders);
}

export function addOrder(orders: Order[], storeOrder: string, supplierOrder: string): Order[] {
	const newOrder = createOrder(storeOrder, supplierOrder);
	return [newOrder, ...orders];
}

export function deleteOrder(orders: Order[], id: string): Order[] {
	return removeOrder(orders, id);
}

export function searchOrders(orders: Order[], query: string): Order[] {
	return filterOrders(orders, query);
}

export function exportOrdersCSV(orders: Order[]): void {
	const csv = ordersToCSV(orders);
	downloadCSV(csv, `orders_export_${Date.now()}.csv`);
}

export function importOrdersCSV(text: string, existingOrders: Order[]): Order[] {
	const imported = csvToOrders(text);
	return [...imported, ...existingOrders];
}
