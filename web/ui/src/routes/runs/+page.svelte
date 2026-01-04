<script lang="ts">
    import RunStatusPill from '$lib/components/RunStatusPill.svelte';
    import { runs } from '$lib/mock';

    let status: 'all' | 'queued' | 'in_progress' | 'completed' = 'all';
    let branch = '';

    $: filtered = runs.filter((r) =>
        (status === 'all' || r.status === status) &&
        (!branch || r.branch.toLowerCase().includes(branch.toLowerCase()))
    );
</script>

<div class="space-y-4">
    <div>
        <h1 class="text-2xl font-bold tracking-tight">Runs</h1>
        <p class="mt-1 text-sm text-slate-600">Browse and filter workflow runs.</p>
    </div>

    <div class="flex flex-wrap gap-3">
        <input
                class="w-56 rounded-lg border bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-200"
                placeholder="Filter branch…"
                bind:value={branch}
        />

        <select class="rounded-lg border bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-200" bind:value={status}>
            <option value="all">All</option>
            <option value="queued">Queued</option>
            <option value="in_progress">In progress</option>
            <option value="completed">Completed</option>
        </select>
    </div>

    <div class="overflow-auto rounded-xl border bg-white shadow-sm">
        <table class="min-w-full text-sm">
            <thead class="text-left text-slate-500">
            <tr class="border-b">
                <th class="px-4 py-3">Workflow</th>
                <th class="px-4 py-3">Repo</th>
                <th class="px-4 py-3">Branch</th>
                <th class="px-4 py-3">Status</th>
                <th class="px-4 py-3">Actor</th>
                <th class="px-4 py-3"></th>
            </tr>
            </thead>

            <tbody>
            {#each filtered as r (r.id)}
                <tr class="border-b hover:bg-slate-50">
                    <td class="px-4 py-3 font-medium">{r.workflow_name}</td>
                    <td class="px-4 py-3">{r.repo}</td>
                    <td class="px-4 py-3">{r.branch}</td>
                    <td class="px-4 py-3"><RunStatusPill run={r} /></td>
                    <td class="px-4 py-3">{r.actor}</td>
                    <td class="px-4 py-3">
                        <!-- eslint-disable-next-line svelte/no-navigation-without-resolve -->
                        <a class="text-blue-600 hover:underline" href={r.html_url} target="_blank" rel="noreferrer">
                            GitHub ↗
                        </a>
                    </td>
                </tr>
            {/each}

            {#if filtered.length === 0}
                <tr>
                    <td class="px-4 py-8 text-slate-500" colspan="6">No runs match filters.</td>
                </tr>
            {/if}
            </tbody>
        </table>
    </div>
</div>