"use strict";

const app = document.getElementById("app");
const toastEl = document.getElementById("toast");

const ASSETS = {
  images: [
    "007.png","aizen ikka.png","arjuna ikka.png","asta ikka.png","batman.png",
    "big smoke ikka.png","creed.png","danger vazzha.png","flashes.png","goku and freeza.png",
    "gta vazha.png","home vazha.png","ikka billy.png","ikka gojo.png","ikka goku.png",
    "ikka wick.png","jotaro and dio.png","naruto and sasuke.png","saitama and garou.png",
    "sukuna.png","thor and loki.png","trio 1.png","trio 2.png","trio 3.png","trio 4.png","trio 5.png","vegeta.png",
    "captain america.png","doctor strange.png","doom ikka.png","elden ring.png",
    "fang yuan.png","freedom fighter ikka.png","gehrman sparrow.png","goblin ikka.png",
    "ikka ghost.png","ikka loki.png","ikka wolv.png","iron man.png","italian ikka.png",
    "jadayu.png","jirayya.png","joker.png","lord ikka.png","lotm.png","luffy.png",
    "muslim ikka.png","napolean alwi.png","naruto ikka.png","red dead gang.png",
    "sanji.png","sasuke.png","shanks.png","smoking banana.png","spider ikka.png",
    "superman.png","tanjiro.png","thor ikka.png","treeman.png","whitebeard.png","with gandhi.png"
  ],
  music: [
    "among-us-imposter-reveal-se.mp3","among-us-role-reveal-sound.mp3","bruh.mp3",
    "cid-le-mdc.mp3","d-a-t-t-e-b-a-y-o-meme-audiotrimmer.mp3","discord-notification-sound.mp3",
    "domain-expansion-sukuna (1).mp3","emotional-damage-meme.mp3","faaah.mp3","gay.mp3",
    "get-out-meme.mp3","gta-san-andreas-ah-shit-here-we-go-again.mp3","gta-v-wasted-(death-sound).mp3",
    "hakari-jackpot.mp3","i-am-steve-minecraft-movie.mp3","indian-christmas-2-0 (1).mp3",
    "indian-remix-(christmas).mp3","is-ka-karan-narendar-modi.mp3","itachi-sharingan.mp3",
    "jjk-im-you.mp3","jojos-golden-wind.mp3","joker-why-so-serious-laugh.mp3",
    "kyu-re-madarchod-cid.mp3","mahoraga-devine-wheel-adapting-sound.mp3",
    "michael-jackson-hee-hee.mp3","modi-ji-bhojyam.mp3","modi-ji-rona-band-kijiye.mp3",
    "modi-ji-wah.mp3","naruto-sad-music-instant (1).mp3","one-piece-intro.mp3",
    "one-piece-x-iphone-ringtone.mp3","peter-griffin-family-guy-whoa-whoa-whoa.mp3",
    "peter-griffin-oh-my-god-who-the-hell-cares.mp3","peter-griffin-song.mp3",
    "pikachu_scream.mp3","rahul-gandhi-khatam.mp3","six-seven-explained-like-jjk.mp3",
    "spider-sunflower.mp3","spiderman-meme-song.mp3","spiderman-miguel-ohara-sound-effect.mp3",
    "spongebob-fail.mp3","wake-up-to-reality.mp3","we-need-to-cook-(breaking-bad-jesse).mp3",
    "whats-9-+-10-vine.mp3","where-you-go-i-go-jjk_tyR9a0P.mp3",
    "you-are-a-fool-to-challenge-a-god.mp3","yowai-mo-(gojo).mp3"
  ]
};

const IMAGE_POOLS = {
  backgrounds: [...ASSETS.images],
  avatars: [...ASSETS.images],
  bright: ["aizen ikka.png","asta ikka.png","batman.png","captain america.png","doom ikka.png","iron man.png","joker.png","luffy.png","sanji.png","shanks.png","spider ikka.png","superman.png","thor ikka.png","creed.png","flashes.png","trio 1.png","trio 5.png"],
  dramatic: ["goblin ikka.png","ikka ghost.png","ikka loki.png","ikka wolv.png","lord ikka.png","lotm.png","red dead gang.png","smoking banana.png","treeman.png","with gandhi.png","007.png","jadayu.png","ikka wick.png","ikka billy.png","sukuna.png","thor and loki.png","creed.png","big smoke ikka.png"],
  anime: ["aizen ikka.png","arjuna ikka.png","asta ikka.png","fang yuan.png","jirayya.png","luffy.png","naruto ikka.png","sanji.png","sasuke.png","shanks.png","tanjiro.png","whitebeard.png","goku and freeza.png","ikka goku.png","ikka gojo.png","jotaro and dio.png","naruto and sasuke.png","saitama and garou.png","sukuna.png","thor and loki.png","vegeta.png"],
  heroes: ["007.png","batman.png","captain america.png","doctor strange.png","iron man.png","joker.png","spider ikka.png","superman.png","thor ikka.png"],
  selection: ["goblin ikka.png","joker.png","red dead gang.png","smoking banana.png","lord ikka.png","treeman.png","lotm.png","spider ikka.png"],
  blind: ["goblin ikka.png","ikka ghost.png","ikka loki.png","joker.png","lotm.png","lord ikka.png","red dead gang.png","ikka wick.png","ikka billy.png","sukuna.png","big smoke ikka.png","danger vazzha.png"],
  who: ["joker.png","doctor strange.png","batman.png","007.png","lord ikka.png","aizen ikka.png","fang yuan.png","gehrman sparrow.png","ikka gojo.png","ikka goku.png","jotaro and dio.png","vegeta.png"],
  charades: ["red dead gang.png","freedom fighter ikka.png","italian ikka.png","muslim ikka.png","napolean alwi.png","with gandhi.png","treeman.png","jadayu.png","gta vazha.png","home vazha.png","trio 1.png","trio 2.png","trio 3.png","trio 4.png","trio 5.png"],
  hotcold: ["smoking banana.png","elden ring.png","jirayya.png","gehrman sparrow.png","treeman.png","with gandhi.png","jadayu.png","lord ikka.png","flashes.png","creed.png","saitama and garou.png","thor and loki.png"],
  winner: ["lord ikka.png","with gandhi.png","goblin ikka.png","red dead gang.png","aizen ikka.png","asta ikka.png","luffy.png","shanks.png","smoking banana.png","treeman.png","big smoke ikka.png","creed.png","goku and freeza.png","ikka wick.png","naruto and sasuke.png","thor and loki.png","trio 1.png","trio 2.png","trio 3.png","trio 4.png","trio 5.png"]
};

const CATEGORY_MANIFEST = [
  { name: "Animals", file: "json/animal.json" },
  { name: "Anime", file: "json/anime.json" },
  { name: "Everyday", file: "json/everyday.json" },
  { name: "Food", file: "json/food.json" },
  { name: "Gods", file: "json/gods.json" },
  { name: "Movies", file: "json/movies.json" },
  { name: "Places", file: "json/places.json" },
  { name: "Random", file: "json/random.json" },
  { name: "Sports", file: "json/sports.json" },
  { name: "Technology", file: "json/technology.json" },
  { name: "TV Shows", file: "json/tv_shows.json" },
  { name: "Video Games", file: "json/videogames.json" }
];

const VIDEO_MANIFEST = [
  { name: "Melodi Memes", file: "videos/Download_Melodi_Memes_From_Narendra_Modi_And_Giorgia_Meloni.mp4", type:"funny", hasAudio:true, duration:4.47, width:480, height:608 },
  { name: "Family Guy Oh No", file: "videos/Family_Guy_Oh_No_Memes_Download.mp4", type:"funny", hasAudio:true, duration:2.73, width:1920, height:1080 },
  { name: "Rona Band Kijiye", file: "videos/Narendra_Modi_Aap_Log_Rona_Band_Kijiye_Meme_Video_Download.mp4", type:"funny", hasAudio:true, duration:5.90, width:1280, height:720 },
  { name: "Thank You Friends", file: "videos/Narendra_Modi_Thank_You_Friends_Meme_Download.mp4", type:"general", hasAudio:true, duration:23.40, width:1280, height:720 },
  { name: "Superhero Suit", file: "videos/Person_donning_superhero_suit_7cc5dd34.mp4", type:"dramatic", hasAudio:true, duration:10.03, width:1280, height:720 }
];

const state = {
  view: "home",
  players: [],
  game: null,
  category: null,
  activeGame: null,
  timer: null,
  scoreChanges: {},
  imageBags: {},
  lastImage: {},
  videoBag: [],
  lastVideo: "",
  celebrationVideo: null
};

let idCounter = 1;
const usedWords = new Set();

const optimizedImageCache = new Set();
const imagePreloadQueue = [];
let imagePreloadRunning = false;

