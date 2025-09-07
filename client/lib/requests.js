export const Requests = {
  creator: (payload) => fetch('/api/requests/creator', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(payload), credentials:'include' }).then(r=>r.json()),
  privateForum: (payload) => fetch('/api/requests/private-forum', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(payload), credentials:'include' }).then(r=>r.json()),
};
