// Keep merch outside the music service controls, including where no album store is available.
(() => {
  const footer = document.querySelector('main footer');
  if (!footer || document.getElementById('merch-link')) return;
  const labels = {
    en:'Shop merch', es:'Ver tienda', pt:'Ver loja', fr:'Boutique', de:'Zum Shop',
    nl:'Naar de shop', it:'Vai allo shop', sv:'Webbutik', da:'Se webshop',
    no:'Nettbutikk', fi:'Verkkokauppa', ja:'グッズを見る', ko:'굿즈 보기',
    zh:'周边商店', 'zh-Hant':'周邊商店', he:'לחנות הלהקה'
  };
  const page = location.pathname.split('/').filter(Boolean)[0] || 'splash';
  const link = document.createElement('a');
  link.id = 'merch-link';
  link.href = 'https://afuneralstar-shop.fourthwall.com/?utm_source=afuneralstar&utm_medium=referral&utm_campaign=splash_merch&utm_content=' + encodeURIComponent(page);
  link.style.cssText = 'display:flex;align-items:center;justify-content:center;gap:7px;width:fit-content;max-width:100%;min-height:44px;margin:0 auto;padding:0 12px;color:#f3ede1;font:600 14px/1.3 system-ui,sans-serif;text-decoration:none';
  link.innerHTML = '<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linejoin="round"><path d="M8 3a4 4 0 0 0 8 0l6 3-2 5-3-1v11H7V10l-3 1-2-5z"/></svg><span></span><small aria-hidden="true">↗</small>';
  const caption = link.querySelector('span');
  const render = () => { caption.textContent = labels[document.documentElement.lang] || labels.en; };
  render();
  new MutationObserver(render).observe(document.documentElement, {attributes:true, attributeFilter:['lang']});
  link.addEventListener('click', () => {
    if (!['afuneralstar.com','www.afuneralstar.com'].includes(location.hostname)) return;
    const params = {splash_page:page, page_language:document.documentElement.lang};
    window.gtag?.('event','merch_click',{...params,send_to:'G-888BCT159V',transport_type:'beacon'});
    window.fbq?.('trackCustom','MerchClick',params);
  });
  footer.before(link);
})();

