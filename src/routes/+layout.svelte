<script lang="ts">
	import './layout.css';
	//import favicon from '$lib/assets/favicon.svg';

	let { children } = $props();
</script>

<svelte:head>
	<!--link rel="icon" href={favicon} /-->
	<title>Unfork Conference</title>
</svelte:head>

<div class="relative">
	<div class="static font-mono text-[23vw] pr-16">
		<span class="rotate-180 inline-block">un</span>fork
	</div>
	<div class="flex justify-end mb-64 pr-4">
		<div class="prose text-5xl px-16 p-4 lg:max-w-5xl">
		{@render children()}
		</div>
	</div>

</div>

