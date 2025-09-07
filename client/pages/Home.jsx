import { Link, useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="space-y-20">
      {/* Hero */}
      <section className="text-center relative overflow-hidden">
        <GradientBg />
        <div className="relative">
          <div className="mx-auto max-w-3xl backdrop-blur-2xl bg-white/10 border border-white/20 rounded-3xl p-10 shadow-2xl shadow-red-500/10">
            <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-white">
              Wiki + Forums for the <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-pink-400 to-rose-400">Obscure</span>
            </h1>
            <p className="mt-5 text-lg text-white/80">
              A dark, cinematic knowledge base and pseudonymous forums. One account, shared profiles, ultra‑fast.
            </p>
            <div className="mt-8 flex items-center justify-center gap-3">
              <Link to="/wiki" className="btn-primary">Explore Wiki</Link>
              <Link to="/forum" className="btn-ghost">Enter Forums</Link>
            </div>
            <div className="mt-8 max-w-xl mx-auto">
              <SearchBar onSubmit={(q) => navigate(`/wiki?q=${encodeURIComponent(q)}`)} />
            </div>
            <p className="mt-3 text-xs text-white/70">Search categories • tags • articles</p>
          </div>
        </div>
      </section>

      {/* Dual platform preview */}
      <section className="grid md:grid-cols-2 gap-6">
        <FeatureCard
          title="Wiki Archive"
          subtitle="Community-curated, faster than Wikipedia"
          points={["User-submitted articles and edits","Search by categories & tags","Donor badges on profiles"]}
          ctaLabel="Browse Wiki"
          to="/wiki"
        />
        <FeatureCard
          title="Hybrid Forums"
          subtitle="Reddit-like structure. 4chan-level anonymity."
          points={["Public forums (free)","Private forums with tiers","Gamification: badges, points, levels"]}
          ctaLabel="View Forums"
          to="/forum"
        />
      </section>

      {/* Monetization summary */}
      <section className="space-y-8">
        <h2 className="text-2xl font-bold text-white">Support and Access</h2>
        <div className="grid lg:grid-cols-3 gap-6">
          <PricingCard
            title="Donations"
            price="₹399–₹2999"
            period="one‑time"
            bullets={["Unlock forum perks","Donor badges","Support the Wiki"]}
            onClick={() => navigate("/donate")}
          />
          <PricingCard
            title="Subscriptions"
            price="₹49–₹399"
            period="/month"
            bullets={["Perk access","Support creators","Cancel anytime"]}
            onClick={() => navigate("/pricing#subscriptions")}
          />
          <PricingCard
            title="Private Forums"
            price="₹199–₹1499"
            period="/year"
            bullets={["Create private spaces","Tiered member limits","Buy standalone"]}
            onClick={() => navigate("/pricing#private")}
          />
        </div>
        <p className="text-sm text-white/60">Global payments via Razorpay (India), Stripe, and PayPal. Low India-based pricing for ultra‑affordable global access.</p>
      </section>

      {/* Integration & Growth */}
      <section className="grid lg:grid-cols-3 gap-6">
        <MiniCard title="Single Sign‑On" desc="One account powers Wiki + Forums. Shared profiles, badges, donation history, and roles." />
        <MiniCard title="Creator Spaces" desc="Branded pages or forums for YouTubers and researchers to host work and bring audiences." />
        <MiniCard title="SEO‑First" desc="Every wiki entry is optimized for search, accelerating organic growth and discovery." />
      </section>
    </div>
  );
}

function GradientBg() {
  return (
    <div aria-hidden className="absolute inset-0 -z-10">
      <div className="absolute -top-48 left-1/2 -translate-x-1/2 h-[500px] w-[900px] bg-gradient-to-br from-cyan-500/25 via-indigo-500/20 to-fuchsia-500/20 blur-3xl rounded-full" />
    </div>
  );
}

function SearchBar({ onSubmit }) {
  const handle = (e) => {
    e.preventDefault();
    const q = new FormData(e.currentTarget).get("q");
    if (typeof onSubmit === "function") onSubmit(String(q || ""));
  };
  return (
    <form onSubmit={handle} className="flex overflow-hidden rounded-lg ring-1 ring-white/20 bg-black/40">
      <input
        name="q"
        placeholder="Search articles, categories, tags…"
        className="flex-1 bg-transparent px-4 py-3 text-white placeholder-white/40 focus:outline-none"
      />
      <button type="submit" className="px-4 py-3 bg-white text-black font-semibold hover:bg-white/90">
        Search
      </button>
    </form>
  );
}

function FeatureCard({ title, subtitle, points, to, ctaLabel }) {
  return (
    <div className="relative rounded-xl border border-white/10 bg-white/5 p-6 shadow-2xl shadow-black/30">
      <div className="mb-3 text-white/90 font-semibold">{title}</div>
      <div className="mb-4 text-white/70 text-sm">{subtitle}</div>
      <ul className="space-y-2 text-sm text-white/70">
        {points.map((p) => (
          <li key={p} className="flex items-start gap-2">
            <span className="mt-1 h-1.5 w-1.5 rounded-full bg-red-500" />
            <span>{p}</span>
          </li>
        ))}
      </ul>
      <div className="mt-5">
        <Link to={to} className="inline-flex items-center gap-2 text-cyan-300 hover:text-cyan-200">
          {ctaLabel} <span aria-hidden>→</span>
        </Link>
      </div>
    </div>
  );
}

function PricingCard({ title, price, period, bullets, onClick }) {
  return (
    <div className="rounded-xl border border-white/10 bg-gradient-to-b from-white/10 to-transparent p-6">
      <div className="text-white/90 font-semibold">{title}</div>
      <div className="mt-3 text-3xl font-extrabold tracking-tight text-white">
        {price} <span className="text-base font-semibold text-white/60">{period}</span>
      </div>
      <ul className="mt-4 space-y-2 text-sm text-white/70">
        {bullets.map((b) => (
          <li key={b} className="flex items-start gap-2">
            <span className="mt-1 h-1.5 w-1.5 rounded-full bg-cyan-400" />
            <span>{b}</span>
          </li>
        ))}
      </ul>
      <button onClick={onClick} className="mt-5 w-full rounded-md bg-white text-black font-semibold py-2.5 hover:bg-white/90">
        Continue
      </button>
    </div>
  );
}

function MiniCard({ title, desc }) {
  return (
    <div className="rounded-xl border border-white/10 bg-white/5 p-6">
      <div className="text-white font-semibold">{title}</div>
      <p className="mt-2 text-sm text-white/70">{desc}</p>
    </div>
  );
}
