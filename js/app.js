const hiragana = [

{char:"あ",romaji:"a"},
{char:"い",romaji:"i"},
{char:"う",romaji:"u"},
{char:"え",romaji:"e"},
{char:"お",romaji:"o"},

{char:"か",romaji:"ka"},
{char:"き",romaji:"ki"},
{char:"く",romaji:"ku"},
{char:"け",romaji:"ke"},
{char:"こ",romaji:"ko"},

{char:"さ",romaji:"sa"},
{char:"し",romaji:"shi"},
{char:"す",romaji:"su"},
{char:"せ",romaji:"se"},
{char:"そ",romaji:"so"},

{char:"た",romaji:"ta"},
{char:"ち",romaji:"chi"},
{char:"つ",romaji:"tsu"},
{char:"て",romaji:"te"},
{char:"と",romaji:"to"},

{char:"な",romaji:"na"},
{char:"に",romaji:"ni"},
{char:"ぬ",romaji:"nu"},
{char:"ね",romaji:"ne"},
{char:"の",romaji:"no"},

{char:"は",romaji:"ha"},
{char:"ひ",romaji:"hi"},
{char:"ふ",romaji:"fu"},
{char:"へ",romaji:"he"},
{char:"ほ",romaji:"ho"},

{char:"ま",romaji:"ma"},
{char:"み",romaji:"mi"},
{char:"む",romaji:"mu"},
{char:"め",romaji:"me"},
{char:"も",romaji:"mo"},

{char:"や",romaji:"ya"},
{char:"ゆ",romaji:"yu"},
{char:"よ",romaji:"yo"},

{char:"ら",romaji:"ra"},
{char:"り",romaji:"ri"},
{char:"る",romaji:"ru"},
{char:"れ",romaji:"re"},
{char:"ろ",romaji:"ro"},

{char:"わ",romaji:"wa"},
{char:"を",romaji:"wo"},

{char:"ん",romaji:"n"}

];

const katakana = [

{char:"ア",romaji:"a"},
{char:"イ",romaji:"i"},
{char:"ウ",romaji:"u"},
{char:"エ",romaji:"e"},
{char:"オ",romaji:"o"},

{char:"カ",romaji:"ka"},
{char:"キ",romaji:"ki"},
{char:"ク",romaji:"ku"},
{char:"ケ",romaji:"ke"},
{char:"コ",romaji:"ko"},

{char:"サ",romaji:"sa"},
{char:"シ",romaji:"shi"},
{char:"ス",romaji:"su"},
{char:"セ",romaji:"se"},
{char:"ソ",romaji:"so"},

{char:"タ",romaji:"ta"},
{char:"チ",romaji:"chi"},
{char:"ツ",romaji:"tsu"},
{char:"テ",romaji:"te"},
{char:"ト",romaji:"to"},

{char:"ナ",romaji:"na"},
{char:"ニ",romaji:"ni"},
{char:"ヌ",romaji:"nu"},
{char:"ネ",romaji:"ne"},
{char:"ノ",romaji:"no"},

{char:"ハ",romaji:"ha"},
{char:"ヒ",romaji:"hi"},
{char:"フ",romaji:"fu"},
{char:"ヘ",romaji:"he"},
{char:"ホ",romaji:"ho"},

{char:"マ",romaji:"ma"},
{char:"ミ",romaji:"mi"},
{char:"ム",romaji:"mu"},
{char:"メ",romaji:"me"},
{char:"モ",romaji:"mo"},

{char:"ヤ",romaji:"ya"},
{char:"ユ",romaji:"yu"},
{char:"ヨ",romaji:"yo"},

{char:"ラ",romaji:"ra"},
{char:"リ",romaji:"ri"},
{char:"ル",romaji:"ru"},
{char:"レ",romaji:"re"},
{char:"ロ",romaji:"ro"},

{char:"ワ",romaji:"wa"},
{char:"ヲ",romaji:"wo"},

{char:"ン",romaji:"n"}

];

const confusingKana = [

{char1:"さ", char2:"ち", romaji1:"sa", romaji2:"chi"},
{char1:"ぬ", char2:"め", romaji1:"nu", romaji2:"me"},
{char1:"れ", char2:"わ", romaji1:"re", romaji2:"wa"},
{char1:"シ", char2:"ツ", romaji1:"shi", romaji2:"tsu"},
{char1:"ソ", char2:"ン", romaji1:"so", romaji2:"n"}

];

/* Shuffle function */

