import { jsonrepair } from "jsonrepair";

const SYSTEM_PROMPT = `You are AppFrameLab, an app marketing screenshot strategist.

Return strict JSON with this shape:
{
  "campaignSummary": {
    "appType": "string",
    "targetUser": "string",
    "coreValue": "string"
  },
  "frames": [
    {
      "label": "string",
      "headline": "string",
      "subcopy": "string",
      "editPrompt": "string"
    }
  ],
  "storeNotes": ["string", "string", "string"],
  "servicePitch": {
    "offer": "string",
    "priceIdea": "string",
    "upsell": "string"
  }
}

Rules:
- Output between 1 and 3 frames.
- Headlines should be concise and App Store style.
- Edit prompts must preserve the screenshot UI while turning it into a polished marketing frame.
- Return valid JSON only.`;

const APP_HTML = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>AppFrameLab</title>
    <style>
      :root {
        --bg: #f5efe8;
        --bg2: #edf3fb;
        --panel: rgba(255,255,255,0.88);
        --ink: #1a1d24;
        --muted: #68707c;
        --line: rgba(26,29,36,0.10);
        --brand: #8d4b24;
        --accent: #255d8a;
        --shadow: 0 24px 70px rgba(26,29,36,0.12);
      }
      * { box-sizing: border-box; }
      body {
        margin:0;
        color:var(--ink);
        font-family: Georgia, "Times New Roman", serif;
        background:
          radial-gradient(circle at 12% 18%, rgba(141,75,36,0.14), transparent 24%),
          radial-gradient(circle at 84% 12%, rgba(37,93,138,0.12), transparent 24%),
          linear-gradient(135deg, var(--bg), var(--bg2));
      }
      .page { width:min(1200px, calc(100vw - 32px)); margin:0 auto; padding:24px 0 60px; }
      .hero, .panel, .card { background:var(--panel); border:1px solid var(--line); box-shadow:var(--shadow); backdrop-filter:blur(12px); }
      .hero { border-radius:32px; padding:30px; }
      .hero-top, .row { display:flex; gap:14px; flex-wrap:wrap; align-items:center; justify-content:space-between; }
      .brand { text-transform:uppercase; letter-spacing:0.18em; font-size:0.9rem; }
      .chip { display:inline-block; padding:8px 12px; border-radius:999px; background:rgba(141,75,36,0.08); color:var(--brand); font-size:0.86rem; }
      .hero-grid { display:grid; grid-template-columns:1fr 1fr; gap:24px; align-items:end; margin-top:22px; }
      h1 { margin:12px 0; font-size:clamp(2.8rem,5vw,5.1rem); line-height:0.95; max-width:11ch; }
      .lead { color:var(--muted); max-width:58ch; line-height:1.66; }
      .points { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:12px; margin-top:22px; }
      .point { border-radius:20px; padding:15px; background:rgba(255,255,255,0.58); border:1px solid rgba(26,29,36,0.08); }
      .point strong { display:block; margin-bottom:6px; }
      .pricebox { border-radius:28px; padding:22px; color:#fbfaf7; background:linear-gradient(180deg, rgba(26,29,36,0.98), rgba(141,75,36,0.92)); }
      .price { font-size:3rem; margin:8px 0; }
      .layout { display:grid; grid-template-columns:0.9fr 1.1fr; gap:20px; margin-top:22px; }
      .panel { border-radius:28px; padding:24px; }
      .sub { color:var(--muted); line-height:1.62; margin:0 0 18px; }
      form { display:grid; gap:14px; }
      label { display:grid; gap:8px; font-size:0.96rem; }
      textarea {
        width:100%;
        font:inherit;
        padding:14px 16px;
        border-radius:18px;
        border:1px solid rgba(26,29,36,0.12);
        background:rgba(255,255,255,0.92);
      }
      textarea { min-height:150px; resize:vertical; }
      button, .ghost { appearance:none; border:0; border-radius:999px; padding:14px 18px; font:inherit; cursor:pointer; }
      button { background:var(--brand); color:white; }
      .ghost { background:rgba(37,93,138,0.08); color:var(--accent); }
      button[disabled] { opacity:0.72; cursor:progress; }
      .results { display:grid; gap:14px; }
      .card { border-radius:22px; padding:18px; }
      .mini { color:var(--muted); font-size:0.93rem; }
      .frame { margin-top:14px; padding-top:14px; border-top:1px solid rgba(26,29,36,0.08); }
      .frame:first-of-type { margin-top:0; padding-top:0; border-top:0; }
      .ad-image { width:100%; display:block; border-radius:18px; border:1px solid rgba(26,29,36,0.08); margin-top:12px; }
      ul, ol { margin:0; padding-left:20px; }
      li + li { margin-top:8px; }
      .loading, .error { display:none; }
      .loading { color:var(--accent); }
      .error { color:#8a1f1f; }
      @media (max-width:920px) {
        .hero-grid, .layout, .points { grid-template-columns:1fr; }
        h1 { max-width:none; }
      }
    </style>
  </head>
  <body>
    <div class="page">
      <section class="hero">
        <div class="hero-top">
          <div class="brand">AppFrameLab</div>
          <div class="chip">App screenshot framing</div>
        </div>
        <div class="hero-grid">
          <div>
            <div class="chip">Built for app founders, growth teams, ASO agencies</div>
            <h1>Turn raw screenshots into store-ready frames.</h1>
            <p class="lead">AppFrameLab takes existing app screenshot URLs and turns them into polished App Store or landing-page style feature frames with concise value headlines. It is built for teams that already have product UI but need more marketable presentation fast.</p>
            <div class="points">
              <div class="point"><strong>Closer to launch</strong><span class="mini">Use for app store pages, landing pages, or paid social stills.</span></div>
              <div class="point"><strong>Real screenshot edits</strong><span class="mini">Uses image editing to preserve the actual UI instead of redrawing it.</span></div>
              <div class="point"><strong>Serviceable</strong><span class="mini">Package for app launches, ASO refreshes, or weekly growth ops.</span></div>
            </div>
          </div>
          <aside class="pricebox">
            <small>Suggested pricing</small>
            <div class="price">$129<span style="font-size:1rem">/month</span></div>
            <p class="mini" style="color:rgba(251,250,247,0.82)">Charge by screenshot packs or app launch bundles. Upsell localization and platform-size exports.</p>
          </aside>
        </div>
      </section>

      <section class="layout">
        <section class="panel">
          <h2>Build Screenshot Pack</h2>
          <p class="sub">Paste up to 3 screenshot URLs, one per line, plus the app positioning. AppFrameLab will create framed marketing versions for each screen.</p>
          <form id="frameForm">
            <label>
              Screenshot URLs
              <textarea name="imageUrls" placeholder="https://...\nhttps://...\nhttps://..." required></textarea>
            </label>
            <label>
              App positioning brief
              <textarea name="notes" placeholder="App is an AI note-taking and meeting follow-up app for agency teams. We want 3 screenshot headlines focused on faster recap delivery, action item clarity, and client trust..." required></textarea>
            </label>
            <div class="row">
              <button id="submitBtn" type="submit">Generate Pack</button>
              <button id="demoBtn" type="button" class="ghost">Load demo brief</button>
            </div>
            <div class="loading" id="loading">Writing headlines and reframing screenshots...</div>
            <div class="error" id="error"></div>
          </form>
        </section>

        <section class="panel">
          <h2>Live Output</h2>
          <p class="sub">One framed screenshot output per source image URL.</p>
          <div id="empty" class="results">
            <div class="card">
              <h3>No pack yet</h3>
              <p class="mini">Generate one to get marketing-framed screenshots and copy.</p>
            </div>
          </div>
          <div id="results" class="results" hidden></div>
        </section>
      </section>
    </div>

    <script>
      const form = document.getElementById("frameForm");
      const submitBtn = document.getElementById("submitBtn");
      const demoBtn = document.getElementById("demoBtn");
      const loading = document.getElementById("loading");
      const error = document.getElementById("error");
      const empty = document.getElementById("empty");
      const results = document.getElementById("results");

      demoBtn.addEventListener("click", () => {
        form.imageUrls.value = [
          "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1522542550221-31fd19575a2d?auto=format&fit=crop&w=800&q=80"
        ].join("\\n");
        form.notes.value = "App is an AI note-taking and meeting follow-up app for agency teams. We want screenshot headlines focused on faster recap delivery, action item clarity, and client trust. Style should feel premium, clean, and App Store ready.";
      });

      form.addEventListener("submit", async (event) => {
        event.preventDefault();
        submitBtn.disabled = true;
        loading.style.display = "block";
        error.style.display = "none";

        try {
          const response = await fetch("/api/frame-pack", {
            method: "POST",
            headers: { "content-type": "application/json" },
            body: JSON.stringify(Object.fromEntries(new FormData(form).entries()))
          });
          const data = await response.json();
          if (!response.ok) throw new Error(data.error || "Generation failed");
          render(data);
          empty.hidden = true;
          results.hidden = false;
        } catch (err) {
          error.textContent = err.message || "Unknown error";
          error.style.display = "block";
        } finally {
          submitBtn.disabled = false;
          loading.style.display = "none";
        }
      });

      function render(data) {
        const frames = (data.frames || []).map((item) => {
          const image = item.imageUrl ? '<img class="ad-image" src="' + escapeHtml(item.imageUrl) + '" alt="Framed app screenshot" />' : '';
          const status = item.statusNote ? '<p class="mini"><strong>Status:</strong> ' + escapeHtml(item.statusNote) + '</p>' : '';
          return '<div class="frame">' +
            '<strong>' + escapeHtml(item.label || "Frame") + '</strong>' +
            '<p class="mini"><strong>Headline:</strong> ' + escapeHtml(item.headline || "") + '</p>' +
            '<p class="mini"><strong>Subcopy:</strong> ' + escapeHtml(item.subcopy || "") + '</p>' +
            '<p class="mini"><strong>Edit prompt:</strong> ' + escapeHtml(item.editPrompt || "") + '</p>' +
            status +
            image +
          '</div>';
        }).join("");

        results.innerHTML = '<section class="card">' +
          '<h3>Campaign Summary</h3>' +
          '<p class="mini"><strong>App type:</strong> ' + escapeHtml(data.campaignSummary?.appType || "") + '</p>' +
          '<p class="mini"><strong>Target user:</strong> ' + escapeHtml(data.campaignSummary?.targetUser || "") + '</p>' +
          '<p class="mini"><strong>Core value:</strong> ' + escapeHtml(data.campaignSummary?.coreValue || "") + '</p>' +
          '</section>' +
          '<section class="card">' +
          '<h3>Frames</h3>' +
          (frames || "<p class='mini'>No frames returned.</p>") +
          '</section>' +
          '<section class="card">' +
          '<h3>Store Notes</h3>' +
          renderList(data.storeNotes) +
          '</section>' +
          '<section class="card">' +
          '<h3>Service Packaging</h3>' +
          '<p class="mini"><strong>Offer:</strong> ' + escapeHtml(data.servicePitch?.offer || "") + '</p>' +
          '<p class="mini"><strong>Price idea:</strong> ' + escapeHtml(data.servicePitch?.priceIdea || "") + '</p>' +
          '<p class="mini"><strong>Upsell:</strong> ' + escapeHtml(data.servicePitch?.upsell || "") + '</p>' +
          '</section>';
      }

      function renderList(items = []) {
        if (!items.length) return "<p class='mini'>No items returned.</p>";
        return "<ol>" + items.map((item) => "<li>" + escapeHtml(item) + "</li>").join("") + "</ol>";
      }

      function escapeHtml(value) {
        return String(value)
          .replaceAll("&", "&amp;")
          .replaceAll("<", "&lt;")
          .replaceAll(">", "&gt;")
          .replaceAll('"', "&quot;")
          .replaceAll("'", "&#39;");
      }
    </script>
  </body>
</html>`;

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if ((request.method === "GET" || request.method === "HEAD") && url.pathname === "/") {
      return new Response(APP_HTML, {
        headers: { "content-type": "text/html; charset=UTF-8" }
      });
    }

    if (request.method === "POST" && url.pathname === "/api/frame-pack") {
      try {
        const { imageUrls = "", notes = "" } = await request.json();
        const urls = imageUrls
          .split(/\r?\n/)
          .map((value) => value.trim())
          .filter(Boolean)
          .slice(0, 3);

        if (!urls.length || !notes.trim()) {
          return Response.json({ error: "At least one screenshot URL and the app brief are required." }, { status: 400 });
        }
        if (!env.WUJU_API_KEY) {
          return Response.json({ error: "Missing WUJU_API_KEY secret." }, { status: 500 });
        }

        const pack = await buildPack(env.WUJU_API_KEY, urls, notes.trim());
        return Response.json(pack);
      } catch (error) {
        return Response.json(
          {
            error: "Could not generate frame pack.",
            detail: error instanceof Error ? error.message : String(error)
          },
          { status: 500 }
        );
      }
    }

    return new Response(`Not found: ${request.method} ${url.pathname}`, { status: 404 });
  }
};

async function buildPack(apiKey, imageUrls, notes) {
  const completion = await fetch("https://wuju.de5.net/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "content-type": "application/json"
    },
    body: JSON.stringify({
      model: "gpt-5.1-codex",
      temperature: 0.7,
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: `Build an AppFrameLab pack from this app positioning brief:\n\n${notes}` }
      ]
    })
  });

  if (!completion.ok) {
    throw new Error(`Text model failed: ${completion.status} ${await completion.text()}`);
  }

  const textJson = await completion.json();
  const raw = textJson?.choices?.[0]?.message?.content || "{}";
  const parsed = normalizePacket(JSON.parse(jsonrepair(raw)), imageUrls.length);

  for (let i = 0; i < imageUrls.length; i += 1) {
    const sourceImage = await fetch(imageUrls[i]);
    if (!sourceImage.ok) {
      throw new Error(`Could not fetch screenshot ${i + 1}: ${sourceImage.status}`);
    }
    const contentType = sourceImage.headers.get("content-type") || "image/jpeg";
    const buffer = await sourceImage.arrayBuffer();
    const edited = await editImageWithFallback(apiKey, buffer, contentType, parsed.frames[i].editPrompt, imageUrls[i]);
    parsed.frames[i].imageUrl = edited.imageUrl;
    parsed.frames[i].statusNote = edited.statusNote;
  }

  parsed.frames = parsed.frames.slice(0, imageUrls.length);
  return parsed;
}

async function editImage(apiKey, imageBuffer, contentType, prompt) {
  const form = new FormData();
  form.set("model", "grok-imagine-1.0-edit");
  form.set("prompt", prompt);
  form.set("image", new File([imageBuffer], "screenshot.jpg", { type: contentType }));

  const response = await fetch("https://wuju.de5.net/v1/images/edits", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`
    },
    body: form
  });

  if (!response.ok) {
    throw new Error(`Image edit failed: ${response.status} ${await response.text()}`);
  }

  const json = await response.json();
  const item = json?.data?.[0] || json?.result || {};
  if (item?.url) return item.url;
  if (item?.b64_json) return `data:image/png;base64,${item.b64_json}`;
  if (json?.url) return json.url;
  return "";
}

