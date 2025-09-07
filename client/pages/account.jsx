import Layout from "../layout/Layout";
import { useEffect, useMemo, useState } from "react";
import { Auth } from "../lib/auth";

export default function AccountPage() {
  const [view, setView] = useState("login");
  const [user, setUser] = useState(null);
  const [err, setErr] = useState("");
  const [show, setShow] = useState(false);
  const [strength, setStrength] = useState(0);

  useEffect(()=>{ Auth.me().then(r=>{ if(!r.error) setUser(r.user); }); },[]);

  function calcStrength(p=""){
    let s=0; if(p.length>=8) s++; if(/[A-Z]/.test(p)) s++; if(/[a-z]/.test(p)) s++; if(/[0-9]/.test(p)) s++; if(/[^A-Za-z0-9]/.test(p)) s++; return s;
  }

  async function submit(e) {
    e.preventDefault(); setErr("");
    const fd = new FormData(e.currentTarget);
    const payload = Object.fromEntries(fd.entries());
    if(view==='register' && (!payload.username || !payload.password)) return setErr('Username and password required');
    const fn = view === "register" ? Auth.register : Auth.login;
    const r = await fn(payload);
    if (r.error) setErr(r.error); else setUser(r.user);
  }

  return (
    <Layout>
      <div className="max-w-5xl mx-auto grid lg:grid-cols-2 gap-8 items-start">
        <div className="rounded-3xl p-8 backdrop-blur-2xl bg-white/10 border border-white/20 shadow-[0_30px_80px_rgba(239,68,68,0.15)]">
          <h1 className="text-5xl font-black text-white tracking-tight">{view==='login'?'Welcome back':'Create your account'}</h1>
          <p className="mt-2 text-white/80">One account for Wiki + Forums. Badges, roles, and subscriptions carry across.</p>
          <div className="mt-6 flex gap-2 text-sm">
            <button onClick={()=>setView("login")} className={`px-3 py-1.5 rounded ${view==='login'?'bg-red-500 text-white':'text-white/90 border border-white/20'}`}>Login</button>
            <button onClick={()=>setView("register")} className={`px-3 py-1.5 rounded ${view==='register'?'bg-red-500 text-white':'text-white/90 border border-white/20'}`}>Register</button>
          </div>
          <form onSubmit={submit} className="mt-6 space-y-4">
            <div>
              <label className="block text-xs text-white/60 mb-1">Username</label>
              <input name="username" placeholder="you" className="w-full rounded-xl bg-black/40 ring-1 ring-red-500/40 px-4 py-3 text-white placeholder-white/40" />
            </div>
            {view==='register' && (
              <div>
                <label className="block text-xs text-white/60 mb-1">Email (optional)</label>
                <input type="email" name="email" placeholder="you@example.com" className="w-full rounded-xl bg-black/40 ring-1 ring-red-500/40 px-4 py-3 text-white placeholder-white/40" />
              </div>
            )}
            <div>
              <label className="block text-xs text-white/60 mb-1">Password</label>
              <div className="relative">
                <input name="password" type={show?'text':'password'} placeholder="••••••••" className="w-full rounded-xl bg-black/40 ring-1 ring-red-500/40 px-4 py-3 text-white placeholder-white/40 pr-12" onChange={(e)=>setStrength(calcStrength(e.target.value))} />
                <button type="button" onClick={()=>setShow(!show)} className="absolute right-2 top-1/2 -translate-y-1/2 text-white/70 text-xs underline">{show?'Hide':'Show'}</button>
              </div>
              {view==='register' && (
                <div className="mt-2 h-2 rounded bg-white/10 overflow-hidden">
                  <div className={`h-full ${strength>=4?'bg-green-400':strength>=3?'bg-yellow-400':'bg-red-400'}`} style={{ width: `${(strength/5)*100}%` }} />
                </div>
              )}
            </div>
            {err && <div className="text-sm text-red-400">{err}</div>}
            <button className="w-full btn-primary text-base py-3">Continue</button>
            <div className="text-xs text-white/60 text-center">By continuing you agree to our Terms and Privacy Policy.</div>
          </form>
          <div className="mt-6 text-center">
            <button onClick={()=>fetch('/api/auth/sso/start',{method:'POST'}).then(r=>r.json()).then(()=>alert('SSO not configured'))} className="btn-ghost">Continue with SSO</button>
          </div>
        </div>

        <div className="hidden lg:block rounded-3xl p-8 backdrop-blur-2xl bg-white/10 border border-white/20">
          {user ? (
            <div className="text-white">
              <div className="text-2xl font-semibold">Signed in as {user.username}</div>
              <div className="mt-2 text-white/70">Roles: {(user.roles||[]).join(', ')||'user'}</div>
              <a href="/dashboard" className="mt-6 inline-block btn-primary">Open Dashboard</a>
            </div>
          ) : (
            <div className="text-white/80 text-sm">
              <div className="text-white font-semibold text-lg">Benefits</div>
              <ul className="mt-3 space-y-2">
                <li>• Single sign‑on across Wiki + Forums</li>
                <li>• Donor and member badges on your profile</li>
                <li>• Creator spaces and private forum access</li>
                <li>• Fast, minimal, mobile‑first experience</li>
              </ul>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}
