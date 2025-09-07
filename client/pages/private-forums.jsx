import Layout from "../layout/Layout";
import { useState } from "react";
import { Requests } from "../lib/requests";

export default function PrivateForumsPage(){
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");

  async function submit(e){
    e.preventDefault(); setErr(""); setMsg("");
    const fd = new FormData(e.currentTarget); const payload = Object.fromEntries(fd.entries());
    const r = await Requests.privateForum(payload);
    if(r.error) setErr(r.error); else { setMsg("Request received."); e.currentTarget.reset(); }
  }

  return (
    <Layout>
      <div className="grid lg:grid-cols-2 gap-8">
        <div className="rounded-2xl backdrop-blur-xl bg-white/10 border border-white/20 p-8 text-white">
          <h1 className="text-4xl font-black">Private Forums</h1>
          <p className="mt-3 text-white/80">Create members‑only spaces for your team or community. Choose member limits and pricing tiers, manage roles, and integrate payments.</p>
          <ul className="mt-4 space-y-2 text-white/80 text-sm">
            <li>• Invite‑only access with roles</li>
            <li>• Member caps by tier</li>
            <li>• Annual plans with low INR pricing</li>
            <li>• Badge + SSO integration</li>
          </ul>
        </div>
        <div className="rounded-2xl backdrop-blur-xl bg-white/10 border border-white/20 p-8 text-white">
          <div className="text-xl font-semibold">Request a Private Forum</div>
          <form onSubmit={submit} className="mt-4 space-y-3">
            <input name="name" placeholder="Organization / Forum name" className="w-full rounded-lg bg-black/40 ring-1 ring-red-500/40 px-3 py-2 text-white placeholder-white/40" />
            <input name="email" type="email" placeholder="Contact email" className="w-full rounded-lg bg-black/40 ring-1 ring-red-500/40 px-3 py-2 text-white placeholder-white/40" />
            <input name="members" placeholder="Expected members (e.g. 100)" className="w-full rounded-lg bg-black/40 ring-1 ring-red-500/40 px-3 py-2 text-white placeholder-white/40" />
            <textarea name="purpose" rows={4} placeholder="Purpose / audience" className="w-full rounded-lg bg-black/40 ring-1 ring-red-500/40 px-3 py-2 text-white placeholder-white/40" />
            {err && <div className="text-sm text-red-400">{err}</div>}
            {msg && <div className="text-sm text-green-400">{msg}</div>}
            <div className="flex gap-2">
              <a href="/pricing#private" className="btn-ghost">See Pricing</a>
              <button className="btn-primary">Send request</button>
            </div>
          </form>
        </div>
      </div>
    </Layout>
  );
}
