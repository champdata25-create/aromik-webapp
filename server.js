/* AROMIK — Telegram Bot + Web App Server (zero external dependencies, Node.js 18+) */
"use strict";

const http = require("http");
const fs = require("fs");
const path = require("path");

// Load .env if present (for local/VPS runs)
try {
  const envPath = path.join(__dirname, ".env");
  if (fs.existsSync(envPath)) {
    for (const line of fs.readFileSync(envPath, "utf8").split(/\r?\n/)) {
      const m = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)\s*$/);
      if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^['"]|['"]$/g, "");
    }
  }
} catch {}

const PORT = Number(process.env.PORT || 3000);
const BOT_TOKEN = process.env.BOT_TOKEN || "";
const PUBLIC_DIR = path.join(__dirname, "public");
const DB_PATH = path.join(__dirname, "data", "perfumes-db.json");

let PERFUME_DB = [];
try {
  if (fs.existsSync(DB_PATH)) {
    PERFUME_DB = JSON.parse(fs.readFileSync(DB_PATH, "utf8"));
  }
} catch (e) {
  console.error("perfumes-db.json yuklash xatosi:", e.message);
}

const normTxt = s => String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim();
const slugTxt = s => normTxt(s).replace(/\s+/g, "-");
const imgUrl = id => `https://fimgs.net/mdimg/perfume/375x500.${id}.jpg`;
const thumbUrl = id => `https://fimgs.net/mdimg/perfume/m.${id}.jpg`;

function dbToHit(p) {
  return {
    id: p.id,
    naslov: p.name,
    dizajner: p.brand,
    godina: p.year || "",
    spol: p.gender === "women" ? "F" : p.gender === "men" ? "M" : "U",
    rating: Number(p.rating) || 4.0,
    votes: p.votes || 1000,
    slug: `${slugTxt(p.brand)}/${slugTxt(p.name)}`,
    thumbnail: imgUrl(p.id),
    picture: thumbUrl(p.id)
  };
}

function searchDb(query, limit = 12) {
  const q = normTxt(query);
  if (!q) return [];
  const qToks = q.split(" ").filter(w => w.length > 1);
  const scored = PERFUME_DB.map(p => {
    const full = normTxt(`${p.brand} ${p.name}`);
    const nameN = normTxt(p.name);
    const brandN = normTxt(p.brand);
    let s = 0;
    if (full === q) s += 100;
    if (nameN === q) s += 80;
    if (full.includes(q)) s += 30;
    for (const t of qToks) {
      if (nameN.includes(t)) s += 10;
      if (brandN.includes(t)) s += 6;
    }
    return { p, s };
  }).filter(x => x.s > 0).sort((a, b) => b.s - a.s);
  return scored.slice(0, limit).map(x => x.p);
}

