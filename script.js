
// ===================================
// YUDA JAPANESE - MAIN JAVASCRIPT
// ===================================

// NAVIGATION

const pages = document.querySelectorAll(".page");
const navButtons = document.querySelectorAll(".nav");
const pageTitle = {
  dashboard: "Dashboard",
  hiragana: "Hiragana",
  katakana: "Katakana",
  kanji: "Kanji",
  vocabulary: "Kosakata",
  materials: "Materi Belajar",
  quiz: "Kuis",
  ai: "YUDA AI"
};

function openPage(name) {
  pages.forEach(page => page.classList.remove("active"));

  const selected = document.getElementById(name);
  if (!selected) return;

  selected.classList.add("active");

  navButtons.forEach(button => {
    button.classList.toggle(
      "active",
      button.dataset.page === name
    );
  });

  document.querySelector(".header h3")?.textContent;
  document.title = "YUDA JAPANESE - " + pageTitle[name];

  document.querySelector(".header")?.setAttribute(
    "data-current-page", pageTitle[name]
  );

  document.getElementById("sidebar").classList.remove("show");

  window.scrollTo({ top: 0, behavior: "smooth" });
}

navButtons.forEach(button => {
  button.addEventListener("click", () => {
    openPage(button.dataset.page);
  });
});

document.querySelectorAll("[data-go]").forEach(button => {
  button.addEventListener("click", () => {
    openPage(button.dataset.go);
  });
});

// MOBILE MENU

document.getElementById("menuButton").addEventListener("click", () => {
  document.getElementById("sidebar").classList.toggle("show");
});

// RGB AUTOMATIC COLOR

let hue = 0;

setInterval(() => {
  hue = (hue + 1) % 360;
  document.documentElement.style.setProperty(
    "--rgb",
    `hsl(${hue}, 100%, 60%)`
  );
}, 60);

// JAPANESE ALPHABET

const hiragana = [
  ["あ","a"],["い","i"],["う","u"],["え","e"],["お","o"],
  ["か","ka"],["き","ki"],["く","ku"],["け","ke"],["こ","ko"],
  ["さ","sa"],["し","shi"],["す","su"],["せ","se"],["そ","so"],
  ["た","ta"],["ち","chi"],["つ","tsu"],["て","te"],["と","to"],
  ["な","na"],["に","ni"],["ぬ","nu"],["ね","ne"],["の","no"],
  ["は","ha"],["ひ","hi"],["ふ","fu"],["へ","he"],["ほ","ho"],
  ["ま","ma"],["み","mi"],["む","mu"],["め","me"],["も","mo"],
  ["や","ya"],["ゆ","yu"],["よ","yo"],
  ["ら","ra"],["り","ri"],["る","ru"],["れ","re"],["ろ","ro"],
  ["わ","wa"],["を","wo"],["ん","n"]
];

const katakana = [
  ["ア","a"],["イ","i"],["ウ","u"],["エ","e"],["オ","o"],
  ["カ","ka"],["キ","ki"],["ク","ku"],["ケ","ke"],["コ","ko"],
  ["サ","sa"],["シ","shi"],["ス","su"],["セ","se"],["ソ","so"],
  ["タ","ta"],["チ","chi"],["ツ","tsu"],["テ","te"],["ト","to"],
  ["ナ","na"],["ニ","ni"],["ヌ","nu"],["ネ","ne"],["ノ","no"],
  ["ハ","ha"],["ヒ","hi"],["フ","fu"],["ヘ","he"],["ホ","ho"],
  ["マ","ma"],["ミ","mi"],["ム","mu"],["メ","me"],["モ","mo"],
  ["ヤ","ya"],["ユ","yu"],["ヨ","yo"],
  ["ラ","ra"],["リ","ri"],["ル","ru"],["レ","re"],["ロ","ro"],
  ["ワ","wa"],["ヲ","wo"],["ン","n"]
];