function imageVariants(name) {
  const base = name.replace(/\.png$/i, "").replace(/\.jpg$/i, "");
  return {
    small: `images/optimized/480/${encodeURIComponent(base)}.webp`,
    large: `images/optimized/960/${encodeURIComponent(base)}.webp`,
    fallback: `images/${encodeURIComponent(name).replace(/%20/g, " ")}`
  };
}
function imagePath(name) { return imageVariants(name).large; }
function imagePathSmall(name) { return imageVariants(name).small; }
function preloadImage(name) {
  if (!name || optimizedImageCache.has(name)) return;
  optimizedImageCache.add(name);
  imagePreloadQueue.push(name);
  runImagePreloadQueue();
}
function runImagePreloadQueue() {
  if (imagePreloadRunning || !imagePreloadQueue.length) return;
  imagePreloadRunning = true;
  const name = imagePreloadQueue.shift();
  const variants = imageVariants(name);
  const image = new Image();
  image.decoding = "async";
  image.fetchPriority = "low";
  image.onload = () => {
    imagePreloadRunning = false;
    runImagePreloadQueue();
  };
  image.onerror = () => {
    const fallback = new Image();
    fallback.src = variants.fallback;
    fallback.onload = () => {
      imagePreloadRunning = false;
      runImagePreloadQueue();
    };
    fallback.onerror = () => {
      imagePreloadRunning = false;
      runImagePreloadQueue();
    };
  };
  image.src = window.matchMedia("(max-width: 700px)").matches ? variants.small : variants.large;
}
function musicPath(name) { return `music/${encodeURIComponent(name).replace(/%20/g, " ")}`; }
function randomItem(list) { return list[Math.floor(Math.random() * list.length)]; }
function shuffle(list) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}
function randomImage(poolName) {
  const pool = IMAGE_POOLS[poolName] || ASSETS.images;
  const valid = pool.filter(name => ASSETS.images.includes(name));
  if (!valid.length) return ASSETS.images[0];
  if (!state.imageBags[poolName]?.length) state.imageBags[poolName] = shuffle(valid);
  let choice = state.imageBags[poolName].pop();
  if (valid.length > 1 && choice === state.lastImage[poolName]) {
    state.imageBags[poolName].push(choice);
    choice = state.imageBags[poolName].pop();
  }
  state.lastImage[poolName] = choice;
  preloadImage(choice);
  return choice;
}
function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, c => ({
    "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"
  })[c]);
}
function toast(message) {
  toastEl.textContent = message;
  toastEl.classList.add("show");
  clearTimeout(toastEl._timer);
  toastEl._timer = setTimeout(() => toastEl.classList.remove("show"), 2200);
}

class AudioManager {
  constructor() {
    let saved = {};
    try { saved = JSON.parse(localStorage.getItem("partyArcadeAudio") || "{}"); } catch (_) {}
    this.muted = !!saved.muted;
    this.musicEnabled = saved.musicEnabled !== false;
    this.sfxEnabled = saved.sfxEnabled !== false;
    this.volume = Number.isFinite(saved.volume) ? saved.volume : 0.45;
    this.track = null;
    this.effect = null;
    this.musicTimer = null;
    this.lastTrack = "";
    this.started = false;
    this.bags = {};
    this.pools = {
      menu: ["spider-sunflower.mp3","one-piece-intro.mp3","jojos-golden-wind.mp3","indian-christmas-2-0 (1).mp3","peter-griffin-song.mp3"],
      selection: ["jojos-golden-wind.mp3","one-piece-intro.mp3","spiderman-meme-song.mp3","indian-remix-(christmas).mp3","peter-griffin-song.mp3","we-need-to-cook-(breaking-bad-jesse).mp3"],
      suspense: ["among-us-imposter-reveal-se.mp3","among-us-role-reveal-sound.mp3","domain-expansion-sukuna (1).mp3","wake-up-to-reality.mp3","mahoraga-devine-wheel-adapting-sound.mp3","where-you-go-i-go-jjk_tyR9a0P.mp3","itachi-sharingan.mp3"],
      victory: ["hakari-jackpot.mp3","i-am-steve-minecraft-movie.mp3","jojos-golden-wind.mp3","one-piece-intro.mp3","spiderman-meme-song.mp3","modi-ji-wah.mp3","yowai-mo-(gojo).mp3"],
      miss: ["spongebob-fail.mp3","gta-v-wasted-(death-sound).mp3","emotional-damage-meme.mp3","naruto-sad-music-instant (1).mp3","bruh.mp3"],
      reveal: ["among-us-role-reveal-sound.mp3","among-us-imposter-reveal-se.mp3","discord-notification-sound.mp3","itachi-sharingan.mp3","mahoraga-devine-wheel-adapting-sound.mp3","domain-expansion-sukuna (1).mp3"],
      correct: ["hakari-jackpot.mp3","michael-jackson-hee-hee.mp3","pikachu_scream.mp3","spiderman-miguel-ohara-sound-effect.mp3","yowai-mo-(gojo).mp3","you-are-a-fool-to-challenge-a-god.mp3","discord-notification-sound.mp3"],
      interaction: ["discord-notification-sound.mp3","bruh.mp3","faaah.mp3","get-out-meme.mp3","michael-jackson-hee-hee.mp3","pikachu_scream.mp3","kyu-re-madarchod-cid.mp3","modi-ji-rona-band-kijiye.mp3","modi-ji-bhojyam.mp3","peter-griffin-oh-my-god-who-the-hell-cares.mp3","whats-9-+-10-vine.mp3","is-ka-karan-narendar-modi.mp3","rahul-gandhi-khatam.mp3","gay.mp3","cid-le-mdc.mp3","d-a-t-t-e-b-a-y-o-meme-audiotrimmer.mp3","gta-san-andreas-ah-shit-here-we-go-again.mp3","jjk-im-you.mp3","joker-why-so-serious-laugh.mp3","peter-griffin-family-guy-whoa-whoa-whoa.mp3","spider-sunflower.mp3","where-you-go-i-go-jjk_tyR9a0P.mp3","we-need-to-cook-(breaking-bad-jesse).mp3","one-piece-x-iphone-ringtone.mp3","six-seven-explained-like-jjk.mp3"]
    };
  }
  save() {
    localStorage.setItem("partyArcadeAudio", JSON.stringify({
      muted: this.muted, musicEnabled: this.musicEnabled,
      sfxEnabled: this.sfxEnabled, volume: this.volume
    }));
  }
  validPool(poolName) {
    return (this.pools[poolName] || ASSETS.music).filter(name => ASSETS.music.includes(name));
  }
  choose(poolName) {
    const pool = this.validPool(poolName);
    if (!pool.length) return null;
    if (!this.bags[poolName]?.length) this.bags[poolName] = shuffle(pool);
    let choice = this.bags[poolName].pop();
    if (pool.length > 1 && choice === this.lastTrack) {
      this.bags[poolName].push(choice);
      choice = this.bags[poolName].pop();
    }
    return choice;
  }
  stop() {
    clearTimeout(this.musicTimer);
    this.musicTimer = null;
    if (this.track) {
      this.track.pause();
      this.track.removeAttribute("src");
      this.track.load();
      this.track = null;
    }
  }
  stopEffect() {
    if (this.effect) {
      this.effect.pause();
      this.effect.removeAttribute("src");
      this.effect.load();
      this.effect = null;
    }
  }
  playTrack(poolName = "menu", duration = 10) {
    if (!this.musicEnabled || this.muted) return;
    this.started = true;
    this.stop();
    const choice = this.choose(poolName);
    if (!choice) return;
    this.lastTrack = choice;
    const track = new Audio(musicPath(choice));
    this.track = track;
    track.loop = false;
    track.volume = this.volume;
    track.addEventListener("ended", () => {
      if (this.track === track) this.track = null;
    }, { once:true });
    track.play().catch(() => {
      if (this.track === track) this.track = null;
    });
    this.musicTimer = setTimeout(() => {
      if (this.track === track) {
        track.pause();
        track.removeAttribute("src");
        track.load();
        this.track = null;
      }
    }, Math.max(5000, duration * 1000));
  }
  sfx(poolName = "interaction") {
    if (!this.sfxEnabled || this.muted) return;
    const choice = this.choose(poolName);
    if (!choice) {
      this.tone();
      return;
    }
    if (this.effect) {
      this.effect.pause();
      this.effect.removeAttribute("src");
      this.effect.load();
    }
    this.effect = new Audio(musicPath(choice));
    this.effect.volume = this.volume;
    const effect = this.effect;
    effect.addEventListener("ended", () => {
      if (this.effect === effect) this.effect = null;
    }, { once:true });
    effect.play().catch(() => {
      if (this.effect === effect) this.effect = null;
    });
  }
  tone() {
    if (!window.AudioContext && !window.webkitAudioContext) return;
    try {
      const Context = window.AudioContext || window.webkitAudioContext;
      const ctx = new Context();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.frequency.value = 420;
      gain.gain.value = 0.025;
      osc.connect(gain).connect(ctx.destination);
      osc.start();
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.08);
      osc.stop(ctx.currentTime + .09);
    } catch (_) {}
  }
  setMuted(value) { this.muted = value; if (value) this.stop(); this.save(); }
  setSfxEnabled(value) { this.sfxEnabled = value; if (!value && this.effect) { this.effect.pause(); this.effect = null; } this.save(); }
  setVolume(value) {
    this.volume = value;
    if (this.track) this.track.volume = value;
    this.save();
  }
}
const audio = new AudioManager();

