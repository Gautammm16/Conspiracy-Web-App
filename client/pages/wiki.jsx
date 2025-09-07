import Layout from "../layout/Layout";
import { useEffect, useMemo, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { Articles } from "../lib/api";
import { WikiExternal } from "../lib/wiki";

export default function WikiPage() {
  const [params] = useSearchParams();
  const q = params.get("q") || "";
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let ignore = false;
    setLoading(true);
    setError("");
    Articles.search(q)
      .then((res) => !ignore && setItems(res.items))
      .catch((e) => !ignore && setError(e.message))
      .finally(() => !ignore && setLoading(false));
    return () => {
      ignore = true;
    };
  }, [q]);

  const [ext, setExt] = useState([]);
  useEffect(()=>{
    let off=false;
    WikiExternal.search(q || 'conspiracy theories').then(r=>{ if(!off) setExt(r.items||[]); });
    return ()=>{ off=true; };
  }, [q]);

  return (
    <Layout>
      <div className="grid lg:grid-cols-[2fr,1fr] gap-8">
        <div>
          <h1 className="text-3xl font-bold text-white">Wiki</h1>
          <p className="mt-1 text-white/70">Community-curated archive of conspiracy theories. Query: {q || "All"}</p>
          <div className="mt-6">
            {loading && <div className="text-white/70">Loading…</div>}
            {error && <div className="text-red-400">{error}</div>}
            <ul className="space-y-4">
              {items.map((a) => (
                <li key={a._id} className="rounded-2xl backdrop-blur-xl border border-white/20 bg-white/10 p-4">
                  <div className="text-white font-semibold">{a.title}</div>
                  <div className="text-xs text-white/50 mt-1">Tags: {(a.tags || []).join(", ")}</div>
                  <p className="mt-2 text-white/70 line-clamp-3 whitespace-pre-wrap">{a.content}</p>
                </li>
              ))}
              {!loading && items.length === 0 && (
                <div className="text-white/60">No results.</div>
              )}
            </ul>

            <div className="mt-10">
              <div className="text-white/80 font-semibold mb-3">From Wikipedia</div>
              <ul className="grid md:grid-cols-2 gap-4">
                {ext.map((p)=> (
                  <li key={p.id} className="rounded-lg border border-white/10 bg-white/5 p-4 flex gap-3">
                    {p.thumbnail && <img src={p.thumbnail} alt="" className="h-16 w-16 object-cover rounded"/>}
                    <div>
                      <Link to={`/wiki/page/${p.id}`} className="text-red-400 hover:text-red-300 font-semibold">{p.title}</Link>
                      <p className="mt-1 text-xs text-white/70 line-clamp-3">{p.extract}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        <aside>
          <CreateArticleCard onCreated={(a) => setItems((v) => [a, ...v])} />
        </aside>
      </div>
    </Layout>
  );
}

function CreateArticleCard({ onCreated }) {
  const [title, setTitle] = useState("");
  const [tags, setTags] = useState("");
  const [content, setContent] = useState("");
  const [saving, setSaving] = useState(false);
  const [err, setErr] = useState("");

  const disabled = useMemo(() => !title || !content, [title, content]);

  const submit = async (e) => {
    e.preventDefault();
    if (disabled) return;
    setSaving(true);
    setErr("");
    try {
      const res = await Articles.create({ title, content, tags: tags.split(',').map((t)=>t.trim()).filter(Boolean) });
      onCreated?.(res.item);
      setTitle("");
      setTags("");
      setContent("");
    } catch (e) {
      setErr(e.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="rounded-xl border border-white/10 bg-white/5 p-4">
      <div className="text-white font-semibold">Submit an article</div>
      <form onSubmit={submit} className="mt-3 space-y-3">
        <input value={title} onChange={(e)=>setTitle(e.target.value)} placeholder="Title" className="w-full rounded-md bg-black/40 ring-1 ring-white/20 px-3 py-2 text-white placeholder-white/40" />
        <input value={tags} onChange={(e)=>setTags(e.target.value)} placeholder="Tags (comma separated)" className="w-full rounded-md bg-black/40 ring-1 ring-white/20 px-3 py-2 text-white placeholder-white/40" />
        <textarea value={content} onChange={(e)=>setContent(e.target.value)} placeholder="Write content in Markdown or plain text" rows={6} className="w-full rounded-md bg-black/40 ring-1 ring-white/20 px-3 py-2 text-white placeholder-white/40" />
        {err && <div className="text-sm text-red-400">{err}</div>}
        <button disabled={saving || disabled} className="w-full rounded-md bg-white text-black font-semibold py-2.5 disabled:opacity-60">{saving?"Saving…":"Publish"}</button>
      </form>
    </div>
  );
}
