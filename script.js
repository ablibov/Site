const WORDS = {
  RU: [
    "назло|наперекор", "назло врагам", "назло всем", "назло бабушке отморожу уши|поговорка",
    "назло судьбе", "назло ветру", "название", "называть", "назвать", "назваться",
    "назвался груздем — полезай в кузов|пословица", "назови меня по имени",
    "назойливый", "назойливость", "назойливо", "назад", "ни шагу назад", "назад дороги нет",
    "задом наперёд и назад", "назавтра", "наземный", "наземь", "назём|навоз (устар.)",
    "навоз", "навозный жук", "назидание", "назидательный тон", "в назидание потомкам",
    "назначение", "назначить свидание", "назначен министром", "назубок", "знать назубок",
    "назревать", "назрел вопрос", "назревает скандал", "назола|тоска (диал.)", "назолить",
    "Назар", "Назарет", "назарянин", "гимназия", "гимназист", "гимназистка",
    "назальный", "назализация", "нарзан", "Наска|плато в Перу", "Назира", "Назим",
    "Беназир", "наслаждение", "насладиться", "наслышан", "наслать", "наследие",
    "наслоение", "а нас ли ждут?", "назло понедельнику",
  ],
  EN: [
    "snazzy|стильный, шикарный", "snazzily", "snazziness", "snazzy outfit",
    "nasal|носовой", "nasally", "nasalize", "nasal spray", "nascent|зарождающийся",
    "nascent idea", "nasty|мерзкий", "nastiness", "nasty piece of work|ну и тип!",
    "dynasty|династия", "dynastic", "gymnasium", "gymnast", "gymnastics",
    "monastery|монастырь", "monastic", "Nazareth|Назарет", "Nazarene",
    "nazar|амулет от сглаза", "nazar boncuk|синий «глаз»", "nazir|надзиратель",
    "Nazca Lines|линии Наска", "naze|мыс", "Nasdaq", "NASA", "Nashville", "Nassau",
    "nasturtium|настурция", "nuzzle|прижиматься носом", "nozzle|сопло", "nasalis|носач",
    "nice and snazzy", "nasty weather", "nuzzled up",
  ],
  AZ: [
    "naz|кокетство, каприз", "naz-qəmzə|жеманство",
    "naz eləmək|капризничать", "naz satmaq|набивать себе цену", "nazını çəkmək|терпеть капризы",
    "nazbalış|маленькая подушка", "nazənin|нежная красавица", "nazik|тонкий; вежливый",
    "nazikcə|тонко, деликатно", "nazikləşmək|истончаться", "nazik ürəkli|ранимый",
    "incə-nazik|изящный", "nazir|министр", "nazirlik|министерство",
    "Nazirlər Kabineti|Кабинет министров", "nazir müavini|замминистра", "Baş nazir|премьер-министр",
    "Xarici İşlər Nazirliyi|МИД", "Təhsil Nazirliyi|Минобразования",
    "Mədəniyyət Nazirliyi|Минкультуры", "Nazim|имя", "Nazilə|имя", "Nazan|имя",
    "Nazir|имя",
    "nəzakət|вежливость", "nəzakətli|вежливый", "nəzər|взгляд", "nəzər salmaq|взглянуть",
    "nəzərə almaq|учесть", "nəzərdən keçirmək|рассмотреть", "nəzarət|контроль",
    "nəzarətçi|контролёр", "nəzəriyyə|теория", "nəzəri|теоретический",
    "nəzir|обет, подношение", "nəzir-niyaz|подношения", "nəzm|стихи", "Naxçıvan",
  ],
};

const COMBOS = [
  { lang: "AZ", heads: ["nazik"], tails: ["yar", "gəlin", "pişik", "bahar", "gül", "ulduz", "səhər", "külək", "ceyran", "bülbül"] },
  { lang: "AZ", heads: ["nazir"], tails: ["kabineti", "müavini", "köməkçisi", "imzası"] },
  { lang: "RU", heads: ["назло"], tails: ["ветру", "судьбе", "всем", "зиме", "скуке", "будильнику", "дождю", "соседям"] },
  { lang: "RU", heads: ["назойливый"], tails: ["комар", "будильник", "мотив", "дождь", "сосед"] },
  { lang: "RU", heads: ["название"], tails: ["улицы", "песни", "фильма", "города", "кафе"] },
  { lang: "EN", heads: ["snazzy"], tails: ["jacket", "shoes", "car", "hat", "dance", "party", "sneakers"] },
  { lang: "EN", heads: ["nasty"], tails: ["surprise", "habit", "trick", "cold", "rumor"] },
];

const TRANSLIT = {
  а:"a",б:"b",в:"v",г:"g",д:"d",е:"e",ё:"yo",ж:"zh",з:"z",и:"i",й:"y",к:"k",л:"l",м:"m",
  н:"n",о:"o",п:"p",р:"r",с:"s",т:"t",у:"u",ф:"f",х:"h",ц:"ts",ч:"ch",ш:"sh",щ:"sch",
  ъ:"",ы:"i",ь:"",э:"e",ю:"yu",я:"ya",ı:"i",ə:"a",ö:"o",ü:"u",ç:"ch",ş:"sh",ğ:"g",
};

