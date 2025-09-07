export const AdminApi = {
  users: () => fetch('/api/admin/users', { credentials: 'include' }).then(r=>r.json()),
  setRoles: (id, roles) => fetch(`/api/admin/users/${id}/roles`, { method:'PATCH', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ roles }), credentials: 'include' }).then(r=>r.json()),
};
