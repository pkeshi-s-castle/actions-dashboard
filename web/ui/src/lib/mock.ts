import type { Workflow, WorkflowRun } from './types';

export const workflows: Workflow[] = [
	{ id: 1, name: 'build.yml', path: '.github/workflows/build.yml', repo: 'Dumberdore/pipedash' },
	{ id: 2, name: 'deploy.yml', path: '.github/workflows/deploy.yml', repo: 'Dumberdore/pipedash' },
	{ id: 3, name: 'lint.yml', path: '.github/workflows/lint.yml', repo: 'Dumberdore/pipedash' }
];

export const runs: WorkflowRun[] = [
	{
		id: 101,
		workflow_id: 1,
		repo: 'Dumberdore/pipedash',
		workflow_name: 'build.yml',
		status: 'completed',
		conclusion: 'success',
		branch: 'main',
		event: 'push',
		actor: 'Dumberdore',
		created_at: new Date(Date.now() - 1000 * 60 * 22).toISOString(),
		updated_at: new Date(Date.now() - 1000 * 60 * 18).toISOString(),
		html_url: 'https://github.com/Dumberdore/pipedash/actions/runs/101'
	},
	{
		id: 102,
		workflow_id: 2,
		repo: 'Dumberdore/pipedash',
		workflow_name: 'deploy.yml',
		status: 'in_progress',
		conclusion: null,
		branch: 'main',
		event: 'workflow_dispatch',
		actor: 'Dumberdore',
		created_at: new Date(Date.now() - 1000 * 60 * 6).toISOString(),
		updated_at: new Date(Date.now() - 1000 * 30).toISOString(),
		html_url: 'https://github.com/Dumberdore/pipedash/actions/runs/102'
	},
	{
		id: 103,
		workflow_id: 3,
		repo: 'Dumberdore/pipedash',
		workflow_name: 'lint.yml',
		status: 'completed',
		conclusion: 'failure',
		branch: 'feature/ui',
		event: 'pull_request',
		actor: 'octocat',
		created_at: new Date(Date.now() - 1000 * 60 * 55).toISOString(),
		updated_at: new Date(Date.now() - 1000 * 60 * 52).toISOString(),
		html_url: 'https://github.com/Dumberdore/pipedash/actions/runs/103'
	}
];
