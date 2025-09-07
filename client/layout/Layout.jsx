import { Link, useLocation } from "react-router-dom";
import { useMemo } from "react";

const nav = [
  { to: "/wiki", label: "Wiki" },
  { to: "/forum", label: "Forums" },
  { to: "/pricing", label: "Pricing" },
  { to: "/donate", label: "Donate" },
];

import { useEffect, useState } from "react";
import { Auth } from "../lib/auth";

export default function Layout({ children }) {
  const { pathname } = useLocation();
  const active = useMemo(() => pathname, [pathname]);
  const [user, setUser] = useState(null);

  useEffect(() => {
    Auth.me().then((r)=>{ if(!r.error) setUser(r.user); }).catch(()=>{});
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground antialiased relative">
      <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(1200px_600px_at_10%_-10%,#ef4444_0%,transparent_60%),radial-gradient(1000px_500px_at_100%_120%,#f472b6_0%,transparent_60%)]" />
      <Header active={active} user={user} onLogout={async ()=>{ await Auth.logout(); setUser(null); }} />
      <main className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto pt-24 pb-16">{children}</main>
      <Footer />
    </div>
  );
}

function Header({ active, user, onLogout }) {
  return (
    <header className="fixed inset-x-0 top-0 z-40 backdrop-blur-xl bg-black/40 border-b border-white/10 shadow-[0_10px_30px_rgba(239,68,68,0.15)]">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-4 sm:px-6 lg:px-8 h-16">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-cyan-400 to-violet-500 ring-1 ring-white/20" />
          <span className="font-extrabold tracking-tight text-white text-lg">
            Obscura<span className="text-cyan-400">Net</span>
          </span>
        </Link>
        <nav className="hidden md:flex items-center gap-1">
          {nav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors hover:text-white hover:bg-white/5 ${
                active.startsWith(n.to) ? "text-white bg-white/5 ring-1 ring-red-500/50" : "text-white/80"
              }`}
            >
              {n.label}
            </Link>
          ))}
          {user && (
            <Link
              to="/dashboard"
              className={`ml-1 px-3 py-2 rounded-md text-sm font-medium transition-colors hover:text-white hover:bg-white/5 ${
                active.startsWith('/dashboard') ? 'text-white bg-white/5 ring-1 ring-red-500/50' : 'text-white/80'
              }`}
            >
              Dashboard
            </Link>
          )}
        </nav>
        <div className="flex items-center gap-2">
          {user ? (
            <>
              <span className="text-white/80 text-sm">{user.username}</span>
              <button onClick={onLogout} className="inline-flex items-center justify-center rounded-md px-3 py-2 text-sm font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/10 transition">Logout</button>
            </>
          ) : (
            <Link
              to="/account"
              className="inline-flex items-center justify-center rounded-md px-3 py-2 text-sm font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/10 transition"
            >
              Sign in
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid md:grid-cols-3 gap-8 text-sm text-white/70">
        <div>
          <div className="font-bold text-white">ObscuraNet</div>
          <p className="mt-2 max-w-sm">A modern community knowledge base and forum for deep research and discussion. Minimal, fast, and privacy-first.</p>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <div className="text-white/90 font-semibold mb-2">Explore</div>
            <ul className="space-y-1">
              <li><Link className="hover:text-white" to="/wiki">Wiki</Link></li>
              <li><Link className="hover:text-white" to="/forum">Forums</Link></li>
              <li><Link className="hover:text-white" to="/creators">Creators</Link></li>
            </ul>
          </div>
          <div>
            <div className="text-white/90 font-semibold mb-2">Monetization</div>
            <ul className="space-y-1">
              <li><Link className="hover:text-white" to="/donate">Donate</Link></li>
              <li><Link className="hover:text-white" to="/pricing">Subscriptions</Link></li>
              <li><Link className="hover:text-white" to="/pricing#private">Private Forums</Link></li>
            </ul>
          </div>
        </div>
        <div className="md:text-right">
          <div>© {new Date().getFullYear()} ObscuraNet</div>
          <div className="mt-2 text-white/50">Made with React + Express (MERN)</div>
        </div>
      </div>
    </footer>
  );
}