function setBackground(name) {
  if (!name) {
    app.style.backgroundImage = "";
  } else if (IMAGE_POOLS[name]) {
    const selected = randomImage(name);
    preloadImage(selected);
    app.style.backgroundImage = `url("${window.matchMedia("(max-width: 700px)").matches ? imagePathSmall(selected) : imagePath(selected)}")`;
  } else {
    preloadImage(name);
    app.style.backgroundImage = `url("${window.matchMedia("(max-width: 700px)").matches ? imagePathSmall(name) : imagePath(name)}")`;
  }
}
function audioControls() {
  return `
    <div class="audio-bar">
      <button class="icon-btn" data-action="toggle-mute" title="Mute or unmute">${audio.muted ? "🔇" : "🔊"}</button>
      <button class="icon-btn" data-action="toggle-sfx" title="Sound effects">${audio.sfxEnabled ? "♫" : "×"}</button>
      <input class="volume" type="range" min="0" max="1" step="0.05" value="${audio.volume}" aria-label="Volume" data-action="volume">
    </div>`;
}
function addPlayer(name = "", avatarIndex) {
  state.players.push({
    id: `p${idCounter++}`,
    name,
    avatar: avatarIndex == null ? randomImage("avatars") : ASSETS.images[avatarIndex % ASSETS.images.length],
    score: 0
  });
}
function resetTimer() {
  if (state.timer) clearInterval(state.timer);
  state.timer = null;
}

function makeHeader(title, showBack = true) {
  return `
    <div class="topbar">
      ${showBack ? `<button class="back-btn" data-action="back">← Back</button>` : `<span class="brand"><span class="brand-mark">Four</span> Arcade</span>`}
      ${title ? `<span class="tag">${escapeHtml(title)}</span>` : ""}
      ${audioControls()}
    </div>`;
}

function renderHome() {
  state.view = "home";
  setBackground("dramatic");
  if (!state.players.length) {
    addPlayer("Player 1");
    addPlayer("Player 2");
  }
  app.innerHTML = `
    <main class="screen">
      ${makeHeader("", false)}
      <section class="hero">
        <div>
          <div class="eyebrow">Pass the phone. Start the chaos.</div>
          <h1>Party<br>Arcade</h1>
          <p class="subtitle">Four loud games. One tiny screen. Your friends are the problem.</p>
        </div>
        <div class="panel">
          <div class="panel-title"><h3>Players</h3><span class="tag">${state.players.length} joined</span></div>
          <div id="player-list" class="players">${playerRows()}</div>
          <div class="action-bar">
            <button class="btn secondary" data-action="add-player">+ Add Player</button>
            <button class="btn" data-action="continue-home">Continue →</button>
          </div>
        </div>
      </section>
    </main>`;
  audio.stop();
}

function playerRows() {
  return state.players.map((player, index) => `
    <div class="player-row" data-player="${player.id}">
      <button class="icon-btn" data-action="cycle-avatar" data-id="${player.id}" title="Change avatar" style="width:48px;height:48px;padding:3px">
        <img class="avatar" src="${imagePath(player.avatar)}" alt="" style="width:40px;height:40px">
      </button>
      <input class="name-input" value="${escapeHtml(player.name)}" aria-label="Player ${index + 1} name" data-action="edit-name" data-id="${player.id}">
      <button class="remove-btn" data-action="remove-player" data-id="${player.id}" title="Remove player">×</button>
    </div>`).join("");
}

function renderGameSelection() {
  resetTimer();
  state.view = "selection";
  setBackground("selection");
  const games = [
    { id:"blind", name:"Blind Imposter", desc:"Secret words. Suspicious votes.", image:"goblin ikka.png" },
    { id:"who", name:"Who Am I?", desc:"Questions, guesses and forehead cards.", image:"joker.png" },
    { id:"charades", name:"Charades", desc:"Three-minute team acting battles.", image:"red dead gang.png" },
    { id:"hotcold", name:"Hot & Cold", desc:"One thinker. One secret. No database.", image:"smoking banana.png" }
  ];
  app.innerHTML = `
    <main class="screen wide">
      ${makeHeader("Choose a game")}
      <div class="eyebrow">The next bad decision</div>
      <h2>Pick your chaos</h2>
      <div class="game-grid">
        ${games.map(game => `
          <button class="game-card" data-action="choose-game" data-game="${game.id}" style="background-image:url('${imagePath(randomImage("selection"))}')">
            <h3>${game.name}</h3>
            <p>${game.desc}</p>
          </button>`).join("")}
      </div>
    </main>`;
  audio.playTrack("selection", 8);
}

const rules = {
  blind: [
    "Everyone receives a secret word.",
    "One random player receives a different imposter word.",
    "Discuss without revealing the words directly.",
    "Everyone secretly votes for the suspect.",
    "Unique highest vote catches the imposter."
  ],
  who: [
    "One player is assigned a hidden identity.",
    "Everyone else can see the identity.",
    "The active player asks yes or no questions.",
    "Host confirms whether the guess was correct.",
    "Every player gets a turn in each round."
  ],
  charades: [
    "Players are divided into two balanced teams.",
    "Each team receives three acting turns.",
    "The actor privately views one word.",
    "Teams alternate and act for three minutes.",
    "Host confirms whether the word was guessed."
  ],
  hotcold: [
    "A random player chooses a secret word.",
    "They answer yes or no questions verbally.",
    "The timer runs until it ends or the thinker stops.",
    "Select everyone who guessed correctly.",
    "Every player gets one thinking turn."
  ]
};

function gameTitle(id) {
  return { blind:"Blind Imposter", who:"Who Am I?", charades:"Charades", hotcold:"Hot & Cold" }[id];
}

function renderRules(id) {
  state.game = id;
  state.view = "rules";
  setBackground({ blind:"blind", who:"who", charades:"charades", hotcold:"hotcold" }[id]);
  app.innerHTML = `
    <main class="screen">
      ${makeHeader(gameTitle(id))}
      <div class="eyebrow">How to play</div>
      <h2>${gameTitle(id)}</h2>
      <div class="panel rules">
        ${rules[id].map(rule => `<div class="rule">${rule}</div>`).join("")}
      </div>
      <div class="action-bar"><button class="btn" data-action="rules-continue" data-game="${id}">Continue</button></div>
    </main>`;
  audio.sfx("interaction");
}

function renderConfig(id) {
  state.view = "config";
  setBackground({ blind:"blind", who:"who", charades:"charades", hotcold:"hotcold" }[id]);
  const categoryOptions = CATEGORY_MANIFEST.map(category =>
    `<button class="option category-option" data-action="select-category" data-file="${category.file}" data-name="${category.name}">${category.name}</button>`
  ).join("");
  let body = "";
  if (id === "blind") {
    body = `
      <div class="panel"><div class="panel-title"><h3>Rounds</h3></div>
        <div class="option-grid">
          <button class="option" data-action="select-rounds" data-value="3">3 Rounds</button>
          <button class="option" data-action="select-rounds" data-value="5">5 Rounds</button>
        </div>
      </div>
      <div class="panel"><div class="panel-title"><h3>Category</h3></div>
        <div class="category-grid"><button class="option category-option" data-action="select-category" data-file="random-mix" data-name="RANDOM MIX">RANDOM MIX</button>${categoryOptions}</div>
      </div>`;
  } else if (id === "who") {
    body = `
      <div class="panel"><div class="panel-title"><h3>Rounds</h3></div>
        <div class="option-grid">
          <button class="option" data-action="select-rounds" data-value="3">3 Rounds</button>
          <button class="option" data-action="select-rounds" data-value="5">5 Rounds</button>
        </div>
      </div>
      <div class="panel"><div class="panel-title"><h3>Category</h3></div>
        <div class="category-grid"><button class="option category-option" data-action="select-category" data-file="random-mix" data-name="RANDOM MIX">RANDOM MIX</button>${categoryOptions}</div>
      </div>`;
  } else if (id === "charades") {
    body = `
      <div class="panel"><div class="panel-title"><h3>Category</h3></div>
        <div class="category-grid"><button class="option category-option" data-action="select-category" data-file="random-mix" data-name="RANDOM MIX">RANDOM MIX</button>${categoryOptions}</div>
      </div>
      <div class="panel"><div class="panel-title"><h3>Team names</h3></div>
        <input class="text-input" id="team-a-name" value="TEAM CHAOS" aria-label="Team Chaos name">
        <div style="height:8px"></div>
        <input class="text-input" id="team-b-name" value="TEAM LEGENDS" aria-label="Team Legends name">
      </div>`;
  } else {
    body = `
      <div class="panel"><div class="panel-title"><h3>Game duration</h3></div>
        <div class="option-grid">
          <button class="option" data-action="select-duration" data-value="360">6 Minutes</button>
          <button class="option" data-action="select-duration" data-value="600">10 Minutes</button>
        </div>
      </div>`;
  }
  app.innerHTML = `
    <main class="screen">
      ${makeHeader(gameTitle(id))}
      <div class="eyebrow">Game setup</div><h2>${gameTitle(id)}</h2>
      ${body}
      <div class="action-bar"><button class="btn" data-action="start-game" data-game="${id}">Start Game</button></div>
    </main>`;
  state.pendingConfig = { rounds: 3, duration: 360, category: null };
}

