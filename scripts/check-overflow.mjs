// Mobile layout check. Drives headless Chrome over the DevTools protocol at a
// phone width and reports any element wider than the viewport, plus any text an
// overflow rule clips.
//
// Usage: node scripts/check-overflow.mjs work/coaching-membership-system
import { spawn } from "node:child_process";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";

const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const BASE = process.env.BASE || "http://localhost:4173";
const WIDTH = Number(process.env.WIDTH || 375);

const expression = `
  (function () {
    var width = document.documentElement.clientWidth;
    var overflow = [];
    var all = document.querySelectorAll("*");
    for (var i = 0; i < all.length; i++) {
      var el = all[i];
      var r = el.getBoundingClientRect();
      if (r.width === 0) continue;
      if (r.right > width + 1 || r.left < -1) {
        overflow.push(
          el.tagName.toLowerCase() +
            (typeof el.className === "string" && el.className
              ? "." + el.className.split(" ")[0]
              : "") +
            " [" + Math.round(r.left) + "," + Math.round(r.right) + "]"
        );
      }
    }
    var clipped = [];
    var leaves = document.querySelectorAll("b,span,p,h1,h2,h3,i,em,a,li");
    for (var j = 0; j < leaves.length; j++) {
      var node = leaves[j];
      if (node.children.length) continue;
      var text = (node.textContent || "").trim();
      if (!text || node.clientWidth === 0) continue;
      if (node.scrollWidth <= node.clientWidth + 1) continue;
      var style = getComputedStyle(node);
      if (style.overflowX !== "visible" || style.textOverflow === "ellipsis") {
        clipped.push(node.tagName.toLowerCase() + ": " + text.slice(0, 42));
      }
    }
    return JSON.stringify({
      width: width,
      scrollWidth: document.documentElement.scrollWidth,
      overflow: overflow.slice(0, 10),
      clipped: clipped.slice(0, 10)
    });
  })()
`;

const dir = await mkdtemp(path.join(tmpdir(), "beakon-cdp-"));
const route = `/${(process.argv[2] || "").replace(/^\/+/, "")}`;

const chrome = spawn(
  CHROME,
  [
    "--headless=new",
    "--disable-gpu",
    "--no-sandbox",
    "--hide-scrollbars",
    `--window-size=${WIDTH},1400`,
    `--remote-debugging-port=0`,
    `--user-data-dir=${dir}`,
    "about:blank",
  ],
  { stdio: ["ignore", "ignore", "pipe"] },
);

const wsUrl = await new Promise((resolve, reject) => {
  let log = "";
  chrome.stderr.on("data", (chunk) => {
    log += chunk;
    const match = log.match(/ws:\/\/[^\s]+/);
    if (match) resolve(match[0]);
  });
  chrome.on("error", reject);
});

const socket = new WebSocket(wsUrl);
await new Promise((resolve, reject) => {
  socket.addEventListener("open", resolve);
  socket.addEventListener("error", reject);
});

let nextId = 1;
const pending = new Map();
socket.addEventListener("message", (event) => {
  const message = JSON.parse(event.data);
  if (message.id && pending.has(message.id)) {
    pending.get(message.id)(message);
    pending.delete(message.id);
  }
});

const send = (method, params = {}, sessionId) =>
  new Promise((resolve) => {
    const id = nextId++;
    pending.set(id, resolve);
    socket.send(JSON.stringify({ id, method, params, sessionId }));
  });

const { result: { targetId } } = await send("Target.createTarget", {
  url: `${BASE}${route}`,
});
const { result: { sessionId } } = await send("Target.attachToTarget", {
  targetId,
  flatten: true,
});

await send("Emulation.setDeviceMetricsOverride", {
  width: WIDTH,
  height: 900,
  deviceScaleFactor: 1,
  mobile: true,
}, sessionId);

await new Promise((resolve) => setTimeout(resolve, 2500));

const { result: { result } } = await send(
  "Runtime.evaluate",
  { expression, returnByValue: true },
  sessionId,
);

console.log(route);
console.log(" ", result?.value ?? "no result");

if (process.env.SHOT) {
  const { result: shot } = await send("Page.captureScreenshot", { format: "png" }, sessionId);
  const file = path.resolve(process.env.SHOT);
  await writeFile(file, Buffer.from(shot.data, "base64"));
  console.log("  screenshot:", file);
}

socket.close();
chrome.kill();
await new Promise((resolve) => setTimeout(resolve, 600));
await rm(dir, { recursive: true, force: true, maxRetries: 5 });