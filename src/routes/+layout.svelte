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
	<div class="static text-[23vw] pr-16 group hover:text-cyan-600 transition-color duration-250 leading-[0.9] mb-20 h-full w-full">
		<span class="-rotate-180 group-hover:-rotate-360 inline-flex items-center duration-250">un</span>fork
	</div>
	<div class="ml-[10vw] mb-4 lg:mb-10 text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl mt-6 flex gap-[4vw] italic">
		<a href="/" class:font-bold={$page.url.pathname === "/"}>Manifesto</a>
		<a href="/docs" class:font-bold={$page.url.pathname === "/docs"}>Docs</a>
		<a href="/2026" class:font-bold={$page.url.pathname === "/2026"}>2026</a>
	</div>
	<div class="mb-64 pr-4 pt-10">
		<div class="prose max-w-full w-full {$page.url.pathname === "/" ? "text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl" : "text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl"} leading-[1.2] pr-[5vw] pl-[15vw] lg:pl-[25vw] p-4">
			{@render children()}
		</div>
	</div>
</div>

