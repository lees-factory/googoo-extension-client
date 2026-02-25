<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Tab {
		id: string;
		label: string;
	}

	let {
		tabs,
		activeTab,
		onChange,
		icon
	}: {
		tabs: Tab[];
		activeTab: string;
		onChange: (id: string) => void;
		icon?: Snippet<[string]>;
	} = $props();
</script>

<div class="flex border-b border-gray-200 bg-white">
	{#each tabs as tab}
		<button
			onclick={() => onChange(tab.id)}
			class={[
				'flex flex-1 items-center justify-center gap-2 px-4 py-3 text-[13px] font-medium transition-colors',
				activeTab === tab.id
					? 'border-b-2 border-blue-500 bg-blue-50/30 text-blue-500'
					: 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
			].join(' ')}
		>
			{#if icon}
				{@render icon(tab.id)}
			{/if}
			{tab.label}
		</button>
	{/each}
</div>
