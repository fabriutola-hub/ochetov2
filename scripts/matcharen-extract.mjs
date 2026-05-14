import { spawn } from "node:child_process";
import { createServer } from "node:net";
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";

const targetUrl = "https://www.matcharen.com/?ref=lapaninja";
const origin = "https://www.matcharen.com";
const workspace = process.cwd();
const researchDir = path.join(workspace, "docs", "research", "matcharen");
const componentsDir = path.join(workspace, "docs", "research", "components");
const referencesDir = path.join(workspace, "docs", "design-references", "matcharen");
const rawDir = path.join(researchDir, "raw");
const publicDir = path.join(workspace, "public");
const chromeUserDataDir = path.join(workspace, ".tmp", "matcharen-chrome");

const chromeCandidates = [
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
];

async function ensureDirs() {
  await mkdir(researchDir, { recursive: true });
  await mkdir(componentsDir, { recursive: true });
  await mkdir(referencesDir, { recursive: true });
  await mkdir(rawDir, { recursive: true });
  await mkdir(path.join(publicDir, "images"), { recursive: true });
  await mkdir(path.join(publicDir, "seo"), { recursive: true });
  await mkdir(path.join(publicDir, "fonts", "matcharen"), { recursive: true });
  await mkdir(path.dirname(chromeUserDataDir), { recursive: true });
}

async function exists(filePath) {
  try {
    await readFile(filePath);
    return true;
  } catch {
    return false;
  }
}

async function findChrome() {
  for (const candidate of chromeCandidates) {
    if (await exists(candidate)) return candidate;
  }
  throw new Error("Chrome or Edge was not found.");
}

async function freePort() {
  return new Promise((resolve, reject) => {
    const server = createServer();
    server.listen(0, "127.0.0.1", () => {
      const address = server.address();
      server.close(() => resolve(address.port));
    });
    server.on("error", reject);
  });
}

function absoluteUrl(url) {
  return new URL(url.replaceAll("&amp;", "&"), origin).toString();
}

function normalizeAssetUrl(url) {
  if (!url) return null;
  const clean = url.replaceAll("&amp;", "&");
  if (clean.startsWith("data:")) return null;
  if (clean.includes("/_next/image?")) {
    const parsed = new URL(clean, origin);
    const source = parsed.searchParams.get("url");
    return source ? absoluteUrl(source) : absoluteUrl(clean);
  }
  return absoluteUrl(clean);
}

function filePathForAsset(url) {
  const parsed = new URL(url);
  const pathname = decodeURIComponent(parsed.pathname);
  if (pathname === "/favicon.ico") {
    return path.join(publicDir, "seo", "favicon.ico");
  }
  if (pathname.startsWith("/ogp/")) {
    return path.join(publicDir, "seo", path.basename(pathname));
  }
  if (pathname.startsWith("/_next/static/media/")) {
    return path.join(publicDir, "fonts", "matcharen", path.basename(pathname));
  }
  return path.join(publicDir, pathname.replace(/^\/+/, ""));
}

function publicPathForAsset(url) {
  const filePath = filePathForAsset(url);
  return `/${path.relative(publicDir, filePath).replaceAll(path.sep, "/")}`;
}

async function fetchText(url) {
  const response = await fetch(url, {
    headers: {
      "user-agent":
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124 Safari/537.36",
    },
  });
  if (!response.ok) {
    throw new Error(`Failed to fetch ${url}: ${response.status}`);
  }
  return response.text();
}

async function download(url, destination) {
  await mkdir(path.dirname(destination), { recursive: true });
  const response = await fetch(url, {
    headers: {
      "user-agent":
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124 Safari/537.36",
    },
  });
  if (!response.ok) {
    throw new Error(`Failed to download ${url}: ${response.status}`);
  }
  await writeFile(destination, Buffer.from(await response.arrayBuffer()));
}

