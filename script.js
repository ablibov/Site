// Формат: "слово|перевод". Русские слова переводятся на английский, остальные — на русский.
const WORDS = {
  RU: [
    // начинаются на наз / нас
    "назло|out of spite", "назло врагам|to spite the enemies", "назло всем|to spite everyone",
    "назло бабушке отморожу уши|cut off your nose to spite your face",
    "назло судьбе|in defiance of fate", "назло ветру|against the wind", "назло понедельнику|to spite Monday",
    "название|name, title", "называть|to call", "назвать|to name", "назваться|to introduce oneself",
    "назвался груздем — полезай в кузов|in for a penny, in for a pound", "назови меня по имени|call me by my name",
    "назойливый|pushy, annoying", "назойливость|pushiness", "назойливо|annoyingly",
    "назад|back", "ни шагу назад|not a step back", "назад дороги нет|there's no way back",
    "назавтра|the next day", "наземный|ground-based", "наземь|to the ground", "назём|manure (archaic)",
    "назидание|edification", "назидательный тон|preachy tone", "в назидание потомкам|as a lesson to posterity",
    "назначение|purpose; appointment", "назначить свидание|to set up a date", "назначен министром|appointed minister",
    "назубок|by heart", "знать назубок|to know by heart",
    "назревать|to be brewing", "назрел вопрос|the time has come to ask", "назревает скандал|a scandal is brewing",
    "назола|melancholy (dial.)", "Назар|Nazar (name)", "Назарет|Nazareth", "назарянин|Nazarene",
    "назальный|nasal", "назализация|nasalization", "Наска|Nazca (Peru)",
    "Назира|Nazira (name)", "Назим|Nazim (name)",
    "наслаждение|pleasure", "насладиться|to enjoy", "наслышан|I've heard a lot", "наследие|heritage",
    "наслоение|layering", "настроение|mood", "насморк|runny nose", "насекомое|insect",
    "насквозь|through and through", "насмешка|mockery", "насовсем|for good", "настоящий|real, genuine",
    // наз / нас внутри слова
    "гимназия|gymnasium (school)", "гимназист|schoolboy", "гимназистка|schoolgirl", "Беназир|Benazir (name)",
    "ананас|pineapple", "ананасы в шампанском|pineapples in champagne", "Анастасия|Anastasia", "Настя|Nastya",
    "Афанасий|Afanasy (name)", "династия|dynasty", "монастырь|monastery", "канаста|canasta (card game)",
    // на + з / с на стыке слов
    "у нас|we have; at our place", "о нас|about us", "без нас|without us", "для нас|for us",
    "а нас ли ждут?|are they even waiting for us?",
    "на задании|on a mission", "на заводе|at the factory", "на завтрак|for breakfast", "на закате|at sunset",
    "на заре|at dawn", "на заборе|on the fence", "на заказ|made to order", "на западе|in the west",
    "на зиму|for the winter", "на земле|on the ground", "вопрос на засыпку|a trick question",
    "на замок|under lock and key", "на звонок|to the doorbell", "на зарплату|on a salary",
    "на самом деле|actually", "на счастье|for luck", "на солнце|in the sun", "на свадьбе|at a wedding",
    "на секунду|for a second", "на старт!|on your marks!", "на сцене|on stage", "на связи|in touch",
    "она звонила|she called", "она знает|she knows", "она сказала|she said", "она смеётся|she's laughing",
    "весна за окном|spring outside the window", "луна за облаками|the moon behind the clouds",
    "страна зовёт|the country is calling",
  ],
  EN: [
    "snazzy|стильный, шикарный", "snazzily|стильно", "snazziness|шик", "snazzy outfit|шикарный прикид",
    "nasal|носовой", "nasally|в нос, гнусаво", "nasalize|произносить в нос", "nasal spray|спрей для носа",
    "nascent|зарождающийся", "nascent idea|зарождающаяся идея",
    "nasty|мерзкий", "nastiness|гадость", "nasty piece of work|ну и тип!", "nasty weather|мерзкая погода",
    "dynasty|династия", "dynastic|династический", "gymnasium|спортзал", "gymnast|гимнаст",
    "gymnastics|гимнастика", "monastery|монастырь", "monastic|монашеский",
    "Nazareth|Назарет", "Nazarene|назарянин", "nazar|амулет от сглаза", "nazar boncuk|синий «глаз»",
    "nazir|надзиратель", "Nazca Lines|линии Наска", "naze|мыс",
    "Nasdaq|биржа NASDAQ", "NASA|НАСА", "Nashville|Нэшвилл", "Nassau|Нассау",
    "nasturtium|настурция", "nuzzle|прижиматься носом", "nuzzled up|прижался", "nozzle|сопло",
    "nasalis|носач", "nice and snazzy|красиво и стильно",
    "bananas|бананы", "go bananas|сойти с ума", "Anastasia|Анастасия", "dinosaur|динозавр",
    "Havana sunset|закат в Гаване", "Montana sky|небо Монтаны", "nirvana zone|зона нирваны",
    "banana smoothie|банановый смузи", "Copacabana sand|песок Копакабаны", "Botswana safari|сафари в Ботсване",
  ],
  AZ: [
    "naz|кокетство, каприз", "naz-qəmzə|жеманство", "nazlı|кокетливый", "nazlanmaq|капризничать",
    "naz eləmək|капризничать", "naz satmaq|набивать себе цену", "nazını çəkmək|терпеть капризы",
    "nazbalış|маленькая подушка", "nazənin|нежная красавица", "nazik|тонкий; вежливый",
    "nazikcə|тонко, деликатно", "nazikləşmək|истончаться", "nazik ürəkli|ранимый",
    "incə-nazik|изящный", "nazir|министр", "nazirlik|министерство",
    "Nazirlər Kabineti|Кабинет министров", "nazir müavini|замминистра", "Baş nazir|премьер-министр",
    "Xarici İşlər Nazirliyi|МИД", "Təhsil Nazirliyi|Минобразования",
    "Mədəniyyət Nazirliyi|Минкультуры", "Nazim|имя", "Nazilə|имя", "Nazan|имя", "Nazir|имя",
    "nəzakət|вежливость", "nəzakətli|вежливый", "nəzər|взгляд", "nəzər salmaq|взглянуть",
    "nəzərə almaq|учесть", "nəzərdən keçirmək|рассмотреть", "nəzarət|контроль",
    "nəzarətçi|контролёр", "nəzəriyyə|теория", "nəzəri|теоретический",
    "nəzir|обет, подношение", "nəzir-niyaz|подношения", "nəzm|стихи", "Naxçıvan|Нахчыван",
    // naz внутри слова и на стыке
    "Gülnaz|имя («нежная роза»)", "Dilnaz|имя", "Pərinaz|имя", "tənəzzül|упадок",
    "anasız|без матери", "ana səsi|голос матери", "ana sözü|мамино слово", "bina sahibi|владелец здания",
  ],
  ES: [
    "nasal|носовой", "nasa|верша (рыболовная корзина)", "nación|нация", "nacional|национальный",
    "nacer|рождаться", "nacimiento|рождение", "naciente|восходящий", "nace una estrella|рождается звезда",
    "nazareno|кающийся в процессии", "Nazaret|Назарет", "líneas de Nazca|линии Наска",
    "gimnasio|спортзал", "gimnasia|гимнастика", "gimnasta|гимнаст", "dinastía|династия",
    "monasterio|монастырь", "ananás|ананас", "canasta|корзина", "canastilla|корзиночка",
    "una zanahoria|морковка", "una zapatilla|кроссовок", "una zorra|лиса", "una zona|зона",
    "una zarzuela|сарсуэла (оперетта)", "una sandía|арбуз", "una sonrisa|улыбка", "una siesta|сиеста",
    "semana santa|Страстная неделя", "buena suerte|удачи", "mañana sale el sol|завтра взойдёт солнце",
    "Ana sabe|Ана знает", "cena sabrosa|вкусный ужин", "la Habana sueña|Гавана мечтает",
  ],
  DE: [
    "Nase|нос", "Nasenloch|ноздря", "Nasenbluten|кровь из носа", "Nasenspray|спрей для носа",
    "Nasenbär|носуха", "Nashorn|носорог", "naseweis|всезнайка, выскочка",
    "die Nase voll haben|быть сытым по горло", "die Nase rümpfen|воротить нос", "auf die Nase fallen|сесть в лужу",
    "immer der Nase nach|куда нос ведёт", "jemandem auf der Nase herumtanzen|сесть кому-то на шею",
    "Stupsnase|курносый нос", "Spürnase|нюх, ищейка", "Hakennase|нос крючком",
    "nass|мокрый", "Nässe|сырость", "klatschnass|промокший насквозь", "pudelnass|мокрый до нитки",
    "naschen|лакомиться", "Naschkatze|сладкоежка", "naschhaft|падкий на сладкое", "Nascherei|сладости",
    "Ananas|ананас", "Gymnasium|гимназия", "Gymnasiast|гимназист", "Dynastie|династия", "Nazareth|Назарет",
    "Nastja|Настя", "Anastasia|Анастасия", "Hanna sagt|Ханна говорит", "Johanna singt|Йоханна поёт",
  ],
};

