<script lang="ts">
    import type { WorkflowRun } from '$lib/types';
    export let run: WorkflowRun;

    const label = () => {
        if (run.status !== 'completed') return run.status.replace('_', ' ');
        return run.conclusion ?? 'completed';
    };

    const cls = () => {
        const s = label();
        if (s === 'success') return 'bg-green-100 text-green-800 ring-green-200';
        if (s === 'failure') return 'bg-red-100 text-red-800 ring-red-200';
        if (s === 'in progress') return 'bg-blue-100 text-blue-800 ring-blue-200';
        if (s === 'queued') return 'bg-yellow-100 text-yellow-800 ring-yellow-200';
        if (s === 'cancelled') return 'bg-slate-200 text-slate-800 ring-slate-300';
        return 'bg-slate-100 text-slate-800 ring-slate-200';
    };
</script>

<span class={"inline-flex items-center rounded-full px-2 py-1 text-xs font-medium ring-1 ring-inset " + cls()}>
	{label()}
</span>