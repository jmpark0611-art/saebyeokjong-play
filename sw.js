const CACHE="saebyeokjong-pwa-v114";
const CACHE_VERSION=/^saebyeokjong-pwa-v\d+$/;
const SCOPE=new URL(self.registration.scope);
const INDEX_URL=new URL("index.html",SCOPE);
const ASSETS=[
"./",
"./index.html",
"./manifest.webmanifest",
"./favicon.ico",
"./icon-192.png",
"./icon-512.png",
"./icon-maskable-192.png",
"./icon-maskable-512.png",
"./apple-touch-icon.png",
"./assets/fonts/Galmuri11.woff2?v=9cdd3870e4",
"./assets/fonts/Galmuri11Bold.woff2?v=4653fd5e88",
"./assets/fonts/Galmuri14.woff2?v=0cd568f566",
"./assets/fonts/Galmuri9.woff2?v=9aa5af27d8",
"./assets/img/ascent_ground.webp?v=4521c840e5",
"./assets/img/ascent_over.webp?v=faafb95316",
"./assets/img/bellyard_ground.webp?v=d8fb0b0563",
"./assets/img/bellyard_over.webp?v=94715bb9a5",
"./assets/img/castle_ground.webp?v=450b86779e",
"./assets/img/castle_over.webp?v=7e16a69b98",
"./assets/img/cave_ground.webp?v=d2ee5a6625",
"./assets/img/cave_over.webp?v=66e91364ac",
"./assets/img/chest_open_hd.webp?v=53beb36790",
"./assets/img/climb_ground.webp?v=6cd0fdf8f3",
"./assets/img/climb_over.webp?v=17cde59e93",
"./assets/img/crossbell_ground.webp?v=1eca2d8647",
"./assets/img/crossbell_over.webp?v=c26eb8e9ee",
"./assets/img/dawnbell_ground.webp?v=f80b385742",
"./assets/img/dawnbell_over.webp?v=b473c665fb",
"./assets/img/dawnstair_ground.webp?v=28086b56e8",
"./assets/img/dawnstair_over.webp?v=4a06857dec",
"./assets/img/echo.webp?v=98a6d8c37d",
"./assets/img/elder_ground.webp?v=e3b1524a1f",
"./assets/img/elder_over.webp?v=abfa7122bc",
"./assets/img/end_dawn.webp?v=aabd83463f",
"./assets/img/forkbank_ground.webp?v=abaeb413bd",
"./assets/img/forkbank_over.webp?v=4a06857dec",
"./assets/img/gallery_ground.webp?v=d5e3fb087d",
"./assets/img/gallery_over.webp?v=8981140d15",
"./assets/img/groundpatch_src.webp?v=23e702af8c",
"./assets/img/hall_ground.webp?v=beba426e20",
"./assets/img/hall_over.webp?v=a81a88e555",
"./assets/img/hd_atlas.webp?v=16bd6964c3",
"./assets/img/hd_bg_castle.webp?v=0f8ca9f275",
"./assets/img/hd_bg_cave.webp?v=8cbe0b148f",
"./assets/img/hd_bg_dawn.webp?v=f39136f8b6",
"./assets/img/hd_bg_field.webp?v=1225380c25",
"./assets/img/hd_bg_fork.webp?v=9f31b6a492",
"./assets/img/hd_bg_hall.webp?v=3e7c2bc7e4",
"./assets/img/hd_bg_marsh.webp?v=f4f8855e78",
"./assets/img/hd_bg_peak.webp?v=45be0d3e59",
"./assets/img/hd_bg_spire.webp?v=6a4690d7d8",
"./assets/img/hd_bg_sunken.webp?v=6c45056961",
"./assets/img/hd_bg_weir.webp?v=2359fc4602",
"./assets/img/hd_bg_yard8.webp?v=82eeeff9e5",
"./assets/img/hd_title.webp?v=cb0ebaa082",
"./assets/img/hd_vista.webp?v=f0acd0a6b6",
"./assets/img/inn_ground.webp?v=cb9309a135",
"./assets/img/inn_over.webp?v=2f05b26d05",
"./assets/img/inner_ground.webp?v=28b40dff22",
"./assets/img/inner_over.webp?v=5ff789338b",
"./assets/img/ishop_ground.webp?v=4f70b63fbc",
"./assets/img/ishop_over.webp?v=dd858333d4",
"./assets/img/keeper_ground.webp?v=59bdc721f1",
"./assets/img/keeper_over.webp?v=df90caf230",
"./assets/img/lastfare.webp?v=4893a6803e",
"./assets/img/marsh_ground.webp?v=26f074ece9",
"./assets/img/marsh_over.webp?v=4a06857dec",
"./assets/img/mist_ground.webp?v=f1599eacfe",
"./assets/img/mist_over.webp?v=828a4d1d5b",
"./assets/img/mistinn_ground.webp?v=d916b46e61",
"./assets/img/mistinn_over.webp?v=e5d17cb39d",
"./assets/img/mon_ashbell.webp?v=09ba2642e2",
"./assets/img/mon_discord.webp?v=10f2dfcb6e",
"./assets/img/mon_drownlamp.webp?v=dba5867ecf",
"./assets/img/mon_falseecho.webp?v=dfba6cf30f",
"./assets/img/mon_firstdawn.webp?v=02bfee7129",
"./assets/img/mon_hidekeeper.webp?v=2e694fb6be",
"./assets/img/mon_hushbell.webp?v=8929bc8a81",
"./assets/img/mon_longshade.webp?v=fe9e40886d",
"./assets/img/mon_moltecho.webp?v=27071c00a6",
"./assets/img/mon_nightrope.webp?v=5a591f04c0",
"./assets/img/mon_plaque.webp?v=270cb25f8d",
"./assets/img/mon_reedcry.webp?v=0bca00632d",
"./assets/img/mon_rustbell.webp?v=4b8026b146",
"./assets/img/mon_shade.webp?v=5bdb337946",
"./assets/img/mon_silthand.webp?v=e8a6d3575d",
"./assets/img/mon_strayecho.webp?v=a65d2d745b",
"./assets/img/mon_sunkpeal.webp?v=e8496adef6",
"./assets/img/mon_twinchime.webp?v=2c82a1c27f",
"./assets/img/mon_unname.webp?v=5a5938401a",
"./assets/img/nameinn_ground.webp?v=4cc462803a",
"./assets/img/nameinn_over.webp?v=537b19bea7",
"./assets/img/namemist.webp?v=fc7cebe379",
"./assets/img/nave_ground.webp?v=1a92d31625",
"./assets/img/nave_over.webp?v=14d1167e2a",
"./assets/img/pass_ground.webp?v=0dc2a809be",
"./assets/img/pass_over.webp?v=a82a554334",
"./assets/img/peak_ground.webp?v=b88a3f2cbf",
"./assets/img/peak_over.webp?v=b54f7ec4f1",
"./assets/img/port_v26.webp?v=14d7ee5e98",
"./assets/img/reedferry_ground.webp?v=a2a637906c",
"./assets/img/reedferry_over.webp?v=d78a620b53",
"./assets/img/scribe_ground.webp?v=bda39c9001",
"./assets/img/scribe_over.webp?v=06ce2df42c",
"./assets/img/sheet.webp?v=ff85f72e06",
"./assets/img/shrine_ground.webp?v=e9ef0ebb69",
"./assets/img/shrine_over.webp?v=721c735441",
"./assets/img/spire_ground.webp?v=4e7b349550",
"./assets/img/spire_over.webp?v=0f933b96ed",
"./assets/img/spr32.webp?v=c6016bb623",
"./assets/img/spr_hidekeeper.webp?v=b75d72568d",
"./assets/img/sunkbell_ground.webp?v=c940704154",
"./assets/img/sunkbell_over.webp?v=c26eb8e9ee",
"./assets/img/sunken_ground.webp?v=5d5ffec844",
"./assets/img/sunken_over.webp?v=4a06857dec",
"./assets/img/swallowed.webp?v=99a6e9d81b",
"./assets/img/tile32_src.webp?v=398719eb2c",
"./assets/img/title.webp?v=d065b28bd7",
"./assets/img/tower_ground.webp?v=9cec8533e0",
"./assets/img/tower_over.webp?v=b7c6f6511e",
"./assets/img/town_ground.webp?v=56db8d0254",
"./assets/img/town_over.webp?v=abae9717f0",
"./assets/img/ui7_banner.webp?v=633de112cb",
"./assets/img/ui7_fill.webp?v=b7e85a66c1",
"./assets/img/ui7_portrait.webp?v=ab7f57b375",
"./assets/img/ui7_sheet.webp?v=4a7edc7949",
"./assets/img/ui7_tab.webp?v=603d05ad22",
"./assets/img/weir_ground.webp?v=6e45aed9f4",
"./assets/img/weir_over.webp?v=4a06857dec",
"./assets/img/well_ground.webp?v=d01e4e38d7",
"./assets/img/well_over.webp?v=dce5efe16d",
"./assets/img/welltown_ground.webp?v=289ef05a44",
"./assets/img/welltown_over.webp?v=9a98474dfc",
"./assets/img/wisp.webp?v=6357754bc5",
"./assets/img/world_ground.webp?v=35bfd43cb1",
"./assets/img/world_over.webp?v=8544a3a0b2",
"./assets/img/wshop_ground.webp?v=5a0bfcba01",
"./assets/img/wshop_over.webp?v=b1a6b42c81",
"./assets/img/yard_ground.webp?v=64210f2fc5",
"./assets/img/yard_over.webp?v=2e788c1083"
];
self.addEventListener("install",event=>{
  event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(ASSETS)).then(()=>self.skipWaiting()));
});
self.addEventListener("activate",event=>{
  event.waitUntil(
    caches.keys().then(keys=>Promise.all(keys.filter(key=>key!==CACHE&&CACHE_VERSION.test(key)).map(key=>caches.delete(key))))
      .then(()=>self.clients.claim())
  );
});
self.addEventListener("fetch",event=>{
  if(event.request.method!=="GET") return;
  const url=new URL(event.request.url);
  if(url.origin!==self.location.origin) return;
  if(event.request.mode==="navigate"&&(url.pathname===INDEX_URL.pathname||url.pathname===SCOPE.pathname)){
    const savedPage=()=>caches.match(INDEX_URL.href,{cacheName:CACHE}).catch(()=>undefined);
    event.respondWith(
      fetch(event.request,{cache:"no-cache"}).then(async resp=>{
        if(resp.status>=500) return (await savedPage())||resp;
        if(resp.ok&&!resp.redirected&&resp.headers.get("Content-Type")?.includes("text/html")){
          const copy=resp.clone();
          event.waitUntil(caches.open(CACHE).then(cache=>cache.put(INDEX_URL.href,copy)).catch(()=>{}));
        }
        return resp;
      }).catch(async()=>(await savedPage())||Response.error())
    );
    return;
  }
  event.respondWith(
    caches.match(event.request,{cacheName:CACHE}).then(hit=>{
      if(hit) return hit;
      return fetch(event.request).then(resp=>{
        if(resp && resp.ok && resp.type==="basic"){
          const copy=resp.clone();
          caches.open(CACHE).then(cache=>cache.put(event.request, copy));
        }
        return resp;
      }).catch(()=>caches.match(INDEX_URL.href,{cacheName:CACHE}));
    })
  );
});
