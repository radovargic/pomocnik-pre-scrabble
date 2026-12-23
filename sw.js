// Beh bez internetu: aplikácia sa otvorí hneď z vyrovnávacej pamäte a na pozadí sa stiahne novšia verzia,
// ktorá sa prejaví pri nasledujúcom otvorení. Slovník tu nie je, ten je v IndexedDB (pozri index.html).
"use strict";
const PREDPONA = "pomocnik-pre-scrabble-";
const PAMAT = PREDPONA + "v1";
const SUBORY = ["./", "manifest.webmanifest", "ikony/ikona.svg", "ikony/ikona-180.png", "ikony/ikona-192.png", "ikony/ikona-512.png"];
const ADRESY = new Set(SUBORY.map((s) => new URL(s, self.registration.scope).href));
const DOMOV = new URL("./", self.registration.scope).href;

self.addEventListener("install", (e) => {
  e.waitUntil((async () => {
    const pamat = await caches.open(PAMAT);
    await pamat.addAll(SUBORY.map((s) => new Request(s, { cache: "reload" })));
    await self.skipWaiting();
  })());
});

// Doména github.io je spoločná pre viac aplikácií, preto sa mažú iba vlastné staré pamäte.
self.addEventListener("activate", (e) => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k.startsWith(PREDPONA) && k !== PAMAT) await caches.delete(k);
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  const url = new URL(e.request.url);
  url.search = url.hash = "";
  if (url.href === DOMOV + "index.html") url.href = DOMOV;
  if (!ADRESY.has(url.href)) return;

  const zoSiete = (async () => {
    const odpoved = await fetch(url.href, { cache: "no-cache" });
    if (odpoved.ok && !odpoved.redirected) await (await caches.open(PAMAT)).put(url.href, odpoved.clone());
    return odpoved;
  })();
  e.waitUntil(zoSiete.catch(() => { /* bez internetu ostáva uložená verzia */ }));
  e.respondWith((async () => (await (await caches.open(PAMAT)).match(url.href)) || zoSiete)());
});
