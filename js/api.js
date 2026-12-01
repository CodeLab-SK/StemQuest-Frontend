const API = {
  baseUrl: () => (window.STEMQUEST_API_URL || window.location.origin).replace(/\/+$/, ''),
  token: () => localStorage.getItem('token'),
  username: () => localStorage.getItem('username') || '',

  async call(path, method = 'GET', body) {
    const headers = { 'Content-Type': 'application/json' };
    if (API.token()) headers.Authorization = 'Bearer ' + API.token();
    let res;
    try {
      res = await fetch(API.baseUrl() + path, { method, headers, body: body ? JSON.stringify(body) : undefined });
    } catch {
      return { ok: false, data: { error: 'Server se connect nahi ho paya' } };
    }
    const data = await res.json().catch(() => ({}));
    if (res.status === 401 && !path.startsWith('/auth')) API.logout(); // token expire
    return { ok: res.ok, data };
  },

  async login(email, password) {
    const r = await API.call('/auth/login', 'POST', { email, password });
    if (r.ok) API.save(r.data);
    return r;
  },
  async register(username, email, password) {
    const r = await API.call('/auth/register', 'POST', { username, email, password });
    if (r.ok) API.save(r.data);
    return r;
  },
  save(d) {
    localStorage.setItem('token', d.token);
    localStorage.setItem('username', d.username);
  },
  requireLogin() { if (!API.token()) location.href = '/login.html'; },
  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    location.href = '/login.html';
  }
};