// Display one album purchase link. A store click is separate from a stream or sale.
(() => {
  const slot = document.getElementById('album-store');
  const album = document.currentScript.dataset.album;
  if (!slot || !album) return;
  // Time zone is a local storefront hint, never an account or billing-country check.
  // Only zones in Apple's music purchase markets (support.apple.com/118205).
  // No location permission or third-party lookup. Unrecognized zones fail closed.
  const zones = {
    "AE": "Asia/Dubai",
    "AG": "America/Antigua",
    "AI": "America/Anguilla",
    "AM": "Asia/Yerevan",
    "AR": "America/Argentina/Buenos_Aires America/Argentina/Cordoba America/Argentina/Salta America/Argentina/Jujuy America/Argentina/Tucuman America/Argentina/Catamarca America/Argentina/La_Rioja America/Argentina/San_Juan America/Argentina/Mendoza America/Argentina/San_Luis America/Argentina/Rio_Gallegos America/Argentina/Ushuaia America/Buenos_Aires America/Cordoba America/Mendoza America/Jujuy America/Catamarca",
    "AT": "Europe/Vienna",
    "AU": "Australia/Lord_Howe Antarctica/Macquarie Australia/Hobart Australia/Melbourne Australia/Sydney Australia/Broken_Hill Australia/Brisbane Australia/Lindeman Australia/Adelaide Australia/Darwin Australia/Perth Australia/Eucla",
    "AZ": "Asia/Baku",
    "BB": "America/Barbados",
    "BE": "Europe/Brussels",
    "BF": "Africa/Ouagadougou",
    "BG": "Europe/Sofia",
    "BH": "Asia/Bahrain",
    "BM": "Atlantic/Bermuda",
    "BN": "Asia/Brunei",
    "BO": "America/La_Paz",
    "BR": "America/Noronha America/Belem America/Fortaleza America/Recife America/Araguaina America/Maceio America/Bahia America/Sao_Paulo America/Campo_Grande America/Cuiaba America/Santarem America/Porto_Velho America/Boa_Vista America/Manaus America/Eirunepe America/Rio_Branco",
    "BS": "America/Nassau",
    "BW": "Africa/Gaborone",
    "BY": "Europe/Minsk",
    "BZ": "America/Belize",
    "CA": "America/St_Johns America/Halifax America/Glace_Bay America/Moncton America/Goose_Bay America/Blanc-Sablon America/Toronto America/Iqaluit America/Atikokan America/Winnipeg America/Resolute America/Rankin_Inlet America/Regina America/Swift_Current America/Edmonton America/Cambridge_Bay America/Inuvik America/Creston America/Dawson_Creek America/Fort_Nelson America/Whitehorse America/Dawson America/Vancouver America/Montreal",
    "CH": "Europe/Zurich",
    "CL": "America/Santiago America/Coyhaique America/Punta_Arenas Pacific/Easter",
    "CO": "America/Bogota",
    "CR": "America/Costa_Rica",
    "CV": "Atlantic/Cape_Verde",
    "CY": "Asia/Nicosia Asia/Famagusta",
    "CZ": "Europe/Prague",
    "DE": "Europe/Berlin Europe/Busingen",
    "DK": "Europe/Copenhagen",
    "DM": "America/Dominica",
    "DO": "America/Santo_Domingo",
    "EC": "America/Guayaquil Pacific/Galapagos",
    "EE": "Europe/Tallinn",
    "EG": "Africa/Cairo",
    "ES": "Europe/Madrid Africa/Ceuta Atlantic/Canary",
    "FI": "Europe/Helsinki",
    "FJ": "Pacific/Fiji",
    "FM": "Pacific/Chuuk Pacific/Pohnpei Pacific/Kosrae",
    "FR": "Europe/Paris",
    "GB": "Europe/London",
    "GD": "America/Grenada",
    "GH": "Africa/Accra",
    "GM": "Africa/Banjul",
    "GR": "Europe/Athens",
    "GT": "America/Guatemala",
    "GW": "Africa/Bissau",
    "HK": "Asia/Hong_Kong",
    "HN": "America/Tegucigalpa",
    "HU": "Europe/Budapest",
    "ID": "Asia/Jakarta Asia/Pontianak Asia/Makassar Asia/Jayapura",
    "IE": "Europe/Dublin",
    "IL": "Asia/Jerusalem",
    "IN": "Asia/Kolkata Asia/Calcutta",
    "IT": "Europe/Rome",
    "JO": "Asia/Amman",
    "JP": "Asia/Tokyo",
    "KE": "Africa/Nairobi",
    "KG": "Asia/Bishkek",
    "KH": "Asia/Phnom_Penh",
    "KN": "America/St_Kitts",
    "KY": "America/Cayman",
    "KZ": "Asia/Almaty Asia/Qyzylorda Asia/Qostanay Asia/Aqtobe Asia/Aqtau Asia/Atyrau Asia/Oral",
    "LA": "Asia/Vientiane",
    "LB": "Asia/Beirut",
    "LK": "Asia/Colombo",
    "LT": "Europe/Vilnius",
    "LU": "Europe/Luxembourg",
    "LV": "Europe/Riga",
    "MD": "Europe/Chisinau",
    "MN": "Asia/Ulaanbaatar Asia/Hovd Asia/Ulan_Bator",
    "MO": "Asia/Macau",
    "MT": "Europe/Malta",
    "MU": "Indian/Mauritius",
    "MX": "America/Mexico_City America/Cancun America/Merida America/Monterrey America/Matamoros America/Chihuahua America/Ciudad_Juarez America/Ojinaga America/Mazatlan America/Bahia_Banderas America/Hermosillo America/Tijuana",
    "MY": "Asia/Kuala_Lumpur Asia/Kuching",
    "MZ": "Africa/Maputo",
    "NA": "Africa/Windhoek",
    "NE": "Africa/Niamey",
    "NG": "Africa/Lagos",
    "NI": "America/Managua",
    "NL": "Europe/Amsterdam",
    "NO": "Europe/Oslo",
    "NP": "Asia/Kathmandu Asia/Katmandu",
    "NZ": "Pacific/Auckland Pacific/Chatham",
    "OM": "Asia/Muscat",
    "PA": "America/Panama",
    "PE": "America/Lima",
    "PG": "Pacific/Port_Moresby Pacific/Bougainville",
    "PH": "Asia/Manila",
    "PL": "Europe/Warsaw",
    "PT": "Europe/Lisbon Atlantic/Madeira Atlantic/Azores",
    "PY": "America/Asuncion",
    "QA": "Asia/Qatar",
    "RO": "Europe/Bucharest",
    "RU": "Europe/Kaliningrad Europe/Moscow Europe/Kirov Europe/Volgograd Europe/Astrakhan Europe/Saratov Europe/Ulyanovsk Europe/Samara Asia/Yekaterinburg Asia/Omsk Asia/Novosibirsk Asia/Barnaul Asia/Tomsk Asia/Novokuznetsk Asia/Krasnoyarsk Asia/Irkutsk Asia/Chita Asia/Yakutsk Asia/Khandyga Asia/Vladivostok Asia/Ust-Nera Asia/Magadan Asia/Sakhalin Asia/Srednekolymsk Asia/Kamchatka Asia/Anadyr",
    "SA": "Asia/Riyadh",
    "SE": "Europe/Stockholm",
    "SG": "Asia/Singapore",
    "SI": "Europe/Ljubljana",
    "SK": "Europe/Bratislava",
    "SV": "America/El_Salvador",
    "SZ": "Africa/Mbabane",
    "TH": "Asia/Bangkok",
    "TJ": "Asia/Dushanbe",
    "TM": "Asia/Ashgabat",
    "TR": "Europe/Istanbul",
    "TT": "America/Port_of_Spain",
    "TW": "Asia/Taipei",
    "UA": "Europe/Simferopol Europe/Kyiv Europe/Kiev",
    "UG": "Africa/Kampala",
    "US": "America/New_York America/Detroit America/Kentucky/Louisville America/Kentucky/Monticello America/Indiana/Indianapolis America/Indiana/Vincennes America/Indiana/Winamac America/Indiana/Marengo America/Indiana/Petersburg America/Indiana/Vevay America/Chicago America/Indiana/Tell_City America/Indiana/Knox America/Menominee America/North_Dakota/Center America/North_Dakota/New_Salem America/North_Dakota/Beulah America/Denver America/Boise America/Phoenix America/Los_Angeles America/Anchorage America/Juneau America/Sitka America/Metlakatla America/Yakutat America/Nome America/Adak Pacific/Honolulu America/Indianapolis America/Louisville",
    "UZ": "Asia/Samarkand Asia/Tashkent",
    "VE": "America/Caracas",
    "VG": "America/Tortola",
    "VN": "Asia/Ho_Chi_Minh Asia/Saigon",
    "ZA": "Africa/Johannesburg",
    "ZW": "Africa/Harare"
  };
  const zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const country = Object.keys(zones).find(code => zones[code].split(' ').includes(zone));
  if (!country) return;

  const apple = {
    "B0HYN2YRV8": "album/make-love-to-your-haters/6854976020?app=itunes",
    "B0GYQ6KNPY": "album/the-land-of-silver-and-sorrow/1895990194?app=itunes",
    "B0HFVB8SK7": "album/saudade-by-the-sea/6803374304?app=itunes",
    "B0H2JNG4Y3": "album/now-we-ignite/6771795997?app=itunes",
    "B0HT7S94QH": "album/the-endless-night/6840518017?app=itunes",
    "B0H1FMHSDZ": "album/consumed-by-a-funeral-star-entropy-cuts/6768587324?app=itunes",
    "B0GYTH8WLP": "album/consumed-by-a-funeral-star/6766791921?app=itunes"
  };
  // Keys are US album ASINs. Other stores use distinct local album ASINs.
  const regional = {
    "DE": {
      "B0HYN2YRV8": "B0HYNFDJRH",
      "B0HL1B7753": "B0HKZWDBXT",
      "B0HFVB8SK7": "B0HFV8R8VR",
      "B0HT7S94QH": "B0HT81NT5Q",
      "B0H7QG629P": "B0H7QN35GD",
      "B0H497ZCHN": "B0H4973NPL",
      "B0H2JNG4Y3": "B0H2JQ5M98",
      "B0GYQ6KNPY": "B0GYQ1B8ML",
      "B0GYZKRC1R": "B0GYYXQDD5",
      "B0GYTH8WLP": "B0GYT9NX9N",
      "B0H1FMHSDZ": "B0H1F4CW8V"
    },
    "IT": {
      "B0HYN2YRV8": "B0HYN85D8S",
      "B0HT7S94QH": "B0HT81FJNX",
      "B0HFVB8SK7": "B0HFV9RNB3",
      "B0H7QG629P": "B0H7QTWC79",
      "B0H2JNG4Y3": "B0H2JC2TTN",
      "B0GYQ6KNPY": "B0GYPXZHYC",
      "B0GYZKRC1R": "B0GYZGKKBZ",
      "B0H1FMHSDZ": "B0H1FDVSKK",
      "B0GYTH8WLP": "B0GYTJD97X",
      "B0H497ZCHN": "B0H494TH3F",
      "B0HL1B7753": "B0HL15LLZC"
    },
    "ES": {
      "B0HYN2YRV8": "B0HYNPJGDS",
      "B0HT7S94QH": "B0HT821GZJ",
      "B0HL1B7753": "B0HL18LGH9",
      "B0H7QG629P": "B0H7QGGJ64",
      "B0HFVB8SK7": "B0HFVF5328",
      "B0H497ZCHN": "B0H49KCMTQ",
      "B0H2JNG4Y3": "B0H2JGQMM7",
      "B0GYQ6KNPY": "B0GYQ44CQZ",
      "B0GYZKRC1R": "B0GYYXTD59",
      "B0GYTH8WLP": "B0GYT93BMB",
      "B0H1FMHSDZ": "B0H1F853G8"
    },
    "FR": {
      "B0HYN2YRV8": "B0HYN5481J",
      "B0H497ZCHN": "B0H496XFBR",
      "B0H7QG629P": "B0H7QNFQS3",
      "B0GYQ6KNPY": "B0GYQ55XRW",
      "B0H2JNG4Y3": "B0H2JKF2SM",
      "B0GYZKRC1R": "B0GYZHL62Y",
      "B0GYTH8WLP": "B0GYT911C5",
      "B0H1FMHSDZ": "B0H1FHP1GG",
      "B0HT7S94QH": "B0HT83WGDZ",
      "B0HFVB8SK7": "B0HFVJC2Y2",
      "B0HL1B7753": "B0HL16J8YY"
    },
    "GB": {
      "B0HYN2YRV8": "B0HYN7YHCF",
      "B0H7QG629P": "B0H7QHWJNL",
      "B0H2JNG4Y3": "B0H2JGVFYS",
      "B0GYQ6KNPY": "B0GYQB7PP5",
      "B0GYTH8WLP": "B0GYT7589K",
      "B0H1FMHSDZ": "B0H1FDKY4G",
      "B0HL1B7753": "B0HL1DT73D",
      "B0HT7S94QH": "B0HT855XDT",
      "B0H497ZCHN": "B0H494JKFL",
      "B0HFVB8SK7": "B0HFV6WMNZ",
      "B0GYZKRC1R": "B0GYZSNZDS"
    },
    "JP": {
      "B0HT7S94QH": "B0HT811S6G",
      "B0HL1B7753": "B0HKZWLFV7",
      "B0H7QG629P": "B0H7QNWCWR",
      "B0HFVB8SK7": "B0HFV8RKQQ",
      "B0H2JNG4Y3": "B0H2JH5KPJ",
      "B0H497ZCHN": "B0H498QWQT",
      "B0H1FMHSDZ": "B0H1F8WW5T",
      "B0GYZKRC1R": "B0GYYXQZM6",
      "B0GYTH8WLP": "B0GYTCQNHL",
      "B0GYQ6KNPY": "B0GYQ8MGN8"
    }
  };
  const ua = navigator.userAgent;
  const ios = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  const mac = !ios && /Macintosh/.test(ua);
  const itunes = (ios || mac) && !!apple[album];
  const asin = country === 'US' ? album : regional[country]?.[album];
  if (!itunes && (!asin || !/Android|Windows|Linux|CrOS|Macintosh|iPhone|iPad|iPod/.test(ua))) return;

  const label = {
    "en": "Buy album",
    "es": "Comprar álbum",
    "fr": "Acheter l’album",
    "de": "Album kaufen",
    "nl": "Koop album",
    "it": "Acquista album",
    "pt": "Comprar álbum",
    "sv": "Köp album",
    "da": "Køb album",
    "no": "Kjøp album",
    "fi": "Osta albumi",
    "ja": "アルバムを購入",
    "ko": "앨범 구입",
    "zh": "购买专辑",
    "zh-Hant": "購買專輯",
    "he": "רכישת אלבום"
  };
  const el = document.createElement('a');
  el.className = 'service purchase';
  el.id = 'album-buy';
  const method = itunes ? (ios ? 'itms' : 'music') : 'https';
  const host = country === 'US' ? 'com' : country === 'GB' ? 'co.uk' : country === 'JP' ? 'co.jp' : country.toLowerCase();
  el.href = itunes
    ? method + '://music.apple.com/' + country.toLowerCase() + '/' + apple[album]
    : 'https://www.amazon.' + host + '/music/player/albums/' + asin;
  const star = '<rect width="32" height="32" rx="7" fill="#ae52d9"/><path fill="white" d="M16 3.5l3.3 8 8.7.7-6.6 5.7 2 8.5-7.4-4.6-7.4 4.6 2-8.5L4 12.2l8.7-.7z"/>';
  const amazon = '<rect width="32" height="32" rx="7" fill="#232f3e"/><path fill="#ffad26" d="M4 19q10 6 21 1c1-.4 1.5.5.6 1.2Q15 30 4 20q-.9-1 0-1zm18.3-.6q3.3-2.2 6-.8.3 3.6-2.6 5.3l.8-3.9z"/><text x="16" y="18" text-anchor="middle" font-family="Arial,sans-serif" font-weight="bold" font-size="22" fill="white">a</text>';
  el.innerHTML = '<svg viewBox="0 0 32 32" width="26" height="26" aria-hidden="true">' +
    (itunes ? star : amazon) + '</svg><span class="brand" dir="ltr"></span>' +
    '<span class="action"><span></span><b aria-hidden="true">↗</b></span>';
  el.querySelector('.brand').textContent = itunes ? 'iTunes Store' : 'Amazon MP3';
  const action = el.querySelector('.action span');
  const render = () => { action.textContent = label[document.documentElement.lang] || label.en; };
  render();
  new MutationObserver(render).observe(document.documentElement, {attributes:true, attributeFilter:['lang']});
  el.addEventListener('click', () => {
    if (!['afuneralstar.com','www.afuneralstar.com'].includes(location.hostname)) return;
    const params = {
      album_id: itunes ? apple[album].split('?')[0].split('/').pop() : asin,
      page_language: document.documentElement.lang, open_method: method,
      storefront: country, store: itunes ? 'itunes' : 'amazon_mp3'
    };
    window.gtag?.('event',itunes ? 'itunes_click' : 'amazon_mp3_click',
      {...params,send_to:'G-888BCT159V',transport_type:'beacon'});
    window.fbq?.('trackCustom',itunes ? 'ITunesClick' : 'AmazonMP3Click',params);
  });
  slot.replaceWith(el);
})();