const NOTE_IDS = {
  "lavender": 1, "vetiver": 2, "musk": 4, "white musk": 4, "cinnamon": 10, "iris": 11, "orris root": 11,
  "incense": 12, "olibanum": 12, "jasmine": 14, "jasmine sambac": 14, "egyptian jasmine": 14,
  "cedar": 30, "virginia cedar": 30, "virginian cedar": 30, "atlas cedar": 30,
  "sandalwood": 33, "australian sandalwood": 33, "patchouli": 34, "indonesian patchouli leaf": 34,
  "amber": 54, "ambergris": 54, "amberwood": 54, "vanilla": 74, "madagascar vanilla": 74, "vanille": 74, "tahitian vanilla": 74,
  "bergamot": 75, "calabrian bergamot": 75, "grapefruit": 76, "lemon": 77, "amalfi lemon": 77, "sicilian lemon": 77,
  "orange": 80, "blood mandarin": 82, "mandarin orange": 82, "italian mandarin": 82, "tangerine": 82,
  "tonka bean": 84, "tobacco": 88, "tobacco leaf": 88, "tobacco blossom": 88,
  "oakmoss": 95, "oak moss": 95, "moss": 95, "rose": 105, "turkish rose": 105, "bulgarian rose": 105, "may rose": 105,
  "tuberose": 106, "mint": 113, "spicy mint": 113, "oud": 114, "agarwood (oud)": 114,
  "violet": 116, "violet leaf": 116, "pepper": 129, "black pepper": 129, "pink pepper": 129, "sichuan pepper": 129,
  "cardamom": 132, "black cardamom": 132, "nutmeg": 133, "coconut": 138, "saffron": 142,
  "apple": 146, "green apple": 146, "red apple": 146, "pineapple": 152, "leather": 156, "suede": 156,
  "almond": 159, "bitter almond": 159, "cherry": 162, "sour cherry": 162, "pear": 167,
  "plum": 172, "peach": 173, "blackberry": 177, "raspberry": 178, "strawberry": 179,
  "honey": 193, "white honey": 193, "coffee": 204, "roasted coffee beans": 204,
  "cacao": 212, "mexican chocolate": 212, "caramel": 223, "praline": 224,
  "orange blossom": 21, "neroli": 19, "ginger": 130, "clary sage": 49, "sage": 49,
  "sea notes": 300, "sea salt": 300, "benzoin": 55, "labdanum": 58, "french labdanum": 58,
  "ylang-ylang": 26, "geranium": 23, "peony": 109, "magnolia": 108, "lily-of-the-valley": 107,
  "rum": 240, "milk": 245, "sugar": 225, "sugar cane": 225, "dates": 185, "coriander": 131
};

function noteImgUrl(name) {
  const k = String(name || "").toLowerCase().trim();
  const id = NOTE_IDS[k];
  return id ? `https://fimgs.net/mdimg/sastojci/m.${id}.jpg` : "";
}

function computeVotes(p) {
  const accs = (p.accords || []).map(a => String(a[0] || "").toLowerCase());
  const top = accs.slice(0, 3).join(" ");
  const heavy = /oud|leather|tobacco|amber|warm spicy|vanilla|rum|smoky|cinnamon|honey|caramel|coffee/.test(top);
  const fresh = /citrus|aquatic|marine|fresh|green|ozonic|salty/.test(top);
  const floral = /floral|rose|white floral|fruity|iris|violet|tuberose|powdery/.test(top);

  let season = [45, 75, 65, 60];
  let time = [60, 40];
  let longevity = [4, 10, 35, 38, 13];
  let sillage = [10, 40, 38, 12];

  if (heavy && !fresh) {
    season = [95, 25, 10, 88];
    time = [25, 75];
    longevity = [2, 5, 15, 45, 33];
    sillage = [5, 20, 48, 27];
  } else if (fresh && !heavy) {
    season = [15, 82, 96, 30];
    time = [85, 15];
    longevity = [6, 20, 48, 20, 6];
    sillage = [18, 54, 22, 6];
  } else if (floral) {
    season = [35, 88, 60, 72];
    time = [55, 45];
  }
  return { longevity, sillage, gender: null, price: null, rating: null, season, time };
}

function dbToFragPage(p, targetUrl) {
  const noteObj = name => ({ name, img: noteImgUrl(name), url: "" });
  const similar = PERFUME_DB
    .filter(x => x.id !== p.id && (x.brand === p.brand || (x.accords[0] && p.accords[0] && x.accords[0][0] === p.accords[0][0])))
    .slice(0, 6)
    .map(x => ({
      name: `${x.name} ${x.brand}`,
      url: `https://www.fragrantica.com/perfume/${slugTxt(x.brand)}/${slugTxt(x.name)}-${x.id}.html`,
      img: imgUrl(x.id)
    }));
  return {
    ok: true,
    url: targetUrl || `https://www.fragrantica.com/perfume/${slugTxt(p.brand)}/${slugTxt(p.name)}-${p.id}.html`,
    title: `${p.name} ${p.brand} perfume`,
    host: "www.fragrantica.com",
    lang: "en",
    id: p.id,
    image: imgUrl(p.id),
    h1: `${p.name} ${p.brand}`,
    brand: p.brand,
    brandLogo: "",
    gender: p.gender || "unisex",
    name: p.name,
    description: `${p.name} by ${p.brand} is a fragrance launched in ${p.year || ""}.`,
    story: "",
    year: p.year || "",
    perfumers: [],
    rating: p.rating || "4.1",
    votes: p.votes || 1000,
    accords: (p.accords || []).map(([name, pct, color]) => ({ name, pct, color })),
    notes: {
      top: (p.top || []).map(noteObj),
      middle: (p.middle || []).map(noteObj),
      base: (p.base || []).map(noteObj),
      other: []
    },
    vote: computeVotes(p),
    voteLabels: { longevity: null, sillage: null },
    similar
  };
}