async function loadCategory(category) {
  if (category === "random-mix") {
    const all = [];
    for (const item of CATEGORY_MANIFEST) {
      const entries = await fetchCategory(item.file);
      if (entries.length) all.push(...entries.map(word => ({ word, category: item.name })));
    }
    return all;
  }
  const item = CATEGORY_MANIFEST.find(entry => entry.file === category);
  if (!item) return [];
  const entries = await fetchCategory(category);
  return entries.map(word => ({ word, category: item.name }));
}

async function fetchCategory(file) {
  try {
    const response = await fetch(file);
    if (!response.ok) throw new Error("Unavailable");
    const data = await response.json();
    const strings = [];
    const visit = value => {
      if (typeof value === "string") {
        const trimmed = value.trim();
        if (trimmed) strings.push(trimmed);
      } else if (Array.isArray(value)) {
        value.forEach(visit);
      } else if (value && typeof value === "object") {
        for (const key of ["entries", "words", "items", "data"]) {
          if (Object.prototype.hasOwnProperty.call(value, key)) visit(value[key]);
        }
      }
    };
    visit(data);
    return [...new Set(strings)];
  } catch (_) {
    return [];
  }
}

function categoryRandomItem(entries) {
  if (!entries.length) return null;
  const categories = [...new Set(entries.map(item => item.category).filter(Boolean))];
  let pool = entries;
  if (categories.length > 1) {
    const category = randomItem(categories);
    pool = entries.filter(item => item.category === category);
  }
  const candidates = pool.filter(item => !usedWords.has(item.word));
  const available = candidates.length ? candidates : pool;
  return randomItem(available);
}

function resetPlayerScores() {
  state.players.forEach(player => { player.score = 0; });
  usedWords.clear();
  state.scoreChanges = {};
}

function updateScore(id, points) {
  const player = state.players.find(item => item.id === id);
  if (!player) return;
  player.score += points;
  state.scoreChanges[id] = (state.scoreChanges[id] || 0) + points;
}

function scoreRows() {
  return [...state.players].sort((a,b) => b.score-a.score).map(player => `
    <div class="score-row">
      <img class="avatar" src="${imagePath(player.avatar)}" alt="">
      <span class="score-name">${escapeHtml(player.name)}</span>
      <span class="score-value ${state.scoreChanges[player.id] ? "point-pop" : ""}">${player.score}</span>
    </div>`).join("");
}

async function startBlind() {
  const config = state.pendingConfig;
  if (state.players.length < 3) {
    toast("Blind Imposter needs at least 3 players");
    return;
  }
  if (!config.category) {
    toast("Choose a category");
    return;
  }
  resetPlayerScores();
  state.activeGame = {
    id:"blind", rounds:config.rounds, round:1, categoryName:config.categoryName,
    categoryFile:config.category, entries:await loadCategory(config.category),
    lastImposter:null, phase:"word", imposter:null, pair:null,
    distributionIndex:0, revealed:false, hidden:false, votes:{}, voterIndex:0
  };
  if (!state.activeGame.entries.length) {
    toast("That category is unavailable");
    return;
  }
  prepareBlindRound();
}

function prepareBlindRound() {
  const game = state.activeGame;
  let available = state.players.map(p => p.id).filter(id => id !== game.lastImposter);
  if (!available.length) available = state.players.map(p => p.id);
  game.imposter = randomItem(available);
  game.lastImposter = game.imposter;

  let common = categoryRandomItem(game.entries);
  let alternate = categoryRandomItem(game.entries);
  let attempts = 0;
  while ((!alternate || alternate.word === common.word) && attempts < 20) {
    alternate = categoryRandomItem(game.entries);
    attempts++;
  }
  if (!alternate || alternate.word === common.word) {
    alternate = game.entries.find(item => item.word !== common.word) || { word:"THE DIFFERENT ONE", category:common.category };
  }
  usedWords.add(common.word);
  usedWords.add(alternate.word);
  game.pair = { common:common.word, alternate:alternate.word };
  game.distributionIndex = 0;
  game.revealed = false;
  game.hidden = true;
  game.phase = "word";
  game.votes = {};
  game.voterIndex = 0;
  renderBlindWord();
}

function blindProgress() {
  const game = state.activeGame;
  return (game.round - 1) / game.rounds * 100;
}

function renderBlindWord() {
  resetTimer();
  const game = state.activeGame;
  const player = state.players[game.distributionIndex];
  setBackground("blind");
  app.innerHTML = `
    <main class="screen">
      ${makeHeader(`Round ${game.round}/${game.rounds}`)}
      <div class="progress"><div style="width:${blindProgress() + (game.distributionIndex / state.players.length) * (100 / game.rounds)}%"></div></div>
      ${game.revealed ? `
        <div class="eyebrow">Private card</div>
        <h2>${escapeHtml(player.name)}</h2>
        <div class="secret-card">
          <div class="secret-card-inner">
            <div class="tag">${escapeHtml(game.categoryName || "Secret word")}</div>
            <div class="secret-word">${escapeHtml(player.id === game.imposter ? game.pair.alternate : game.pair.common)}</div>
          </div>
        </div>
        <div class="action-bar">
          <button class="btn secondary" data-action="blind-hide">Hide Word</button>
        </div>
      ` : `
        <div class="center">
          <div class="eyebrow">Pass the phone</div>
          <img class="turn-avatar" src="${imagePath(player.avatar)}" alt="">
          <h2>${escapeHtml(player.name)}</h2>
          <p class="muted">Only ${escapeHtml(player.name)} should see the next card.</p>
          <button class="btn" data-action="blind-ready">I'm Ready</button>
        </div>
      `}`;
  if (game.hidden && game.revealed) game.hidden = false;
}

function renderBlindDiscussion() {
  const game = state.activeGame;
  state.view = "blind-discussion";
  setBackground("blind");
  app.innerHTML = `
    <main class="screen">
      ${makeHeader(`Round ${game.round}/${game.rounds}`)}
      <div class="progress"><div style="width:${((game.round - .25) / game.rounds) * 100}%"></div></div>
      <div class="eyebrow">Discuss</div>
      <h2>Talk it out</h2>
      <div class="panel center">
        <p class="muted">Ask indirect questions. Do not say the secret word.</p>
        <span class="tag">${escapeHtml(game.categoryName || "Secret category")}</span>
        <div class="avatar-strip">${state.players.map(p => `<img class="avatar" src="${imagePath(p.avatar)}" alt="${escapeHtml(p.name)}">`).join("")}</div>
      </div>
      <div class="action-bar"><button class="btn" data-action="blind-vote-start">Start Voting</button></div>
    </main>`;
  audio.sfx("interaction");
}

function renderBlindVote() {
  const game = state.activeGame;
  const voter = state.players[game.voterIndex];
  setBackground("blind");
  app.innerHTML = `
    <main class="screen">
      ${makeHeader(`Vote ${game.voterIndex + 1}/${state.players.length}`)}
      <div class="eyebrow">Pass the phone</div>
      <div class="center">
        <img class="turn-avatar" src="${imagePath(voter.avatar)}" alt="">
        <h2>${escapeHtml(voter.name)} to vote</h2>
      </div>
      <div class="candidate-grid">
        ${state.players.filter(p => p.id !== voter.id).map(p => `
          <button class="candidate" data-action="blind-vote" data-voter="${voter.id}" data-suspect="${p.id}">
            <img class="avatar" src="${imagePath(p.avatar)}" alt="">
            <span>${escapeHtml(p.name)}</span>
          </button>`).join("")}
      </div>
    </main>`;
}

