import { apiFetch } from './http';
import { DEFAULT_CONTENT, DEFAULT_PROJECTS } from '../../../data/defaultContent';

function normalizeProject(project, index) {
  return {
    id: project.id,
    title: project.title ?? '',
    cat: project.cat ?? '',
    img: project.img ?? '',
    alt: project.alt ?? '',
    github: project.github ?? '',
    demo: project.demo ?? '',
    desc: project.desc ?? '',
    overview: project.overview ?? '',
    tech: Array.isArray(project.tech) ? project.tech : [],
    features: Array.isArray(project.features) ? project.features : [],
    challenges: project.challenges ?? '',
    screenshots: Array.isArray(project.screenshots) ? project.screenshots : [],
    featured: Boolean(project.featured),
    published: project.published !== false,
    order: Number.isFinite(project.order) ? project.order : index,
  };
}

export function normalizeProjects(projects) {
  return (Array.isArray(projects) ? projects : []).map(normalizeProject);
}

export function normalizeContentResponse(data) {
  if (!data || typeof data !== 'object' || !data.content || !Array.isArray(data.projects)) {
    throw new Error('Unexpected content response from server');
  }
  return {
    content: data.content,
    projects: normalizeProjects(data.projects),
    version: data.version ?? null,
    updatedAt: data.updatedAt ?? null,
  };
}

export function getFallbackContent() {
  return {
    content: DEFAULT_CONTENT,
    projects: normalizeProjects(DEFAULT_PROJECTS),
    version: null,
    updatedAt: null,
  };
}

export async function fetchPublicContent(signal) {
  const data = await apiFetch('/api/content', { signal });
  return normalizeContentResponse(data);
}
