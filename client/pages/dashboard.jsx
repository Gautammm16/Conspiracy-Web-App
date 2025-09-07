import Layout from "../layout/Layout";
import { useEffect, useMemo, useState } from "react";
import { Auth } from "../lib/auth";
import { Forums } from "../lib/api";
import { AdminApi } from "../lib/admin";

export default function Dashboard() {
  const [user, setUser] = useState(null);
  useEffect(()=>{ Auth.me().then(r=>{ if(!r.error) setUser(r.user); }); },[]);
  const role = useMemo(()=> (user?.roles||[])[0] || 'user', [user]);

  return (
    <Layout>
      <div className="space-y-6">
        <h1 className="text-4xl font-black text-white tracking-tight">Dashboard</h1>
        {!user && <div className="text-white/70">Sign in to access dashboard.</div>}
        {user && (
          <div className="grid lg:grid-cols-3 gap-6">
            <UserPanel user={user} />
            {(user.roles||[]).includes('creator') && <CreatorPanel />}
            {(user.roles||[]).includes('admin') && <AdminPanel />}
          </div>
        )}
      </div>
    </Layout>
  );
}

function Card({ title, children }) {
  return (
    <div className="rounded-2xl backdrop-blur-xl bg-white/10 border border-white/20 p-6">
      <div className="text-white font-semibold">{title}</div>
      <div className="mt-3 text-white/80 text-sm">{children}</div>
    </div>
  );
}

function UserPanel({ user }) {
  return (
    <Card title="User">
      <div>Username: <span className="font-semibold">{user.username}</span></div>
      <div className="mt-2">Roles: {(user.roles||[]).join(', ')}</div>
    </Card>
  );
}

function CreatorPanel() {
  const [name, setName] = useState("");
  const [visibility, setVisibility] = useState("private");
  const [msg, setMsg] = useState("");
  async function createForum(e){
    e.preventDefault();
    setMsg("Creating forum…");
    const r = await Forums.create({ name, visibility }).catch(err=>({ error: err.message }));
    setMsg(r.error? r.error : `Created: ${r.item?.slug}`);
  }
  return (
    <Card title="Creator">
      <form onSubmit={createForum} className="space-y-2">
        <input value={name} onChange={(e)=>setName(e.target.value)} placeholder="New forum name" className="w-full rounded-lg bg-black/40 ring-1 ring-red-500/40 px-3 py-2 text-white placeholder-white/40" />
        <select value={visibility} onChange={(e)=>setVisibility(e.target.value)} className="w-full rounded-lg bg-black/40 ring-1 ring-red-500/40 px-3 py-2 text-white">
          <option value="public">Public</option>
          <option value="private">Private</option>
        </select>
        <button className="btn-primary w-full">Create forum</button>
      </form>
      {msg && <div className="mt-2 text-xs">{msg}</div>}
    </Card>
  );
}

function AdminPanel() {
  const [users, setUsers] = useState([]);
  const [err, setErr] = useState("");
  async function load(){
    const r = await AdminApi.users().catch(e=>({ error: e.message }));
    if(r.error) setErr(r.error); else setUsers(r.items||[]);
  }
  useEffect(()=>{ load(); },[]);

  async function setRoles(id, roles){
    const r = await AdminApi.setRoles(id, roles).catch(e=>({ error: e.message }));
    if(!r.error) load();
  }

  return (
    <Card title="Admin">
      {err && <div className="text-red-400">{err}</div>}
      <div className="space-y-2 max-h-72 overflow-auto">
        {users.map(u=> (
          <div key={u._id} className="flex items-center justify-between gap-2">
            <div className="text-white/90 text-sm">{u.username} <span className="text-white/50">[{(u.roles||[]).join(', ')}]</span></div>
            <div className="flex gap-1">
              <button onClick={()=>setRoles(u._id, ['user'])} className="btn-ghost text-xs">User</button>
              <button onClick={()=>setRoles(u._id, ['creator'])} className="btn-ghost text-xs">Creator</button>
              <button onClick={()=>setRoles(u._id, ['admin'])} className="btn-primary text-xs">Admin</button>
            </div>
          </div>
        ))}
        {users.length===0 && <div className="text-white/60 text-sm">No users yet.</div>}
      </div>
    </Card>
  );
}
