<script lang="ts">
	import './layout.css';
	import { page } from '$app/stores';
	//import favicon from '$lib/assets/favicon.svg';

	let { children } = $props();
</script>

<svelte:head>
	<!--link rel="icon" href={favicon} /-->
	<title>Unfork Conference</title>
</svelte:head>

<div class="relative">
	<div class="static font-mono text-[23vw] pr-16 group hover:text-cyan-600 transition-color duration-500 leading-[1.1]">
		<span class="-rotate-180 group-hover:-rotate-360 inline-flex items-center duration-1000">un</span>fork
	</div>
	<div class="ml-[10vw] mb-10 text-[3vw] mt-6 flex gap-[4vw] font-mono">
		<a href="/" class:font-bold={$page.url.pathname === "/"}>Manifesto</a>
		<a href="/pillars" class:font-bold={$page.url.pathname === "/pillars"}>Pillars</a>
		<a href="/2026" class:font-bold={$page.url.pathname === "/2026"}>2026</a>
	</div>
	<div class="flex justify-end mb-64 pr-4">
		<div class="prose w-full text-xl md:text-3xl lg:text-4xl xl:text-5xl pr-[5vw] pl-[15vw] lg:pl-[25vw] p-4">
			{@render children()}
		</div>
	</div>
</div>

