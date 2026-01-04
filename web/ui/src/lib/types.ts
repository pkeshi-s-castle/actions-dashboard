export type RunConclusion =
	| 'success'
	| 'failure'
	| 'cancelled'
	| 'skipped'
	| 'timed_out'
	| 'neutral'
	| 'action_required'
	| 'stale';

export type Workflow = {
	id: number;
	name: string;
	path: string;
	repo: string; // "owner/repo"
};

export type WorkflowRun = {
	id: number;
	workflow_id: number;
	repo: string;
	workflow_name: string;
	status: 'queued' | 'in_progress' | 'completed';
	conclusion: RunConclusion | null;
	branch: string;
	event: string;
	actor: string;
	created_at: string;
	updated_at: string;
	html_url: string;
};
