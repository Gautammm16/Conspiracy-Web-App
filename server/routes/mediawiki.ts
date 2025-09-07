import type { RequestHandler } from "express";

const ENDPOINT = "https://en.wikipedia.org/w/api.php";

export const externalSearch: RequestHandler = async (req, res) => {
  try {
    const search = String(req.query.search || "conspiracy theory");
    const url = new URL(ENDPOINT);
    url.searchParams.set("action", "query");
    url.searchParams.set("format", "json");
    url.searchParams.set("prop", "extracts|pageimages|info");
    url.searchParams.set("generator", "search");
    url.searchParams.set("gsrsearch", search);
    url.searchParams.set("gsrlimit", "20");
    url.searchParams.set("exintro", "1");
    url.searchParams.set("explaintext", "1");
    url.searchParams.set("inprop", "url");
    url.searchParams.set("pithumbsize", "480");
    url.searchParams.set("origin", "*");
    const r = await fetch(url.toString());
    const data = await r.json();
    const pages = Object.values((data.query?.pages || {}) as any).sort((a: any,b: any)=>a.index-b.index);
    const items = pages.map((p: any) => ({ id: p.pageid, title: p.title, extract: p.extract, thumbnail: p.thumbnail?.source, url: p.fullurl }));
    res.json({ items });
  } catch (e: any) {
    res.status(500).json({ error: e.message });
  }
};

export const pageById: RequestHandler = async (req, res) => {
  try {
    const id = String(req.query.id || "");
    if (!id) return res.status(400).json({ error: "id required" });
    const url = new URL(ENDPOINT);
    url.searchParams.set("action", "query");
    url.searchParams.set("format", "json");
    url.searchParams.set("prop", "extracts|pageimages|info");
    url.searchParams.set("pageids", id);
    url.searchParams.set("explaintext", "1");
    url.searchParams.set("inprop", "url");
    url.searchParams.set("pithumbsize", "640");
    const r = await fetch(url.toString());
    const data = await r.json();
    const p = Object.values((data.query?.pages || {}) as any)[0] as any;
    const item = p ? { id: p.pageid, title: p.title, extract: p.extract, thumbnail: p.thumbnail?.source, url: p.fullurl } : null;
    res.json({ item });
  } catch (e: any) {
    res.status(500).json({ error: e.message });
  }
};

export const pageRich: RequestHandler = async (req, res) => {
  try {
    const id = String(req.query.id || "");
    if (!id) return res.status(400).json({ error: "id required" });

    // Get page image + url
    const q = new URL(ENDPOINT);
    q.searchParams.set("action", "query");
    q.searchParams.set("format", "json");
    q.searchParams.set("prop", "pageimages|info");
    q.searchParams.set("pageids", id);
    q.searchParams.set("inprop", "url");
    q.searchParams.set("pithumbsize", "800");
    q.searchParams.set("origin", "*");

    // Get parsed HTML + section list
    const p = new URL(ENDPOINT);
    p.searchParams.set("action", "parse");
    p.searchParams.set("format", "json");
    p.searchParams.set("pageid", id);
    p.searchParams.set("prop", "text|sections");
    p.searchParams.set("formatversion", "2");
    p.searchParams.set("origin", "*");
    p.searchParams.set("disableeditsection", "1");

    const [qr, pr] = await Promise.all([fetch(q.toString()), fetch(p.toString())]);
    const qd = await qr.json();
    const pd = await pr.json();

    const qp = Object.values((qd.query?.pages || {}) as any)[0] as any;
    const parse = pd.parse;

    const item = {
      id,
      title: parse?.title || qp?.title,
      url: qp?.fullurl || `https://en.wikipedia.org/?curid=${id}`,
      thumbnail: qp?.thumbnail?.source,
      html: parse?.text || "",
      sections: (parse?.sections || []).map((s: any) => ({ index: s.index, line: s.line, anchor: s.anchor })),
    };

    res.json({ item });
  } catch (e: any) {
    res.status(500).json({ error: e.message });
  }
};
