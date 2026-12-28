const GAMES = [
  {"num": 1, "name": "777 game", "url": "https://777game9.com", "code": "H536Q69N9G8", "fallbackLogo": "logos/1-777-game.png"},
  {"num": 2, "name": "101 z", "url": "https://101z5.com", "code": "398XENEJ48P"},
  {"num": 3, "name": "Yes spin", "url": "https://dhanwingame.com", "code": "47TFWGAEVPL"},
  {"num": 4, "name": "Win rummy", "url": "https://winrummy41.com", "code": "8JTX23569AR"},
  {"num": 5, "name": "Top rummy", "url": "https://toprummy8.com", "code": "7K9REE1A6Z5"},
  {"num": 6, "name": "Rummy zip", "url": "https://cloudfront.net", "code": "", "fallbackLogo": "logos/6-rummy-zip.png"},
  {"num": 7, "name": "Rummy ludo", "url": "http://cloudfront.net", "code": "", "fallbackLogo": "logos/7-rummy-ludo.png"},
  {"num": 8, "name": "Rummy 77", "url": "http://rummy77e.vip", "code": "F3VGACPRXCX"},
  {"num": 9, "name": "Rumble rummy", "url": "https://rumblerummy4.cc", "code": "UC0D6GM3T6H"},
  {"num": 10, "name": "Ok Rummy", "url": "https://okrummy35.com", "code": "H2GBWDKA81R"},
  {"num": 11, "name": "Mqm bet", "url": "https://5mqmshare.vip", "code": "PID: 346712245", "fallbackLogo": "logos/11-mqm-bet.png"},
  {"num": 12, "name": "Max rummy", "url": "https://maxrummy44.com", "code": "QUMJNQFV25K"},
  {"num": 13, "name": "Maha games", "url": "https://mahagames-3.com", "code": "S3M2YYU79LB"},
  {"num": 14, "name": "Love rummy", "url": "https://cloudfront.net", "code": "", "fallbackLogo": "logos/14-love-rummy.png"},
  {"num": 15, "name": "Joy rummy", "url": "https://joyrummy19.com", "code": "J5KMJ5GCZ2C"},
  {"num": 16, "name": "Jeet spin", "url": "https://jeetspin21.com", "code": "SYHTHH3JTEB"},
  {"num": 17, "name": "Jaiho win", "url": "https://jaihowin3.com", "code": "1XNGGQJKGMP"},
  {"num": 18, "name": "Jaiho play", "url": "https://getjaiho.com", "code": "EGPT28L1C27", "fallbackLogo": "logos/18-jaiho-play.png"},
  {"num": 19, "name": "Inr rummy", "url": "https://inrrummyvip1.one", "code": "JMQRUFYNV3N"},
  {"num": 20, "name": "Ind club", "url": "https://indclublll.com", "code": "34U1Y1A6EMT"},
  {"num": 21, "name": "Hi rummy", "url": "https://joinhirummy.cc", "code": "RX3JB8MHV33"},
  {"num": 22, "name": "Hindi 777", "url": "https://hindi777agent3.com", "code": "7LFUVX4TJPT"},
  {"num": 23, "name": "Good slots", "url": "https://4sharegoodslots.vip", "code": "PID: 466748714", "fallbackLogo": "logos/23-good-slots.png"},
  {"num": 24, "name": "Gold rummy", "url": "https://goldrummy8.com", "code": "JLXZRUAQHLY"},
  {"num": 25, "name": "Game rummy", "url": "https://gamerummy.org", "code": "89SRHUN4SUF"},
  {"num": 26, "name": "DIWA wow", "url": "https://diwawowshare.org", "code": "PID: 472881217", "fallbackLogo": "logos/26-diwa-wow.png"},
  {"num": 27, "name": "DIWA vip", "url": "https://diwavipshare.win", "code": "PID: 461607042", "fallbackLogo": "logos/27-diwa-vip.png"},
  {"num": 28, "name": "DIWA top", "url": "https://diwatopshare.biz", "code": "PID: 435643982", "fallbackLogo": "logos/28-diwa-top.png"},
  {"num": 29, "name": "DIWA rummy", "url": "https://diwarummyshare.live", "code": "PID: 302058298", "fallbackLogo": "logos/29-diwa-rummy.png"},
  {"num": 30, "name": "DIWA lucky", "url": "https://share1diwaluck.cc", "code": "PID: 438678009", "fallbackLogo": "logos/30-diwa-lucky.png"},
  {"num": 31, "name": "Dhan game", "url": "https://dhangameguide.com", "code": "47TFWGAEVPL"},
  {"num": 32, "name": "Club inr", "url": "https://clubinr.my", "code": "9VCS9U5QKUN"},
  {"num": 33, "name": "Boss rummy", "url": "https://bossrummyn.com", "code": "9HFRFJUJAE5"},
  {"num": 34, "name": "ABC RUMMY", "url": "https://abcrummy3.com", "code": "75CZ46V6ZJ2"},
  {"num": 35, "name": "DIWA PLAY", "url": "https://diwaplayshare.info", "code": "PID: 302743142", "fallbackLogo": "logos/35-diwa-play.png"},
  {"num": 36, "name": "GOGO RUMMY", "url": "https://gogorummy3.com", "code": "8FWJR4CL26X"},
  {"num": 37, "name": "DIWA SLOTS", "url": "https://sharediwaslots3.vip", "code": "PID: 305333728", "fallbackLogo": "logos/37-diwa-slots.png"},
  {"num": 38, "name": "YONO SLOTS", "url": "https://yonoslots.app", "code": "V91CGWZC5BC"},
  {"num": 39, "name": "DIWA KING", "url": "https://diwakingshare.pro", "code": "PID: 428091835", "fallbackLogo": "logos/39-diwa-king.png"},
  {"num": 40, "name": "DIWA ACE", "url": "https://diwaaceshare.bet", "code": "PID: 280626651", "fallbackLogo": "logos/40-diwa-ace.png"},
  {"num": 41, "name": "JAIHO 777", "url": "https://jaiho777agent.com", "code": "GC21BL94KCK"},
  {"num": 42, "name": "JAIHO RUMMY", "url": "https://jaihorummy.co", "code": "E74CYZEFFYC", "fallbackLogo": "logos/42-jaiho-rummy.png"},
  {"num": 43, "name": "SLOTS SPIN", "url": "https://100spin.com", "code": "XJBEHAUSQCZ"},
  {"num": 44, "name": "BET 213", "url": "https://bet213.me", "code": "0MXL85PBMK8", "fallbackLogo": "logos/44-bet-213.png"},
  {"num": 45, "name": "SLOTS WINNER", "url": "https://slotswinner7.com", "code": "KUNKXFBADRP"},
  {"num": 46, "name": "NETA VIP", "url": "https://neta1.vip", "code": "DR0J3KBTTJW"},
  {"num": 47, "name": "SPINCRUSH AGENT", "url": "https://spincrushagent.com", "code": "ADETAMVUFXH"},
  {"num": 48, "name": "YONO ARCADE", "url": "https://yonoarcadeapp.com", "code": "F55PABKMU13"},
  {"num": 49, "name": "YONO777", "url": "https://yono777bet.org", "code": "F9M7JEBQ6NL"},
  {"num": 50, "name": "IND SLOTSAGENT", "url": "https://indslotsagent.com", "code": "T2Q5VDN7MPA", "fallbackLogo": "logos/50-ind-slotsagent.png"},
  {"num": 51, "name": "SPIN WINNER AGENT", "url": "https://spinwinner16.com", "code": "SDN7G89LL2G"},
  {"num": 52, "name": "YONO VIP AGENT", "url": "https://yonovipagent.com", "code": "XGEWF47PD84"},
  {"num": 53, "name": "567 SLOTSAGENT", "url": "https://567slotsagent.com", "code": "4NYPWVWYPRJ"},
  {"num": 54, "name": "YONO GAMES", "url": "https://uonorefer.com", "code": "843372"},
  {"num": 55, "name": "MBM BET", "url": "https://mbmbet8.com", "code": "UPHSE8GF8NT"},
  {"num": 56, "name": "SPIN 777", "url": "https://spin777.win", "code": "W7CSG8CRS37"},
  {"num": 57, "name": "YONO RUMMY", "url": "https://yonoapk.com", "code": "CDRDMJTFNQ5", "fallbackLogo": "logos/57-yono-rummy.png"},
  {"num": 58, "name": "SPIN LUCKY", "url": "https://spinluckys.com", "code": "FQ0ZES8JTHV"},
  {"num": 59, "name": "YN 777", "url": "https://y754.com", "code": "4SW5GNB986H"},
  {"num": 60, "name": "IND BINGO", "url": "https://bingo91.app", "code": "R9A24JN53R4"},
  {"num": 61, "name": "BINGO 101", "url": "https://bingo101.app", "code": "6YFPMNMHGH3", "fallbackLogo": "logos/61-bingo-101.png"},
  {"num": 62, "name": "RUMMY 91", "url": "https://rummy91i.bet", "code": "4KT6785FB57"}
].map(enrichGame);