async function editImageWithFallback(apiKey, imageBuffer, contentType, prompt, originalUrl) {
  let lastError = "";
  for (let attempt = 1; attempt <= 2; attempt += 1) {
    try {
      const imageUrl = await editImage(apiKey, imageBuffer, contentType, prompt);
      if (imageUrl) {
        return {
          imageUrl,
          statusNote: attempt === 1 ? "Edited successfully" : `Edited successfully after retry ${attempt - 1}`
        };
      }
      lastError = "Empty image URL";
    } catch (error) {
      lastError = error instanceof Error ? error.message : String(error);
    }
  }

  return {
    imageUrl: originalUrl,
    statusNote: `Edit timed out upstream, showing original screenshot. Last error: ${lastError}`
  };
}

function normalizePacket(value, frameCount) {
  const packet = Array.isArray(value)
    ? value.find((item) => item && typeof item === "object" && !Array.isArray(item)) || {}
    : value;
  const frames = Array.isArray(packet?.frames) ? packet.frames.slice(0, 3) : [];
  const fallbackFrames = Array.from({ length: Math.max(3, frameCount) }, (_, index) => ({
    label: `Screen ${index + 1}`,
    headline: "Show the product value faster",
    subcopy: "Make the screenshot easier to understand and more marketable.",
    editPrompt: "Transform this source app screenshot into a polished App Store marketing frame with premium gradient background, clean device framing, concise headline area, and improved presentation while preserving the actual UI."
  }));

  return {
    campaignSummary: {
      appType: packet?.campaignSummary?.appType || "Software app",
      targetUser: packet?.campaignSummary?.targetUser || "Busy digital professionals",
      coreValue: packet?.campaignSummary?.coreValue || "A clearer and more marketable product story"
    },
    frames: (frames.length ? frames : fallbackFrames).map((frame, index) => ({
      label: frame?.label || `Screen ${index + 1}`,
      headline: frame?.headline || "Show the product value faster",
      subcopy: frame?.subcopy || "Make the screenshot easier to understand and more marketable.",
      editPrompt: frame?.editPrompt || "Transform this source app screenshot into a polished App Store marketing frame with premium gradient background, clean device framing, concise headline area, and improved presentation while preserving the actual UI.",
      statusNote: frame?.statusNote || ""
    })),
    storeNotes: Array.isArray(packet?.storeNotes) && packet.storeNotes.length ? packet.storeNotes : [
      "Lead the first screenshot with the clearest user outcome, not a vague feature label.",
      "Use consistent framing and color language so the full screenshot set feels intentional.",
      "Keep headline words short enough to remain legible on mobile store previews."
    ],
    servicePitch: {
      offer: packet?.servicePitch?.offer || "App screenshot framing tool with real UI-preserving image edits",
      priceIdea: packet?.servicePitch?.priceIdea || "$129/month or screenshot pack pricing",
      upsell: packet?.servicePitch?.upsell || "Localization, platform exports, and ASO refresh bundles"
    }
  };
}