function createAlphabet(data, elementId, title) {
  const container = document.getElementById(elementId);

  container.innerHTML = data.map(([letter, sound]) => `
    <div class="letter-card">
      <strong>${letter}</strong>
      <span>${sound}</span>
      <small>${title}</small>
    </div>
  `).join("");
}

createAlphabet(hiragana, "hiraganaGrid", "HIRAGANA");
createAlphabet(katakana, "katakanaGrid", "KATAKANA");

// KANJI

const kanjiData = [
  ["日","nichi / hi","Matahari / Hari"],
  ["月","getsu / tsuki","Bulan"],
  ["火","ka / hi","Api"],
  ["水","sui / mizu","Air"],
  ["木","moku / ki","Pohon"],
  ["金","kin / kane","Emas / Uang"],
  ["土","do / tsuchi","Tanah"],
  ["山","san / yama","Gunung"],
  ["川","sen / kawa","Sungai"],
  ["人","jin / hito","Orang"],
  ["大","dai / oo","Besar"],
  ["小","shou / chii","Kecil"]
];

document.getElementById("kanjiGrid").innerHTML =
  kanjiData.map(item => `
    <div class="feature-card">
      <div class="feature-icon">${item[0]}</div>
      <h3>${item[1]}</h3>
      <p>${item[2]}</p>
    </div>
  `).join("");

// VOCABULARY

const vocabulary = [
  ["こんにちは","Konnichiwa","Halo / Selamat siang"],
  ["ありがとう","Arigatou","Terima kasih"],
  ["さようなら","Sayounara","Selamat tinggal"],
  ["おはよう","Ohayou","Selamat pagi"],
  ["こんばんは","Konbanwa","Selamat malam"],
  ["はい","Hai","Ya"],
  ["いいえ","Iie","Tidak"],
  ["みず","Mizu","Air"],
  ["ねこ","Neko","Kucing"],
  ["いぬ","Inu","Anjing"],
  ["がっこう","Gakkou","Sekolah"],
  ["せんせい","Sensei","Guru"],
  ["ともだち","Tomodachi","Teman"],
  ["ほん","Hon","Buku"],
  ["たべもの","Tabemono","Makanan"],
  ["にほん","Nihon","Jepang"],
  ["わたし","Watashi","Saya"],
  ["すき","Suki","Suka"]
];

function showVocabulary(search = "") {
  const list = vocabulary.filter(item =>
    item.join(" ").toLowerCase().includes(search.toLowerCase())
  );

  document.getElementById("vocabList").innerHTML =
    list.map(item => `
      <div class="vocab-item">
        <div>
          <strong>${item[0]}</strong>
          <span>${item[1]}</span>
        </div>
        <span>${item[2]}</span>
      </div>
    `).join("");

  return list.length;
}

showVocabulary();

let vocabTimer;
let vocabRequest = 0;

async function askAIVocab(q) {
  const id = ++vocabRequest;
  const box = document.getElementById("vocabList");

  try {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        message: `Beri kosakata bahasa Jepang untuk "${q}". Format: 日本語 (romaji) - arti. Tambahkan 1 contoh kalimat singkat.`
      })
    });
    const data = await res.json();
    if (id !== vocabRequest) return;
    if (!res.ok) throw new Error(data.error || "Koneksi AI gagal.");

    box.innerHTML = '<div class="vocab-item"><div></div></div>';
    const target = box.querySelector("div div");
    target.style.whiteSpace = "pre-wrap";
    target.textContent = data.answer || "AI tidak memberikan jawaban.";
  } catch (err) {
    if (id !== vocabRequest) return;
    box.textContent = "Gagal mencari: " + err.message;
  }
}

document.getElementById("vocabSearch").addEventListener("input", e => {
  const q = e.target.value.trim();
  clearTimeout(vocabTimer);
  vocabRequest++;

  const found = showVocabulary(q);

  if (q && found === 0) {
    document.getElementById("vocabList").textContent =
      `Mencari "${q}" dengan YUDA AI...`;
    vocabTimer = setTimeout(() => askAIVocab(q), 700);
  }
});
// MATERIALS

