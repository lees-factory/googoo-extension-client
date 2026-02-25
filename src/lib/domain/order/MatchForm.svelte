<script lang="ts">
	import { Save } from 'lucide-svelte';
	import { t } from '@/lib/i18n/index';

	let { onSave }: { onSave: (storeOrder: string, supplierOrder: string) => void } = $props();

	let storeOrderNumber = $state('');
	let supplierOrderNumber = $state('');

	function handleSubmit() {
		if (storeOrderNumber.trim() && supplierOrderNumber.trim()) {
			onSave(storeOrderNumber.trim(), supplierOrderNumber.trim());
			storeOrderNumber = '';
			supplierOrderNumber = '';
		}
	}
</script>

<div class="space-y-3">
	<div>
		<label for="store-order" class="mb-1.5 block text-[12px] font-medium text-gray-700">
			{t('ordersStoreLabel')}
		</label>
		<input
			id="store-order"
			type="text"
			bind:value={storeOrderNumber}
			onkeydown={(e) => e.key === 'Enter' && handleSubmit()}
			placeholder={t('ordersStorePlaceholder')}
			class="w-full rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 text-[13px] transition-all focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 focus:outline-none"
		/>
	</div>

	<div>
		<label for="supplier-order" class="mb-1.5 block text-[12px] font-medium text-gray-700">
			{t('ordersSupplierLabel')}
		</label>
		<input
			id="supplier-order"
			type="text"
			bind:value={supplierOrderNumber}
			onkeydown={(e) => e.key === 'Enter' && handleSubmit()}
			placeholder={t('ordersSupplierPlaceholder')}
			class="w-full rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 text-[13px] transition-all focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 focus:outline-none"
		/>
	</div>

	<button
		onclick={handleSubmit}
		disabled={!storeOrderNumber.trim() || !supplierOrderNumber.trim()}
		class="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-500 px-4 py-2.5 text-[13px] font-medium text-white transition-colors hover:bg-blue-600 disabled:bg-gray-200 disabled:text-gray-400"
	>
		<Save class="h-4 w-4" />
		{t('ordersSave')}
	</button>
</div>