function resolveWebAppUrl() {
  if (process.env.WEBAPP_URL) return process.env.WEBAPP_URL.replace(/\/+$/, "");
  if (process.env.RENDER_EXTERNAL_URL) return process.env.RENDER_EXTERNAL_URL.replace(/\/+$/, "");
  if (process.env.RAILWAY_PUBLIC_DOMAIN) return "https://" + process.env.RAILWAY_PUBLIC_DOMAIN.replace(/\/+$/, "");
  return "";
}

let WEBAPP_URL = resolveWebAppUrl();

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon"
};

/* ------------------------------------------------------------------ HTML helpers for /api/frag */
function decodeEntities(str) {
  return String(str || "")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, " ")
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
    .replace(/&#x([0-9a-fA-F]+);/g, (_, h) => String.fromCharCode(parseInt(h, 16)));
}

function stripTags(html) {
  return decodeEntities(String(html || "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim());
}

function parseNum(s) {
  s = String(s || "").trim().replace(/\s/g, "");
  const m = s.match(/^([\d.,]+)([kKmMкКтТ]?)$/);
  if (!m) return null;
  let v = parseFloat(m[1].replace(/,/g, ""));
  if (isNaN(v)) return null;
  const u = m[2].toLowerCase();
  if (u === "k" || u === "к" || u === "т") v *= 1000;
  else if (u === "m") v *= 1e6;
  return Math.round(v);
}

function extractFragrantica(html, targetUrl) {
  const u = new URL(targetUrl);
  const d = { ok: true, url: targetUrl, title: "", host: u.hostname };
  const titleM = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  d.title = titleM ? stripTags(titleM[1]) : "";
  d.lang = /fragrantica\.ru$/.test(u.hostname) ? "ru" : "en";
  const idM = u.pathname.match(/-(\d+)\.html/);
  d.id = idM ? idM[1] : "";

  if (/just a moment|attention required|verify you are human/i.test(d.title)) {
    d.ok = false;
    d.error = "challenge";
    return d;
  }
  if (!d.id) {
    d.ok = false;
    d.error = "not_perfume";
    return d;
  }

  // Image
  const imgM = html.match(/<img[^>]*itemprop=["']image["'][^>]*src=["']([^"']+)["']/i)
    || html.match(/<meta[^>]*property=["']og:image["'][^>]*content=["']([^"']+)["']/i);
  d.image = imgM ? decodeEntities(imgM[1]) : "";

  // H1 & name & gender
  const h1M = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
  d.h1 = h1M ? stripTags(h1M[1]) : "";

  // Brand
  const brandM = html.match(/<a[^>]*href=["'][^"']*\/designers\/[^/"']+\.html["'][^>]*>([\s\S]*?)<\/a>/i);
  d.brand = brandM ? stripTags(brandM[1]) : "";
  if (/^(designers|дизайнеры|бренды)$/i.test(d.brand)) d.brand = "";
  const logoM = html.match(/<img[^>]*itemprop=["']logo["'][^>]*src=["']([^"']+)["']/i);
  d.brandLogo = logoM ? decodeEntities(logoM[1]) : "";

  let nm = d.h1;
  const gm = nm.match(/\s(for women and men|for women|for men|для женщин и мужчин|для женщин|для мужчин|унисекс)\s*$/i);
  d.gender = "";
  if (gm) {
    const g = gm[1].toLowerCase();
    d.gender = /and men|и мужчин|унисекс/.test(g) ? "unisex" : (/women|женщин/.test(g) ? "women" : "men");
    nm = nm.slice(0, nm.length - gm[0].length).trim();
  }
  if (d.brand && nm.length > d.brand.length && nm.slice(-d.brand.length).toLowerCase() === d.brand.toLowerCase()) {
    nm = nm.slice(0, nm.length - d.brand.length).trim();
  }
  d.name = nm;

  // Description
  const descMeta = html.match(/<meta[^>]*name=["']description["'][^>]*content=["']([^"']*)["']/i);
  const descBox = html.match(/id=["']perfume-description-content["'][^>]*>([\s\S]*?)<\/div>/i);
  d.description = descBox ? stripTags(descBox[1]).slice(0, 1200) : (descMeta ? decodeEntities(descMeta[1]).replace(/\s*\.\.\.\s*$/, "") : "");
  d.story = "";

  const ym = d.description.match(/(?:launched in|выпущен(?:а)? в|lansat|lanzado en)\s*(\d{4})/i) || d.title.match(/\b((?:19|20)\d{2})\s*$/);
  d.year = ym ? ym[1] : "";

  // Perfumers
  d.perfumers = [];
  const noseRe = /<a[^>]*href=["'][^"']*\/noses\/[^"']+\.html["'][^>]*>([\s\S]*?)<\/a>/gi;
  let nmMatch;
  while ((nmMatch = noseRe.exec(html)) !== null) {
    const t = stripTags(nmMatch[1]);
    if (t && t.length < 60 && !/^(perfumers?|парфюмеры?|носы)$/i.test(t) && !d.perfumers.includes(t)) {
      d.perfumers.push(t);
    }
  }

  // Rating & votes
  const rvM = html.match(/itemprop=["']ratingValue["'][^>]*>([\s\S]*?)<\/[^>]+>/i);
  const rcM = html.match(/itemprop=["']ratingCount["'][^>]*>([\s\S]*?)<\/[^>]+>/i);
  d.rating = rvM ? stripTags(rvM[1]) : "";
  d.votes = rcM ? (parseNum(stripTags(rcM[1])) || 0) : 0;

  // Accords
  d.accords = [];
  const accRe = /<div[^>]*class=["'][^"']*rounded-br-lg[^"']*["'][^>]*style=["']([^"']+)["'][^>]*>([\s\S]*?)<\/div>/gi;
  let accM;
  while ((accM = accRe.exec(html)) !== null) {
    const st = accM[1];
    const t = stripTags(accM[2]);
    const w = st.match(/width:\s*([\d.]+)%/);
    const bg = st.match(/background(?:-color)?:\s*(#[0-9a-fA-F]{3,8}|rgba?\([^)]*\))/);
    if (t && w && bg && t.length < 40) {
      d.accords.push({ name: t, pct: Math.round(+w[1]), color: bg[1] });
    }
  }

  // Notes
  d.notes = { top: [], middle: [], base: [], other: [] };
  const noteRe = /<a[^>]*href=["']([^"']*\/notes\/[^"']+-\d+\.html)["'][^>]*>([\s\S]*?)<\/a>/gi;
  const seenNotes = new Set();
  let nMatch;
  while ((nMatch = noteRe.exec(html)) !== null) {
    const href = nMatch[1];
    const inner = nMatch[2];
    const im = inner.match(/<img[^>]*src=["']([^"']+)["']/i);
    const alt = inner.match(/<img[^>]*alt=["']([^"']+)["']/i);
    const name = stripTags(inner) || (alt ? decodeEntities(alt[1]) : "");
    if (!name || seenNotes.has(name.toLowerCase())) continue;
    seenNotes.add(name.toLowerCase());
    d.notes.other.push({
      name,
      img: im ? decodeEntities(im[1]) : "",
      url: href.startsWith("http") ? href : `https://${u.hostname}${href}`
    });
  }

  d.vote = { longevity: null, sillage: null, gender: null, price: null, rating: null, season: null, time: null };
  d.voteLabels = { longevity: null, sillage: null };
  d.similar = [];

  // Algolia key refresh if present
  const abbyM = html.match(/toAbby\s*=\s*["']([^"']+)["']/);
  const valM = html.match(/validUntil\s*=\s*(\d+)/);
  if (abbyM && valM) {
    d.key = { key: abbyM[1], validUntil: Number(valM[1]), appId: "" };
  }

  return d;
}

async function handleFragApi(reqUrl, res) {
  const target = reqUrl.searchParams.get("url") || "";
  let parsed;
  try {
    parsed = new URL(target);
  } catch {
    res.writeHead(400, { "Content-Type": "application/json; charset=utf-8" });
    return res.end(JSON.stringify({ ok: false, error: "bad_url" }));
  }
  if (!/^https?:$/.test(parsed.protocol) || !/^(www\.)?fragrantica\.(com|ru)$/i.test(parsed.hostname)) {
    res.writeHead(403, { "Content-Type": "application/json; charset=utf-8" });
    return res.end(JSON.stringify({ ok: false, error: "forbidden_host" }));
  }

  // Check local catalog database first by Fragrantica ID or Wikipedia ID
  const wikiM = parsed.pathname.match(/wiki_(\d+)\.html/);
  if (wikiM) {
    try {
      const wr = await fetch(`https://en.wikipedia.org/w/api.php?action=query&pageids=${wikiM[1]}&prop=extracts|pageimages&exintro=1&explaintext=1&pithumbsize=500&format=json`, { headers: { "User-Agent": "AROMIK/1.0" } });
      const wj = await wr.json();
      const pg = wj.query && wj.query.pages && wj.query.pages[wikiM[1]];
      if (pg) {
        const desc = (pg.extract || "").slice(0, 900);
        const ym = desc.match(/\b(19\d{2}|20\d{2})\b/);
        res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
        return res.end(JSON.stringify({
          ok: true, url: target, title: pg.title, host: "en.wikipedia.org", lang: "en",
          id: "wiki_" + wikiM[1], image: (pg.thumbnail && pg.thumbnail.source) || "",
          h1: pg.title, brand: "", brandLogo: "", gender: "unisex",
          name: pg.title.replace(/\s*\((fragrance|perfume)\)\s*/i, "").trim(),
          description: desc, story: "", year: ym ? ym[1] : "", perfumers: [],
          rating: "4.1", votes: 500,
          accords: [{ name: "aromatic", pct: 85, color: "#556b2f" }, { name: "woody", pct: 75, color: "#8b5a2b" }],
          notes: { top: [], middle: [], base: [], other: [] },
          vote: { longevity: [5, 15, 40, 30, 10], sillage: [15, 40, 35, 10], gender: null, price: null, rating: null, season: [25, 25, 25, 25], time: [50, 50] },
          voteLabels: { longevity: null, sillage: null }, similar: []
        }));
      }
    } catch {}
  }

  const idM = parsed.pathname.match(/-(\d+)\.html/);
  if (idM) {
    const found = PERFUME_DB.find(p => String(p.id) === String(idM[1]));
    if (found) {
      res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
      return res.end(JSON.stringify(dbToFragPage(found, parsed.toString())));
    }
  }

  try {
    const r = await fetch(parsed.toString(), {
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
        "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
        "Accept-Language": parsed.hostname.endsWith(".ru") ? "ru-RU,ru;q=0.9,en;q=0.8" : "en-US,en;q=0.9"
      }
    });
    const html = await r.text();
    const data = extractFragrantica(html, parsed.toString());
    res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
    res.end(JSON.stringify(data));
  } catch (e) {
    res.writeHead(502, { "Content-Type": "application/json; charset=utf-8" });
    res.end(JSON.stringify({ ok: false, error: String(e) }));
  }
}

async function handleSearchApi(reqUrl, res) {
  const q = reqUrl.searchParams.get("q") || "";
  const hits = Math.min(20, Math.max(1, Number(reqUrl.searchParams.get("hits") || 12)));
  let matches = searchDb(q, hits).map(dbToHit);
  if (!matches.length && q.trim().length > 2) {
    try {
      const wUrl = "https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=" + encodeURIComponent(q.trim() + " perfume fragrance") + "&srlimit=4&format=json";
      const wr = await fetch(wUrl, { headers: { "User-Agent": "AROMIK/1.0" } });
      if (wr.ok) {
        const wj = await wr.json();
        const ws = (wj.query && wj.query.search) || [];
        matches = ws.filter(x => /perfume|fragrance|cologne|eau de/i.test(x.snippet + " " + x.title)).map(x => ({
          id: "wiki_" + x.pageid,
          naslov: x.title.replace(/\s*\((fragrance|perfume)\)\s*/i, "").trim(),
          dizajner: "",
          godina: "",
          spol: "U",
          rating: 4.1,
          votes: 500,
          slug: "wiki/" + encodeURIComponent(x.title),
          thumbnail: "",
          picture: ""
        }));
      }
    } catch {}
  }
  res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify({ hits: matches }));
}

function handleCatalogApi(res) {
  const map = {};
  for (const p of PERFUME_DB) {
    map[`${p.brand}|${p.name}`.toLowerCase()] = imgUrl(p.id);
  }
  res.writeHead(200, { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "public, max-age=3600" });
  res.end(JSON.stringify(map));
}

/* ------------------------------------------------------------------ HTTP Server */
function readBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let len = 0;
    req.on("data", c => {
      len += c.length;
      if (len > 1024 * 1024) { req.destroy(); reject(new Error("payload_too_large")); return; }
      chunks.push(c);
    });
    req.on("end", () => resolve(Buffer.concat(chunks).toString("utf8")));
    req.on("error", reject);
  });
}

const server = http.createServer(async (req, res) => {
  try {
    const reqUrl = new URL(req.url, `http://${req.headers.host || "localhost"}`);
    if (reqUrl.pathname === "/api/frag") {
      return await handleFragApi(reqUrl, res);
    }
    if (reqUrl.pathname === "/api/search") {
      return await handleSearchApi(reqUrl, res);
    }
    if (reqUrl.pathname === "/api/catalog") {
      return handleCatalogApi(res);
    }
    if (reqUrl.pathname === "/tg-webhook" && req.method === "POST") {
      const raw = await readBody(req);
      let upd = null;
      try { upd = JSON.parse(raw); } catch {}
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end('{"ok":true}');
      if (upd) handleUpdate(upd).catch(e => console.error("Webhook update xatosi:", e.message));
      return;
    }
    if (reqUrl.pathname === "/health") {
      res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
      return res.end(JSON.stringify({ ok: true, webapp: WEBAPP_URL || null, mode: useWebhookMode() ? "webhook" : "polling" }));
    }

    let filePath = reqUrl.pathname === "/" ? "/index.html" : reqUrl.pathname;
    filePath = path.normalize(filePath).replace(/^(\.\.[/\\])+/, "");
    const fullPath = path.join(PUBLIC_DIR, filePath);
    if (!fullPath.startsWith(PUBLIC_DIR)) {
      res.writeHead(403);
      return res.end("Forbidden");
    }

    fs.readFile(fullPath, (err, content) => {
      if (err) {
        res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
        return res.end("Not found");
      }
      const ext = path.extname(fullPath).toLowerCase();
      res.writeHead(200, { "Content-Type": MIME[ext] || "application/octet-stream" });
      res.end(content);
    });
  } catch (e) {
    console.error("Server xatosi:", e.message);
    if (!res.headersSent) {
      res.writeHead(500, { "Content-Type": "application/json" });
      res.end('{"ok":false,"error":"internal_error"}');
    }
  }
});

/* ------------------------------------------------------------------ Telegram Bot (Webhook + Long Polling) */
function useWebhookMode() {
  const url = resolveWebAppUrl() || WEBAPP_URL;
  return Boolean(url && url.startsWith("https://") && (process.env.USE_WEBHOOK === "1" || process.env.RENDER_EXTERNAL_URL));
}

async function tgCall(method, body) {
  if (!BOT_TOKEN) return null;
  const r = await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/${method}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body || {})
  });
  return r.json();
}

async function setupMenuButton() {
  const url = resolveWebAppUrl() || WEBAPP_URL;
  if (!url || !url.startsWith("https://")) return;
  try {
    await tgCall("setChatMenuButton", {
      menu_button: {
        type: "web_app",
        text: "AROMIK",
        web_app: { url }
      }
    });
    console.log("Telegram Menu Button sozlandi:", url);
  } catch (e) {
    console.error("Menu Button xatosi:", e.message);
  }
}

async function handleUpdate(upd) {
  const msg = upd && upd.message;
  if (!msg || !msg.chat) return;
  const chatId = msg.chat.id;
  const webUrl = resolveWebAppUrl() || WEBAPP_URL;
  if (webUrl && webUrl.startsWith("https://")) {
    await tgCall("sendMessage", {
      chat_id: chatId,
      text: "🧴 *AROMIK* — Atirlar olamiga vizual nigoh.\n\nIlovani ochish uchun quyidagi tugmani bosing:",
      parse_mode: "Markdown",
      reply_markup: {
        inline_keyboard: [[{ text: "🧴 AROMIK Web App'ni ochish", web_app: { url: webUrl } }]]
      }
    });
  } else {
    await tgCall("sendMessage", {
      chat_id: chatId,
      text: "⚠️ Web App URL hali sozlanmagan (HTTPS manzil kerak). Serverda WEBAPP_URL=https://... o'zgaruvchisini kiriting."
    });
  }
}

let stopping = false;

async function startTelegram() {
  let offset = 0;
  try {
    const me = await tgCall("getMe");
    if (!me || !me.ok) {
      console.error("Bot token xato yoki ulanib bo'lmadi:", me);
      return;
    }
    console.log(`Telegram bot ishga tushdi: @${me.result.username}`);
    await setupMenuButton();

    if (useWebhookMode()) {
      const base = resolveWebAppUrl() || WEBAPP_URL;
      const wh = await tgCall("setWebhook", { url: `${base}/tg-webhook`, allowed_updates: ["message"] });
      console.log("Telegram Webhook yoqildi:", base + "/tg-webhook", wh && wh.ok);
      return;
    }

    await tgCall("deleteWebhook", { drop_pending_updates: false });
  } catch (e) {
    console.error("Telegram ulanish xatosi:", e.message);
    if (!stopping) setTimeout(startTelegram, 5000);
    return;
  }

  while (!stopping) {
    try {
      const res = await tgCall("getUpdates", { offset, timeout: 30, allowed_updates: ["message"] });
      if (res && res.ok && Array.isArray(res.result)) {
        for (const upd of res.result) {
          offset = upd.update_id + 1;
          await handleUpdate(upd);
        }
      } else if (res && !res.ok) {
        console.error("getUpdates xatosi:", res.error_code, res.description);
        await new Promise(r => setTimeout(r, 5000));
      }
    } catch (e) {
      console.error("Polling xatosi:", e.message);
      await new Promise(r => setTimeout(r, 3000));
    }
  }
}

process.on("SIGTERM", () => { stopping = true; server.close(() => process.exit(0)); });
process.on("SIGINT", () => { stopping = true; server.close(() => process.exit(0)); });

server.listen(PORT, "0.0.0.0", () => {
  console.log(`AROMIK Web App server 0.0.0.0:${PORT} da ishga tushdi`);
  if (!WEBAPP_URL) {
    console.log("DIQQAT: Telegram Web App uchun HTTPS manzil kerak. WEBAPP_URL=https://... bilan ishga tushiring.");
  }
  startTelegram();
});
