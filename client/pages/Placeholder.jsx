import { Link } from "react-router-dom";
import Layout from "../layout/Layout";

export default function Placeholder({ title, children }) {
  return (
    <Layout>
      <div className="mx-auto max-w-3xl">
        <h1 className="text-3xl font-bold text-white">{title}</h1>
        <div className="mt-4 text-white/70">{children}</div>
        <div className="mt-8">
          <Link to="/" className="text-cyan-300 hover:text-cyan-200">← Back to home</Link>
        </div>
      </div>
    </Layout>
  );
}
