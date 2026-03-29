function createChart(array, containerId){

const container = document.getElementById(containerId);

array.forEach(kana => {

const box = document.createElement("div");
box.className = "kana-box";

box.innerHTML = `
<div class="kana-char">${kana.char}</div>
<div class="kana-romaji">${kana.romaji}</div>
`;

container.appendChild(box);

});

}

window.addEventListener("DOMContentLoaded", function(){

if(document.getElementById("hiraganaChart")){
createChart(hiragana,"hiraganaChart");
}

if(document.getElementById("katakanaChart")){
createChart(katakana,"katakanaChart");
}

});