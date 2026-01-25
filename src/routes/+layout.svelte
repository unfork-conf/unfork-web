<script lang="ts">
	import './layout.css';
	import { page } from '$app/state';
	//import favicon from '$lib/assets/favicon.svg';

	let { children } = $props();

	const pages = [
		{ title: 'Manifesto', path: '/', git: 'routes/+page.svx' },
		{ title: 'Docs', path: '/docs', git: 'routes/docs/+page.svx' },
		{ title: '2026', path: '/2026', git: 'routes/2026/+page.svx' },
	];

	let currentPage = $derived(pages.find(p => p.path === page.url.pathname))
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
		{#each pages as p}
			<a href={p.path} class:font-bold={page.url.pathname === p.path}>{p.title}</a>
		{/each}
	</div>
	<div class="mb-64 pr-4 pt-10">
		<div class="prose max-w-full w-full {page.url.pathname === "/" ? "text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl" : "sm:text-lg md:text-xl lg:text-2xl xl:text-3xl"} leading-[1.2] pr-[5vw] pl-[15vw] lg:pl-[25vw] p-4">
			{@render children()}
			<hr />
			<p>
				<a href="https://github.com/unfork-conf/unfork-web/blob/main/src/{currentPage.git}" rel="nofollow">Edit {currentPage.title}</a>
				 / 
				<a href="https://forum.unfork.now" rel="nofollow">Join our Forum</a></p>
		</div>
	</div>
</div>

