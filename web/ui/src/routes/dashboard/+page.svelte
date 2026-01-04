<script lang="ts">
    import WorkflowCard from '$lib/components/WorkflowCard.svelte';
    import WorkflowCardSkeleton from '$lib/components/WorkflowCardSkeleton.svelte';
    import { runs, workflows } from '$lib/mock';
    import { SvelteMap } from 'svelte/reactivity';
    import {resolve} from '$app/paths';

    let loading = true;

    // Simulate initial load (later this will be a real fetch)
    setTimeout(() => {
        loading = false;
    }, 1200);

    const latestByWorkflow = new SvelteMap<number, (typeof runs)[number]>();

    for (const r of runs) {
        const cur = latestByWorkflow.get(r.workflow_id);
        if (!cur || new Date(r.updated_at) > new Date(cur.updated_at)) {
            latestByWorkflow.set(r.workflow_id, r);
        }
    }
</script>

<div class="space-y-4">
    <div class="flex items-center justify-between gap-4">
        <div>
            <h1 class="text-2xl font-bold tracking-tight">Dashboard</h1>
            <p class="mt-1 text-sm text-slate-600">Latest workflow runs across tracked repositories.</p>
        </div>

        <a class="text-sm font-medium text-blue-600 hover:underline" href={resolve('/runs')}>
            View all runs →
        </a>
    </div>

    <div class="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {#if loading}
            {#each Array(3) as _,i (i)}
                <WorkflowCardSkeleton />
            {/each}
        {:else}
            {#each workflows as wf(wf.id)}
                <WorkflowCard
                        repo={wf.repo}
                        workflowName={wf.name}
                        latestRun={latestByWorkflow.get(wf.id) ?? null}
                />
            {/each}
        {/if}
    </div>
</div>