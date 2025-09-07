import Layout from "../layout/Layout";
import { useState } from "react";
import { Requests } from "../lib/requests";

export default function CreatorsPage() {
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");

  async function submit(e){
    e.preventDefault(); setErr(""); setMsg("");
    const fd = new FormData(e.currentTarget);
    const payload = Object.fromEntries(fd.entries());
    const r = await Requests.creator(payload);
    if(r.error) setErr(r.error); else { setMsg("Request received. We will contact you."); e.currentTarget.reset(); }
  }

  return (
    <Layout>
      <div className="grid lg:grid-cols-2 gap-8">
        <div className="rounded-2xl backdrop-blur-xl bg-white/10 border border-white/20 p-8 text-white">
          <h1 className="text-4xl font-black">Creator Spaces</h1>
          <p className="mt-3 text-white/80">Launch a branded wiki page and forum for your audience. Monetize with subscriptions and private boards, show badges, and integrate your donation links.</p>
          <ul className="mt-4 space-y-2 text-white/80 text-sm">
            <li>• Branded profile + hero art</li>
            <li>• Dedicated public + private forums</li>
            <li>• Donor/Member badges on your space</li>
            <li>• SEO‑optimized wiki entries</li>
          </ul>
        </div>
        <div className="rounded-2xl backdrop-blur-xl bg-white/10 border border-white/20 p-8 text-white">
          <div className="text-xl font-semibold">Apply for a Creator Space</div>
          <form onSubmit={submit} className="mt-4 space-y-3">
            <input name="name" placeholder="Name / Channel" className="w-full rounded-lg bg-black/40 ring-1 ring-red-500/40 px-3 py-2 text-white placeholder-white/40" />
            <input name="email" type="email" placeholder="Email" className="w-full rounded-lg bg-black/40 ring-1 ring-red-500/40 px-3 py-2 text-white placeholder-white/40" />
            <input name="channel" placeholder="Link to channel (YouTube, X, etc.)" className="w-full rounded-lg bg-black/40 ring-1 ring-red-500/40 px-3 py-2 text-white placeholder-white/40" />
            <textarea name="message" rows={4} placeholder="Tell us about your work" className="w-full rounded-lg bg-black/40 ring-1 ring-red-500/40 px-3 py-2 text-white placeholder-white/40" />
            {err && <div className="text-sm text-red-400">{err}</div>}
            {msg && <div className="text-sm text-green-400">{msg}</div>}
            <button className="btn-primary w-full">Submit</button>
          </form>
        </div>
      </div>
    </Layout>
  );
}
