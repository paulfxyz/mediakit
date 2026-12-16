// SPDX-License-Identifier: MIT
// The code is MIT; the personal copy, marks and exported artwork are not.
import fs from "node:fs/promises";
import path from "node:path";
import assert from "node:assert/strict";
import { chromium } from "playwright";
import sharp from "sharp";
import { loadNetworkReference } from "./network-reference.mjs";

export async function renderGraphics(root) {
  const read = (p) => fs.readFile(path.join(root, p));
  const pkg = JSON.parse(await read("package.json"));
  const reference = await loadNetworkReference(root);
  const profileAsOf = new Intl.DateTimeFormat("en-GB", { timeZone: "UTC", day: "2-digit", month: "short", year: "numeric" }).format(new Date(`${JSON.parse(await read("data/profile.json")).asOf}T12:00:00Z`)).toUpperCase();
  const escape = value => String(value).replace(/[&<>"']/g, char =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
  const network = {
    hostname: escape(reference.network.hostname),
    ipv4: escape(reference.ipv4),
    cidr: escape(reference.cidr),
    date: escape(reference.shortDate),
    checked: escape(reference.checkedShort),
    localTime: escape(reference.localTime),
    utcTime: escape(reference.utcTime),
    timestampDifference: !reference.network.upstream.matchesDeclarationTime,
  };
  const mono = (await read("node_modules/@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-400-normal.woff2")).toString("base64");
  const regular = (await read("node_modules/@fontsource/manrope/files/manrope-latin-400-normal.woff2")).toString("base64");
  const bold = (await read("node_modules/@fontsource/manrope/files/manrope-latin-700-normal.woff2")).toString("base64");
  const portrait = (await read("assets/portrait/paul-fleury-square-512.jpg")).toString("base64");
  const brandMark = (await read("assets/brand/mediakit-mark-white.svg")).toString("base64");
  const darkMark = (await read("assets/brand/mediakit-mark-dark.svg")).toString("base64");
  const face = `<img class="face" src="data:image/jpeg;base64,${portrait}" alt="Approved portrait of Paul Fleury">`;
  const mark = `<img class="mark" src="data:image/svg+xml;base64,${brandMark}" alt="PF">`;
  const networkMark = `<img class="mark" src="data:image/svg+xml;base64,${darkMark}" alt="PF">`;
  const common = `
    @font-face{font-family:Manrope;src:url(data:font/woff2;base64,${regular});font-weight:400}
    @font-face{font-family:Manrope;src:url(data:font/woff2;base64,${bold});font-weight:700}
    @font-face{font-family:IBM;src:url(data:font/woff2;base64,${mono});font-weight:400}
    *{box-sizing:border-box}html,body{margin:0;padding:0}
    body{font-family:Manrope,sans-serif}h1,h2,h3,p{margin:0}
    .canvas{overflow:hidden;position:relative}
    .mono{font-family:IBM,monospace;font-size:16px;letter-spacing:1.3px;text-transform:uppercase}
    .rule{height:1px;background:#494744}
    .mark{width:48px;height:48px}
    .small{font-family:IBM,monospace;font-size:15px}
    .accent{color:#e6764e}
    .face{display:block;object-fit:cover}
  `;
  const layouts = [
    {
      name: "paul-fleury-mediakit-header", width: 1600, height: 600,
      css: `
        .canvas{background:#151515;color:#f5f2ec;padding:42px 58px}
        .top,.bottom{display:flex;align-items:center;justify-content:space-between}
        .top .mono{font-size:18px}
        .brand{display:flex;gap:18px;align-items:center}
        .tag{color:#bdb8af}
        .middle{display:grid;grid-template-columns:1fr 336px;gap:90px;align-items:center;margin-top:38px}
        h1{font-size:100px;line-height:1.02;letter-spacing:-6px;font-weight:700}
        .intro{font-size:30px;line-height:1.45;letter-spacing:-.6px;margin-top:27px;color:#d5d0c8;max-width:890px}
        .photo{position:relative;width:306px;height:306px;padding:10px;border:1px solid #676058;transform:rotate(3deg)}
        .face{width:284px;height:284px}
        .photo-label{position:absolute;bottom:-15px;left:25px;background:#e6764e;color:#151515;padding:9px 14px;font:16px IBM;letter-spacing:1px;transform:rotate(-3deg)}
        .bottom{position:absolute;bottom:36px;left:58px;right:58px;padding-top:22px;border-top:1px solid #494744;color:#bdb8af;font-size:18px}
      `,
      body: `
        <div class="top"><div class="brand">${mark}<span class="mono">mediakit / official reference</span></div><span class="mono tag">v${pkg.version} · Lisbon, Portugal</span></div>
        <div class="middle"><div><h1>Paul Fleury.</h1><p class="intro">Internet entrepreneur. Founder of Openline.<br>Connectivity, AI, and independent tools.</p></div><div class="photo">${face}<span class="photo-label">SUPPLIED PORTRAIT</span></div></div>
        <div class="bottom small"><span>Portrait / biographies / projects / permissions</span><span>paulf.xyz/media <span class="accent">↗</span></span></div>
      `,
    },
    {
      name: "paul-fleury-project-map", width: 1600, height: 1120,
      css: `
        .canvas{background:#f3f0e9;color:#191919;padding:52px 58px}
        .top{display:flex;justify-content:space-between;align-items:center;color:#655f56;font-size:18px}
        h1{font-size:62px;line-height:1.07;letter-spacing:-3px;margin-top:17px}
        .sub{font-size:24px;color:#666157;margin-top:14px}
        .lead-grid{display:grid;grid-template-columns:1fr 1fr;gap:25px;margin-top:37px}
        .lead{padding:25px 28px;background:#171717;color:#f3f0e9;height:173px}
        .lead.secondary{background:#e8e2d7;color:#191919}
        .lead .mono{font-size:18px;line-height:1.2;color:#c8c1b6}
        .lead.secondary .mono{color:#5d574f}
        .lead h2{font-size:40px;line-height:1.1;font-weight:700;letter-spacing:-1px;margin-top:14px}
        .lead p{font-size:22px;line-height:1.3;margin-top:7px;color:#d2ccc3}
        .lead.secondary p{color:#676052}
        .services{display:flex;align-items:center;gap:31px;padding:28px 0 30px;border-bottom:1px solid #c8c1b5}
        .services .mono{font-size:18px;color:#655f56;width:270px}
        .services span:not(.mono){font-size:25px;font-weight:700}
        .services i{font-style:normal;font-size:20px;color:#70685c}
        .tools-header{display:flex;justify-content:space-between;align-items:center;margin-top:30px;margin-bottom:22px}
        .tools-header h2{font-size:27px;font-weight:700;letter-spacing:-.7px}
        .tools-header .mono{font-size:17px;color:#655f56}
        .tools{display:grid;grid-template-columns:repeat(4,1fr);gap:16px}
        .tool{border:1px solid #c8c1b5;background:#faf8f2;padding:20px 22px;height:155px;position:relative}
        .tool h3{font-size:29px;line-height:1.2;font-weight:700;letter-spacing:-.8px;margin-bottom:10px}
        .tool p{font-size:22px;line-height:1.38;color:#5d574f}
        .tool .id{position:absolute;right:16px;top:14px;font:16px IBM;color:#70685c}
        .bottom{position:absolute;bottom:38px;left:58px;right:58px;display:flex;justify-content:space-between;color:#655f56;font-size:18px}
        .dot{width:8px;height:8px;background:#ce633f;display:inline-block;margin-right:9px}
      `,
      body: `
        <div class="top mono"><span>Paul Fleury / selected work</span><span>Projects as of ${profileAsOf}</span></div>
        <h1>Different kinds of work.<br>A common instinct to build.</h1>
        <p class="sub">A company, a public-good direction, and room for useful experiments.</p>
        <div class="lead-grid"><div class="lead"><div class="mono">Main business</div><h2>Openline</h2><p>eSIM connectivity for travellers.</p></div><div class="lead secondary"><div class="mono">Public-good initiative</div><h2>Enki</h2><p>Decentralised, local-first AI.</p></div></div>
        <div class="services"><span class="mono">Services &amp; advisory</span><span>Megastack</span><i>/</i><span>Calliope Agency</span><i>/</i><span>Asymptote Ventures</span></div>
        <div class="tools-header"><h2>Independent software</h2><span class="mono"><span class="dot"></span>Seven Weekathon projects + infrastructure</span></div>
        <div class="tools">
          <div class="tool"><span class="id">01</span><h3>Junk</h3><p>A thought, captured.<br>A floating scratchpad.</p></div>
          <div class="tool"><span class="id">02</span><h3>ASE</h3><p>Uptime, DNS &amp; SSL.<br>Keep an eye on it.</p></div>
          <div class="tool"><span class="id">03</span><h3>Mang</h3><p>Plain language.<br>Terminal commands.</p></div>
          <div class="tool"><span class="id">04</span><h3>Hollr</h3><p>Encrypted messages.<br>A shareable handle.</p></div>
          <div class="tool"><span class="id">05</span><h3>Clippy</h3><p>AI-assisted<br>contract analysis.</p></div>
          <div class="tool"><span class="id">06</span><h3>Mercury</h3><p>Research &amp; debate.<br>More than one model.</p></div>
          <div class="tool"><span class="id">07</span><h3>Cup of News</h3><p>An AI-assisted<br>news digest.</p></div>
          <div class="tool"><span class="id">INFRA</span><h3>xnftables</h3><p>Explicit access.<br>Deny by default.</p></div>
        </div>
        <div class="bottom small"><span>Selected work. Current details in the project index.</span><span>paulf.xyz/media <span class="accent">↗</span></span></div>
      `,
    },
    {
      name: "paul-fleury-social-card", width: 1200, height: 630,
      css: `
        .canvas{background:#151515;color:#f5f2ec;padding:41px 48px}
        .top{display:flex;align-items:center;gap:15px}.top .mono{color:#c6c0b7;font-size:20px}
        .main{display:grid;grid-template-columns:1fr 280px;gap:37px;align-items:center;margin-top:44px}
        h1{font-size:82px;line-height:1.05;letter-spacing:-4px;font-weight:700}
        .intro{margin-top:20px;font-size:28px;line-height:1.4;color:#d2ccc3}
        .face{width:280px;height:280px;border-radius:50%;border:1px solid #6a6258}
        .label{display:inline-block;border:1px solid #625b51;margin-top:28px;padding:9px 12px;font:18px IBM;color:#d2cbc0}
        .bottom{position:absolute;bottom:38px;left:48px;right:48px;border-top:1px solid #494744;padding-top:22px;display:flex;justify-content:space-between;color:#c8c1b6;font-size:18px}
      `,
      body: `
        <div class="top">${mark}<span class="mono">Official media kit</span></div>
        <div class="main"><div><h1>Paul Fleury.</h1><p class="intro">Internet entrepreneur.<br>Founder of Openline · Lisbon.</p><span class="label">PORTRAIT · BIOGRAPHIES · PROJECTS</span></div>${face}</div>
        <div class="bottom small"><span>paulf.xyz/media</span><span>paulfleury.com <span class="accent">↗</span></span></div>
      `,
    },
    {
      name: "paul-fleury-network-reference", width: 1600, height: 1000,
      css: `
        .canvas{--paper:#f3f0e9;--ink:#191919;--muted:#5d574f;--line:#c8c1b5;--highlight:#e6764e;background:var(--paper);color:var(--ink);padding:48px 56px}
        .top{display:flex;align-items:center;justify-content:space-between}
        .brand{display:flex;align-items:center;gap:20px}.top .mono{font-size:22px;color:var(--muted)}
        .network-main{margin-top:40px}
        h1{font-size:72px;letter-spacing:-3px;line-height:1.08}
        .intro{font-size:28px;line-height:1.4;color:var(--muted);margin-top:14px}
        .egress-card{display:grid;grid-template-columns:1.15fr 1fr;gap:44px;background:#171717;color:#f5f2ec;padding:36px 40px;margin-top:32px}
        .egress-card .mono{font-size:22px;color:#c9c2b7}
        .ip{font:72px/1.2 IBM,monospace;letter-spacing:-3px;margin-top:16px;color:#f5f2ec}
        .ip-note{font-size:25px;color:#d2ccc3;margin-top:12px}
        .effective{border-left:3px solid var(--highlight);padding-left:32px}
        .date{font-size:34px;font-weight:700;margin-top:14px;line-height:1.25}
        .time{font:32px/1.4 IBM,monospace;margin-top:8px}
        .utc{font-size:24px;color:#d2ccc3;margin-top:6px}
        .decl{margin-top:22px;font-size:20px!important}
        .flow{position:relative;display:grid;grid-template-columns:repeat(3,1fr);gap:28px;margin-top:32px}
        .step{position:relative;border-top:3px solid var(--line);padding-top:20px;min-height:174px}
        .flow::before,.flow::after{content:"→";position:absolute;top:64px;font-size:28px;color:var(--muted)}
        .flow::before{left:calc((100% - 56px)/3 + 1px)}.flow::after{left:calc((100% - 56px)*2/3 + 29px)}
        .step .mono{font-size:22px;color:var(--muted)}
        .step h2{font-size:29px;line-height:1.25;margin-top:12px;letter-spacing:-.5px}
        .step p{font-size:26px;line-height:1.4;color:var(--muted);margin-top:12px}
        .bottom{position:absolute;bottom:36px;left:56px;right:56px;border-top:1px solid var(--line);padding-top:22px}
        .boundary{font-size:26px;line-height:1.35;color:var(--ink)}
        .timestamp-note{font-size:22px;line-height:1.35;color:var(--muted);margin-top:12px}
        .source-line{display:flex;justify-content:space-between;margin-top:16px;font:22px IBM,monospace;color:var(--muted)}
      `,
      body: `
        <div class="top"><div class="brand">${networkMark}<span class="mono">Official network reference</span></div><span class="mono">Paul Fleury / personal VPN</span></div>
        <div class="network-main">
          <h1>${network.hostname}</h1>
          <p class="intro">A public egress reference for companies, partners, and friends.</p>
          <div class="egress-card">
            <div><div class="mono">Published IPv4</div><div class="ip">${network.ipv4}</div><p class="ip-note">One host. Scope an allowlist to /32.</p></div>
            <div class="effective"><div class="mono">DNS last verified</div><div class="date">${network.checked}</div><div class="utc">A, AAAA and PTR rechecked</div><div class="mono decl">Declaration in force since</div><div class="utc">${network.date} · ${network.localTime} · ${network.utcTime}</div></div>
          </div>
          <div class="flow">
            <div class="step"><div class="mono">01 / Verify</div><h2>DNS + egress.json</h2><p>Forward and reverse DNS<br>must match the manifest.</p></div>
            <div class="step"><div class="mono">02 / Scope</div><h2>${network.cidr}</h2><p>Allow only the intended<br>service. Review changes.</p></div>
            <div class="step"><div class="mono">03 / Authenticate</div><h2>A network signal</h2><p>An IP is not a person.<br>Keep login and permissions.</p></div>
          </div>
        </div>
        <div class="bottom"><p class="boundary">Earlier activity is not attributed to Paul from this address alone.</p>${network.timestampDifference ? '<p class="timestamp-note">The mirrored upstream time differs. This kit keeps the confirmed time above; see the network guide.</p>' : ""}<div class="source-line"><span>paulf.xyz/media · Network guide</span><span>DNS checked / ${network.checked}</span></div></div>
      `,
    },
    {
      name: "paul-fleury-network-reference-compact", width: 800, height: 1360,
      css: `
        .canvas{--paper:#f3f0e9;--ink:#191919;--muted:#5d574f;--line:#c8c1b5;--highlight:#e6764e;background:var(--paper);color:var(--ink);padding:40px 44px}
        .top{display:flex;align-items:center;gap:18px}.top .mono{font-size:32px;letter-spacing:.7px}
        .network-main{margin-top:28px}
        h1{font-size:52px;letter-spacing:-2px;line-height:1.15}
        .intro{font-size:32px;line-height:1.35;color:var(--muted);margin-top:12px}
        .egress-card{background:#171717;color:#f5f2ec;padding:24px 28px;margin-top:28px}
        .egress-card .mono{font-size:32px;color:#c9c2b7}
        .ip{font:58px/1.2 IBM,monospace;letter-spacing:-2px;margin-top:12px}
        .effective{border-left:4px solid var(--highlight);padding-left:24px;margin-top:24px}
        .date{font-size:34px;font-weight:700;line-height:1.3}
        .time{font:36px/1.4 IBM,monospace;margin-top:4px}
        .utc{font-size:32px;color:var(--muted);margin-top:2px}
        .flow{display:flex;flex-direction:column;gap:20px;margin-top:28px}
        .step{display:grid;grid-template-columns:44px 1fr;gap:18px;border-top:1px solid var(--line);padding-top:18px}
        .number{font:32px/1.5 IBM,monospace;color:var(--muted)}
        .step h2{font-size:36px;line-height:1.25;letter-spacing:-.4px}
        .step p{font-size:34px;line-height:1.3;color:var(--muted);margin-top:8px}
        .bottom{position:absolute;bottom:32px;left:44px;right:44px;border-top:1px solid var(--line);padding-top:20px}
        .boundary{font-size:32px;line-height:1.3}
        .timestamp-note{font-size:28px;line-height:1.3;color:var(--muted);margin-top:12px}
        .source-line{font:32px/1.35 IBM,monospace;color:var(--muted);margin-top:12px}
      `,
      body: `
        <div class="top">${networkMark}<span class="mono">Official network reference</span></div>
        <div class="network-main">
          <h1>${network.hostname}</h1><p class="intro">Paul Fleury · Personal VPN egress</p>
          <div class="egress-card"><div class="mono">Published IPv4</div><div class="ip">${network.ipv4}</div></div>
          <div class="effective"><div class="date">DNS verified · ${network.checked}</div><div class="utc">Declaration since ${network.date}</div><div class="utc">${network.localTime} · ${network.utcTime}</div></div>
          <div class="flow">
            <div class="step"><span class="number">01</span><div><h2>Check DNS + egress.json</h2><p>Forward + reverse must agree.</p></div></div>
            <div class="step"><span class="number">02</span><div><h2>Allowlist only this host</h2><p>${network.cidr}</p></div></div>
            <div class="step"><span class="number">03</span><div><h2>Keep login + permissions</h2><p>IP is a network signal.</p></div></div>
          </div>
        </div>
        <div class="bottom"><p class="boundary">Earlier activity is not attributed<br>to Paul from this address alone.</p>${network.timestampDifference ? '<p class="timestamp-note">Upstream time differs.<br>This kit keeps the time above.</p>' : ""}<div class="source-line">paulf.xyz/media · Network guide<br>DNS checked · ${network.checked}</div></div>
      `,
    },
  ];
  const options = { headless: true, channel: "chromium" };
  if (process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE) {
    options.executablePath = process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE;
    delete options.channel;
  }
  const browser = await chromium.launch(options);
  try {
    const page = await browser.newPage({ deviceScaleFactor: 1 });
    for (const art of layouts) {
      await page.setViewportSize({ width: art.width, height: art.height });
      await page.setContent(`<!doctype html><html lang="en"><head><meta charset="utf-8"><style>${common}${art.css}.canvas{width:${art.width}px;height:${art.height}px}</style></head><body><div class="canvas">${art.body}</div></body></html>`);
      await page.evaluate(() => document.fonts.ready);
      await page.locator("img").evaluateAll(images => Promise.all(images.map(img => img.decode())));
      const layoutIssues = await page.evaluate(() => {
        const issues = [];
        const canvas = document.querySelector(".canvas").getBoundingClientRect();
        for (const el of document.querySelectorAll(".top,.middle,.main,.lead-grid,.services,.tools-header,.tools,.network-main,.egress-card,.flow,.effective,.bottom")) {
          const box = el.getBoundingClientRect();
          if (box.left < 0 || box.top < 0 || box.right > canvas.right + 1 || box.bottom > canvas.bottom + 1)
            issues.push(`Out of canvas: ${el.className}`);
        }
        for (const el of document.querySelectorAll(".tool,.lead,.step"))
          if (el.scrollHeight > el.clientHeight + 1 || el.scrollWidth > el.clientWidth + 1)
            issues.push(`Overflowing card: ${el.innerText}`);
        for (const img of document.querySelectorAll(".face"))
          if (img.width > img.naturalWidth || img.height > img.naturalHeight)
            issues.push("Portrait enlarged beyond source dimensions");
        const content = document.querySelector(".middle,.main,.tools,.network-main");
        if (content && content.getBoundingClientRect().bottom + 16 > document.querySelector(".bottom").getBoundingClientRect().top)
          issues.push("Content overlaps footer");
        return issues;
      });
      assert.deepEqual(layoutIssues, [], `${art.name}: layout check failed`);
      const canvas = page.locator(".canvas");
      const png = await canvas.screenshot({ type: "png" });
      await fs.writeFile(path.join(root, `assets/graphics/${art.name}.png`), png);
      await sharp(png).webp({ quality: 88 }).toFile(path.join(root, `assets/graphics/${art.name}.webp`));
      console.log(`Rendered ${art.name}: ${art.width}x${art.height}`);
    }
  } finally {
    await browser.close();
  }
}
