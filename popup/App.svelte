<script lang="ts">
	import { onMount } from 'svelte';
	import { Package, Calculator } from 'lucide-svelte';
	import Header from '@/lib/components/Header.svelte';
	import SegmentedTabs from '@/lib/components/SegmentedTabs.svelte';
	import MatchForm from '@/lib/components/MatchForm.svelte';
	import MatchList from '@/lib/components/MatchList.svelte';
	import ProfitForm from '@/lib/components/ProfitForm.svelte';
	import ProfitResultCard from '@/lib/components/ProfitResultCard.svelte';
	import Toast from '@/lib/components/Toast.svelte';
	import { t } from '@/lib/i18n';
	import type { Order } from '@/lib/types';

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
		const saved = localStorage.getItem('orders');
		if (saved) {
			try {
				orders = JSON.parse(saved);
			} catch {
				orders = DEMO_ORDERS;
			}
		} else {
			orders = DEMO_ORDERS;
		}

		const savedRate = localStorage.getItem('exchangeRate');
		const savedFee = localStorage.getItem('platformFee');
		if (savedRate) exchangeRate = savedRate;
		if (savedFee) platformFee = savedFee;
	});

	$effect(() => {
		const snapshot = JSON.stringify(orders);
		if (_ready) localStorage.setItem('orders', snapshot);
	});

	$effect(() => {
		if (_ready) {
			localStorage.setItem('exchangeRate', exchangeRate);
			localStorage.setItem('platformFee', platformFee);
		}
	});

	function handleSaveOrder(storeOrder: string, supplierOrder: string) {
		const newOrder: Order = {
			id: Date.now().toString(),
			storeOrderNumber: storeOrder,
			supplierOrderNumber: supplierOrder,
			timestamp: Date.now()
		};
		orders = [newOrder, ...orders];
	}

	function handleDeleteOrder(id: string) {
		orders = orders.filter((o) => o.id !== id);
	}

	// ── 수익 계산기 ───────────────────────────────────────
	let productCost = $state('');
	let shippingCost = $state('');
	let exchangeRate = $state('1430');
	let platformFee = $state('10');
	let sellingPrice = $state('');

	const calc = $derived.by(() => {
		const cost = parseFloat(productCost) || 0;
		const shipping = parseFloat(shippingCost) || 0;
		const rate = parseFloat(exchangeRate) || 1;
		const fee = parseFloat(platformFee) || 0;
		const selling = parseFloat(sellingPrice) || 0;

		const totalCost = (cost + shipping) * rate;
		const platformFeeAmount = (selling * fee) / 100;
		const netProfit = selling - totalCost - platformFeeAmount;
		const profitMargin = selling > 0 ? (netProfit / selling) * 100 : 0;

		return { totalCost, netProfit, profitMargin };
	});

	// ── 데모 데이터 ───────────────────────────────────────
	const DEMO_ORDERS: Order[] = [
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
