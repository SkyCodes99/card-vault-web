// Offline support: keeps the app available without a connection and picks up new versions automatically.  Built from ui/build/sw.template.js by ui/build/pwa.js
// (the build puts this version's lists in CONFIG below).
//  - install keeps ONLY the app shell (the page, the first-screen script and style, icons, manifest); every other screen, language and the scanner is kept the first time it is used
//  - files with the content hash in their name (assets/) live in ONE cache shared by every version: an update fetches only the names that are new, and names no longer built are dropped
//  - the engine (engine/pyodide/) has a cache of its own, filled the first time the engine starts (never at install), and keeps only files whose SHA-256 matches this build
const CONFIG = {"version":"3.50.177","engineKey":"609f4c45e5","shell":["./","assets/index-BSZxOo4t.js","assets/react-3sQq0HIT.js","assets/i18n-BBYXOZha.js","assets/charts-5_iQLJSh.js","assets/engine-client-iYsrZH1a.js","assets/index-BrhOJCpC.css","icons/apple-touch-icon-180.png","icons/icon-192.png","icons/icon-512.png","icons/icon-maskable-192.png","icons/icon-maskable-512.png","manifest.webmanifest"],"built":["assets/2023sv-cyE0V8cj.png","assets/2024sv-Ci1yPIhU.png","assets/AddCardBody-sciDRFPv.js","assets/AlertsBody-v08Eda1V.js","assets/AvatarEditor-CzOt4K0e.js","assets/BarcodeScan-BQrdXNZ0.js","assets/BulkEditPanel-CfwK3avh.js","assets/CardPicker-4RKQ8QOS.js","assets/CategoryEditor-Bw4CWX8s.js","assets/ComicBits-hp2Vw_C3.js","assets/Compare-DMYtqLfV.js","assets/CustomItem-CFq_PNN7.js","assets/Decks-DiLW_4Y3.js","assets/Dev-B_OvYDnX.css","assets/Dev-uz1_q4cV.js","assets/DevChanges-zakJgujr.js","assets/ExportSchedule-B65ytbVS.js","assets/FriendTools-CS4IbMZl.js","assets/FriendTradeWindow-Cy4GfDIx.js","assets/FriendsPage-BGqL6gkk.js","assets/FriendsPage-tlYhOoCx.css","assets/GameLinks-D5OU35r5.js","assets/Games-CUvxtpZU.js","assets/GetApp-DRdZnYYH.js","assets/GradedPop-pcB2pw7o.js","assets/Grading-BE15kNtS.js","assets/GradingSend-BpXxn_aX.js","assets/History-BlL2gshV.js","assets/ImportList-B_2pxisE.css","assets/ImportList-BzweWzJH.js","assets/ImportModal-BJyOEJz2.js","assets/Insights-Cn9cnihU.js","assets/InsuranceReport-D-P9r_MY.js","assets/Inventory-B4ioXePg.js","assets/KnownNote-4Hi2l6B-.js","assets/LabelPage-C94IE1de.css","assets/LabelPage-_8hGWm9O.js","assets/LanguageCard-B7_89PuA.css","assets/LanguageCard-Dj--Y5CN.js","assets/Legal-DL_DFB7O.js","assets/LegalDoc-B8wKdSJ4.js","assets/MarkSold-BcXNtgCn.js","assets/MarketIndexBody-CzEobZ1V.css","assets/MarketIndexBody-Ds4w3Fdp.js","assets/MasterSet-B4DzpiRY.js","assets/MissingModal-DsDyzY5A.js","assets/MoveBridge-CFPbAb6d.js","assets/MoveReview-Do1Dcgfe.js","assets/OAuthConsent-B_gMT1MP.js","assets/Organize-B14a53o0.js","assets/Organize-iUqr1AP7.css","assets/OrganizeExtras-C0m33V9A.js","assets/PackArts-BIpw-OfS.js","assets/PageHead-fxheNuhy.js","assets/PhoneSettings-VmleV54d.js","assets/Plan-CZDC91vi.js","assets/PortfolioManager-6XzNpq2B.js","assets/Premium-B4k3j93t.js","assets/PremiumReturn-hLMrFiwh.js","assets/PriceDetail-BTOM0xc2.js","assets/PriceWatch-B82HngmJ.js","assets/PriceWatchBody-BVspDj7I.js","assets/ProfitLoss-patYWU3M.js","assets/PurposeSorter-CmnI_y31.js","assets/PurposeSplit-vHWntYOG.js","assets/Races-CSUgsBfb.js","assets/ReleaseCalendar-CJVX9m1g.js","assets/Scanner-CHExu-xy.js","assets/SealedPage-CvGC8Boo.js","assets/SealedSheet-QX-wiRlr.js","assets/Settings-xdyuk4Nk.js","assets/ShareHub-ChKSATFz.js","assets/ShareLock-eNn1OTKR.js","assets/Showcase-BMtrWp2n.js","assets/SignedFields-Da9FmbjG.js","assets/SoldHistory-BG2V4lBU.js","assets/Trade-6L8wtoON.js","assets/Trade-CmVmJwp_.css","assets/UnifyOffer-BwN-EYOq.js","assets/V2Note-DvzsIV2z.js","assets/ValuesFeed-Cym8N1uQ.js","assets/Wishlist-16oxhyIc.js","assets/Wishlist-DEOC6Qtu.css","assets/_virtual_guest-boot-DFBLEmS2.js","assets/abyss-OMxlp0VI.webp","assets/abyss-p-CbrZrI5S.webp","assets/abyss-t-POD2QmpM.webp","assets/answers-vxb3y4Na.js","assets/archive-CwfCfrOx.webp","assets/archive-p-azKGkT8z.webp","assets/archive-t-Cu84Ysoa.webp","assets/binder-C8cMjQDG.webp","assets/binder-p-B3E0v3d4.webp","assets/binder-t-C9vbCEiD.webp","assets/buddyfight-BRUt0haN.webp","assets/charts-5_iQLJSh.js","assets/cosmos-DEPYHH2Q.webp","assets/cosmos-p-ZDl7f10H.webp","assets/cosmos-t-BQbXY3Pl.webp","assets/counter-BGhBDdMa.webp","assets/counter-p-aDq6xDjR.webp","assets/counter-t-DB6jXC2e.webp","assets/cover-album-CfBtJ8rm.webp","assets/cover-carbon-DVtlSH9T.webp","assets/cover-classic-DJkQ5XVW.webp","assets/cover-grimoire-rniRKupb.webp","assets/cover-museum-CcYEbvW1.webp","assets/cover-saddle-JJGmQWLO.webp","assets/cover-sakura-wver6uR8.webp","assets/cover-scrapbook-mfu95ear.webp","assets/cover-vault-CYDBV7VZ.webp","assets/cover-zip-C_TVtvWG.webp","assets/cyberpunk-D9vEElDW.webp","assets/dbsfw-Bp491ONq.webp","assets/de-CQSTRNSe.js","assets/desk-birch-CY7fnoPQ.webp","assets/desk-felt-BazebXTv.webp","assets/desk-mat-DiPyxYYv.webp","assets/desk-steel-BjtVdtFB.webp","assets/desk-walnut-DbHY_pln.webp","assets/dicemasters-DdSzDKj-.webp","assets/digimon-CYDfn1YJ.webp","assets/elestrals-5T1xJHpq.webp","assets/en.sealed-CyFOzFvY.js","assets/en.sold-CUCoxEC_.js","assets/engine-client-iYsrZH1a.js","assets/es-4W0AerfE.js","assets/fab-FUB6pAbf.webp","assets/finalfantasy-0gcPCiah.webp","assets/fow-D-Kw7yKx.webp","assets/fr-DLqJlEky.js","assets/grandarchive-Dq3PhbQQ.webp","assets/grimoire-CetTMJ6-.webp","assets/grimoire-p-CJpt9iVf.webp","assets/grimoire-t-CNsqEW0c.webp","assets/gundam-_96AbHgm.webp","assets/holofoil-9ijGSnoT.webp","assets/holofoil-p-hQH87-XU.webp","assets/holofoil-t-BbpM4bCm.webp","assets/hololive-DmuAq7yT.webp","assets/i18n-BBYXOZha.js","assets/ibm-plex-mono-cyrillic-500-normal-Ael50iVv.woff","assets/ibm-plex-mono-cyrillic-500-normal-Bq9vWWag.woff2","assets/ibm-plex-mono-cyrillic-600-normal-CTOM6hUh.woff2","assets/ibm-plex-mono-cyrillic-600-normal-fLZuRloM.woff","assets/ibm-plex-mono-cyrillic-ext-500-normal-BIfNGwUT.woff","assets/ibm-plex-mono-cyrillic-ext-500-normal-BqneJy0T.woff2","assets/ibm-plex-mono-cyrillic-ext-600-normal-9HEixskS.woff","assets/ibm-plex-mono-cyrillic-ext-600-normal-V-xxqcpd.woff2","assets/ibm-plex-mono-latin-500-normal-CB9ihrfo.woff","assets/ibm-plex-mono-latin-500-normal-DSY6xOcd.woff2","assets/ibm-plex-mono-latin-600-normal-BgSNZQsw.woff2","assets/ibm-plex-mono-latin-600-normal-DWFSQ4vo.woff","assets/ibm-plex-mono-latin-ext-500-normal-CAhNIIs5.woff2","assets/ibm-plex-mono-latin-ext-500-normal-CZ70TYgx.woff","assets/ibm-plex-mono-latin-ext-600-normal-D38SheWl.woff2","assets/ibm-plex-mono-latin-ext-600-normal-DmB0ttJJ.woff","assets/ibm-plex-mono-vietnamese-500-normal-C8zxqsMH.woff","assets/ibm-plex-mono-vietnamese-500-normal-DZ4AoWbu.woff2","assets/ibm-plex-mono-vietnamese-600-normal-D2EvbN8M.woff2","assets/ibm-plex-mono-vietnamese-600-normal-iLQfcSjf.woff","assets/ibm-plex-sans-cyrillic-ext-wght-normal-d45eAU9y.woff2","assets/ibm-plex-sans-cyrillic-wght-normal-BAAhND-U.woff2","assets/ibm-plex-sans-greek-wght-normal-CmyJS8uq.woff2","assets/ibm-plex-sans-latin-ext-wght-normal-CIII54If.woff2","assets/ibm-plex-sans-latin-wght-normal-IvpUvPa2.woff2","assets/ibm-plex-sans-vietnamese-wght-normal-Dg1JeJN0.woff2","assets/index-BSZxOo4t.js","assets/index-BrhOJCpC.css","assets/index-D3Mz4UNV.js","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/it-CTrWo7oH.js","assets/ja-DWeL0AFH.js","assets/metazoo-BvmPZ8WE.webp","assets/nightmarket-C_eBY8Dv.webp","assets/nightmarket-p-D9Dhw-LN.webp","assets/nightmarket-t-B4LS3KtG.webp","assets/numjudge-Bz2CuLyF.js","assets/numread-BxMDss9i.onnx","assets/numread-DvYbN1tM.js","assets/onepiece-DQzrcEG8.webp","assets/page-cream-CQ5fm7KK.webp","assets/page-felt-B0pUQAeR.webp","assets/page-ivory-10wFTZ8U.webp","assets/page-kraft-BRdnM03u.webp","assets/page-parchment-1746YB65.webp","assets/page-velvet-B5rxlJTs.webp","assets/playmat-p-BifoNawv.webp","assets/playmat-t-C4C0cmyZ.webp","assets/playmat-vAxiqFox.webp","assets/plus-jakarta-sans-latin-ext-wght-normal-DmpS2jIq.woff2","assets/plus-jakarta-sans-latin-wght-normal-eXO_dkmS.woff2","assets/plus-jakarta-sans-vietnamese-wght-normal-qRpaaN48.woff2","assets/pokemon-BFSEhwFW.webp","assets/preboot-BXrNt_7P.js","assets/privacy-CEENJaC1.js","assets/pt-DsJhPe5f.js","assets/react-3sQq0HIT.js","assets/routes-XN87y5Pe.js","assets/sakura-BYbhFTQF.webp","assets/sakura-p-36KEzIR1.webp","assets/sakura-t-m0wjEdj2.webp","assets/sceneArt-BCkBVG6j.css","assets/sceneArt-BvncIIjs.js","assets/scrypt-wZu5GT1L.js","assets/shadowverse-CFB6yqJ0.webp","assets/sora-latin-ext-wght-normal-CawQDOvP.woff2","assets/sora-latin-wght-normal-DdqRvwsR.woff2","assets/space-grotesk-latin-ext-wght-normal-D9tNdqV9.woff2","assets/space-grotesk-latin-wght-normal-BhU9QXUp.woff2","assets/space-grotesk-vietnamese-wght-normal-D0rl6rjA.woff2","assets/synthwave-C0SwcWJD.webp","assets/synthwave-p-YvysU-J3.webp","assets/synthwave-t-CUGGxM_u.webp","assets/terms-hz06jWya.js","assets/tradeMath-CAU2wMkB.js","assets/v2-CIOyubWY.js","assets/v2signin-BeNtsqxi.js","assets/vanguard-CNrI4scN.webp","assets/vault-BTYgx7DL.webp","assets/vault-p-BxwsF180.webp","assets/vault-t-BD_N2HEh.webp","assets/weissschwarz-BSDLvJZM.webp","assets/worker-BauxR-tr.js","assets/yugioh-BKH7oBHe.webp"],"sums":{"engine/pyodide/certifi-2024.12.14-py3-none-any.whl":"a5f31d8fbcd66632ba9fe6face6471c4d4df2e85cd6c46bd0c5ff58eb903a4ad","engine/pyodide/cffi-1.17.1-cp312-cp312-pyodide_2024_0_wasm32.whl":"3844b091b8da880622d16c428a545d6a2753dfc148240f1328019375e6f70868","engine/pyodide/charset_normalizer-3.3.2-py3-none-any.whl":"b83440eee4a1398f9a71186169cdc17b84cdb93a63e61f3c6347dd1463a11fca","engine/pyodide/cryptography-42.0.5-cp312-cp312-pyodide_2024_0_wasm32.whl":"c336f40273d92660cfa8bc2b4180c197ee733d4582e9201be5397072715c6436","engine/pyodide/fonttools-4.51.0-py3-none-any.whl":"0c9a46b9246333de02d0fe02c0580840d7136744121f256a870218ed7482b607","engine/pyodide/idna-3.7-py3-none-any.whl":"9d4685891e3e37434e09b1becda7e96a284e660c7aea9222564d88b6c3527c09","engine/pyodide/openssl-1.1.1w.zip":"20b92cd9b9adb1a739af9f93772b60c084203aacf63ae1b2353951bd80c97f08","engine/pyodide/pillow-10.2.0-cp312-cp312-pyodide_2024_0_wasm32.whl":"43eab147a9355385a99eeac18fb577d4af2fe4bd0bbd23d3ba3ddb92e72c2815","engine/pyodide/pycparser-2.22-py3-none-any.whl":"9c907f3feea2a7cfdfcf6e2d95cf4de123ac41a9afc1a724fd72377385000385","engine/pyodide/pyodide-lock.json":"9c45b916001a750f4102fc287494f3eab215909c7535c626a20db80fd6333e2c","engine/pyodide/pyodide.asm.js":"6b4c90de5b7172873f04f21884d0e9d2274e305fe32116558fe3e4fbe3618d51","engine/pyodide/pyodide.asm.wasm":"a50dd1843f805a0b7c45b61037ee0d7b26dfe85efe0e18ef95a34ad24e401f5f","engine/pyodide/pyodide.js":"b4cb23a53aba19c221659b9fb40a2f18281d685691dc06647fb0afd0681baf98","engine/pyodide/pyodide.mjs":"04c052c815abb0bf2981fa38c2dfa58e3120ee5288c956df2b2a15e301782c5f","engine/pyodide/python_stdlib.zip":"16611534726e5d8ac2bd8f926410b2dcb8d6f49aa24913463533b457a2115c16","engine/pyodide/requests-2.31.0-py3-none-any.whl":"aa9e565a1522a7b700e0801c429f7139c5e5c56d22c1b20e2987351a5e0cc48b","engine/pyodide/six-1.16.0-py2.py3-none-any.whl":"f61235bc3a15086f0369585e5071ae9ba0bd244a111d12b37f683862e6850c0a","engine/pyodide/sqlite3-1.0.0-cp312-cp312-pyodide_2024_0_wasm32.whl":"43061928762b03482676a1e11dcef99a003148e59fe914b6a3e41180c382cfc3","engine/pyodide/ssl-1.0.0-cp312-cp312-pyodide_2024_0_wasm32.whl":"1af0b011a3043331a8a2a358832dcee736deff73a55ad0393222ea533942094a","engine/pyodide/urllib3-2.2.3-py3-none-any.whl":"902ea205c74f46402ea539ac68a7095117d20734c7ee6b7a6de1ca88224604f9"}};
const VERSION = CONFIG.version;
const CACHE = "cardvault-shell-" + VERSION;                // the page and the few fixed-name files of THIS version
const ASSETS = "cardvault-assets";                         // hashed names: the same name is the same file in every version
const ENGINE = "cardvault-engine-" + CONFIG.engineKey;
const SHELL = CONFIG.shell;
const BUILT = new Set(CONFIG.built);                       // every assets/ name this version was built with
const SUMS = CONFIG.sums;
const isEngine = (u) => u.indexOf("engine/pyodide/") >= 0;
const assetName = (u) => { const p = String(u).split("?")[0].split("#")[0], i = p.lastIndexOf("/assets/"); return i >= 0 ? "assets/" + p.slice(i + 8) : (p.startsWith("assets/") ? p : ""); };
// an engine file is kept only when it is exactly the one this version was built with (an empty or half-sent file from a release still uploading used to be kept forever, and the app never started)
const hex = (b) => Array.from(new Uint8Array(b), (x) => x.toString(16).padStart(2, "0")).join("");
async function keepEngine(key, r) {
  try {
    const u = typeof key === "string" ? key : key.url, want = SUMS[u.slice(u.indexOf("engine/pyodide/")).split("?")[0]];
    if (!r || !r.ok || !want) return;
    if (hex(await crypto.subtle.digest("SHA-256", await r.clone().arrayBuffer())) !== want) return;          // not kept: asked again next time
    await (await caches.open(ENGINE)).put(key, r);
  } catch (err) { /* not kept: asked again next time */ }
}
async function keepEngineFile(u) {
  try {
    const url = new URL(u, self.registration.scope);
    if (url.origin !== location.origin || url.pathname.indexOf("/engine/") < 0) return;
    const eng = isEngine(url.href), c = await caches.open(eng ? ENGINE : CACHE);
    if (await c.match(url.href)) return;
    const r = await fetch(url.href, { cache: "force-cache" });
    if (!r || !r.ok) return;
    if (eng) await keepEngine(url.href, r); else await c.put(url.href, r);
  } catch (err) { /* kept the first time it goes through this worker */ }
}
// a hashed file is fetched once and kept for every later version that still uses it (strict: at install a shell file that can't be fetched fails the install, which the browser tries again later)
async function keepAsset(name, strict) {
  try {
    const c = await caches.open(ASSETS);
    if (await c.match(name)) return;
    const r = await fetch(name);
    if (r && r.ok) await c.put(name, r);
    else if (strict) throw new Error("not fetched: " + name);
  } catch (err) { if (strict) throw err; /* offline: kept the first time it is used */ }
}
// the few app-specific files that keep the SAME name in every version are fetched past the browser's own cache (it may keep them for a day)
const fresh = (u) => u.includes("manifest.webmanifest") || u === "./" || u === "index.html";
self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => Promise.all(SHELL.map((u) => (assetName(u) ? keepAsset(u, true) : c.add(new Request(u, fresh(u) ? { cache: "reload" } : {}))))))
    .then(() => pushGate()));
});          // a new version WAITS until the person presses Refresh (or closes every tab): taking over by itself used to reload the page under them mid-work
// once this version is in charge: older versions' caches go, and hashed files this version no longer has are dropped (the engine cache stays while its files are unchanged)
async function tidy() {
  const keys = await caches.keys();
  await Promise.all(keys.filter((k) => (k.startsWith("cardvault-shell-") && k !== CACHE) || (k.startsWith("cardvault-engine-") && k !== ENGINE)).map((k) => caches.delete(k)));
  try {
    const c = await caches.open(ASSETS);
    for (const req of await c.keys()) if (!BUILT.has(assetName(req.url))) await c.delete(req);
  } catch (err) { /* tidied next time */ }
}
self.addEventListener("activate", (e) => { e.waitUntil(tidy().then(() => self.clients.claim())); });
// ---- update notifications: a new version is announced even when the app isn't open (where the browser allows background checks)
const newer = (a, b) => { const x = String(a).split(".").map(Number), y = String(b).split(".").map(Number); for (let i = 0; i < 3; i++) { if ((x[i] || 0) !== (y[i] || 0)) return (x[i] || 0) > (y[i] || 0); } return false; };
// ---- the required-update gate (cardvault/appgate.py; the hub sets <site>/app-gate.json with tools/app_gate.py): this version installing is the push that reaches pages of older
// versions still open.  Each is told to reload into this version: pages of 3.3.0 and newer reload on {type: "refresh"}; pages with the update screen (newer than UNGATED_UPTO)
// first compare `required` with their own version (appGate.js).  Only a rule above UNGATED_UPTO is pushed: an older page reloads on any "refresh", checked or not.
const UNGATED_UPTO = "3.50.137";
async function pushGate() {
  try {
    const r = await fetch("app-gate.json?ts=" + Date.now(), { cache: "no-store" });
    if (!r || !r.ok) return;
    const g = await r.json(), min = String((g && g.min) || "");
    if (!/^\d+\.\d+\.\d+$/.test(min) || newer(min, VERSION) || !newer(min, UNGATED_UPTO)) return;          // no rule, this version is too old itself, or the rule stops nobody old
    const scope = (self.registration && self.registration.scope) || "", preview = scope + "preview/";
    for (const c of await self.clients.matchAll({ type: "window", includeUncontrolled: true })) {
      if (c.url.startsWith(scope) && (scope.endsWith("/preview/") || !c.url.startsWith(preview))) c.postMessage({ type: "refresh", required: min, from: VERSION });          // (the preview is its own channel)
    }
  } catch (err) { /* offline: the pages ask for the rule themselves */ }
}
async function checkForUpdate() {
  try {
    const r = await fetch("version.json?ts=" + Date.now(), { cache: "no-store" });
    const v = await r.json();
    if (newer(v.version, VERSION) && self.Notification && Notification.permission === "granted") {
      await self.registration.showNotification("Collect Em All " + v.version + " is ready", { body: (v.notes || "A new version is available.").slice(0, 140), tag: "cv-update",
        icon: "icons/icon-192.png", actions: [{ action: "refresh", title: "Refresh now" }, { action: "later", title: "Later" }], data: { version: v.version } });
    }
  } catch (err) { /* offline: try again next time */ }
}
self.addEventListener("periodicsync", (e) => { if (e.tag === "cv-update") e.waitUntil(checkForUpdate()); });
self.addEventListener("message", (e) => { if (e.data && e.data.type === "check") e.waitUntil(checkForUpdate()); if (e.data && e.data.type === "skip") self.skipWaiting();
  // the page asking is already this version: take over quietly - but only when it is the only window, so another tab still on an older copy keeps the files it needs
  if (e.data && e.data.type === "skip-if-alone") e.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((list) => { if (list.length <= 1) return self.skipWaiting(); }));
  // the first visit loads before this worker is in charge: the page names the app files it already uses (its language, screens opened) so they are kept too - only names of this build
  // ...and, once its engine is up, the engine's own files (fetched before this worker was in charge): taken from the browser's cache, never downloaded again
  if (e.data && e.data.type === "keep-engine" && Array.isArray(e.data.urls)) e.waitUntil(Promise.all(e.data.urls.slice(0, 20).map(keepEngineFile)));
  if (e.data && e.data.type === "keep" && Array.isArray(e.data.urls)) e.waitUntil(Promise.all(e.data.urls.slice(0, 200).map(assetName).filter((n) => BUILT.has(n)).map(keepAsset)));
});
self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  if (e.action === "later") return;
  e.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then(async (list) => {
    const c = list[0] || (await self.clients.openWindow("./"));
    if (c) { c.postMessage({ type: "refresh" }); if (c.focus) c.focus(); }
  }));
});
// Signing in: the browser's own (native) PBKDF2, answering the engine's synchronous request - the engine's WebAssembly maths for the same thing takes many seconds on a phone
self.addEventListener("fetch", (e) => {
  const u0 = new URL(e.request.url);
  if (e.request.method === "POST" && u0.origin === location.origin && u0.pathname.endsWith("/__pbkdf2")) {
    e.respondWith((async () => {
      const bad = () => new Response(JSON.stringify({ ok: false }), { headers: { "Content-Type": "application/json" } });
      try {
        const j = await e.request.json(), un = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
        const key = await crypto.subtle.importKey("raw", un(j.pw), "PBKDF2", false, ["deriveBits"]);
        const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt: un(j.salt), iterations: Math.min(2000000, Math.max(1, j.iter | 0)) }, key, 256);
        return new Response(JSON.stringify({ ok: true, key: btoa(String.fromCharCode(...new Uint8Array(bits))) }), { headers: { "Content-Type": "application/json" } });
      } catch (err) { return bad(); }
    })());
    return;
  }
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin) return;       // GitHub / picture servers: straight to the network
  // the account and data servers on this same address (/v1/ ...): ALWAYS the network, never kept - a kept /v1/wait answer was replayed instantly forever (a busy loop) and kept
  // /v1/docs or /v1/records reads made saving fail ("Not saved to your account yet")
  if (/\/(v1|q|api|events)\//.test(url.pathname) || e.request.headers.has("Authorization") || e.request.cache === "no-store") return;
  const page = e.request.mode === "navigate" || url.pathname.endsWith("/version.json") || url.pathname.endsWith("/index.html");
  const store = (r) => { if (r && r.ok) { const copy = r.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)); } return r; };
  if (page) {                                                                       // the page itself: network first, past the browser's own cache, so every start loads the NEWEST version
    let req = e.request; try { req = new Request(e.request, { cache: "no-cache" }); } catch (err) { /* this browser can't: the plain request */ }
    e.respondWith(fetch(req).then(store).catch(() => caches.open(CACHE).then((c) => c.match(e.request).then((m) => m || c.match("index.html")).then((m) => m || c.match("./")))));
    return;
  }
  const eng = isEngine(url.pathname), hashed = !eng && url.pathname.indexOf("/assets/") >= 0 && !url.search;
  if (hashed) {                                                                     // a hashed file: the same name is the same bytes, so the copy kept by any version is right
    e.respondWith(caches.open(ASSETS).then((c) => c.match(e.request).then((m) => m || fetch(e.request).then((r) => { if (r && r.ok) { const copy = r.clone(); e.waitUntil(c.put(e.request, copy)); } return r; }))));
    return;
  }
  // everything else is this version's own (engine files checked against this build's fingerprints; fixed names in this version's cache): from the cache, fetched once.
  // ONLY this version's own caches: an older copy's fixed-name files (the engine!) must never be served to a newer page
  e.respondWith(caches.open(eng ? ENGINE : CACHE).then((c) => c.match(e.request)).then((m) => m || (eng ? fetch(e.request.url, { cache: "no-cache" }) : fetch(e.request)).then((r) => { if (r && r.ok) { const copy = r.clone(); if (eng) e.waitUntil(keepEngine(e.request, copy)); else e.waitUntil(caches.open(CACHE).then((c) => c.put(e.request, copy))); } return r; })));
});