function extractUrls(html, cssTexts) {
  const urls = new Set();
  const add = (value) => {
    const normalized = normalizeAssetUrl(value);
    if (normalized && new URL(normalized).hostname === "www.matcharen.com") {
      urls.add(normalized);
    }
  };

  for (const match of html.matchAll(/(?:src|href|poster)=["']([^"']+)["']/g)) {
    add(match[1]);
  }
  for (const match of html.matchAll(/srcSet=["']([^"']+)["']/g)) {
    for (const candidate of match[1].split(",")) {
      add(candidate.trim().split(/\s+/)[0]);
    }
  }
  for (const match of html.matchAll(/url\(([^)]+)\)/g)) {
    add(match[1].replaceAll("\"", "").replaceAll("'", ""));
  }
  for (const cssText of cssTexts) {
    for (const match of cssText.matchAll(/url\(([^)]+)\)/g)) {
      add(match[1].replaceAll("\"", "").replaceAll("'", ""));
    }
  }

  urls.delete(targetUrl);
  for (const url of [...urls]) {
    const pathname = new URL(url).pathname;
    const isAsset =
      /\.(avif|webp|png|jpe?g|gif|svg|ico|woff2?)$/i.test(pathname) ||
      pathname.startsWith("/images/") ||
      pathname.startsWith("/ogp/");
    if (!isAsset) urls.delete(url);
  }
  return [...urls].sort();
}

class CdpClient {
  constructor(wsUrl) {
    this.ws = new WebSocket(wsUrl);
    this.id = 0;
    this.callbacks = new Map();
    this.events = new Map();
  }

  async open() {
    await new Promise((resolve, reject) => {
      this.ws.addEventListener("open", resolve, { once: true });
      this.ws.addEventListener("error", reject, { once: true });
    });
    this.ws.addEventListener("message", (message) => {
      const data = JSON.parse(message.data);
      if (data.id && this.callbacks.has(data.id)) {
        const { resolve, reject } = this.callbacks.get(data.id);
        this.callbacks.delete(data.id);
        if (data.error) reject(new Error(data.error.message));
        else resolve(data.result);
        return;
      }
      const listeners = this.events.get(data.method);
      if (listeners) listeners.forEach((listener) => listener(data.params));
    });
  }

  send(method, params = {}) {
    const id = ++this.id;
    this.ws.send(JSON.stringify({ id, method, params }));
    return new Promise((resolve, reject) => {
      this.callbacks.set(id, { resolve, reject });
    });
  }

  once(method) {
    return new Promise((resolve) => {
      const listener = (params) => {
        const listeners = this.events.get(method) ?? [];
        this.events.set(
          method,
          listeners.filter((item) => item !== listener),
        );
        resolve(params);
      };
      this.events.set(method, [...(this.events.get(method) ?? []), listener]);
    });
  }

  close() {
    this.ws.close();
  }
}

async function wait(ms) {
  await new Promise((resolve) => setTimeout(resolve, ms));
}

async function waitForChrome(port) {
  const endpoint = `http://127.0.0.1:${port}/json/version`;
  for (let attempt = 0; attempt < 80; attempt += 1) {
    try {
      const response = await fetch(endpoint);
      if (response.ok) return response.json();
    } catch {
      // Retry until the browser opens the debugging endpoint.
    }
    await wait(250);
  }
  throw new Error("Chrome DevTools endpoint did not become available.");
}

async function newPage(port, url) {
  const response = await fetch(
    `http://127.0.0.1:${port}/json/new?${encodeURIComponent(url)}`,
    { method: "PUT" },
  );
  if (!response.ok) throw new Error(`Failed to create tab: ${response.status}`);
  return response.json();
}

async function evaluate(client, expression) {
  const result = await client.send("Runtime.evaluate", {
    expression,
    awaitPromise: true,
    returnByValue: true,
  });
  if (result.exceptionDetails) {
    throw new Error(result.exceptionDetails.text);
  }
  return result.result.value;
}

