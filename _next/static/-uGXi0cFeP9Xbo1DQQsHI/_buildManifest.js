self.__BUILD_MANIFEST = {
  "/": [
    "static/immutable/chunks/3e-jmr3y8851i.js"
  ],
  "/404": [
    "static/immutable/chunks/1hc13jtt4yr7n.js"
  ],
  "/[pca]": [
    "static/immutable/chunks/2pdalf809sry6.js"
  ],
  "/_error": [
    "static/immutable/chunks/1eg_9uynn8tu1.js"
  ],
  "/audiobooks/Audiobooks": [
    "static/immutable/chunks/0npoz1nz3wtrk.js"
  ],
  "/audiobooks/[[...slug]]": [
    "static/immutable/chunks/04dmgcunk05-e.js"
  ],
  "/book-card/[slug]": [
    "static/immutable/chunks/05e291ob5_3jl.js"
  ],
  "/boom": [
    "static/immutable/chunks/26tvr-pkgz16t.js"
  ],
  "/catalog.json": [
    "static/immutable/chunks/3tejn6taar9y5.js"
  ],
  "/cookies": [
    "static/immutable/chunks/0-kpj7dm7nour.js"
  ],
  "/dev/book-fallback": [
    "static/immutable/chunks/3qpiaawha8z-u.js"
  ],
  "/dev/og": [
    "static/immutable/chunks/2vztdw3_g5150.js"
  ],
  "/dev/og-plate": [
    "static/immutable/chunks/157owa53fmefa.js"
  ],
  "/dev/og-shelf": [
    "static/immutable/chunks/3huzanw2mxg8w.js"
  ],
  "/dev/og-video": [
    "static/immutable/chunks/3_fvyql-l1t2n.js"
  ],
  "/faq": [
    "static/immutable/chunks/01vyrdah211a_.js"
  ],
  "/llms-full.txt": [
    "static/immutable/chunks/09z2mq3g69jmb.js"
  ],
  "/llms.txt": [
    "static/immutable/chunks/0hwhm21cie0mk.js"
  ],
  "/maintenance": [
    "static/immutable/chunks/0bd5jpflrr1ub.js"
  ],
  "/poor-charlies-almanack/[[...slug]]": [
    "static/immutable/chunks/42x7slql6k1pf.js"
  ],
  "/poor-charlies-almanack/book": [
    "static/immutable/chunks/3v24zp4_9gihy.js"
  ],
  "/poor-charlies-almanack/fullbook": [
    "static/immutable/chunks/05fk9ne7shd-3.js"
  ],
  "/poor-charlies-almanack/teaser": [
    "static/immutable/chunks/2yoo-cco29nlw.js"
  ],
  "/robots.txt": [
    "static/immutable/chunks/40tectz98k_el.js"
  ],
  "/scaling": [
    "static/immutable/chunks/3r8074m0990mq.js"
  ],
  "/schematic": [
    "static/immutable/chunks/1r7u86lpfu6tg.js"
  ],
  "/sitemap.xml": [
    "static/immutable/chunks/0z3ipne8bs76i.js"
  ],
  "/tacit": [
    "static/immutable/chunks/0nrk7tkirzfb9.js"
  ],
  "/terms": [
    "static/immutable/chunks/26bf4s97rc3ym.js"
  ],
  "/texture-scroll": [
    "static/immutable/chunks/1iwwxw0zjb_k9.js"
  ],
  "__rewrites": {
    "afterFiles": [],
    "beforeFiles": [
      {
        "source": "/.well-known/ucp",
        "destination": "/api/ucp/profile"
      },
      {
        "source": "/cart",
        "destination": "/"
      },
      {
        "source": "/checkout",
        "destination": "/"
      },
      {
        "source": "/book",
        "destination": "/"
      },
      {
        "has": [
          {
            "type": "header",
            "key": "user-agent",
            "value": "(.*facebookexternalhit.*|.*Facebot.*|.*Twitterbot.*|.*Slackbot.*|.*LinkedInBot.*|.*Discordbot.*|.*TelegramBot.*|.*WhatsApp.*|.*redditbot.*|.*Pinterest.*|.*SkypeUriPreview.*|.*Iframely.*|.*Embedly.*|.*Mastodon.*|.*Pleroma.*|.*vkShare.*)"
          }
        ],
        "source": "/book/:slug/zine/page/:page",
        "destination": "/book-card/:slug"
      },
      {
        "has": [
          {
            "type": "header",
            "key": "user-agent",
            "value": "(.*facebookexternalhit.*|.*Facebot.*|.*Twitterbot.*|.*Slackbot.*|.*LinkedInBot.*|.*Discordbot.*|.*TelegramBot.*|.*WhatsApp.*|.*redditbot.*|.*Pinterest.*|.*SkypeUriPreview.*|.*Iframely.*|.*Embedly.*|.*Mastodon.*|.*Pleroma.*|.*vkShare.*)"
          }
        ],
        "source": "/book/:slug/zine",
        "destination": "/book-card/:slug"
      },
      {
        "source": "/book/:slug/zine/page/:page",
        "destination": "/"
      },
      {
        "source": "/book/:slug/zine",
        "destination": "/"
      },
      {
        "has": [
          {
            "type": "header",
            "key": "user-agent",
            "value": "(.*facebookexternalhit.*|.*Facebot.*|.*Twitterbot.*|.*Slackbot.*|.*LinkedInBot.*|.*Discordbot.*|.*TelegramBot.*|.*WhatsApp.*|.*redditbot.*|.*Pinterest.*|.*SkypeUriPreview.*|.*Iframely.*|.*Embedly.*|.*Mastodon.*|.*Pleroma.*|.*vkShare.*)"
          }
        ],
        "source": "/book/:slug/page/:page",
        "destination": "/book-card/:slug"
      },
      {
        "has": [
          {
            "type": "header",
            "key": "user-agent",
            "value": "(.*facebookexternalhit.*|.*Facebot.*|.*Twitterbot.*|.*Slackbot.*|.*LinkedInBot.*|.*Discordbot.*|.*TelegramBot.*|.*WhatsApp.*|.*redditbot.*|.*Pinterest.*|.*SkypeUriPreview.*|.*Iframely.*|.*Embedly.*|.*Mastodon.*|.*Pleroma.*|.*vkShare.*)"
          }
        ],
        "source": "/book/:slug",
        "destination": "/book-card/:slug"
      },
      {
        "source": "/book/:slug/page/:page",
        "destination": "/"
      },
      {
        "source": "/book/:slug",
        "destination": "/"
      },
      {
        "source": "/artifacts",
        "destination": "/"
      },
      {
        "source": "/artifacts/:slug",
        "destination": "/"
      }
    ],
    "fallback": []
  },
  "sortedPages": [
    "/",
    "/404",
    "/_app",
    "/_error",
    "/api/calculate-shipping-options",
    "/api/checkout-session",
    "/api/dev/book-material",
    "/api/dev/book-texture-sources",
    "/api/dev/cover-maps",
    "/api/dev/og/[[...path]]",
    "/api/dev/og-plate",
    "/api/dev/og-shelf",
    "/api/dev/og-video",
    "/api/dev/scene-tuning",
    "/api/dev/telemetry",
    "/api/newsletter-signup",
    "/api/ucp/catalog/lookup",
    "/api/ucp/catalog/product",
    "/api/ucp/catalog/search",
    "/api/ucp/profile",
    "/api/variant-availability",
    "/api/variant-fulfillability",
    "/api/verify-authentication",
    "/api/verify-password",
    "/api/visit-counter",
    "/audiobooks/Audiobooks",
    "/audiobooks/[[...slug]]",
    "/book-card/[slug]",
    "/boom",
    "/catalog.json",
    "/cookies",
    "/dev/book-fallback",
    "/dev/og",
    "/dev/og-plate",
    "/dev/og-shelf",
    "/dev/og-video",
    "/faq",
    "/llms-full.txt",
    "/llms.txt",
    "/maintenance",
    "/poor-charlies-almanack/book",
    "/poor-charlies-almanack/fullbook",
    "/poor-charlies-almanack/teaser",
    "/poor-charlies-almanack/[[...slug]]",
    "/robots.txt",
    "/scaling",
    "/schematic",
    "/sitemap.xml",
    "/tacit",
    "/terms",
    "/texture-scroll",
    "/[pca]"
  ]
};self.__TURBOPACK_PAGE_BOOTSTRAP = {"/404":{"otherChunks":["static/immutable/chunks/0amfwmo2smf25.js","static/immutable/chunks/29c537hi0sbmc.js","static/immutable/chunks/1mkumkguc_z2d.js","static/immutable/chunks/1sr3easu-xkgb.js","static/immutable/chunks/1jyk3awpy-ye0.js","static/immutable/chunks/1hkd3mo7rce98.js","static/immutable/chunks/3aodgiaju4hkl.js","static/immutable/chunks/12s2cqzsl56ip.js","static/immutable/chunks/1w80wvdg10qhz.js","static/immutable/chunks/0ckg1qitu87_3.js","static/immutable/chunks/0zqma92wkm7ei.js"],"runtimeModuleIds":[10783,58458]},"/[pca]":{"otherChunks":["static/immutable/chunks/061dzf7h2if1w.js"],"runtimeModuleIds":[10783,49425]},"/catalog.json":{"otherChunks":["static/immutable/chunks/1d6zg1286xd12.js"],"runtimeModuleIds":[10783,3715]},"/cookies":{"otherChunks":["static/immutable/chunks/16fgre77ofopb.js","static/immutable/chunks/2_3orrr1aobp6.js","static/immutable/chunks/29c537hi0sbmc.js","static/immutable/chunks/1sr3easu-xkgb.js","static/immutable/chunks/1jyk3awpy-ye0.js","static/immutable/chunks/12s2cqzsl56ip.js","static/immutable/chunks/1hkd3mo7rce98.js","static/immutable/chunks/1mkumkguc_z2d.js","static/immutable/chunks/1w80wvdg10qhz.js","static/immutable/chunks/0ckg1qitu87_3.js","static/immutable/chunks/3l7_247m5-h-s.js","static/immutable/chunks/3aodgiaju4hkl.js"],"runtimeModuleIds":[10783,2801]},"/faq":{"otherChunks":["static/immutable/chunks/0iyfihf135c7b.js","static/immutable/chunks/2_3orrr1aobp6.js","static/immutable/chunks/29c537hi0sbmc.js","static/immutable/chunks/1sr3easu-xkgb.js","static/immutable/chunks/1jyk3awpy-ye0.js","static/immutable/chunks/12s2cqzsl56ip.js","static/immutable/chunks/1hkd3mo7rce98.js","static/immutable/chunks/1mkumkguc_z2d.js","static/immutable/chunks/1w80wvdg10qhz.js","static/immutable/chunks/0ckg1qitu87_3.js","static/immutable/chunks/3l7_247m5-h-s.js","static/immutable/chunks/3aodgiaju4hkl.js"],"runtimeModuleIds":[10783,24786]},"/":{"otherChunks":["static/immutable/chunks/2fxy4l900cc2o.js","static/immutable/chunks/29c537hi0sbmc.js","static/immutable/chunks/1sr3easu-xkgb.js","static/immutable/chunks/1jyk3awpy-ye0.js","static/immutable/chunks/2_3orrr1aobp6.js","static/immutable/chunks/1hkd3mo7rce98.js","static/immutable/chunks/0ckg1qitu87_3.js","static/immutable/chunks/2cdpjsqi5b971.js","static/immutable/chunks/06y4cpdp__u2p.js","static/immutable/chunks/1w80wvdg10qhz.js","static/immutable/chunks/3aodgiaju4hkl.js","static/immutable/chunks/06w9880t9_kp9.js","static/immutable/chunks/04ud9hjinltfg.js","static/immutable/chunks/18l0ksfy0ov6e.js","static/immutable/chunks/1mkumkguc_z2d.js","static/immutable/chunks/3fe65qr7ey8j5.js","static/immutable/chunks/248-_vgnwste3.js","static/immutable/chunks/12s2cqzsl56ip.js","static/immutable/chunks/21ixgeshv10mj.js","static/immutable/chunks/0al_0m9d4_k3k.js","static/immutable/chunks/1imu45qukg0dp.js"],"runtimeModuleIds":[10783,19675]},"/llms-full.txt":{"otherChunks":["static/immutable/chunks/1-xgoqw2tj0du.js"],"runtimeModuleIds":[10783,34128]},"/llms.txt":{"otherChunks":["static/immutable/chunks/0iq4e9mk6houd.js"],"runtimeModuleIds":[10783,12292]},"/robots.txt":{"otherChunks":["static/immutable/chunks/052yp0b3j6m1x.js"],"runtimeModuleIds":[10783,55951]},"/schematic":{"otherChunks":["static/immutable/chunks/02r0qv9ged3vb.js"],"runtimeModuleIds":[10783,25963]},"/sitemap.xml":{"otherChunks":["static/immutable/chunks/2p5_vguirpqbe.js","static/immutable/chunks/29c537hi0sbmc.js","static/immutable/chunks/3ipins_n7k3qf.js","static/immutable/chunks/3aodgiaju4hkl.js"],"runtimeModuleIds":[10783,57626]},"/terms":{"otherChunks":["static/immutable/chunks/1idlbc7mas4su.js","static/immutable/chunks/29c537hi0sbmc.js","static/immutable/chunks/1w80wvdg10qhz.js","static/immutable/chunks/1sr3easu-xkgb.js","static/immutable/chunks/1jyk3awpy-ye0.js","static/immutable/chunks/0ckg1qitu87_3.js","static/immutable/chunks/3aodgiaju4hkl.js","static/immutable/chunks/1mkumkguc_z2d.js","static/immutable/chunks/12s2cqzsl56ip.js","static/immutable/chunks/1hkd3mo7rce98.js","static/immutable/chunks/3l7_247m5-h-s.js"],"runtimeModuleIds":[10783,20853]},"/texture-scroll":{"otherChunks":["static/immutable/chunks/0a12rsa7zpijy.js","static/immutable/chunks/29c537hi0sbmc.js","static/immutable/chunks/0aq7o2k6dv31s.js","static/immutable/chunks/3aodgiaju4hkl.js","static/immutable/chunks/0bl3vphd9w8zl.js"],"runtimeModuleIds":[10783,60965]},"/tacit":{"otherChunks":["static/immutable/chunks/349rn5me2p5no.js","static/immutable/chunks/0wgzwh3tks4qh.js","static/immutable/chunks/1hkd3mo7rce98.js","static/immutable/chunks/18l0ksfy0ov6e.js"],"runtimeModuleIds":[10783,13452]},"/scaling":{"otherChunks":["static/immutable/chunks/0lg5c86cg57hk.js","static/immutable/chunks/0rv3g690sm4rt.js","static/immutable/chunks/1hkd3mo7rce98.js","static/immutable/chunks/18l0ksfy0ov6e.js"],"runtimeModuleIds":[10783,93232]},"/poor-charlies-almanack/[[...slug]]":{"otherChunks":["static/immutable/chunks/1q_55nz_a4px7.js","static/immutable/chunks/0al_0m9d4_k3k.js","static/immutable/chunks/248-_vgnwste3.js","static/immutable/chunks/27q6jpc9iufaa.js","static/immutable/chunks/18l0ksfy0ov6e.js","static/immutable/chunks/1hkd3mo7rce98.js"],"runtimeModuleIds":[10783,97598]},"/poor-charlies-almanack/book":{"otherChunks":["static/immutable/chunks/2enxrar6dxnbx.js","static/immutable/chunks/0y9j_jv1mc2gq.js"],"runtimeModuleIds":[10783,76211]},"/poor-charlies-almanack/fullbook":{"otherChunks":["static/immutable/chunks/2p0am17mu57r7.js","static/immutable/chunks/2tnuz5uk0x9k4.js"],"runtimeModuleIds":[10783,78451]},"/poor-charlies-almanack/teaser":{"otherChunks":["static/immutable/chunks/3mr4bupj4dkmu.js","static/immutable/chunks/33e1th7z33l-x.js","static/immutable/chunks/18l0ksfy0ov6e.js","static/immutable/chunks/1hkd3mo7rce98.js"],"runtimeModuleIds":[10783,16124]},"/maintenance":{"otherChunks":["static/immutable/chunks/1feh3aklzub8h.js"],"runtimeModuleIds":[10783,95336]},"/dev/book-fallback":{"otherChunks":["static/immutable/chunks/2ngsn4w3zcfhh.js","static/immutable/chunks/3aodgiaju4hkl.js","static/immutable/chunks/29c537hi0sbmc.js"],"runtimeModuleIds":[10783,92177]},"/dev/og":{"otherChunks":["static/immutable/chunks/31el9rq3oob1i.js"],"runtimeModuleIds":[10783,79771]},"/dev/og-plate":{"otherChunks":["static/immutable/chunks/2puaptgua4fyb.js"],"runtimeModuleIds":[10783,3435]},"/dev/og-shelf":{"otherChunks":["static/immutable/chunks/3z2zqv3p3zmhg.js"],"runtimeModuleIds":[10783,89443]},"/dev/og-video":{"otherChunks":["static/immutable/chunks/0ms1xcgdjl3-i.js"],"runtimeModuleIds":[10783,90564]},"/boom":{"otherChunks":["static/immutable/chunks/3mr4bupj4dkmu.js","static/immutable/chunks/20a7n1s6oaej6.js","static/immutable/chunks/18l0ksfy0ov6e.js","static/immutable/chunks/1hkd3mo7rce98.js"],"runtimeModuleIds":[10783,76384]},"/book-card/[slug]":{"otherChunks":["static/immutable/chunks/3-jw4y158arg-.js"],"runtimeModuleIds":[10783,52397]},"/audiobooks/Audiobooks":{"otherChunks":["static/immutable/chunks/36f4876d948g4.js"],"runtimeModuleIds":[10783,1062]},"/audiobooks/[[...slug]]":{"otherChunks":["static/immutable/chunks/335_a7oko7xbp.js"],"runtimeModuleIds":[10783,66920]},"/_app":{"otherChunks":["static/immutable/chunks/0o8wbxikbqj64.js","static/immutable/chunks/2ebdsx0lyra58.js","static/immutable/chunks/14l5yxhvu5ecr.js","static/immutable/chunks/0ztr_qumq7-we.js","static/immutable/chunks/1gsquroxu5z89.js","static/immutable/chunks/237w9lfneqrsi.js","static/immutable/chunks/2ex4g-lsb6236.js","static/immutable/chunks/1llkk8zc13n2g.css"],"runtimeModuleIds":[10783,68146]},"/_error":{"otherChunks":["static/immutable/chunks/132lvchjvwm3y.js"],"runtimeModuleIds":[10783,56762]}};self.__TURBOPACK_CHUNK_LOADING_GLOBAL = "TURBOPACK";self.__BUILD_MANIFEST_CB && self.__BUILD_MANIFEST_CB()