function renderBlindResults() {
  const game = state.activeGame;
  const imposter = state.players.find(p => p.id === game.imposter);
  const counts = {};
  Object.values(game.votes).forEach(id => { counts[id] = (counts[id] || 0) + 1; });
  const highest = Math.max(...Object.values(counts), 0);
  const suspects = Object.keys(counts).filter(id => counts[id] === highest);
  const caught = suspects.length === 1 && suspects[0] === imposter.id;

  state.scoreChanges = {};
  if (caught) {
    Object.entries(game.votes).forEach(([voterId, suspectId]) => {
      if (suspectId === imposter.id) updateScore(voterId, 2);
    });
  } else {
    updateScore(imposter.id, 3);
  }

  app.innerHTML = `
    <main class="screen">
      ${makeHeader(`Round ${game.round}/${game.rounds}`)}
      <div class="winner" style="background-image:url('${imagePath(randomImage(caught ? "blind" : "who"))}')">
        <div>
          <div class="eyebrow">${caught ? "Investigation complete" : "Blending successful"}</div>
          <h2>${caught ? "IMPOSTER CAUGHT!" : "IMPOSTER SURVIVED!"}</h2>
          <p>${escapeHtml(imposter.name)} was the imposter</p>
        </div>
      </div>
      <div class="panel">
        <div class="panel-title"><h3>The words</h3></div>
        <p><strong>Common:</strong> ${escapeHtml(game.pair.common)}</p>
        <p><strong>Imposter:</strong> ${escapeHtml(game.pair.alternate)}</p>
      </div>
      <div class="panel"><div class="panel-title"><h3>Scores</h3></div><div class="scoreboard">${scoreRows()}</div></div>
      <div class="action-bar">
        <button class="btn" data-action="${game.round >= game.rounds ? "final-results" : "blind-next"}">${game.round >= game.rounds ? "View Final Results" : "Next Round"}</button>
      </div>
    </main>`;
  audio.playTrack(caught ? "victory" : "suspense", caught ? 12 : 8);
}

async function startWho() {
  const config = state.pendingConfig;
  if (state.players.length < 2) {
    toast("Who Am I? needs at least 2 players");
    return;
  }
  if (!config.category) {
    toast("Choose a category");
    return;
  }
  resetPlayerScores();
  state.activeGame = {
    id:"who", rounds:config.rounds, round:1, entries:await loadCategory(config.category),
    categoryName:config.categoryName, playerIndex:0, identity:null, ready:false
  };
  if (!state.activeGame.entries.length) {
    toast("That category is unavailable");
    return;
  }
  renderWhoTurn();
}

function getFreshIdentity(entries) {
  const item = categoryRandomItem(entries);
  if (item) usedWords.add(item.word);
  return item;
}

function renderWhoTurn() {
  resetTimer();
  const game = state.activeGame;
  const player = state.players[game.playerIndex];
  setBackground("who");
  app.innerHTML = `
    <main class="screen">
      ${makeHeader(`Round ${game.round}/${game.rounds} · Turn ${game.playerIndex + 1}/${state.players.length}`)}
      <div class="progress"><div style="width:${((game.round - 1) / game.rounds + (game.playerIndex / state.players.length) / game.rounds) * 100}%"></div></div>
      ${game.ready ? `
        <div class="eyebrow">Don't let the active player see the screen!</div>
        <div class="secret-card" style="background-image:url('${imagePath(randomImage("who"))}')">
          <div class="secret-card-inner upside-down">
            <div class="tag">${escapeHtml(game.categoryName || "Identity")}</div>
            <div class="secret-word">${escapeHtml(game.identity.word)}</div>
          </div>
        </div>
        <p class="muted center">Hold the phone away: everyone except ${escapeHtml(player.name)} can read this card.</p>
        <div class="btn-group two">
          <button class="btn success" data-action="who-result" data-result="correct">Guessed Correctly</button>
          <button class="btn danger" data-action="who-result" data-result="skip">Skip / Couldn't Guess</button>
        </div>
      ` : `
        <div class="center">
          <div class="eyebrow">Pass the phone</div>
          <img class="turn-avatar" src="${imagePath(player.avatar)}" alt="">
          <h2>${escapeHtml(player.name)}</h2>
          <p class="muted">You will ask yes or no questions. Everyone else can see the identity.</p>
          <button class="btn" data-action="who-ready">I'm Ready</button>
        </div>
      `}`;
}

function nextWhoTurn() {
  const game = state.activeGame;
  game.playerIndex++;
  game.ready = false;
  if (game.playerIndex >= state.players.length) {
    game.playerIndex = 0;
    game.round++;
    if (game.round > game.rounds) {
      renderFinalResults("who");
      return;
    }
  }
  renderWhoTurn();
}

async function startCharades() {
  if (state.players.length < 2) {
    toast("Charades needs at least 2 players");
    return;
  }
  if (!state.pendingConfig.category) {
    toast("Choose a category");
    return;
  }
  resetPlayerScores();
  const teamPlayers = shuffle(state.players);
  const split = Math.ceil(teamPlayers.length / 2);
  const teamAName = document.getElementById("team-a-name")?.value.trim() || "TEAM CHAOS";
  const teamBName = document.getElementById("team-b-name")?.value.trim() || "TEAM LEGENDS";
  state.activeGame = {
    id:"charades", entries:await loadCategory(state.pendingConfig.category),
    categoryName:state.pendingConfig.categoryName,
    teams:[
      { name:teamAName.toUpperCase(), members:teamPlayers.slice(0, split), score:0, actorIndex:0 },
      { name:teamBName.toUpperCase(), members:teamPlayers.slice(split), score:0, actorIndex:0 }
    ],
    turn:0, ready:false, wordVisible:false, word:null,
    seconds:180, deadline:null
  };
  if (!state.activeGame.entries.length) {
    toast("That category is unavailable");
    return;
  }
  renderCharadesTurn();
}

function renderCharadesTurn() {
  resetTimer();
  const game = state.activeGame;
  if (game.turn >= 6) {
    renderFinalResults("charades");
    return;
  }
  const teamIndex = game.turn % 2;
  const team = game.teams[teamIndex];
  const actor = team.members[team.actorIndex % team.members.length];
  game.actorId = actor.id;
  setBackground("charades");
  if (!game.ready) {
    app.innerHTML = `
      <main class="screen">
        ${makeHeader(`Turn ${game.turn + 1}/6 · ${team.name}`)}
        <div class="eyebrow">Pass the phone</div>
        <div class="center">
          <img class="turn-avatar" src="${imagePath(actor.avatar)}" alt="">
          <h2>${escapeHtml(actor.name)} is acting</h2>
          <p class="muted">${escapeHtml(team.name)} is up. Teammates stay close.</p>
          <button class="btn" data-action="charades-ready">I'm Ready</button>
        </div>
      </main>`;
  } else {
    const item = game.word || getFreshIdentity(game.entries);
    game.word = item;
    app.innerHTML = `
      <main class="screen">
        ${makeHeader(`${team.name} · Turn ${game.turn + 1}/6`)}
        <div class="timer ${game.seconds <= 20 ? "warning" : ""}" id="charades-timer">${formatTime(game.seconds)}</div>
        ${game.wordVisible ? `
          <div class="secret-card">
            <div class="secret-card-inner">
              <div class="tag">${escapeHtml(game.categoryName || "Charades")}</div>
              <div class="secret-word">${escapeHtml(item.word)}</div>
            </div>
          </div>
          <div class="action-bar">
            <button class="btn secondary" data-action="charades-hide">Hide Word</button>
          </div>
        ` : `
          <div class="secret-card">
            <div class="secret-card-inner"><div class="secret-word">HIDDEN</div></div>
          </div>
          <div class="action-bar">
            ${game.seconds > 0 ? `<button class="btn" data-action="charades-show">Show Word</button>` : ""}
            ${game.seconds === 0 ? `<button class="btn" data-action="charades-timeup">Confirm Result</button>` : ""}
          </div>
        `}
        ${game.seconds > 0 ? `<div class="action-bar"><button class="btn danger" data-action="charades-result">Confirm Guess Result</button></div>` : ""}
      </main>`;
  }
}

function startCharadesTimer() {
  const game = state.activeGame;
  if (state.timer) clearInterval(state.timer);
  game.deadline = Date.now() + game.seconds * 1000;
  state.timer = setInterval(() => {
    const remaining = Math.max(0, Math.ceil((game.deadline - Date.now()) / 1000));
    game.seconds = remaining;
    const timerEl = document.getElementById("charades-timer");
    if (timerEl) {
      timerEl.textContent = formatTime(remaining);
      timerEl.classList.toggle("warning", remaining <= 20);
    }
    if (remaining === 0) {
      clearInterval(state.timer);
      state.timer = null;
      game.wordVisible = false;
      renderCharadesTurn();
      audio.sfx("reveal");
    }
  }, 250);
  audio.sfx("interaction");
}