const extractionExpression = String.raw`
(() => {
  const props = [
    "fontSize","fontWeight","fontFamily","lineHeight","letterSpacing","color",
    "backgroundColor","backgroundImage","padding","margin","width","height",
    "display","flexDirection","justifyContent","alignItems","gap",
    "gridTemplateColumns","borderRadius","border","boxShadow","overflow",
    "position","top","right","bottom","left","zIndex","opacity","transform",
    "transition","objectFit"
  ];
  const styleOf = (el) => {
    const cs = getComputedStyle(el);
    const out = {};
    for (const prop of props) {
      const value = cs[prop];
      if (value && !["none", "normal", "auto", "0px", "rgba(0, 0, 0, 0)"].includes(value)) {
        out[prop] = value;
      }
    }
    return out;
  };
  const sectionSelector = "header, section, footer";
  const sections = [...document.querySelectorAll(sectionSelector)].map((el, index) => {
    const rect = el.getBoundingClientRect();
    return {
      index,
      tag: el.tagName.toLowerCase(),
      classes: String(el.className),
      text: el.innerText.trim().replace(/\s+/g, " ").slice(0, 900),
      rect: {
        x: Math.round(rect.x),
        y: Math.round(rect.y + scrollY),
        width: Math.round(rect.width),
        height: Math.round(rect.height)
      },
      styles: styleOf(el),
      images: [...el.querySelectorAll("img")].map((img) => ({
        src: img.currentSrc || img.src,
        originalSrc: img.getAttribute("src"),
        alt: img.alt,
        width: img.naturalWidth,
        height: img.naturalHeight,
        classes: String(img.className)
      }))
    };
  });
  const assets = {
    images: [...document.querySelectorAll("img")].map((img) => ({
      src: img.currentSrc || img.src,
      originalSrc: img.getAttribute("src"),
      srcset: img.getAttribute("srcset"),
      alt: img.alt,
      width: img.naturalWidth,
      height: img.naturalHeight,
      classes: String(img.className)
    })),
    backgroundImages: [...document.querySelectorAll("*")]
      .map((el) => ({ tag: el.tagName.toLowerCase(), classes: String(el.className), backgroundImage: getComputedStyle(el).backgroundImage }))
      .filter((item) => item.backgroundImage && item.backgroundImage !== "none"),
    videos: [...document.querySelectorAll("video")].map((video) => ({
      src: video.currentSrc || video.src,
      poster: video.poster,
      autoplay: video.autoplay,
      loop: video.loop,
      muted: video.muted
    })),
    svgs: [...document.querySelectorAll("svg")].length
  };
  const cssVars = {};
  const rootStyle = getComputedStyle(document.documentElement);
  for (const name of rootStyle) {
    if (name.startsWith("--")) cssVars[name] = rootStyle.getPropertyValue(name).trim();
  }
  const sampleStyles = {};
  for (const [name, selector] of Object.entries({
    nav: "header nav ul",
    heroTitle: "section h1",
    heroCarousel: ".swiper",
    matchaSection: "section:nth-of-type(2)",
    conceptHeading: "section h2",
    menuGrid: "section ul",
    footer: "footer"
  })) {
    const el = document.querySelector(selector);
    sampleStyles[name] = el ? styleOf(el) : null;
  }
  return {
    title: document.title,
    url: location.href,
    viewport: { width: innerWidth, height: innerHeight },
    scrollHeight: document.documentElement.scrollHeight,
    htmlClass: document.documentElement.className,
    bodyClass: document.body.className,
    cssVars,
    fonts: [...new Set([...document.querySelectorAll("body, h1, h2, h3, p, a, button, time")].map((el) => getComputedStyle(el).fontFamily))],
    colors: [...new Set([...document.querySelectorAll("body, h1, h2, h3, p, a, button, section")].map((el) => getComputedStyle(el).color))],
    sections,
    assets,
    sampleStyles
  };
})()
`;

async function captureReference(client, width, height, filename) {
  await client.send("Emulation.setDeviceMetricsOverride", {
    width,
    height,
    deviceScaleFactor: 1,
    mobile: width < 700,
  });
  await client.send("Emulation.setVisibleSize", { width, height });
  await client.send("Page.navigate", { url: targetUrl });
  await client.once("Page.loadEventFired");
  await wait(3500);
  await evaluate(
    client,
    String.raw`
      (() => {
        for (const el of [...document.body.children]) {
          const style = getComputedStyle(el);
          const zIndex = Number.parseInt(style.zIndex, 10);
          if (style.position === "fixed" && zIndex >= 900000) {
            el.remove();
          }
        }
        return true;
      })()
    `,
  );
  await evaluate(
    client,
    "document.querySelector('[aria-label=\"open menu\"]')?.setAttribute('data-seen','true')",
  );
  const extraction = await evaluate(client, extractionExpression);
  const screenshot = await client.send("Page.captureScreenshot", {
    format: "png",
    fromSurface: true,
    captureBeyondViewport: true,
  });
  const screenshotPath = path.join(referencesDir, filename);
  await writeFile(screenshotPath, Buffer.from(screenshot.data, "base64"));
  return { screenshotPath, extraction };
}

