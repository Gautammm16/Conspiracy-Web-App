import Layout from "../layout/Layout";

export default function PricingPage() {
  return (
    <Layout>
      <div className="max-w-6xl">
        <h1 className="text-4xl font-black text-white">Pricing</h1>

        <div className="mt-8 grid md:grid-cols-3 gap-6">
          <Plan title="Donations" price="₹399–₹2999" desc="One‑time. Unlock forum perks and donor badges." href="/donate" badge="Supporter" />
          <Plan title="Subscriptions" price="₹49–₹399 / mo" desc="Monthly perks, badges, and creator access." href="#subscriptions" badge="Popular" highlight />
          <Plan title="Private Forums" price="₹199–₹1499 / yr" desc="Create invite‑only boards with tier caps." href="/private-forums" badge="Teams" />
        </div>

        <section id="subscriptions" className="mt-12">
          <h2 className="text-2xl font-bold text-white">Subscriptions</h2>
          <div className="mt-4 grid md:grid-cols-3 gap-6">
            <Tier name="Bronze" price="₹49" perks={["Member badge","Ad‑light experience"]} />
            <Tier name="Silver" price="₹199" perks={["Badge + flair","Private forum invites"]} highlight />
            <Tier name="Gold" price="₹399" perks={["All perks","Early access to creator spaces"]} />
          </div>
        </section>

        <section id="private" className="mt-12">
          <h2 className="text-2xl font-bold text-white">Private Forums</h2>
          <p className="mt-2 text-white/80">Ultra‑affordable annual pricing for invite‑only boards. Choose member caps and upgrade anytime.</p>
          <div className="mt-4 grid md:grid-cols-3 gap-6">
            <Tier name="Starter" price="₹199/yr" perks={["Up to 50 members","1 private board"]} />
            <Tier name="Pro" price="₹699/yr" perks={["Up to 250 members","3 private boards"]} highlight />
            <Tier name="Max" price="₹1499/yr" perks={["Up to 1000 members","Unlimited boards"]} />
          </div>
          <div className="mt-4">
            <a href="/private-forums" className="btn-primary">Request a private forum</a>
          </div>
        </section>
      </div>
    </Layout>
  );
}

function Plan({ title, price, desc, href, badge, highlight }) {
  return (
    <a href={href} className={`block rounded-2xl p-6 transition backdrop-blur-xl border ${highlight?'border-red-500/50 bg-white/10 shadow-red-500/10 shadow-2xl':'border-white/20 bg-white/10'}`}>
      <div className="flex items-center justify-between">
        <div className="text-white font-semibold">{title}</div>
        {badge && <span className="text-xs px-2 py-1 rounded bg-white/10 text-white/90">{badge}</span>}
      </div>
      <div className="mt-2 text-2xl font-extrabold text-white">{price}</div>
      <p className="mt-2 text-white/80 text-sm">{desc}</p>
    </a>
  );
}

function Tier({ name, price, perks, highlight }){
  return (
    <div className={`rounded-2xl p-6 backdrop-blur-xl border ${highlight?'border-red-500/50 bg-white/10 shadow-red-500/10 shadow-2xl':'border-white/20 bg-white/10'}`}>
      <div className="flex items-center justify-between">
        <div className="text-white font-semibold">{name}</div>
        <div className="text-white/90 font-extrabold">{price}</div>
      </div>
      <ul className="mt-3 space-y-2 text-sm text-white/80">
        {perks.map(p=> <li key={p}>• {p}</li>)}
      </ul>
      <button className="btn-primary w-full mt-4">Choose</button>
    </div>
  );
}