function toLatin(s) {
  return s.toLowerCase().split("").map(c => TRANSLIT[c] ?? c).join("").replace(/[^a-z]/g, "");
}

function levenshtein(a, b) {
  const dp = Array.from({ length: a.length + 1 }, (_, i) => [i]);
  for (let j = 1; j <= b.length; j++) dp[0][j] = j;
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++)
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1,
        dp[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return dp[a.length][b.length];
}

function similarity(word) {
  const spell = toLatin(word.split(/[\s-]/)[0]);
  const sound = spell.replace(/s/g, "z").replace(/zh/g, "z");
  const target = "naz";
  let best = 3;
  for (const key of [spell, sound]) {
    for (let len = 2; len <= 4; len++)
      for (let i = 0; i + len <= key.length; i++)
        best = Math.min(best, levenshtein(key.slice(i, i + len), target));
    if (key.length < 2) best = Math.min(best, levenshtein(key, target));
  }
  const lenPenalty = Math.min(1, 4 / Math.max(4, spell.length));
  return Math.round(((1 - best / 3) * 0.8 + lenPenalty * 0.2) * 100);
}

const ROOT_RE = /(наз|нас|naz|nas|nəz|nuz|noz|nax)/gi;

function rootMask(text) {
  const mask = new Array(text.length).fill(false);
  for (const m of text.matchAll(ROOT_RE))
    for (let k = m.index; k < m.index + m[0].length; k++) mask[k] = true;
  return mask;
}

const ALL = Object.entries(WORDS).flatMap(([lang, list]) =>
  list.map(item => { const [w, mean] = item.split("|"); return { w, mean, lang }; }));

let bag = [];
function nextWord() {
  if (Math.random() < 0.2) {
    const c = COMBOS[Math.floor(Math.random() * COMBOS.length)];
    const pick = a => a[Math.floor(Math.random() * a.length)];
    return { w: `${pick(c.heads)} ${pick(c.tails)}`, lang: c.lang };
  }
  if (!bag.length) bag = [...ALL].sort(() => Math.random() - 0.5);
  return bag.pop();
}

const EFFECTS = ["fade", "zoom", "spin", "drop", "slide", "flip", "glitch", "neon", "blur",
                 "rise", "scatter", "type", "wave", "pop"];

const stage    = document.getElementById("stage");
const btn      = document.getElementById("startBtn");
const speed    = document.getElementById("speed");
const speedOut = document.getElementById("speedOut");
const countEl  = document.getElementById("count");

let running = false, timer = null, shown = 0;

const wpm = () => Number(speed.value);
const delay = () => 60000 / wpm();

function spawn() {
  const { w, mean, lang } = nextWord();
  const sim = similarity(w);
  const effect = EFFECTS[Math.floor(Math.random() * EFFECTS.length)];

  const el = document.createElement("div");
  el.className = `word fx-${effect}`;
  el.style.left = `${12 + Math.random() * 76}%`;
  el.style.top  = `${10 + Math.random() * 75}%`;
  el.style.setProperty("--h", Math.floor(Math.random() * 360));
  el.style.setProperty("--sx", `${Math.random() < 0.5 ? -60 : 60}vw`);

  const size = 1.1 + (sim / 100) * 3.2 - Math.min(1.2, w.length / 25);
  el.style.fontSize = `clamp(1rem, ${Math.max(1.1, size)}rem, 9vw)`;

  const inner = document.createElement("span");
  inner.className = "inner";
  const mask = rootMask(w);
  [...w].forEach((ch, i) => {
    const s = document.createElement("span");
    s.className = "ch" + (mask[i] ? " root" : "");
    s.textContent = ch;
    s.style.setProperty("--i", i);
    s.style.setProperty("--r", Math.random().toFixed(2));
    s.style.setProperty("--dx", `${(Math.random() - 0.5) * 400}px`);
    s.style.setProperty("--dy", `${(Math.random() - 0.5) * 300}px`);
    s.style.setProperty("--dr", `${(Math.random() - 0.5) * 720}deg`);
    inner.appendChild(s);
  });
  el.appendChild(inner);

  const meta = document.createElement("span");
  meta.className = "meta";
  meta.innerHTML = `<span class="lang">${lang}</span>`;
  if (mean) meta.append(mean);
  el.appendChild(meta);

  stage.appendChild(el);
  countEl.textContent = ++shown;

  const life = Math.max(3000, Math.min(9000, delay() * 3));
  setTimeout(() => {
    el.classList.add("out");
    setTimeout(() => el.remove(), 1000);
  }, life);

  const words = stage.querySelectorAll(".word:not(.out)");
  if (words.length > 30) words[0].classList.add("out");
}

function loop() {
  spawn();
  timer = setTimeout(loop, delay());
}

btn.addEventListener("click", () => {
  running = !running;
  if (running) {
    document.body.classList.remove("idle");
    btn.textContent = "Пауза";
    btn.classList.add("running");
    loop();
  } else {
    clearTimeout(timer);
    btn.textContent = "Продолжить";
    btn.classList.remove("running");
  }
});

speed.addEventListener("input", () => {
  speedOut.textContent = `${wpm()} слов/мин`;
  if (running) { clearTimeout(timer); timer = setTimeout(loop, Math.min(delay(), 1500)); }
});
