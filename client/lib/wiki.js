export const WikiExternal = {
  search: (q) => fetch(`/api/wiki/external${q?`?search=${encodeURIComponent(q)}`:''}`).then(r=>r.json()),
};
