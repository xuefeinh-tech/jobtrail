const BASE_URL = (process.env.VUE_APP_API_URL || 'http://localhost:3000/api').replace(/\/$/, '');

async function request(path, options = {}) {
  const response = await fetch(BASE_URL + path, {
    headers: { 'Content-Type': 'application/json' },
    ...options
  });
  let data = null;
  try {
    data = await response.json();
  } catch (err) {
    data = null;
  }
  if (!response.ok) {
    throw new Error((data && data.error) || 'Request failed (' + response.status + ')');
  }
  return data;
}

export function getApplications(filters = {}) {
  const params = new URLSearchParams();
  Object.keys(filters).forEach((key) => {
    if (filters[key]) params.append(key, filters[key]);
  });
  const query = params.toString();
  return request(query ? '?' + query : '');
}

export function getStats() {
  return request('/stats');
}

export function createApplication(application) {
  return request('', { method: 'POST', body: JSON.stringify(application) });
}

export function updateApplication(id, application) {
  return request('/' + id, { method: 'PUT', body: JSON.stringify(application) });
}

export function updateStatus(id, status) {
  return request('/' + id + '/status', { method: 'PATCH', body: JSON.stringify({ status }) });
}

export function deleteApplication(id) {
  return request('/' + id, { method: 'DELETE' });
}