function makeSlug(name, num) {
  return `${num}-${name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}`;
}

function getCategory(name) {
  const n = name.toLowerCase();
  if (n.includes('rummy')) return 'Rummy';
  if (n.includes('slot') || n.includes('spin') || n.includes('777')) return 'Slots';
  if (n.includes('bingo')) return 'Bingo';
  if (n.includes('bet')) return 'Card & Arcade';
  return 'All Games';
}

function enrichGame(g) {
  const seed = g.num * 37 + g.name.length * 13;
  const mbSize = (36 + (seed % 58) + ((seed % 9) / 10)).toFixed(1) + ' MB';
  const version = `v${2 + (g.num % 4)}.${(seed % 9)}.${1 + (g.num % 6)}`;
  const bonus = 100 + ((seed * 17) % 401);
  const category = getCategory(g.name);
  const cleanName = g.name.trim();
  const slug = makeSlug(cleanName, g.num);

  const keywords = [
    `${cleanName} APK download`,
    `${cleanName} latest version ${version}`,
    `${cleanName} login bonus`,
    `${cleanName} invite code`,
    `${cleanName} Yono app 2027`,
    `${cleanName} ${category.toLowerCase()} game`,
    `${cleanName} Android install guide`,
    `All Yono Games ${cleanName}`,
    `${cleanName} referral code bonus`,
    `${cleanName} sign up reward`,
    `${cleanName} mobile app size ${mbSize}`,
    `${cleanName} withdrawal rules`
  ];

  return { ...g, slug, category, mbSize, version, bonus, keywords };
}

