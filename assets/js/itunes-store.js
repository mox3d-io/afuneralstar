// Keep album purchases outside the streaming handlers and their conversion goals.
(() => {
  const buy = document.getElementById('itunes-buy');
  if (!buy) return;
  const web = new URL(buy.href);
  const album = web.pathname.split('/').pop();
  const words = {
    en: ['Buy album', 'Buy on iPhone, iPad, Mac or Windows PC.', 'Copy link', 'Copied', 'Open album on Apple'],
    es: ['Comprar álbum', 'Compra en iPhone, iPad, Mac o PC con Windows.', 'Copiar enlace', 'Copiado', 'Ver álbum en Apple'],
    fr: ['Acheter l’album', 'Achetez sur iPhone, iPad, Mac ou PC Windows.', 'Copier le lien', 'Copié', 'Voir l’album sur Apple'],
    de: ['Album kaufen', 'Kauf auf iPhone, iPad, Mac oder Windows-PC.', 'Link kopieren', 'Kopiert', 'Album bei Apple öffnen'],
    nl: ['Koop album', 'Koop op een iPhone, iPad, Mac of Windows-pc.', 'Kopieer link', 'Gekopieerd', 'Open album bij Apple'],
    it: ['Acquista album', 'Acquista su iPhone, iPad, Mac o PC Windows.', 'Copia link', 'Copiato', 'Apri album su Apple'],
    pt: ['Comprar álbum', 'Compre no iPhone, iPad, Mac ou PC com Windows.', 'Copiar link', 'Copiado', 'Ver álbum na Apple'],
    sv: ['Köp album', 'Köp på iPhone, iPad, Mac eller Windows-dator.', 'Kopiera länk', 'Kopierad', 'Öppna album på Apple'],
    da: ['Køb album', 'Køb på iPhone, iPad, Mac eller Windows-pc.', 'Kopiér link', 'Kopieret', 'Åbn album hos Apple'],
    no: ['Kjøp album', 'Kjøp på iPhone, iPad, Mac eller Windows-PC.', 'Kopier lenke', 'Kopiert', 'Åpne album hos Apple'],
    fi: ['Osta albumi', 'Osta iPhonella, iPadilla, Macilla tai Windows-tietokoneella.', 'Kopioi linkki', 'Kopioitu', 'Avaa albumi Applen sivulla'],
    ja: ['アルバムを購入', 'iPhone、iPad、Mac、Windows PC で購入できます。', 'リンクをコピー', 'コピーしました', 'Apple でアルバムを開く'],
    ko: ['앨범 구입', 'iPhone, iPad, Mac 또는 Windows PC에서 구입하세요.', '링크 복사', '복사됨', 'Apple에서 앨범 열기'],
    zh: ['购买专辑', '可在 iPhone、iPad、Mac 或 Windows 电脑上购买。', '复制链接', '已复制', '在 Apple 上查看专辑'],
    'zh-Hant': ['購買專輯', '可在 iPhone、iPad、Mac 或 Windows 電腦上購買。', '複製連結', '已複製', '在 Apple 上檢視專輯'],
    he: ['רכישת אלבום', 'ניתן לרכוש ב־iPhone, ב־iPad, ב־Mac או במחשב Windows.', 'העתקת קישור', 'הועתק', 'פתיחת האלבום באתר Apple']
  };
  const ua = navigator.userAgent;
  const ios = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  const mac = !ios && /Macintosh/.test(ua);
  const unsupported = !ios && !mac && /Android|Linux|CrOS/.test(ua);
  // Match Apple Music's store handoff. Keep the Apple HTTPS link available
  // if an embedded browser blocks custom protocols or the app is missing.
  const scheme = ios ? 'itms' : mac ? 'music' : 'https';
  if (ios || mac) buy.href = web.href.replace(/^https:/, scheme + ':');
  const panel = document.createElement('div');
  panel.id = 'itunes-help';
  panel.hidden = true;
  panel.style.cssText = 'font:14px/1.4 system-ui;text-align:center;padding:4px 0';
  const hint = document.createElement('div');
  const fallback = document.createElement('a');
  fallback.href = web.href;
  const copy = document.createElement('button');
  copy.type = 'button';
  for (const el of [copy, fallback]) {
    el.style.cssText = 'display:inline-block;padding:12px 9px;background:none;border:0;color:inherit;font:inherit;text-decoration:underline;cursor:pointer';
  }
  panel.append(hint, fallback, copy);
  buy.after(panel);
  function labels() { return words[document.documentElement.lang] || words.en; }
  function render() {
    const [action, message, copyText, , open] = labels();
    document.getElementById('itunes-label').textContent = action;
    hint.textContent = message;
    fallback.textContent = open;
    copy.textContent = copyText;
  }
  render();
  new MutationObserver(render).observe(document.documentElement, {attributes:true, attributeFilter:['lang']});
  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(web.href);
      copy.textContent = labels()[3];
    } catch {
      window.prompt(labels()[2], web.href);
    }
  });
  if (unsupported) {
    buy.setAttribute('aria-expanded','false');
    buy.setAttribute('aria-controls',panel.id);
  }
  function track(method) {
    if (!['afuneralstar.com','www.afuneralstar.com'].includes(location.hostname)) return;
    const params = {album_id: album, page_language: document.documentElement.lang, open_method: method};
    window.gtag?.('event','itunes_click',{...params,send_to:'G-888BCT159V',transport_type:'beacon'});
    window.fbq?.('trackCustom','ITunesClick',params);
  }
  buy.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    if (unsupported) {
      event.preventDefault();
      panel.hidden = !panel.hidden;
      buy.setAttribute('aria-expanded',String(!panel.hidden));
      return;
    }
    panel.hidden = false;
    track(scheme);
  });
  fallback.addEventListener('click', () => track('web_fallback'));
})();
