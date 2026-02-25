<script lang="ts">
	import { Search, Copy, X } from 'lucide-svelte';
	import EmptyState from '@/lib/components/EmptyState.svelte';
	import { showToast } from '@/lib/toast/index.svelte';
	import { t } from '@/lib/i18n/index';
	import type { Order } from './order.types';

	let { orders, onDelete }: { orders: Order[]; onDelete: (id: string) => void } = $props();

	let searchQuery = $state('');

	const filteredOrders = $derived(
		orders.filter(
			(order) =>
				order.storeOrderNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
				order.supplierOrderNumber.toLowerCase().includes(searchQuery.toLowerCase())
		)
	);

	function handleCopy(text: string, type: 'store' | 'supplier') {
		navigator.clipboard.writeText(text);
		showToast(type === 'store' ? t('ordersStoreCopied') : t('ordersSupplierCopied'));
	}
</script>

<div class="space-y-3">
	<div class="relative">
		<Search class="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-gray-400" />
		<input
			type="text"
			bind:value={searchQuery}
			placeholder={t('ordersSearchPlaceholder')}
			class="w-full rounded-lg border border-gray-200 bg-gray-50 py-2 pr-3 pl-9 text-[13px] transition-all focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 focus:outline-none"
		/>
	</div>

	{#if filteredOrders.length === 0}
		<EmptyState
			message={searchQuery ? t('ordersNoResults') : t('ordersNoOrders')}
			icon="search"
		/>
	{:else}
		<div class="space-y-2">
			{#each filteredOrders as order (order.id)}
				<div
					class="group space-y-2 rounded-lg border border-gray-100 bg-gray-50 p-3 transition-colors hover:border-gray-200"
				>
					<div class="flex items-start justify-between gap-2">
						<div class="min-w-0 flex-1">
							<div class="mb-0.5 text-[11px] text-gray-500">{t('ordersStoreBadge')}</div>
							<div class="truncate text-[13px] font-medium text-gray-900">
								{order.storeOrderNumber}
							</div>
						</div>
						<div class="flex items-center gap-1">
							<button
								onclick={() => handleCopy(order.storeOrderNumber, 'store')}
								class="rounded p-1.5 transition-colors hover:bg-white"
								title={t('ordersCopy')}
							>
								<Copy class="h-3.5 w-3.5 text-gray-500" />
							</button>
							<button
								onclick={() => onDelete(order.id)}
								class="rounded p-1.5 opacity-0 transition-colors hover:bg-white group-hover:opacity-100"
								title={t('ordersDelete')}
							>
								<X class="h-3.5 w-3.5 text-gray-400 hover:text-red-500" />
							</button>
						</div>
					</div>

					<div class="flex items-start justify-between gap-2">
						<div class="min-w-0 flex-1">
							<div class="mb-0.5 text-[11px] text-gray-500">{t('ordersSupplierBadge')}</div>
							<div class="truncate text-[13px] font-medium text-gray-900">
								{order.supplierOrderNumber}
							</div>
						</div>
						<button
							onclick={() => handleCopy(order.supplierOrderNumber, 'supplier')}
							class="rounded p-1.5 transition-colors hover:bg-white"
							title={t('ordersCopy')}
						>
							<Copy class="h-3.5 w-3.5 text-gray-500" />
						</button>
					</div>
				</div>
			{/each}
		</div>
	{/if}
</div>
