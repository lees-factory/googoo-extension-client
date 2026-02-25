<script lang="ts">
	import { onMount } from 'svelte';
	import { Package, Calculator } from 'lucide-svelte';
	import Header from '@/lib/components/Header.svelte';
	import SegmentedTabs from '@/lib/components/SegmentedTabs.svelte';
	import Toast from '@/lib/components/Toast.svelte';
	import { t } from '@/lib/i18n/index';
	import { OrderService, MatchForm, MatchList } from '@/lib/features/order';
	import { ProfitService, ProfitForm, ProfitResultCard } from '@/lib/features/profit';
	import type { Order } from '@/lib/features/order';

	// ── 탭 ───────────────────────────────────────────────
	let activeTab = $state<'orders' | 'calculator'>('orders');
	const tabs = [
		{ id: 'orders', label: t('appTabOrders') },
		{ id: 'calculator', label: t('appTabCalculator') }
	];

	// ── 주문 ─────────────────────────────────────────────
	let orders = $state<Order[]>([]);
	let _ready = false;

	onMount(() => {
		_ready = true;
		orders = OrderService.getOrders();

		const settings = ProfitService.loadSettings();
		exchangeRate = settings.exchangeRate;
		platformFee = settings.platformFee;
	});

	$effect(() => {
		if (_ready) OrderService.persistOrders(orders);
	});

	$effect(() => {
		if (_ready) {
			ProfitService.saveSettings({ exchangeRate, platformFee });
		}
	});

	function handleSaveOrder(storeOrder: string, supplierOrder: string) {
		orders = OrderService.addOrder(orders, storeOrder, supplierOrder);
	}

	function handleDeleteOrder(id: string) {
		orders = OrderService.deleteOrder(orders, id);
	}

	// ── 수익 계산기 ───────────────────────────────────────
	let productCost = $state('');
	let shippingCost = $state('');
	let exchangeRate = $state('1430');
	let platformFee = $state('10');
	let sellingPrice = $state('');

	const calc = $derived.by(() => {
		return ProfitService.compute({
			productCost: parseFloat(productCost) || 0,
			shippingCost: parseFloat(shippingCost) || 0,
			exchangeRate: parseFloat(exchangeRate) || 1,
			platformFee: parseFloat(platformFee) || 0,
			sellingPrice: parseFloat(sellingPrice) || 0
		});
	});
</script>

<div class="w-[400px] overflow-hidden rounded-xl bg-white shadow-lg">
	<Header title={t('appTitle')} subtitle={t('appSubtitle')} />

	<SegmentedTabs
		{tabs}
		activeTab={activeTab}
		onChange={(id) => (activeTab = id as 'orders' | 'calculator')}
	>
		{#snippet icon(tabId)}
			{#if tabId === 'orders'}
				<Package class="h-4 w-4" />
			{:else}
				<Calculator class="h-4 w-4" />
			{/if}
		{/snippet}
	</SegmentedTabs>

	<div class="bg-white">
		{#if activeTab === 'orders'}
			<div class="max-h-[500px] space-y-4 overflow-y-auto p-4">
				<MatchForm onSave={handleSaveOrder} />
				<div class="border-t border-gray-200"></div>
				<MatchList {orders} onDelete={handleDeleteOrder} />
			</div>
		{:else}
			<div class="max-h-[500px] space-y-4 overflow-y-auto p-4">
				<ProfitForm
					bind:productCost
					bind:shippingCost
					bind:exchangeRate
					bind:platformFee
					bind:sellingPrice
				/>
				<div class="border-t border-gray-200"></div>
				<ProfitResultCard
					totalCost={calc.totalCost}
					netProfit={calc.netProfit}
					profitMargin={calc.profitMargin}
				/>
			</div>
		{/if}
	</div>
</div>

<Toast />