function formatTime(seconds) {
  const minutes = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(minutes).padStart(2,"0")}:${String(secs).padStart(2,"0")}`;
}

function renderCharadesResult() {
  const game = state.activeGame;
  resetTimer();
  game.wordVisible = false;
  const teamIndex = game.turn % 2;
  const team = game.teams[teamIndex];
  app.innerHTML = `
    <main class="screen">
      ${makeHeader(`Turn ${game.turn + 1}/6`)}
      <div class="eyebrow">${escapeHtml(team.name)}</div>
      <h2>Was the word guessed?</h2>
      <div class="secret-card"><div class="secret-card-inner"><div class="secret-word">${escapeHtml(game.word.word)}</div></div></div>
      <div class="btn-group two">
        <button class="btn success" data-action="charades-confirm" data-result="correct">Guessed Correctly</button>
        <button class="btn danger" data-action="charades-confirm" data-result="missed">Not Guessed</button>
      </div>
      <div class="action-bar"><button class="btn secondary" data-action="charades-confirm" data-result="skipped">Skipped</button></div>
    </main>`;
}

function startHotCold() {
  const config = state.pendingConfig;
  if (state.players.length < 2) {
    toast("Hot & Cold needs at least 2 players");
    return;
  }
  resetPlayerScores();
  state.activeGame = {
    id:"hotcold", duration:config.duration, seconds:config.duration,
    order:shuffle(state.players.map(p => p.id)), thinkerIndex:0,
    secret:"", phase:"pass", selected:[], deadline:null
  };
  renderHotColdPass();
}

function hotColdThinker() {
  const game = state.activeGame;
  return state.players.find(p => p.id === game.order[game.thinkerIndex]);
}

function renderHotColdPass() {
  resetTimer();
  const game = state.activeGame;
  const thinker = hotColdThinker();
  setBackground("hotcold");
  app.innerHTML = `
    <main class="screen">
      ${makeHeader(`Thinking turn ${game.thinkerIndex + 1}/${state.players.length}`)}
      <div class="progress"><div style="width:${game.thinkerIndex / state.players.length * 100}%"></div></div>
      <div class="center">
        <div class="eyebrow">Pass the phone</div>
        <img class="turn-avatar" src="${imagePath(thinker.avatar)}" alt="">
        <h2>${escapeHtml(thinker.name)}</h2>
        <p class="muted">Only ${escapeHtml(thinker.name)} should enter the secret word.</p>
        <button class="btn" data-action="hot-pass-ready">I'm Ready</button>
      </div>
    </main>`;
}

function renderHotColdInput() {
  const game = state.activeGame;
  const thinker = hotColdThinker();
  app.innerHTML = `
    <main class="screen">
      ${makeHeader(`Thinking turn ${game.thinkerIndex + 1}/${state.players.length}`)}
      <div class="eyebrow">Private word</div>
      <h2>Choose a secret</h2>
      <div class="panel">
        <p class="muted">Choose any legitimate word, person, place, object or concept. Do not use the category database.</p>
        <input class="text-input" id="hot-secret" type="password" autocomplete="off" placeholder="Enter the secret word" aria-label="Secret word">
      </div>
      <div class="action-bar">
        <button class="btn secondary" data-action="hot-toggle-secret">Show / Hide Entry</button>
        <button class="btn" data-action="hot-confirm-secret">Start Question Phase</button>
      </div>
    </main>`;
}

function renderHotColdQuestion() {
  const game = state.activeGame;
  const thinker = hotColdThinker();
  setBackground("hotcold");
  app.innerHTML = `
    <main class="screen">
      ${makeHeader(`Thinking turn ${game.thinkerIndex + 1}/${state.players.length}`)}
      <div class="eyebrow">${escapeHtml(thinker.name)} is the thinker</div>
      <div class="timer ${game.seconds <= 60 ? "warning" : ""}" id="hot-timer">${formatTime(game.seconds)}</div>
      <div class="panel center">
        <h3>Ask YES / NO questions</h3>
        <p class="muted">The thinker answers verbally. The secret stays private.</p>
      </div>
      <div class="action-bar">
        <button class="btn" data-action="hot-end-turn">End Turn & Reveal Answer</button>
      </div>
    </main>`;
  startHotColdTimer();
}

function startHotColdTimer() {
  const game = state.activeGame;
  if (state.timer) clearInterval(state.timer);
  game.deadline = Date.now() + game.seconds * 1000;
  state.timer = setInterval(() => {
    const remaining = Math.max(0, Math.ceil((game.deadline - Date.now()) / 1000));
    game.seconds = remaining;
    const el = document.getElementById("hot-timer");
    if (el) {
      el.textContent = formatTime(remaining);
      el.classList.toggle("warning", remaining <= 60);
    }
    if (remaining === 0) {
      clearInterval(state.timer);
      state.timer = null;
      renderHotColdReveal();
      audio.sfx("reveal");
    }
  }, 250);
}

function renderHotColdReveal() {
  resetTimer();
  const game = state.activeGame;
  const thinker = hotColdThinker();
  const candidates = state.players.filter(p => p.id !== thinker.id);
  game.selected = [];
  app.innerHTML = `
    <main class="screen">
      ${makeHeader(`Thinking turn ${game.thinkerIndex + 1}/${state.players.length}`)}
      <div class="eyebrow">Answer revealed</div>
      <div class="winner" style="background-image:url('${imagePath(randomImage("hotcold"))}')">
        <div><p class="muted">The secret word was</p><h2>${escapeHtml(game.secret)}</h2></div>
      </div>
      <div class="panel">
        <div class="panel-title"><h3>Who guessed correctly?</h3><button class="icon-btn" data-action="hot-clear" title="Clear">×</button></div>
        <div class="candidate-grid" id="hot-candidates">
          ${candidates.map(p => `
            <button class="candidate" data-action="hot-select" data-id="${p.id}">
              <img class="avatar" src="${imagePath(p.avatar)}" alt="">
              <span>${escapeHtml(p.name)}</span>
            </button>`).join("")}
        </div>
      </div>
      <div class="action-bar">
        <button class="btn secondary" data-action="hot-nobody">Nobody guessed it</button>
        <button class="btn" data-action="hot-confirm-results">Confirm Results</button>
      </div>
    </main>`;
  audio.sfx("reveal");
}

function confirmHotColdResults() {
  const game = state.activeGame;
  if (game.confirmed) return;
  game.confirmed = true;
  const thinker = hotColdThinker();
  state.scoreChanges = {};
  if (game.selected.length) {
    game.selected.forEach(id => updateScore(id, 2));
    updateScore(thinker.id, 1);
    audio.sfx("correct");
  } else {
    audio.sfx("miss");
  }
  app.innerHTML = `
    <main class="screen">
      ${makeHeader(`Turn ${game.thinkerIndex + 1}/${state.players.length}`)}
      <div class="eyebrow">Turn result</div>
      <h2>${game.selected.length ? "Guesses confirmed" : "Nobody guessed it"}</h2>
      <div class="panel"><div class="scoreboard">${scoreRows()}</div></div>
      <div class="action-bar"><button class="btn" data-action="hot-next">Next Thinking Turn</button></div>
    </main>`;
  audio.playTrack("victory", 12);
}

function nextHotColdTurn() {
  const game = state.activeGame;
  game.thinkerIndex++;
  game.confirmed = false;
  game.selected = [];
  game.secret = "";
  game.seconds = game.duration;
  if (game.thinkerIndex >= state.players.length) {
    renderFinalResults("hotcold");
  } else {
    renderHotColdPass();
  }
}

function renderFinalResults(gameId) {
  resetTimer();
  const game = state.activeGame;
  setBackground("winner");
  if (gameId === "charades") {
    const sorted = [...game.teams].sort((a,b) => b.score-a.score);
    const winners = sorted.filter(team => team.score === sorted[0].score);
    const title = winners.length > 1 ? "DRAW!" : `${winners[0].name} WIN!`;
    app.innerHTML = `
      <main class="screen">
        ${makeHeader("Final results")}
        <div class="winner" style="background-image:url('${imagePath(randomImage("winner"))}')">
          <div><div class="eyebrow">Team final</div><h2>${escapeHtml(title)}</h2></div>
        </div>
        <div class="panel">
          <div class="scoreboard">
            ${game.teams.map(team => `
              <div class="score-row"><span class="avatar"></span><span class="score-name">${escapeHtml(team.name)}</span><span class="score-value">${team.score}</span></div>`).join("")}
          </div>
        </div>
        ${celebrationMarkup(winners.length > 1 ? "general" : "dramatic")}
        ${finalActions()}
      </main>`;
  } else {
    const sorted = [...state.players].sort((a,b) => b.score-a.score);
    const high = sorted[0]?.score ?? 0;
    const winners = sorted.filter(p => p.score === high);
    const title = winners.length > 1 ? `JOINT WINNERS: ${winners.map(p => p.name).join(" + ")}` : `${winners[0]?.name || "Winner"} WINS!`;
    app.innerHTML = `
      <main class="screen">
        ${makeHeader("Final leaderboard")}
        <div class="winner" style="background-image:url('${imagePath(randomImage("winner"))}')">
          <div><div class="eyebrow">Arcade champion</div><h2>${escapeHtml(title)}</h2></div>
        </div>
        <div class="panel"><div class="panel-title"><h3>Leaderboard</h3></div><div class="scoreboard">${scoreRows()}</div></div>
        ${celebrationMarkup(winners.length > 1 ? "general" : "dramatic")}
        ${finalActions()}
      </main>`;
  }
  setupCelebration();
}

function finalActions() {
  return `<div class="action-bar">
    <button class="btn" data-action="play-again">Play Again</button>
    <button class="btn secondary" data-action="home">Return to Home</button>
  </div>`;
}

function randomCelebrationVideo(typeHint) {
  if (!VIDEO_MANIFEST.length) return null;
  let pool = VIDEO_MANIFEST;
  if (typeHint) {
    const category = VIDEO_MANIFEST.filter(video => video.type === typeHint);
    if (category.length) pool = category;
  }
  const poolFiles = new Set(pool.map(video => video.file));
  state.videoBag = state.videoBag.filter(video => poolFiles.has(video.file));
  if (!state.videoBag.length) state.videoBag = shuffle(pool);
  let video = state.videoBag.pop();
  if (pool.length > 1 && video.file === state.lastVideo) {
    state.videoBag.push(video);
    video = state.videoBag.pop();
  }
  state.lastVideo = video.file;
  state.celebrationVideo = video;
  return video;
}

function celebrationMarkup(typeHint) {
  if (!VIDEO_MANIFEST.length) return "";
  const video = randomCelebrationVideo(typeHint);
  if (!video) return "";
  return `
    <section class="celebration-panel" id="celebration-panel" aria-label="Game celebration">
      <div class="celebration-loading" id="celebration-loading">Loading celebration...</div>
      <video id="celebration-video" class="celebration-video" preload="none" playsinline
        poster="" data-file="${escapeHtml(video.file)}" aria-label="${escapeHtml(video.name)}" hidden></video>
      <div class="celebration-controls" id="celebration-controls" hidden>
        <button class="icon-btn" data-action="celebration-play">Play</button>
        <button class="icon-btn" data-action="celebration-replay">Replay</button>
        <button class="icon-btn" data-action="celebration-mute">${audio.muted ? "Unmute" : "Mute"}</button>
        <button class="icon-btn" data-action="celebration-close">Skip</button>
      </div>
      <input id="celebration-volume" class="celebration-volume" type="range" min="0" max="1"
        step="0.05" value="${audio.volume}" aria-label="Celebration volume" data-action="celebration-volume" hidden>
    </section>`;
}

function setupCelebration() {
  if (!state.celebrationVideo) return;
  const video = document.getElementById("celebration-video");
  const loading = document.getElementById("celebration-loading");
  const controls = document.getElementById("celebration-controls");
  const volume = document.getElementById("celebration-volume");
  if (!video) return;

  audio.stop();
  audio.stopEffect();
  video.muted = audio.muted;
  video.volume = audio.volume;
  video.src = state.celebrationVideo.file;
  video.load();

  video.addEventListener("canplay", () => {
    if (loading) loading.hidden = true;
    video.hidden = false;
    if (controls) controls.hidden = false;
    if (volume) volume.hidden = false;
  }, { once:true });
  video.addEventListener("error", () => {
    if (loading) loading.textContent = "Celebration video unavailable";
    video.hidden = true;
    if (controls) controls.hidden = true;
    if (volume) volume.hidden = true;
  }, { once:true });
  video.addEventListener("ended", () => {
    if (state.celebrationVideo?.hasAudio === false) {
      audio.playTrack("victory", 8);
    } else if (audio.musicEnabled && !audio.muted) {
      audio.playTrack("menu", 8);
    }
  }, { once:true });

  const playRequest = video.play();
  if (playRequest && typeof playRequest.catch === "function") {
    playRequest.catch(() => {
      video.muted = true;
    });
  }

  if (!state.celebrationVideo.hasAudio) {
    audio.playTrack("victory", state.celebrationVideo.duration || 8);
  }
}

function cleanupCelebration(restoreAudio = true) {
  const video = document.getElementById("celebration-video");
  if (video) {
    video.pause();
    video.removeAttribute("src");
    video.load();
  }
  state.celebrationVideo = null;
  if (restoreAudio && audio.musicEnabled && !audio.muted) {
    audio.playTrack("menu", 8);
  }
}

document.addEventListener("click", async event => {
  const target = event.target.closest("[data-action]");
  if (!target) return;
  const action = target.dataset.action;
  if (!audio.started) audio.playTrack("menu", 8);

  if (action === "toggle-mute") {
    audio.setMuted(!audio.muted);
    if (!audio.muted && state.view !== "home") audio.playTrack("menu", 8);
    const existingPlayerList = document.getElementById("player-list");
    if (existingPlayerList) {
      existingPlayerList.innerHTML = playerRows();
    } else {
      renderCurrentView();
    }
  } else if (action === "toggle-sfx") {
    audio.setSfxEnabled(!audio.sfxEnabled);
    target.textContent = audio.sfxEnabled ? "♫" : "×";
  } else if (action === "celebration-play") {
    const video = document.getElementById("celebration-video");
    if (video) video.play().catch(() => {});
  } else if (action === "celebration-replay") {
    const video = document.getElementById("celebration-video");
    if (video) {
      video.currentTime = 0;
      video.play().catch(() => {});
    }
  } else if (action === "celebration-mute") {
    const video = document.getElementById("celebration-video");
    audio.setMuted(!audio.muted);
    if (video) video.muted = audio.muted;
    target.textContent = audio.muted ? "Unmute" : "Mute";
  } else if (action === "celebration-volume") {
    const video = document.getElementById("celebration-video");
  } else if (action === "celebration-close") {
    cleanupCelebration(true);
  } else if (action === "add-player") {
    addPlayer(`Player ${state.players.length + 1}`, state.players.length % ASSETS.images.length);
    document.getElementById("player-list").innerHTML = playerRows();
  } else if (action === "remove-player") {
    if (state.players.length <= 1) {
      toast("Keep at least one player");
      return;
    }
    state.players = state.players.filter(player => player.id !== target.dataset.id);
    document.getElementById("player-list").innerHTML = playerRows();
  } else if (action === "cycle-avatar") {
    const player = state.players.find(item => item.id === target.dataset.id);
    if (player) {
      player.avatar = randomImage("avatars");
      document.getElementById("player-list").innerHTML = playerRows();
    }
  } else if (action === "continue-home") {
    if (state.players.some(player => !player.name.trim())) {
      toast("Every player needs a name");
      return;
    }
    const uniqueNames = new Set(state.players.map(player => player.name.trim().toLowerCase()));
    if (uniqueNames.size !== state.players.length) {
      toast("Player names must be different");
      return;
    }
    if (state.players.length < 2) {
      toast("Add at least 2 players");
      return;
    }
    renderGameSelection();
  } else if (action === "back") {
    if (state.activeGame) {
      if (!confirm("Leave this active game? Progress and scores will be cleared.")) return;
      state.activeGame = null;
      resetTimer();
      audio.stop();
      cleanupCelebration(false);
      renderGameSelection();
    } else if (state.view === "rules" || state.view === "config") {
      renderGameSelection();
    } else {
      renderHome();
    }
  } else if (action === "choose-game") {
    renderRules(target.dataset.game);
  } else if (action === "rules-continue") {
    renderConfig(target.dataset.game);
  } else if (action === "select-rounds") {
    state.pendingConfig.rounds = Number(target.dataset.value);
    target.parentElement.querySelectorAll(".option").forEach(option => option.classList.remove("selected"));
    target.classList.add("selected");
  } else if (action === "select-duration") {
    state.pendingConfig.duration = Number(target.dataset.value);
    target.parentElement.querySelectorAll(".option").forEach(option => option.classList.remove("selected"));
    target.classList.add("selected");
  } else if (action === "select-category") {
    state.pendingConfig.category = target.dataset.file;
    state.pendingConfig.categoryName = target.dataset.name;
    const grid = target.closest(".category-grid");
    grid?.querySelectorAll(".option").forEach(option => option.classList.remove("selected"));
    target.classList.add("selected");
  } else if (action === "start-game") {
    const id = target.dataset.game;
    if (id === "blind") await startBlind();
    if (id === "who") await startWho();
    if (id === "charades") await startCharades();
    if (id === "hotcold") startHotCold();
  } else if (action === "blind-ready") {
    const game = state.activeGame;
    game.revealed = true;
    game.hidden = false;
    renderBlindWord();
    audio.sfx("reveal");
  } else if (action === "blind-hide") {
    const game = state.activeGame;
    game.revealed = false;
    game.hidden = true;
    audio.sfx("interaction");
    const player = state.players[game.distributionIndex];
    app.innerHTML = `
      <main class="screen">
        ${makeHeader(`Round ${game.round}/${game.rounds}`)}
        <div class="center">
          <div class="eyebrow">Word hidden</div>
          <img class="turn-avatar" src="${imagePath(player.avatar)}" alt="">
          <h2>Pass to next player</h2>
          <p class="muted">The previous word is gone from the screen.</p>
          <button class="btn" data-action="blind-next-player">Pass to Next Player</button>
        </div>
      </main>`;
  } else if (action === "blind-next-player") {
    const game = state.activeGame;
    game.distributionIndex++;
    if (game.distributionIndex >= state.players.length) {
      renderBlindDiscussion();
    } else {
      game.revealed = false;
      game.hidden = true;
      renderBlindWord();
    }
  } else if (action === "blind-vote-start") {
    renderBlindVote();
  } else if (action === "blind-vote") {
    const game = state.activeGame;
    game.votes[target.dataset.voter] = target.dataset.suspect;
    game.voterIndex++;
    if (game.voterIndex >= state.players.length) {
      renderBlindResults();
      audio.sfx("reveal");
    } else {
      app.innerHTML = `
        <main class="screen">
          ${makeHeader("Vote submitted")}
          <div class="center">
            <div class="eyebrow">Selection hidden</div>
            <h2>Pass the phone</h2>
            <p class="muted">No vote counts are visible yet.</p>
            <button class="btn" data-action="blind-vote-next">Continue</button>
          </div>
        </main>`;
    }
  } else if (action === "blind-vote-next") {
    renderBlindVote();
  } else if (action === "blind-next") {
    const game = state.activeGame;
    game.round++;
    state.scoreChanges = {};
    prepareBlindRound();
  } else if (action === "who-ready") {
    const game = state.activeGame;
    game.identity = getFreshIdentity(game.entries);
    if (!game.identity) {
      toast("No usable identities");
      return;
    }
    game.ready = true;
    renderWhoTurn();
  } else if (action === "who-result") {
    const game = state.activeGame;
    const player = state.players[game.playerIndex];
    state.scoreChanges = {};
    if (target.dataset.result === "correct") {
      updateScore(player.id, 2);
      audio.sfx("correct");
    } else {
      audio.sfx("miss");
    }
    app.innerHTML = `
      <main class="screen">
        ${makeHeader(`Round ${game.round}/${game.rounds}`)}
        <div class="center">
          <div class="eyebrow">${target.dataset.result === "correct" ? "+2 Points" : "No points"}</div>
          <h2>${target.dataset.result === "correct" ? "Identity found!" : "Identity missed"}</h2>
          <p class="muted">The identity was ${escapeHtml(game.identity.word)}</p>
          <button class="btn" data-action="who-next">Next Turn</button>
        </div>
      </main>`;
  } else if (action === "who-next") {
    nextWhoTurn();
  } else if (action === "charades-ready") {
    const game = state.activeGame;
    game.ready = true;
    game.wordVisible = true;
    game.seconds = 180;
    game.word = getFreshIdentity(game.entries);
    renderCharadesTurn();
    startCharadesTimer();
  } else if (action === "charades-show") {
    state.activeGame.wordVisible = true;
    renderCharadesTurn();
  } else if (action === "charades-hide") {
    state.activeGame.wordVisible = false;
    renderCharadesTurn();
  } else if (action === "charades-result") {
    renderCharadesResult();
  } else if (action === "charades-timeup") {
    renderCharadesResult();
  } else if (action === "charades-confirm") {
    const game = state.activeGame;
    if (game.turnConfirmed) return;
    const teamIndex = game.turn % 2;
    const team = game.teams[teamIndex];
    if (target.dataset.result === "correct") {
      team.score++;
      audio.sfx("correct");
    } else if (target.dataset.result === "skipped") {
      audio.sfx("miss");
    } else {
      audio.sfx("miss");
    }
    game.turnConfirmed = true;
    team.actorIndex++;
    game.turn++;
    game.ready = false;
    game.wordVisible = false;
    game.word = null;
    game.turnConfirmed = false;
    resetTimer();
    if (game.turn >= 6) {
      renderFinalResults("charades");
    } else {
      app.innerHTML = `
        <main class="screen">
          ${makeHeader(`Turn ${game.turn + 1}/6`)}
          <div class="center">
            <div class="eyebrow">${target.dataset.result === "correct" ? `${team.name} +1` : "Turn complete"}</div>
            <h2>Pass to the next team</h2>
            <div class="avatar-strip">${team.members.map(p => `<img class="avatar" src="${imagePath(p.avatar)}" alt="">`).join("")}</div>
            <button class="btn" data-action="charades-next">Continue</button>
          </div>
        </main>`;
    }
  } else if (action === "charades-next") {
    renderCharadesTurn();
  } else if (action === "hot-pass-ready") {
    renderHotColdInput();
  } else if (action === "hot-toggle-secret") {
    const input = document.getElementById("hot-secret");
    input.type = input.type === "password" ? "text" : "password";
  } else if (action === "hot-confirm-secret") {
    const input = document.getElementById("hot-secret");
    const secret = input.value.trim();
    if (!secret) {
      toast("Enter a secret word");
      return;
    }
    state.activeGame.secret = secret;
    state.activeGame.seconds = state.activeGame.duration;
    state.activeGame.phase = "question";
    renderHotColdQuestion();
  } else if (action === "hot-end-turn") {
    renderHotColdReveal();
  } else if (action === "hot-select") {
    const game = state.activeGame;
    const id = target.dataset.id;
    if (game.selected.includes(id)) {
      game.selected = game.selected.filter(item => item !== id);
    } else {
      game.selected.push(id);
    }
    target.classList.toggle("selected");
  } else if (action === "hot-clear") {
    state.activeGame.selected = [];
    document.querySelectorAll("#hot-candidates .candidate").forEach(candidate => candidate.classList.remove("selected"));
  } else if (action === "hot-nobody") {
    state.activeGame.selected = [];
    document.querySelectorAll("#hot-candidates .candidate").forEach(candidate => candidate.classList.remove("selected"));
  } else if (action === "hot-confirm-results") {
    confirmHotColdResults();
  } else if (action === "hot-next") {
    nextHotColdTurn();
  } else if (action === "final-results") {
    renderFinalResults("blind");
  } else if (action === "play-again") {
    const id = state.activeGame?.id;
    state.activeGame = null;
    audio.stop();
    cleanupCelebration(false);
    if (id) renderRules(id);
  } else if (action === "home") {
    state.activeGame = null;
    resetTimer();
    audio.stop();
    cleanupCelebration(false);
    renderHome();
  }
});

document.addEventListener("input", event => {
  if (event.target.dataset.action === "edit-name") {
    const player = state.players.find(item => item.id === event.target.dataset.id);
    if (player) player.name = event.target.value;
  }
  if (event.target.dataset.action === "volume") {
    audio.setVolume(Number(event.target.value));
  }
  if (event.target.dataset.action === "celebration-volume") {
    const value = Number(event.target.value);
    audio.setVolume(value);
    const video = document.getElementById("celebration-video");
    if (video) video.volume = value;
  }
});

function renderCurrentView() {
  if (state.view === "home") renderHome();
  else if (state.view === "selection") renderGameSelection();
  else if (state.view === "rules" && state.game) renderRules(state.game);
  else if (state.view === "config" && state.game) renderConfig(state.game);
  else if (state.activeGame) {
    const id = state.activeGame.id;
    if (id === "blind") renderBlindDiscussion();
    if (id === "who") renderWhoTurn();
    if (id === "charades") renderCharadesTurn();
    if (id === "hotcold") renderHotColdPass();
  }
}

function enhanceRenderedImages() {
  document.querySelectorAll("img.avatar, img.turn-avatar").forEach(image => {
    if (!image.dataset.enhanced) {
      image.dataset.enhanced = "true";
      image.decoding = "async";
      image.loading = image.closest(".hero") ? "eager" : "lazy";
      image.width = image.classList.contains("turn-avatar") ? 112 : 44;
      image.height = image.width;
      const src = image.getAttribute("src") || "";
      const match = src.match(/images\/(?:[^/]+\/)?(.+?)(?:\.png)?$/);
      if (match) {
        const name = decodeURIComponent(match[1]).replace(/\.webp$/, "");
        const pngName = `${name}.png`;
        if (ASSETS.images.includes(pngName)) {
          const variants = imageVariants(pngName);
          image.srcset = `${variants.small} 480w, ${variants.large} 960w`;
          image.sizes = image.classList.contains("turn-avatar") ? "112px" : "44px";
          image.dataset.fallback = variants.fallback;
        }
      }
      image.addEventListener("error", () => {
        if (image.dataset.fallbackApplied) return;
        image.dataset.fallbackApplied = "true";
        if (image.dataset.fallback) image.src = image.dataset.fallback;
      }, { once:true });
    }
  });
}

new MutationObserver(() => enhanceRenderedImages()).observe(app, {
  childList: true,
  subtree: true
});
window.addEventListener("beforeunload", resetTimer);
enhanceRenderedImages();
renderHome();
