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
	<div class="static font-mono text-[23vw] pr-16 group hover:text-cyan-600 transition-all duration-1000">
		<span class="-rotate-180 group-hover:-rotate-360 inline-flex items-center transition-all duration-1000">un</span>fork
	</div>
	<div class="flex justify-end mb-64 pr-4">
		<div class="prose text-xl md:text-3xl lg:text-4xl xl:text-5xl pr-[5vw] pl-[15vw] lg:pl-[25vw] p-4">
		{@render children()}
		</div>
	</div>

</div>

