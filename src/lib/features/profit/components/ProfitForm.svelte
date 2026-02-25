<script lang="ts">
	import { t } from '@/lib/i18n/index';

	let {
		productCost = $bindable(''),
		shippingCost = $bindable(''),
		exchangeRate = $bindable('1430'),
		platformFee = $bindable('10'),
		sellingPrice = $bindable('')
	}: {
		productCost: string;
		shippingCost: string;
		exchangeRate: string;
		platformFee: string;
		sellingPrice: string;
	} = $props();

	const ic =
		'w-full rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 text-[13px] transition-all focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 focus:outline-none';
	const lc = 'mb-1.5 block text-[12px] font-medium text-gray-700';
</script>

<div class="space-y-3">
	<div class="grid grid-cols-2 gap-3">
		<div>
			<label for="product-cost" class={lc}>{t('profitProductCost')}</label>
			<input id="product-cost" type="number" bind:value={productCost} placeholder="0" class={ic} />
		</div>
		<div>
			<label for="shipping-cost" class={lc}>{t('profitShippingCost')}</label>
			<input
				id="shipping-cost"
				type="number"
				bind:value={shippingCost}
				placeholder="0"
				class={ic}
			/>
		</div>
	</div>

	<div class="grid grid-cols-2 gap-3">
		<div>
			<label for="exchange-rate" class={lc}>{t('profitExchangeRate')}</label>
			<input
				id="exchange-rate"
				type="number"
				bind:value={exchangeRate}
				placeholder="1430"
				class={ic}
			/>
		</div>
		<div>
			<label for="platform-fee" class={lc}>{t('profitPlatformFee')}</label>
			<input
				id="platform-fee"
				type="number"
				bind:value={platformFee}
				placeholder="10"
				class={ic}
			/>
		</div>
	</div>

	<div>
		<label for="selling-price" class={lc}>{t('profitSellingPrice')}</label>
		<input
			id="selling-price"
			type="number"
			bind:value={sellingPrice}
			placeholder="0"
			class={ic}
		/>
	</div>
</div>
