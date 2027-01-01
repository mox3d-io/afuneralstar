(() => {
  "use strict";
  const copy = {
    en: [
      "English",
      "Open in browser",
      "Privacy",
      "Language",
      "Choose your music service",
      "Play",
    ],
    es: [
      "Español",
      "Abrir en el navegador",
      "Privacidad",
      "Idioma",
      "Elige dónde escuchar",
      "Escuchar",
    ],
    fr: [
      "Français",
      "Ouvrir dans le navigateur",
      "Confidentialité",
      "Langue",
      "Choisissez votre plateforme",
      "Écouter",
    ],
    de: [
      "Deutsch",
      "Im Browser öffnen",
      "Datenschutz",
      "Sprache",
      "Wähle deinen Musikdienst",
      "Hören",
    ],
    nl: [
      "Nederlands",
      "Openen in browser",
      "Privacy",
      "Taal",
      "Kies je muziekdienst",
      "Luister",
    ],
    it: [
      "Italiano",
      "Apri nel browser",
      "Privacy",
      "Lingua",
      "Scegli dove ascoltare",
      "Ascolta",
    ],
    pt: [
      "Português",
      "Abrir no navegador",
      "Privacidade",
      "Idioma",
      "Escolha onde ouvir",
      "Ouvir",
    ],
    sv: [
      "Svenska",
      "Öppna i webbläsaren",
      "Integritet",
      "Språk",
      "Välj din musiktjänst",
      "Lyssna",
    ],
    da: [
      "Dansk",
      "Åbn i browseren",
      "Privatliv",
      "Sprog",
      "Vælg din musiktjeneste",
      "Lyt",
    ],
    no: [
      "Norsk",
      "Åpne i nettleseren",
      "Personvern",
      "Språk",
      "Velg musikktjeneste",
      "Lytt",
    ],
    fi: [
      "Suomi",
      "Avaa selaimessa",
      "Tietosuoja",
      "Kieli",
      "Valitse musiikkipalvelu",
      "Kuuntele",
    ],
    ja: [
      "日本語",
      "ブラウザで開く",
      "プライバシー",
      "言語",
      "音楽サービスを選ぶ",
      "再生",
    ],
    ko: [
      "한국어",
      "브라우저에서 열기",
      "개인정보 보호",
      "언어",
      "음악 서비스를 선택하세요",
      "재생",
    ],
    zh: ["简体中文", "在浏览器中打开", "隐私", "语言", "选择音乐平台", "播放"],
    "zh-Hant": [
      "繁體中文",
      "在瀏覽器中開啟",
      "隱私權",
      "語言",
      "選擇音樂平台",
      "播放",
    ],
    he: [
      "עברית",
      "פתיחה בדפדפן",
      "פרטיות",
      "שפה",
      "בחרו שירות מוזיקה",
      "האזנה",
    ],
  };
  const $ = (id) => document.getElementById(id),
    version = "wrapped_2026_v1";
  let language = "en",
    languageSource = "fallback";
  function match(tag) {
    const t = String(tag).toLowerCase().replace(/_/g, "-"),
      base = t.split("-")[0];
    if (base === "zh")
      return /(?:^|-)hant(?:-|$)|(?:^|-)(tw|hk|mo)(?:-|$)/.test(t)
        ? "zh-Hant"
        : "zh";
    if (["nb", "nn"].includes(base)) return "no";
    return Object.prototype.hasOwnProperty.call(copy, base) ? base : null;
  }
  for (const tag of navigator.languages?.length
    ? navigator.languages
    : [navigator.language || ""]) {
    const found = match(tag);
    if (found) {
      language = found;
      languageSource = "browser";
      break;
    }
  }
  try {
    const saved = localStorage.getItem("afs_language");
    if (Object.prototype.hasOwnProperty.call(copy, saved)) {
      language = saved;
      languageSource = "saved";
    }
  } catch (_) {}
  const select = $("language");
  for (const [code, words] of Object.entries(copy)) {
    const option = document.createElement("option");
    option.value = code;
    option.textContent = words[0];
    select.appendChild(option);
  }
  function render() {
    const words = copy[language];
    document.documentElement.lang = language;
    document.documentElement.dir = language === "he" ? "rtl" : "ltr";
    $("hint").setAttribute("aria-label", words[4]);
    $("random-label").textContent = {
      en: "Play a random album",
      es: "Escuchar un álbum al azar",
      pt: "Ouvir um álbum aleatório",
      fr: "Écouter un album au hasard",
      de: "Zufälliges Album abspielen",
      nl: "Willekeurig album afspelen",
      it: "Ascolta un album a caso",
      sv: "Spela ett slumpmässigt album",
      da: "Afspil et tilfældigt album",
      no: "Spill et tilfeldig album",
      fi: "Kuuntele satunnainen albumi",
      ja: "アルバムをランダム再生",
      ko: "무작위 앨범 듣기",
      zh: "随机播放一张专辑",
      "zh-Hant": "隨機播放一張專輯",
      he: "השמעת אלבום אקראי",
    }[language];
    $("privacy").textContent = words[2];
    document
      .querySelectorAll(".play-label")
      .forEach((el) => (el.textContent = words[5]));
    select.value = language;
    select.setAttribute("aria-label", words[3]);
  }
  render();
  $("language-control").hidden = false;
  const ua = navigator.userAgent,
    android = /Android/i.test(ua),
    intentBrowser =
      android &&
      /Chrome\//.test(ua) &&
      !/; wv\)|\bwv\b|Version\/|EdgA\/|OPR\/|SamsungBrowser\/|Firefox\/|FBAN|FBAV|Instagram/i.test(
        ua,
      );
  const appPackages = {
    spotify: "com.spotify.music",
    apple_music: "com.apple.android.music",
    amazon_music: "com.amazon.mp3",
    deezer: "deezer.android.app",
    youtube: "com.google.android.apps.youtube.music",
  };
  for (const el of document.querySelectorAll(".service[data-service]")) {
    el.dataset.openMethod = "https";
    if (
      intentBrowser &&
      appPackages[el.dataset.service] &&
      el.dataset.service !== "youtube"
    ) {
      const web = el.href;
      el.href =
        "intent://" +
        web.slice(8) +
        "#Intent;scheme=https;package=" +
        appPackages[el.dataset.service] +
        ";S.browser_fallback_url=" +
        encodeURIComponent(web) +
        ";end";
      el.dataset.openMethod = "android_intent";
    }
  }
  const prod = ["afuneralstar.com", "www.afuneralstar.com"].includes(
    location.hostname,
  );
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () {
    window.dataLayer.push(arguments);
  };
  window.fbq = function () {
    if (window.fbq.callMethod)
      window.fbq.callMethod.apply(window.fbq, arguments);
    else window.fbq.queue.push(arguments);
  };
  window.fbq.queue = [];
  window.fbq.loaded = true;
  window.fbq.version = "2.0";
  window._fbq = window.fbq;
  const context = () => ({
    page_language: language,
    language_source: languageSource,
    experience_version: version,
    landing_variant: "wrapped",
  });
  select.addEventListener("change", () => {
    language = select.value;
    languageSource = "manual";
    render();
    try {
      localStorage.setItem("afs_language", language);
    } catch (_) {}
    if (prod) {
      gtag("set", context());
      gtag("event", "language_change", {
        send_to: "G-888BCT159V",
        ...context(),
      });
    }
  });
  const albums = [
    ["6fuZyp5dx6VddapdwGRKTx", "Consumed By A Funeral Star"],
    ["1p9YdRV5ECDo2aTwbOWEDZ", "Homeless and Hopeless"],
    ["0ZBk9PCZo596PlkhXHi5y8", "The Land of Silver and Sorrow"],
    ["3a5JAyUN6Wd45aTpIoqvIH", "Now We Ignite"],
    ["4DgAAAEicNy7NQUdJIz67m", "Monuments"],
    ["0kfIUzgoyonRVuvGVN5EOP", "Saudade By The Sea"],
    ["5xUPSTbEENntkv8YAteCsp", "A Scar In The Star"],
    ["74nbsAluhxuWpvaAD4ZFvs", "Survive Until Dawn"],
    ["4Bfaxisk42wMzVHIxr9Kpk", "The Endless Night"],
    ["4WsGRXMJhtTk91LLgBkZ95", "Make Love To Your Haters"],
  ];
  const key = "afs.wrapped.lastAlbum",
    counted = new Set();
  let last;
  function trackClick(el, id, title) {
    if (!prod) return;
    const { service, kind, openMethod } = el.dataset;
    const params = {
      ...context(),
      streaming_service: service,
      open_method: openMethod || "https",
      destination_type: kind,
      destination_id: id,
      destination_name: title,
    };
    if (kind === "random_album")
      Object.assign(params, {
        album_id: id,
        album_title: title,
        spotify_album_id: id,
      });
    try {
      gtag("event", "stream_click", {
        send_to: "G-888BCT159V",
        ...params,
        transport_type: "beacon",
      });
    } catch {}
    if (counted.has(service)) return;
    try {
      const eventID =
        window.crypto?.randomUUID?.() ||
        Date.now() + "-" + Math.random().toString(36).slice(2);
      fbq(
        "trackCustom",
        "StreamClick",
        { ...params, content_name: title, content_ids: [id] },
        { eventID },
      );
      counted.add(service);
    } catch {}
  }
  for (const a of document.querySelectorAll("a[data-service]")) {
    a.addEventListener("click", () =>
      trackClick(a, a.dataset.id, a.querySelector("small").textContent),
    );
  }
  $("roll").addEventListener("click", (e) => {
    try {
      last = sessionStorage.getItem(key) || last;
    } catch {}
    const pool = albums.filter(([id]) => id !== last);
    const [id, title] = pool[Math.floor(Math.random() * pool.length)];
    last = id;
    try {
      sessionStorage.setItem(key, id);
    } catch {}
    const web = "https://open.spotify.com/album/" + id;
    e.currentTarget.dataset.openMethod = intentBrowser
      ? "android_intent"
      : "https";
    trackClick(e.currentTarget, id, title);
    location.href = intentBrowser
      ? "intent://" +
        web.slice(8) +
        "#Intent;scheme=https;package=com.spotify.music;S.browser_fallback_url=" +
        encodeURIComponent(web) +
        ";end"
      : web;
  });
  $("roll").style.display = "flex";
  if (prod) {
    gtag("js", new Date());
    gtag("set", context());
    gtag("config", "G-888BCT159V", context());
    fbq("set", "autoConfig", false, "1383265040543968");
    fbq("init", "1383265040543968");
    fbq("track", "PageView");
    for (const src of [
      "https://connect.facebook.net/en_US/fbevents.js",
      "https://www.googletagmanager.com/gtag/js?id=G-888BCT159V",
    ]) {
      const s = document.createElement("script");
      s.async = true;
      s.src = src;
      document.head.appendChild(s);
    }
  }
})();
