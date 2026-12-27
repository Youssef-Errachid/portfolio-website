import { apiFetch, getStoredToken } from './http';
import { normalizeContentResponse } from './contentApi';

function requireToken() {
  const token = getStoredToken();
  if (!token) throw new Error('Not authenticated');
  return token;
}

export async function loginAdmin(username, password) {
  const data = await apiFetch('/api/auth/login', {
    method: 'POST',
    body: { username, password },
  });
  return data;
}

export function fetchCurrentAdmin(token) {
  return apiFetch('/api/auth/me', { token });
}

export function fetchAdminContent(token = requireToken()) {
  return apiFetch('/api/admin/content', { token }).then(normalizeContentResponse);
}

export function fetchAdminProjects(token = requireToken()) {
  return apiFetch('/api/admin/projects', { token });
}

export function savePortfolio({ content, projects, version }, token = requireToken()) {
  return apiFetch('/api/admin/portfolio', {
    method: 'PUT',
    token,
    body: {
      content,
      version,
      projects: projects.map((project, index) => ({ ...project, order: index })),
    },
  }).then(normalizeContentResponse);
}

export function uploadImage(file, token = requireToken()) {
  const form = new FormData();
  form.append('file', file);
  return apiFetch('/api/admin/uploads', {
    method: 'POST',
    token,
    body: form,
  });
}

export function createProject(project, token = requireToken()) {
  return apiFetch('/api/admin/projects', {
    method: 'POST',
    token,
    body: project,
  });
}

export function updateProject(id, project, token = requireToken()) {
  return apiFetch(`/api/admin/projects/${encodeURIComponent(id)}`, {
    method: 'PUT',
    token,
    body: project,
  });
}

export function deleteProject(id, token = requireToken()) {
  return apiFetch(`/api/admin/projects/${encodeURIComponent(id)}`, {
    method: 'DELETE',
    token,
  });
}

export function reorderProjects(ids, token = requireToken()) {
  return apiFetch('/api/admin/projects/reorder', {
    method: 'PUT',
    token,
    body: { ids },
  });
}
