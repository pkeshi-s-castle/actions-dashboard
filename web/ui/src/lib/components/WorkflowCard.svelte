<script lang="ts">
    import RunStatusPill from './RunStatusPill.svelte';
    import type { WorkflowRun } from '$lib/types';

    export let repo: string;
    export let workflowName: string;
    export let latestRun: WorkflowRun | null = null;

    const ago = (iso: string) => {
        const ms = Date.now() - new Date(iso).getTime();
        const m = Math.floor(ms / 60000);
        if (m < 1) return 'just now';
        if (m < 60) return `${m}m ago`;
        const h = Math.floor(m / 60);
        return `${h}h ago`;
    };
</script>

<div
        class="group relative rounded-xl border bg-white p-4 shadow-sm transition hover:border-slate-300 hover:shadow-md"
>
    <div class="flex items-start justify-between gap-3">
        <div class="min-w-0">
            <div class="truncate text-sm text-slate-500">{repo}</div>
            <div class="truncate text-lg font-semibold">{workflowName}</div>
        </div>

        {#if latestRun}
            <RunStatusPill run={latestRun} />
        {:else}
            <span class="text-xs text-slate-400">No runs</span>
        {/if}
    </div>

    {#if latestRun}
        <div class="mt-3 text-sm text-slate-600">
            <div class="flex flex-wrap items-center gap-2">
                <span class="font-medium">{latestRun.branch}</span>
                <span class="text-slate-400">•</span>
                <span>{latestRun.event}</span>
                <span class="text-slate-400">•</span>
                <span class="text-slate-500">{ago(latestRun.updated_at)}</span>
            </div>

            <div class="mt-3 flex items-center gap-3 opacity-0 transition group-hover:opacity-100">
                <!-- eslint-disable-next-line svelte/no-navigation-without-resolve -->
                <a class="text-blue-600 hover:underline" href={latestRun.html_url} target="_blank" rel="noreferrer">
                    Open in GitHub ↗
                </a>
            </div>
        </div>
    {/if}
</div>