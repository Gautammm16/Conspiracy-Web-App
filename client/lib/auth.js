export const Auth = {
  me: () => fetch('/api/auth/me', { credentials: 'include' }).then(r=>r.json()),
  register: (payload) => fetch('/api/auth/register', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(payload), credentials: 'include' }).then(r=>r.json()),
  login: (payload) => fetch('/api/auth/login', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(payload), credentials: 'include' }).then(r=>r.json()),
  logout: () => fetch('/api/auth/logout', { method:'POST', credentials: 'include' }).then(r=>r.json()),
};
