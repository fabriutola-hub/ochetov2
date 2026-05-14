import { spawn } from "node:child_process";
import { createServer } from "node:net";
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";

const workspace = process.cwd();
const referencesDir = path.join(workspace, "docs", "design-references", "matcharen");
const chromeUserDataDir = path.join(workspace, ".tmp", "matcharen-local-chrome");
const localUrl = process.env.MATCHAREN_QA_URL ?? "http://127.0.0.1:3000";
const filePrefix = process.env.MATCHAREN_QA_PREFIX ?? "matcharen-local";
const captureWait = Number(process.env.MATCHAREN_QA_WAIT ?? 2200);

const chromeCandidates = [
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
];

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

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function waitForChrome(port) {
  const endpoint = `http://127.0.0.1:${port}/json/version`;
  for (let attempt = 0; attempt < 80; attempt += 1) {
    try {
      const response = await fetch(endpoint);
      if (response.ok) return response.json();
    } catch {
      // Retry.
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

async function evaluate(client, expression) {
  const result = await client.send("Runtime.evaluate", {
    expression,
    awaitPromise: true,
    returnByValue: true,
  });
  if (result.exceptionDetails) throw new Error(result.exceptionDetails.text);
  return result.result.value;
}

async function waitForApp(client) {
  for (let attempt = 0; attempt < 80; attempt += 1) {
    const ready = await evaluate(
      client,
      `document.readyState === "complete" && (Boolean(document.querySelector(".ren-hero")) || Boolean(document.querySelector("section")))`,
    );
    if (ready) return;
    await wait(250);
  }
  throw new Error("Local app did not render the Matcha REN page.");
}

const metricsExpression = String.raw`
(() => {
  const box = (selector) => {
    const el = document.querySelector(selector);
    if (!el) return null;
    const rect = el.getBoundingClientRect();
    return {
      x: Math.round(rect.x),
      y: Math.round(rect.y + scrollY),
      width: Math.round(rect.width),
      height: Math.round(rect.height)
    };
  };
  return {
    scrollHeight: document.documentElement.scrollHeight,
    hero: box(".ren-hero"),
    matcha: box(".ren-matcha"),
    concept: box(".ren-concept"),
    menu: box(".ren-menu-section"),
    links: box(".ren-link-cards"),
    news: box(".ren-news"),
    footer: box(".ren-footer"),
    heroImage: box(".ren-hero-carousel"),
    logo: box(".ren-logo-card"),
    nav: box(".ren-desktop-nav ul"),
    menuGrid: box(".ren-menu-grid"),
    linkCard: box(".ren-link-card-location")
  };
})()
`;

async function capture(client, width, height, filename) {
  await client.send("Emulation.setDeviceMetricsOverride", {
    width,
    height,
    deviceScaleFactor: 1,
    mobile: width < 700,
  });
  await client.send("Emulation.setVisibleSize", { width, height });
  await client.send("Page.navigate", { url: localUrl });
  await waitForApp(client);
  await wait(captureWait);
  const metrics = await evaluate(client, metricsExpression);
  const screenshot = await client.send("Page.captureScreenshot", {
    format: "png",
    fromSurface: true,
    captureBeyondViewport: true,
  });
  await writeFile(path.join(referencesDir, filename), Buffer.from(screenshot.data, "base64"));
  return metrics;
}

async function run() {
  await mkdir(referencesDir, { recursive: true });
  await rm(chromeUserDataDir, { recursive: true, force: true });
  const chromePath = await findChrome();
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
    const page = await newPage(port, localUrl);
    const client = new CdpClient(page.webSocketDebuggerUrl);
    await client.open();
    await client.send("Page.enable");
    await client.send("Runtime.enable");
    const desktop = await capture(client, 1440, 900, `${filePrefix}-desktop-full.png`);
    const mobile = await capture(client, 390, 844, `${filePrefix}-mobile-full.png`);
    client.close();
    await writeFile(
      path.join(referencesDir, `${filePrefix}-metrics.json`),
      JSON.stringify({ desktop, mobile }, null, 2),
    );
    console.log(JSON.stringify({ desktop, mobile }, null, 2));
  } finally {
    chrome.kill();
  }
}

run().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