function initials(name) {
  return name.trim().split(/\s+/).slice(0, 2).map(w => w[0] || '').join('').toUpperCase() || 'G';
}

function logoSources(game) {
  const list = [];
  const brokenNums = new Set([1, 6, 7, 11, 14, 18, 23, 26, 27, 28, 29, 30, 35, 37, 39, 40, 42, 44, 50, 57, 61]);
  const isBroken = brokenNums.has(game.num);

  try {
    const u = new URL(game.url);
    const origin = u.origin;
    const host = u.hostname;
    const rootDomain = host.replace(/^www\./, '');
    const rootOrigin = 'https://' + rootDomain;

    if (isBroken) {
      list.push(`logos/${game.slug}.png`);
      if (game.fallbackLogo) list.push(game.fallbackLogo);
      if (!host.endsWith('cloudfront.net')) {
        list.push(
          rootOrigin + '/logo.png',
          rootOrigin + '/img/logo.png',
          rootOrigin + '/images/logo.png',
          rootOrigin + '/static/logo.png',
          rootOrigin + '/assets/logo.png',
          rootOrigin + '/apple-touch-icon.png',
          origin + '/logo.png',
          origin + '/apple-touch-icon.png',
          origin + '/favicon.png',
          `https://google.com{encodeURIComponent(host)}&sz=256`,
          `https://google.com{encodeURIComponent(rootDomain)}&sz=256`,
          `https://duckduckgo.com{encodeURIComponent(host)}.ico`,
          rootOrigin + '/favicon.ico'
        );
      }
    } else {
      list.push(
        origin + '/logo.png',
        origin + '/apple-touch-icon.png',
        origin + '/android-chrome-512x512.png',
        origin + '/android-chrome-192x192.png',
        origin + '/favicon-512x512.png',
        origin + '/favicon.png',
        rootOrigin + '/logo.png',
        rootOrigin + '/apple-touch-icon.png',
        `https://google.com{encodeURIComponent(host)}&sz=256`,
        `https://google.com{encodeURIComponent(rootDomain)}&sz=256`,
        `https://duckduckgo.com{encodeURIComponent(host)}.ico`,
        origin + '/favicon.ico'
      );
    }
  } catch (e) {
    if (game.fallbackLogo) list.push(game.fallbackLogo);
  }

  return [...new Set(list)];
}

function tryLogo(img, index = 0) {
  const sources = JSON.parse(img.dataset.sources || '[]');
  if (index >= sources.length) {
    img.removeAttribute('src');
    img.style.display = 'none';
    return;
  }
  img.dataset.index = String(index);
  img.style.display = 'block';
  img.src = sources[index];
}

function logoLoaded(img) {
  if (img.naturalWidth > 0) {
    img.style.display = 'block';
    img.parentElement.classList.add('has-logo');
    img.classList.toggle('low-res', img.naturalWidth < 96);
  }
}