async function run() {
  await ensureDirs();
  const html = await fetchText(targetUrl);
  await writeFile(path.join(rawDir, "source.html"), html);

  const cssHrefs = [...html.matchAll(/<link[^>]+rel=["']stylesheet["'][^>]+href=["']([^"']+)["']/g)]
    .map((match) => absoluteUrl(match[1]));
  const cssTexts = [];
  for (const cssUrl of cssHrefs) {
    const cssText = await fetchText(cssUrl);
    cssTexts.push(cssText);
    const cssName = cssUrl.includes("typekit")
      ? "typekit.css"
      : path.basename(new URL(cssUrl).pathname);
    await writeFile(path.join(rawDir, cssName), cssText);
  }

  const assetUrls = extractUrls(html, cssTexts);
  const downloaded = [];
  const failed = [];
  for (const url of assetUrls) {
    try {
      const destination = filePathForAsset(url);
      await download(url, destination);
      downloaded.push({
        url,
        file: path.relative(workspace, destination).replaceAll(path.sep, "/"),
        publicPath: publicPathForAsset(url),
      });
    } catch (error) {
      failed.push({ url, error: error.message });
    }
  }
  await writeFile(
    path.join(researchDir, "ASSETS.json"),
    JSON.stringify({ downloaded, failed }, null, 2),
  );

  const chromePath = await findChrome();
  await rm(chromeUserDataDir, { recursive: true, force: true });
  const port = await freePort();
  const chrome = spawn(chromePath, [
    "--headless=new",
    `--remote-debugging-port=${port}`,
    `--user-data-dir=${chromeUserDataDir}`,
    "--disable-gpu",
    "--disable-extensions",
    "--no-first-run",
    "--no-default-browser-check",
    "about:blank",
  ], {
    detached: false,
    stdio: "ignore",
    windowsHide: true,
  });

  try {
    await waitForChrome(port);
    const page = await newPage(port, targetUrl);
    const client = new CdpClient(page.webSocketDebuggerUrl);
    await client.open();
    await client.send("Page.enable");
    await client.send("Runtime.enable");
    await client.send("DOM.enable");

    const desktop = await captureReference(
      client,
      1440,
      900,
      "matcharen-desktop-full.png",
    );
    const mobile = await captureReference(
      client,
      390,
      844,
      "matcharen-mobile-full.png",
    );

    await client.send("Emulation.setDeviceMetricsOverride", {
      width: 390,
      height: 844,
      deviceScaleFactor: 1,
      mobile: true,
    });
    await client.send("Page.navigate", { url: targetUrl });
    await client.once("Page.loadEventFired");
    await wait(2500);
    await evaluate(
      client,
      `document.querySelector('button[aria-label="open menu"]')?.click(); true;`,
    );
    await wait(500);
    const mobileMenu = await client.send("Page.captureScreenshot", {
      format: "png",
      fromSurface: true,
      captureBeyondViewport: false,
    });
    await writeFile(
      path.join(referencesDir, "matcharen-mobile-menu.png"),
      Buffer.from(mobileMenu.data, "base64"),
    );

    client.close();
    await writeFile(
      path.join(researchDir, "INSPECTION.json"),
      JSON.stringify({ desktop: desktop.extraction, mobile: mobile.extraction }, null, 2),
    );
  } finally {
    chrome.kill();
  }

  const report = [
    "# Matcha REN Extraction",
    "",
    `- Target: ${targetUrl}`,
    `- CSS files: ${cssHrefs.length}`,
    `- Assets downloaded: ${downloaded.length}`,
    `- Assets failed: ${failed.length}`,
    "- Screenshots:",
    "  - docs/design-references/matcharen/matcharen-desktop-full.png",
    "  - docs/design-references/matcharen/matcharen-mobile-full.png",
    "  - docs/design-references/matcharen/matcharen-mobile-menu.png",
    "",
    "Raw source and CSS are saved in `docs/research/matcharen/raw/`.",
  ].join("\n");
  await writeFile(path.join(researchDir, "README.md"), report);
  console.log(report);
}

run().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