// Комбо: head + хвост. У хвоста — перевод всей фразы целиком.
const COMBOS = [
  { lang: "AZ", head: "nazik", tails: ["yar|нежная возлюбленная", "gəlin|нежная невеста", "pişik|изящная кошка",
    "bahar|нежная весна", "gül|нежный цветок", "ulduz|тонкая звезда", "səhər|нежное утро", "ceyran|изящная газель"] },
  { lang: "AZ", head: "nazir", tails: ["köməkçisi|помощник министра", "imzası|подпись министра", "sözü|слово министра"] },
  { lang: "RU", head: "назло", tails: ["ветру|against the wind", "зиме|to spite winter", "скуке|to spite boredom",
    "будильнику|to spite the alarm clock", "дождю|to spite the rain", "соседям|to spite the neighbours"] },
  { lang: "RU", head: "назойливый", tails: ["комар|a pesky mosquito", "будильник|an annoying alarm clock",
    "мотив|a catchy tune", "сосед|a pushy neighbour"] },
  { lang: "RU", head: "на", tails: ["закате|at sunset", "заре|at dawn", "заводе|at the factory", "заборе|on the fence",
    "задании|on a mission", "солнце|in the sun", "сцене|on stage", "свадьбе|at a wedding"] },
  { lang: "EN", head: "snazzy", tails: ["jacket|стильный пиджак", "shoes|шикарные туфли", "car|крутая тачка",
    "hat|стильная шляпа", "dance|зажигательный танец", "sneakers|стильные кроссовки"] },
  { lang: "EN", head: "nasty", tails: ["surprise|неприятный сюрприз", "habit|дурная привычка", "trick|подлый трюк",
    "cold|жуткая простуда", "rumor|гадкий слух"] },
  { lang: "ES", head: "una", tails: ["zanahoria|морковка", "zapatilla|кроссовок", "sonrisa|улыбка", "sandía|арбуз",
    "siesta|сиеста", "señal|знак", "sorpresa|сюрприз"] },
  { lang: "ES", head: "buena", tails: ["suerte|удачи", "salud|крепкого здоровья", "señal|хороший знак",
    "sombra|обаяние, везение", "sopa|хороший суп"] },
  { lang: "DE", head: "die Nase", tails: ["voll|сыт по горло", "hoch|задирать нос", "rümpfen|воротить нос",
    "putzen|высморкаться", "vorn haben|быть впереди всех"] },
];

