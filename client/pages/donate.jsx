import Layout from "../layout/Layout";
import { useState } from "react";

export default function DonatePage() {
  const [result, setResult] = useState("");
  const create = async (provider, body) => {
    setResult("Creating order…");
    try {
      const res = await fetch(`/api/payments/${provider}`, { method: "POST", headers: {"Content-Type":"application/json"}, body: JSON.stringify(body||{}) });
      const data = await res.json();
      setResult(JSON.stringify(data));
    } catch (e) {
      setResult(String(e));
    }
  };
  return (
    <Layout>
      <div className="max-w-3xl">
        <h1 className="text-4xl font-black text-white">Donate</h1>
        <p className="mt-2 text-white/80">Keep the Wiki free and fast. Donors receive profile badges and forum perks.</p>

        <div className="mt-6 grid md:grid-cols-4 gap-4">
          {[399, 999, 1999, 2999].map((v)=> (
            <button key={v} onClick={()=>create('razorpay/order',{ amount: v*100, currency: 'INR' })} className="rounded-2xl backdrop-blur-xl bg-white/10 border border-white/20 p-4 text-white font-semibold hover:bg-white/15">₹{v}</button>
          ))}
        </div>

        <div className="mt-6 grid sm:grid-cols-3 gap-3">
          <button onClick={()=>create('razorpay/order',{ amount: 99900, currency: 'INR' })} className="btn-primary">Pay with Razorpay</button>
          <button onClick={()=>create('stripe/checkout',{ amount: 99900, currency: 'INR' })} className="btn-primary">Pay with Stripe</button>
          <button onClick={()=>create('paypal/order',{ amount: 99900, currency: 'INR' })} className="btn-primary">Pay with PayPal</button>
        </div>
        <pre className="mt-4 text-xs text-white/70 whitespace-pre-wrap break-all">{result}</pre>
      </div>
    </Layout>
  );
}
