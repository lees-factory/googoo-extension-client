<script lang="ts">
	import { toastState } from '@/lib/toast/index.svelte';
</script>

{#if toastState.visible}
	<div
		class="fixed bottom-4 left-1/2 z-50 -translate-x-1/2 whitespace-nowrap rounded-lg bg-gray-900 px-4 py-2 text-[13px] text-white shadow-lg"
	>
		{toastState.message}
	</div>
{/if}