const materials = [
  {
    title: "1. Salam Bahasa Jepang",
    text: "Ohayou gozaimasu = Selamat pagi. Konnichiwa = Halo atau selamat siang. Konbanwa = Selamat malam. Sayounara = Selamat tinggal."
  },
  {
    title: "2. Perkenalan Diri",
    text: "Watashi wa ... desu berarti Saya adalah .... Hajimemashite berarti Salam kenal. Yoroshiku onegaishimasu adalah ungkapan sopan saat berkenalan."
  },
  {
    title: "3. Partikel WA (は)",
    text: "Partikel は dibaca wa saat menjadi penanda topik. Contoh: Watashi wa gakusei desu = Saya adalah pelajar."
  },
  {
    title: "4. Partikel NO (の)",
    text: "Partikel の menunjukkan kepemilikan atau hubungan. Contoh: Watashi no hon = Buku saya."
  },
  {
    title: "5. Pola Kalimat DESU",
    text: "Pola dasar: Subjek + wa + keterangan + desu. Contoh: Watashi wa gakusei desu."
  },
  {
    title: "6. Angka Jepang",
    text: "Ichi = 1, Ni = 2, San = 3, Yon = 4, Go = 5, Roku = 6, Nana = 7, Hachi = 8, Kyuu = 9, Juu = 10."
  }
];

document.getElementById("materialList").innerHTML =
  materials.map(item => `
    <div class="material-item">
      <h3>${item.title}</h3>
      <p>${item.text}</p>
    </div>
  `).join("");

// QUIZ

const questions = [
  {
    question: "Apa arti dari こんにちは?",
    options: ["Terima kasih", "Halo", "Selamat tinggal", "Maaf"],
    answer: "Halo"
  },
  {
    question: "Huruf Hiragana untuk bunyi 'a' adalah?",
    options: ["い", "う", "あ", "え"],
    answer: "あ"
  },
  {
    question: "Apa arti dari ありがとう?",
    options: ["Terima kasih", "Selamat pagi", "Air", "Sekolah"],
    answer: "Terima kasih"
  },
  {
    question: "Bahasa Jepang dari kucing adalah?",
    options: ["Inu", "Neko", "Mizu", "Hon"],
    answer: "Neko"
  },
  {
    question: "Apa arti dari せんせい?",
    options: ["Teman", "Buku", "Guru", "Murid"],
    answer: "Guru"
  }
];

let quizIndex = 0;
let quizScore = 0;
let answered = false;

function loadQuiz() {
  const q = questions[quizIndex];
  answered = false;

  document.getElementById("quizNumber").textContent =
    `Pertanyaan ${quizIndex + 1} dari ${questions.length}`;

  document.getElementById("quizQuestion").textContent = q.question;
  document.getElementById("quizFeedback").textContent = "";
  document.getElementById("quizOptions").innerHTML =
    q.options.map(option => `
      <button class="quiz-option" data-answer="${option}">
        ${option}
      </button>
    `).join("");

  document.getElementById("nextQuiz").style.display = "none";

  document.querySelectorAll(".quiz-option").forEach(button => {
    button.addEventListener("click", () => checkAnswer(button));
  });
}

function checkAnswer(button) {
  if (answered) return;

  answered = true;

  const correct = questions[quizIndex].answer;
  const selected = button.dataset.answer;

  if (selected === correct) {
    quizScore++;
    document.getElementById("quizFeedback").textContent =
      "✓ Jawaban benar! Hebat!";
  } else {
    document.getElementById("quizFeedback").textContent =
      `✗ Belum tepat. Jawaban yang benar: ${correct}`;
  }

  document.getElementById("quizScore")?.remove();

  document.querySelectorAll(".quiz-option").forEach(option => {
    option.disabled = true;
  });

  document.getElementById("nextQuiz").style.display = "inline-block";
}

