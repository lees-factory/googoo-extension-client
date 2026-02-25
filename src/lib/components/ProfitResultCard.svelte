<script lang="ts">
	import { TrendingUp, TrendingDown } from 'lucide-svelte';
	import { t } from '@/lib/i18n';

	let {
		totalCost,
		netProfit,
		profitMargin
	}: { totalCost: number; netProfit: number; profitMargin: number } = $props();

	const isProfitable = $derived(netProfit > 0);

	function formatKRW(num: number) {
		return new Intl.NumberFormat('ko-KR', {
			minimumFractionDigits: 0,
			maximumFractionDigits: 0
		}).format(num);
	}

	function formatPercent(num: number) {
		return new Intl.NumberFormat('ko-KR', {
			minimumFractionDigits: 1,
			maximumFractionDigits: 1
		}).format(num);
	}
</script>

<div class="space-y-2">
	<div class="rounded-lg border border-gray-100 bg-gray-50 p-3">
		<div class="mb-1 text-[11px] text-gray-500">{t('profitTotalCost')}</div>
		<div class="text-[16px] font-semibold text-gray-900">₩ {formatKRW(totalCost)}</div>
	</div>

	<div
		class={[
			'rounded-lg border p-3',
			isProfitable ? 'border-green-200 bg-green-50' : 'border-red-200 bg-red-50'
		].join(' ')}
	>
		<div class="mb-2 flex items-center justify-between">
			<div class="text-[11px] text-gray-600">{t('profitNetProfit')}</div>
			{#if isProfitable}
				<TrendingUp class="h-4 w-4 text-green-600" />
			{:else}
				<TrendingDown class="h-4 w-4 text-red-600" />
			{/if}
		</div>
		<div
			class={[
				'text-[18px] font-semibold',
				isProfitable ? 'text-green-700' : 'text-red-700'
			].join(' ')}
		>
			₩ {formatKRW(Math.abs(netProfit))}{!isProfitable && netProfit !== 0
				? ` ${t('profitLoss')}`
				: ''}
		</div>
	</div>

	<div
		class={[
			'rounded-lg border p-3',
			isProfitable ? 'border-green-200 bg-green-50' : 'border-red-200 bg-red-50'
		].join(' ')}
	>
		<div class="mb-1 text-[11px] text-gray-600">{t('profitProfitMargin')}</div>
		<div
			class={[
				'text-[16px] font-semibold',
				isProfitable ? 'text-green-700' : 'text-red-700'
			].join(' ')}
		>
			{formatPercent(profitMargin)}%
		</div>
	</div>

	<div class="rounded-lg border border-blue-100 bg-blue-50 p-2.5 text-[11px] text-gray-500">
		{t('profitRealtimeHint')}
	</div>
</div>
