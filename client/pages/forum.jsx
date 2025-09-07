import Layout from "../layout/Layout";
import { useEffect, useState } from "react";
import { Forums, Threads } from "../lib/api";
import { Link, useSearchParams } from "react-router-dom";

export default function ForumPage() {
  const [params, setParams] = useSearchParams();
  const forum = params.get('forum') || '';
  const [forums, setForums] = useState([]);
  const [threads, setThreads] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function load(){
    setLoading(true); setError('');
    try {
      const [fs, ts] = await Promise.all([Forums.list(), Threads.list(forum)]);
      setForums(fs.items||[]);
      setThreads(ts.items||[]);
    } catch(e){ setError(String(e)); } finally { setLoading(false); }
  }
  useEffect(()=>{ load(); }, [forum]);

  return (
    <Layout>
      <div className="grid lg:grid-cols-[260px,1fr,320px] gap-6">
        {/* Left sidebar */}
        <aside className="hidden lg:block rounded-2xl backdrop-blur-xl bg-white/10 border border-white/20 p-4 text-white/80">
          <div className="text-white/90 font-semibold mb-3">Boards</div>
          <ul className="space-y-2 text-sm">
            {forums.map(f => (
              <li key={f._id}>
                <Link to={`/forum?forum=${f.slug}`} className={`block px-3 py-2 rounded-md ${forum===f.slug? 'bg-white/10 text-white': 'hover:bg-white/5'}`}>/{f.slug} — {f.name}</Link>
              </li>
            ))}
            {forums.length===0 && <li className="text-white/50">No forums yet.</li>}
          </ul>
          <div className="mt-6 text-xs text-white/50">Public + private forums supported.</div>
        </aside>

        {/* Main list */}
        <main>
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-white">Discussions</h1>
              <p className="mt-1 text-white/70">{forum?`/${forum}`:'All boards'}</p>
            </div>
            <AskButton currentForum={forum} onCreated={()=>load()} />
          </div>

          {loading && <div className="mt-6 text-white/70">Loading…</div>}
          {error && <div className="mt-6 text-red-400">{error}</div>}

          <ul className="mt-6 space-y-4">
            {threads.map(t => (
              <li key={t._id} className="rounded-2xl backdrop-blur-xl bg-white/10 border border-white/20 p-5">
                <Link to={`/thread/${t._id}`} className="text-white font-semibold hover:underline">{t.title}</Link>
                <div className="mt-1 text-xs text-white/60">Updated {new Date(t.updatedAt).toLocaleString?.() || ''}</div>
              </li>
            ))}
            {!loading && threads.length===0 && <li className="text-white/60">No discussions yet.</li>}
          </ul>
        </main>

        {/* Right sidebar */}
        <aside className="hidden lg:block space-y-4">
          <div className="rounded-2xl backdrop-blur-xl bg-white/10 border border-white/20 p-4 text-white/80">
            <div className="font-semibold text-white">Stats</div>
            <div className="mt-2 text-sm">Forums: {forums.length}</div>
            <div className="text-sm">Threads: {threads.length}</div>
          </div>
          <CreateForumCard onCreated={()=>load()} />
        </aside>
      </div>
    </Layout>
  );
}

function AskButton({ currentForum, onCreated }){
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [err, setErr] = useState('');
  const [saving, setSaving] = useState(false);

  async function submit(e){
    e.preventDefault(); setSaving(true); setErr('');
    try { await Threads.create({ forumSlug: currentForum, title, content }); setOpen(false); setTitle(''); setContent(''); onCreated?.(); }
    catch(e){ setErr(String(e)); } finally { setSaving(false); }
  }

  return (
    <div>
      <button onClick={()=>setOpen(true)} className="btn-primary">Ask a question</button>
      {open && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/60 p-4" onClick={()=>setOpen(false)}>
          <div className="w-full max-w-xl rounded-2xl backdrop-blur-2xl bg-white/10 border border-white/20 p-6" onClick={(e)=>e.stopPropagation()}>
            <div className="text-white font-semibold">Ask a question</div>
            <form onSubmit={submit} className="mt-3 space-y-3">
              <input value={title} onChange={(e)=>setTitle(e.target.value)} placeholder="Title" className="w-full rounded-lg bg-black/40 ring-1 ring-red-500/40 px-3 py-2 text-white placeholder-white/40" />
              <textarea value={content} onChange={(e)=>setContent(e.target.value)} rows={5} placeholder="Describe your question" className="w-full rounded-lg bg-black/40 ring-1 ring-red-500/40 px-3 py-2 text-white placeholder-white/40" />
              {err && <div className="text-red-400 text-sm">{err}</div>}
              <div className="flex justify-end gap-2">
                <button type="button" onClick={()=>setOpen(false)} className="btn-ghost">Cancel</button>
                <button disabled={saving || !title} className="btn-primary disabled:opacity-60">{saving? 'Posting…':'Post'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

function CreateForumCard({ onCreated }) {
  const [name, setName] = useState("");
  const [visibility, setVisibility] = useState("public");
  const [saving, setSaving] = useState(false);
  const [err, setErr] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setErr("");
    try {
      await Forums.create({ name, visibility });
      setName("");
      setVisibility("public");
      onCreated?.();
    } catch (e) {
      setErr(e.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="rounded-2xl border border-white/20 bg-white/10 p-4 text-white">
      <div className="font-semibold">Create a forum</div>
      <form onSubmit={submit} className="mt-3 space-y-3">
        <input value={name} onChange={(e)=>setName(e.target.value)} placeholder="Forum name" className="w-full rounded-md bg-black/40 ring-1 ring-red-500/40 px-3 py-2 text-white placeholder-white/40" />
        <select value={visibility} onChange={(e)=>setVisibility(e.target.value)} className="w-full rounded-md bg-black/40 ring-1 ring-red-500/40 px-3 py-2 text-white">
          <option value="public">Public</option>
          <option value="private">Private</option>
        </select>
        {err && <div className="text-sm text-red-400">{err}</div>}
        <button disabled={saving || !name} className="w-full btn-primary disabled:opacity-60">{saving?"Creating…":"Create"}</button>
      </form>
    </div>
  );
}
