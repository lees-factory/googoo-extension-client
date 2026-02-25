<script lang="ts">
	import { onMount } from 'svelte';
	import { Settings, Download, Upload, Save } from 'lucide-svelte';
	import Toast from '@/lib/components/Toast.svelte';
	import { showToast } from '@/lib/toast.svelte';
	import { t } from '@/lib/i18n';
	import type { Order } from '@/lib/types';

	let exchangeRate = $state('1430');
	let platformFee = $state('10');

	onMount(() => {
		const savedRate = localStorage.getItem('exchangeRate');
		const savedFee = localStorage.getItem('platformFee');
		if (savedRate) exchangeRate = savedRate;
		if (savedFee) platformFee = savedFee;
	});

	function handleSaveSettings() {
		localStorage.setItem('exchangeRate', exchangeRate);
		localStorage.setItem('platformFee', platformFee);
		showToast(t('settingsToastSaved'));
	}

	function handleExportCSV() {
		const raw = localStorage.getItem('orders');
		if (!raw) {
			showToast(t('settingsToastNoOrders'));
			return;
		}

		const orders: Order[] = JSON.parse(raw);
		const rows = [
			[t('ordersStoreLabel'), t('ordersSupplierLabel'), t('ordersTimestampLabel')].join(','),
			...orders.map((o) =>
				[o.storeOrderNumber, o.supplierOrderNumber, new Date(o.timestamp).toLocaleDateString()].join(
					','
				)
			)
		].join('\n');

		const blob = new Blob(['\uFEFF' + rows], { type: 'text/csv;charset=utf-8;' });
		const link = document.createElement('a');
		link.href = URL.createObjectURL(blob);
		link.download = `orders_export_${Date.now()}.csv`;
		link.click();
		showToast(t('settingsToastExported'));
	}

	function handleImportCSV(e: Event) {
		const target = e.target as HTMLInputElement;
		const file = target.files?.[0];
		if (!file) return;

		const reader = new FileReader();
		reader.onload = (event) => {
			try {
				const text = event.target?.result as string;
				const importedOrders: Order[] = text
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

				const existing: Order[] = JSON.parse(localStorage.getItem('orders') || '[]');
				localStorage.setItem('orders', JSON.stringify([...importedOrders, ...existing]));
				showToast(t('settingsToastImported', String(importedOrders.length)));
			} catch {
				showToast(t('settingsToastImportError'));
			}
		};
		reader.readAsText(file);
		target.value = '';
	}

	const inputClass =
		'w-full rounded-lg border border-gray-200 bg-gray-50 px-4 py-2.5 text-[14px] transition-all focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 focus:outline-none';
</script>

<div class="min-h-screen bg-[#F7F8FA] p-6">
	<div class="mx-auto max-w-2xl">
		<!-- 헤더 -->
		<div class="mb-6 rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
			<div class="mb-2 flex items-center gap-3">
				<Settings class="h-6 w-6 text-blue-500" />
				<h1 class="text-[20px] font-semibold text-gray-900">{t('settingsTitle')}</h1>
			</div>
			<p class="text-[13px] text-gray-500">{t('settingsSubtitle')}</p>
		</div>

		<!-- 기본 설정 -->
		<div class="mb-6 rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
			<h2 class="mb-4 text-[15px] font-semibold text-gray-900">{t('settingsSectionGeneral')}</h2>
			<div class="space-y-4">
				<div>
					<label for="exchange-rate" class="mb-2 block text-[13px] font-medium text-gray-700">
						{t('settingsExchangeRateLabel')}
					</label>
					<input id="exchange-rate" type="number" bind:value={exchangeRate} class={inputClass} />
					<p class="mt-1 text-[11px] text-gray-500">{t('settingsExchangeRateHint')}</p>
				</div>

				<div>
					<label for="platform-fee" class="mb-2 block text-[13px] font-medium text-gray-700">
						{t('settingsPlatformFeeLabel')}
					</label>
					<input id="platform-fee" type="number" bind:value={platformFee} class={inputClass} />
					<p class="mt-1 text-[11px] text-gray-500">{t('settingsPlatformFeeHint')}</p>
				</div>

				<button
					onclick={handleSaveSettings}
					class="flex items-center gap-2 rounded-lg bg-blue-500 px-4 py-2.5 text-[13px] font-medium text-white transition-colors hover:bg-blue-600"
				>
					<Save class="h-4 w-4" />
					{t('settingsSaveButton')}
				</button>
			</div>
		</div>

		<!-- 데이터 관리 -->
		<div class="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
			<h2 class="mb-4 text-[15px] font-semibold text-gray-900">{t('settingsSectionData')}</h2>
			<div class="space-y-3">
				<button
					onclick={handleExportCSV}
					class="flex w-full items-center justify-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-3 text-[13px] font-medium text-gray-700 transition-colors hover:bg-gray-50"
				>
					<Download class="h-4 w-4" />
					{t('settingsExportCsv')}
				</button>

				<label
					class="flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-3 text-[13px] font-medium text-gray-700 transition-colors hover:bg-gray-50"
				>
					<Upload class="h-4 w-4" />
					{t('settingsImportCsv')}
					<input type="file" accept=".csv" onchange={handleImportCSV} class="hidden" />
				</label>

				<div class="mt-4 rounded-lg border border-blue-100 bg-blue-50 p-3">
					<p class="text-[11px] text-gray-600">
						<strong>{t('settingsCsvHintBold')}</strong>{t('settingsCsvHintText')}
					</p>
				</div>
			</div>
		</div>
	</div>
</div>

<Toast />
