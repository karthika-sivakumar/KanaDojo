document.addEventListener("DOMContentLoaded", function(){

let gameTime = 30;
let score = 0;
let currentKana = null;
let timerInterval = null;
let gameActive = false;

/* START GAME */

function startGame(){

clearInterval(timerInterval);

score = 0;
gameTime = 30;
gameActive = true;

document.getElementById("score").textContent = "Score: 0";
document.getElementById("timer").textContent = "Time: 30";

document.getElementById("answerInput").focus();

nextGameKana();

/* TIMER */
timerInterval = setInterval(() => {

if(gameTime <= 0){
endGame();
return;
}

gameTime--;

document.getElementById("timer").textContent = "Time: " + gameTime;

}, 1000);

}

/* NEXT KANA */

function nextGameKana(){

const allKana = [...hiragana, ...katakana];

const randomIndex = Math.floor(Math.random() * allKana.length);

currentKana = allKana[randomIndex];

document.getElementById("gameKana").textContent = currentKana.char;

document.getElementById("answerInput").value = "";

}

/* INPUT HANDLER */

document.getElementById("answerInput").addEventListener("keydown", function(e){

if(e.key === "Enter"){

if(!gameActive || !currentKana) return;

const userAnswer = this.value.trim().toLowerCase();

if(userAnswer === currentKana.romaji){

score++;
document.getElementById("score").textContent = "Score: " + score;

nextGameKana();

} else {
this.value = "";
}

}

});

/* END GAME */

function endGame(){

clearInterval(timerInterval);
gameActive = false;

document.getElementById("timer").textContent = "Time: 0";

// show popup
document.getElementById("finalScore").textContent = "Score: " + score;
document.getElementById("gameOverPopup").classList.remove("hidden");

}

/* AUTO START */

startGame();

});

function restartGame(){

document.getElementById("gameOverPopup").classList.add("hidden");

startGame();

}

function closePopup(){

document.getElementById("gameOverPopup").classList.add("hidden");

}