const TRANSLIT = {
  а:"a",б:"b",в:"v",г:"g",д:"d",е:"e",ё:"yo",ж:"zh",з:"z",и:"i",й:"y",к:"k",л:"l",м:"m",
  н:"n",о:"o",п:"p",р:"r",с:"s",т:"t",у:"u",ф:"f",х:"h",ц:"ts",ч:"ch",ш:"sh",щ:"sch",
  ъ:"",ы:"i",ь:"",э:"e",ю:"yu",я:"ya",ı:"i",ə:"a",ö:"o",ü:"u",ç:"ch",ş:"sh",ğ:"g",
  á:"a",é:"e",í:"i",ó:"o",ú:"u",ñ:"n",ä:"a",ß:"ss",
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
  const spell = toLatin(word);
  const sound = spell.replace(/c(?=[ei])/g, "s").replace(/s/g, "z").replace(/zh/g, "z");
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

// н-а-з/с, в том числе через пробел ("на задании", "una zona") и исп. "nac(e/i)"
const ROOT_RE = /[нn][\s-]?[аaəáäuo][\s-]?(?:[зсzsx]|c(?=[eiéí]))/gi;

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
    const [tail, mean] = pick(c.tails).split("|");
    return { w: `${c.head} ${tail}`, mean, lang: c.lang };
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
  meta.dataset.lang = lang;
  const tag = document.createElement("span");
  tag.className = "lang";
  tag.textContent = lang;
  const tr = document.createElement("span");
  tr.className = "tr";
  tr.textContent = mean || "—";
  meta.append(tag, tr);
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
