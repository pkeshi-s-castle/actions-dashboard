<script lang="ts">
	import '../app.css';
	import { resolve } from '$app/paths';
</script>

<svelte:head>
	<title>dactions</title>
</svelte:head>

<div class="min-h-screen bg-slate-50 text-slate-900">
	<header class="border-b bg-white">
		<div class="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
			<a href={resolve('/dashboard')} class="text-lg font-bold tracking-tight">dactions</a>

			<nav class="flex items-center gap-3 text-sm">
				<a class="rounded-lg px-3 py-2 hover:bg-slate-100" href={resolve('/dashboard')}>Dashboard</a>
				<a class="rounded-lg px-3 py-2 hover:bg-slate-100" href={resolve('/runs')}>Runs</a>
				<a class="rounded-lg px-3 py-2 hover:bg-slate-100" href={resolve('/settings')}>Settings</a>
			</nav>
		</div>
	</header>

	<main class="mx-auto max-w-6xl px-6 py-6">
		<slot />
	</main>
</div>