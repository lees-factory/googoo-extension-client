<script lang="ts">
	let { title, subtitle }: { title: string; subtitle: string } = $props();
</script>

<div class="border-b border-gray-100 bg-white px-4 py-3">
	<h1 class="text-[15px] font-semibold text-gray-900">{title}</h1>
	<p class="mt-0.5 text-[12px] text-gray-500">{subtitle}</p>
</div>