document.getElementById("nextQuiz").addEventListener("click", () => {
  quizIndex++;

  if (quizIndex >= questions.length) {
    document.getElementById("quizBox").innerHTML = `
      <h2>Kuis selesai!</h2>
      <p>Skor kamu: ${quizScore} dari ${questions.length}</p>
      <button class="primary-button" id="restartQuiz">Ulangi Kuis</button>
    `;

    document.getElementById("restartQuiz").addEventListener("click", () => {
      quizIndex = 0;
      quizScore = 0;
      document.getElementById("quizBox").innerHTML = `
        <div id="quizNumber"></div>
        <h2 id="quizQuestion"></h2>
        <div id="quizOptions" class="quiz-options"></div>
        <p id="quizFeedback"></p>
        <button id="nextQuiz" class="primary-button">Selanjutnya →</button>
      `;
      document.getElementById("nextQuiz").addEventListener("click", nextQuiz);
      loadQuiz();
    });

    return;
  }

  loadQuiz();
});

function nextQuiz() {
  quizIndex++;
  loadQuiz();
}

loadQuiz();

// ===================================
// YUDA AI - OPENAI CONNECTION
// ===================================

// GANTI URL INI DENGAN URL CLOUDFLARE WORKER KAMU
const API_URL = "https://yudaai.ztsybdiqtbct84.workers.dev/api/chat"

const chatInput = document.getElementById("chatInput");
const sendChat = document.getElementById("sendChat");
const chatMessages = document.getElementById("chatMessages");

function addMessage(text, type) {
  const message = document.createElement("div");
  message.className = `message ${type}`;
  message.textContent = text;

  chatMessages.appendChild(message);
  chatMessages.scrollTop = chatMessages.scrollHeight;

  return message;
}

async function sendMessage() {
  const message = chatInput.value.trim();

  if (!message) return;

  if (message.length > 1000) {
    addMessage("Pesan maksimal 1000 karakter.", "ai-message");
    return;
  }

  addMessage(message, "user-message");
  chatInput.value = "";

  sendChat.disabled = true;
  sendChat.textContent = "...";

  const loading = addMessage("YUDA AI sedang berpikir...", "ai-message");

  try {
    if (!API_URL.startsWith("https://")) {
      throw new Error("URL Worker belum diatur.");
    }

    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ message })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Koneksi AI gagal.");
    }

    loading.textContent = data.answer || "AI tidak memberikan jawaban.";

  } catch (error) {
    loading.textContent = "Gagal menghubungkan AI: " + error.message;
  } finally {
    sendChat.disabled = false;
    sendChat.textContent = "➤";
    chatInput.focus();
  }
}

sendChat.addEventListener("click", sendMessage);

chatInput.addEventListener("keydown", event => {
  if (event.key === "Enter") sendMessage();
});
// ===================================
// SUARA - BACA TULISAN JEPANG
// ===================================

function speakJapanese(text) {
  if (!("speechSynthesis" in window)) {
    alert("Browser kamu belum mendukung suara.");
    return;
  }

  window.speechSynthesis.cancel();

  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = "ja-JP";
  utter.rate = 0.8;

  const voice = window.speechSynthesis.getVoices().find(v =>
    v.lang.replace("_", "-").toLowerCase().startsWith("ja")
  );
  if (voice) utter.voice = voice;

  window.speechSynthesis.speak(utter);
}

document.addEventListener("click", e => {
  const el = e.target.closest(
    ".letter-card, .vocab-item, #kanjiGrid .feature-card, .message"
  );
  if (!el) return;

  const parts = el.textContent.match(
    /[\u3040-\u30ff\u3400-\u4dbf\u4e00-\u9fff、。！？]+/g
  );
  if (!parts) return;

  speakJapanese(parts.join(" "));
});
