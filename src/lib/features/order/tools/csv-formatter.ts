import { t } from '@/lib/i18n/index';
import type { Order } from '../models/order.types';

export function ordersToCSV(orders: Order[]): string {
	const header = [t('ordersStoreLabel'), t('ordersSupplierLabel'), t('ordersTimestampLabel')].join(
		','
	);
	const rows = orders.map((o) =>
		[o.storeOrderNumber, o.supplierOrderNumber, new Date(o.timestamp).toLocaleDateString()].join(
			','
		)
	);
	return [header, ...rows].join('\n');
}

export function csvToOrders(text: string): Order[] {
	return text
		.split('\n')
		.slice(1)
		.filter((line) => line.trim())
		.map((line, index) => {
			const [storeOrderNumber, supplierOrderNumber] = line.split(',');
			return {
				id: `imported-${Date.now()}-${index}`,
				storeOrderNumber: storeOrderNumber.trim(),
				supplierOrderNumber: supplierOrderNumber.trim(),
				timestamp: Date.now()
			};
		});
}

export function downloadCSV(csv: string, filename: string): void {
	const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
	const link = document.createElement('a');
	link.href = URL.createObjectURL(blob);
	link.download = filename;
	link.click();
}