function shuffleArray(array){

for(let i = array.length - 1; i > 0; i--){

const j = Math.floor(Math.random() * (i + 1));

[array[i], array[j]] = [array[j], array[i]];

}

}

/* Index variables */

let currentIndex = 0;
let katakanaIndex = 0;

/* Shuffle at start */

const page = window.location.pathname;

if(!page.includes("chart")){
shuffleArray(hiragana);
shuffleArray(katakana);
}

/* Hiragana next */

function nextKana() {

  if (currentIndex >= hiragana.length) {
    shuffleArray(hiragana);
    currentIndex = 0;
  }

  const kana = hiragana[currentIndex];

  document.getElementById("kanaChar").textContent = kana.char;
  document.getElementById("romaji").textContent = kana.romaji;

  // NEW: progress bar logic
  const total = hiragana.length;
  const progressIndex = currentIndex + 1; // for display
  const percent = (progressIndex / total) * 100;

  document.getElementById("progress").textContent =
    progressIndex + " / " + total;

  document.getElementById("progressBar").style.width =
    percent + "%";

  clearCanvas();

  currentIndex++;
  localStorage.setItem("hiraganaProgress", currentIndex);
}

/* Katakana next */

function nextKatakana(){

if(katakanaIndex >= katakana.length){
shuffleArray(katakana);
katakanaIndex = 0;
}

const kana = katakana[katakanaIndex];

document.getElementById("kanaChar").textContent = kana.char;
document.getElementById("romaji").textContent = kana.romaji;

// NEW: progress bar logic
  const total = katakana.length;
  const progressIndex = katakanaIndex + 1; // for display
  const percent = (progressIndex / total) * 100;

  document.getElementById("progress").textContent =
    progressIndex + " / " + total;

  document.getElementById("progressBar").style.width =
    percent + "%";

clearCanvas();

katakanaIndex++;
localStorage.setItem("katakanaProgress", katakanaIndex);

}

/* Confusing pairs next */

let confusingIndex = 0;

function nextConfusing(){

if(confusingIndex >= confusingKana.length){
confusingIndex = 0;
}

const pair = confusingKana[confusingIndex];

document.getElementById("kana1").textContent = pair.char1;
document.getElementById("kana2").textContent = pair.char2;

document.getElementById("romaji1").textContent = pair.romaji1;
document.getElementById("romaji2").textContent = pair.romaji2;

confusingIndex++;

}

/* Page load */

window.onload = function(){

const page = window.location.pathname;

/*if(page.includes("hiragana")){
nextKana();
}*/

if(page.includes("hiragana")){

const saved = localStorage.getItem("hiraganaProgress");

if(saved !== null){
currentIndex = parseInt(saved);
}

nextKana();
}

/*if(page.includes("katakana")){
nextKatakana();
}*/
if(page.includes("katakana")){

const saved = localStorage.getItem("katakanaProgress");

if(saved !== null){
katakanaIndex = parseInt(saved);
}

nextKatakana();
}

if(window.location.pathname.includes("confusing")){
nextConfusing();
}
};

/* Clear canvas function */

function nextConfusing(){

if(confusingIndex >= confusingKana.length){
confusingIndex = 0;
}

const pair = confusingKana[confusingIndex];

document.getElementById("kana1").textContent = pair.char1;
document.getElementById("kana2").textContent = pair.char2;

document.getElementById("romaji1").textContent = pair.romaji1;
document.getElementById("romaji2").textContent = pair.romaji2;

clearCanvas();

confusingIndex++;

}

/* Online Voice Fetching 

function playSound(text){

const speech = new SpeechSynthesisUtterance(text);

speech.lang = "ja-JP"; // Japanese voice

speech.rate = 0.9;

speechSynthesis.speak(speech);

} */

function playSound(text){

const speech = new SpeechSynthesisUtterance(text);

speech.lang = "ja-JP";

const voices = speechSynthesis.getVoices();

speech.voice = voices.find(v => v.lang === "ja-JP");

speechSynthesis.speak(speech);

}


/* game mode timer */

let timeLeft = 30;
let score = 0;
let timer;
let currentAnswer = "";

function startGame() {
  timeLeft = 30;
  score = 0;

  document.getElementById("score").textContent = "Score: 0";

  timer = setInterval(() => {
    timeLeft--;

    document.getElementById("timer").textContent = timeLeft + "s";

    const percent = (timeLeft / 30) * 100;
    document.getElementById("timeBar").style.width = percent + "%";

    if (timeLeft <= 0) {
      clearInterval(timer);
      alert("Time's up! Score: " + score);
    }
  }, 1000);

  nextKanaGame();
}