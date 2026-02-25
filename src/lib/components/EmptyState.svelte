<script lang="ts">
	let { message, icon = 'search' }: { message: string; icon?: string } = $props();
</script>

<div class="flex flex-col items-center justify-center py-8 text-gray-400">
	<div class="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-gray-100">
		{#if icon === 'search'}
			<svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
				<path
					stroke-linecap="round"
					stroke-linejoin="round"
					stroke-width="2"
					d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
				/>
			</svg>
		{/if}
	</div>
	<p class="text-[13px]">{message}</p>
</div>
