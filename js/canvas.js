const canvas = document.getElementById("drawCanvas");
const ctx = canvas.getContext("2d");

let drawing = false;
let history = [];

canvas.width = canvas.offsetWidth;
canvas.height = canvas.offsetHeight;

/* Save canvas state */
function saveState(){
history.push(canvas.toDataURL());
}

/* Start drawing */

canvas.addEventListener("mousedown", startDraw);
canvas.addEventListener("touchstart", startDraw);

function startDraw(e){
drawing = true;
saveState();
}

/* Stop drawing */

canvas.addEventListener("mouseup", stopDraw);
canvas.addEventListener("mouseleave", stopDraw);
canvas.addEventListener("touchend", stopDraw);

function stopDraw(){
drawing = false;
ctx.beginPath();
}

/* Mouse draw */

canvas.addEventListener("mousemove", draw);

function draw(e){

if(!drawing) return;

ctx.lineWidth = 4;
ctx.lineCap = "round";

ctx.lineTo(e.offsetX, e.offsetY);
ctx.stroke();

ctx.beginPath();
ctx.moveTo(e.offsetX, e.offsetY);

}

/* Touch draw */

canvas.addEventListener("touchmove", drawTouch);

function drawTouch(e){

if(!drawing) return;

e.preventDefault();

const rect = canvas.getBoundingClientRect();
const touch = e.touches[0];

const x = touch.clientX - rect.left;
const y = touch.clientY - rect.top;

ctx.lineWidth = 4;
ctx.lineCap = "round";

ctx.lineTo(x,y);
ctx.stroke();

ctx.beginPath();
ctx.moveTo(x,y);

}

/* Clear */

function clearCanvas(){
ctx.clearRect(0,0,canvas.width,canvas.height);
history = [];
}

/* Undo */

function undoStep(){

if(history.length === 0){
clearCanvas();
return;
}

let img = new Image();
img.src = history.pop();

img.onload = function(){
ctx.clearRect(0,0,canvas.width,canvas.height);
ctx.drawImage(img,0,0);
};

}