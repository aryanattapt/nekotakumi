import { error } from '@sveltejs/kit';
import { getProject, projects } from '$lib/projects';

export function load({ params }) {
	const index = projects.findIndex((p) => p.slug === params.slug);
	const project = index >= 0 ? projects[index] : getProject(params.slug);

	if (!project) {
		error(404, 'Experiment not found');
	}

	const prevProject = index > 0 ? projects[index - 1] : null;
	const nextProject = index >= 0 && index < projects.length - 1 ? projects[index + 1] : null;

	return { project, prevProject, nextProject };
}
