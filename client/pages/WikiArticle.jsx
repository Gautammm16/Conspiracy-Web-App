import Layout from "../layout/Layout";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export default function WikiArticle() {
  const { id } = useParams();
  const [item, setItem] = useState(null);
  const [err, setErr] = useState("");

  useEffect(() => {
    fetch(`/api/wiki/page-rich?id=${id}`)
      .then((r) => r.json())
      .then((d) => setItem(d.item))
      .catch((e) => setErr(String(e)));
  }, [id]);

  return (
    <Layout>
      <div className="rounded-2xl overflow-hidden shadow-2xl shadow-black/40 grid lg:grid-cols-[360px,1fr,280px] border border-white/10 bg-white">
        {/* Left info panel */}
        <div className="bg-black text-white relative">
          {item?.thumbnail && (
            <img src={item.thumbnail} alt="" className="w-full h-[360px] object-cover opacity-90" />
          )}
          <div className="p-6">
            <h1 className="text-4xl font-black leading-tight">{item?.title || "Loading…"}</h1>
            <div className="mt-6 text-sm text-white/70 space-y-1">
              <div>Source: Wikipedia</div>
              {item?.url && <a href={item.url} target="_blank" rel="noreferrer" className="text-red-500 hover:text-red-400">Open original →</a>}
            </div>
          </div>
        </div>
        {/* Main content */}
        <div className="bg-white text-black">
          <article className="p-10 prose prose-slate max-w-none">
            {item?.html ? (
              <div dangerouslySetInnerHTML={{ __html: item.html }} />
            ) : (
              <div className="text-gray-500">Fetching content… {err && <span className="text-red-500">{err}</span>}</div>
            )}
          </article>
        </div>
        {/* Right index */}
        <aside className="hidden lg:block bg-white/95 border-l border-gray-200 p-6">
          <div className="text-sm font-semibold text-gray-900">Overview</div>
          <nav className="mt-3 space-y-2 text-sm">
            {(item?.sections||[]).filter(s=>Number(s.index)>0).map((s)=> (
              <a key={s.index} href={`#${s.anchor}`} className="block text-gray-600 hover:text-red-600">{s.line}</a>
            ))}
          </nav>
        </aside>
      </div>
    </Layout>
  );
}
