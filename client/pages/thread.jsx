import Layout from "../layout/Layout";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Threads } from "../lib/api";

export default function ThreadPage(){
  const { id } = useParams();
  const [data, setData] = useState({ item:null, posts:[] });
  const [text, setText] = useState("");
  const [err, setErr] = useState("");

  useEffect(()=>{ Threads.get(id).then(setData).catch(e=>setErr(e.message)); },[id]);

  async function submit(e){
    e.preventDefault();
    setErr("");
    try { await Threads.reply(id, { content: text }); setText(""); const d = await Threads.get(id); setData(d); } catch(e){ setErr(e.message); }
  }

  return (
    <Layout>
      <div className="grid lg:grid-cols-[1fr,320px] gap-8">
        <div>
          <h1 className="text-3xl font-bold text-white">{data.item?.title || 'Thread'}</h1>
          <div className="mt-4 space-y-3">
            {data.posts.map(p=> (
              <div key={p._id} className="rounded-2xl backdrop-blur-xl bg-white/10 border border-white/20 p-4 text-white/90">
                <div className="whitespace-pre-wrap">{p.content}</div>
              </div>
            ))}
          </div>
          <form onSubmit={submit} className="mt-6 space-y-2">
            <textarea value={text} onChange={(e)=>setText(e.target.value)} rows={4} placeholder="Write a reply" className="w-full rounded-lg bg-black/40 ring-1 ring-red-500/40 px-3 py-2 text-white placeholder-white/40" />
            {err && <div className="text-red-400 text-sm">{err}</div>}
            <button className="btn-primary">Post reply</button>
          </form>
        </div>
        <aside className="hidden lg:block">
          <div className="rounded-2xl backdrop-blur-xl bg-white/10 border border-white/20 p-4 text-white/80">
            <div className="font-semibold text-white">Thread info</div>
            <div className="mt-2 text-sm">Posts: {data.posts.length}</div>
            <a href="/forum" className="mt-4 inline-block btn-ghost">← Back to Forums</a>
          </div>
        </aside>
      </div>
    </Layout>
  );
}
