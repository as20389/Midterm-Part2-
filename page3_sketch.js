
let x =0; 
let y = 0;


let xLoc = [], yLoc = [];
let numSegments = 100;

let diameter =100;

let speed = 0.005;


function setup() {
  createCanvas(windowWidth, windowHeight);
}

function draw() {
  background(random(255),random(255),random(255),50);
  
  x = lerp(x, mouseX, 0.1)
  y = lerp(y, mouseY, 0.1)
  
  ellipse(x,y, 50)
  
  
}