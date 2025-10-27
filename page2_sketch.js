let osc;
let env;
let f;

let notes = [261.63,293.66,329.63,349.23,392.00,440.00,493.88,523.25];
let noteNames = ["C", "D", "E", "F", "G", "A", "B", "C"];

function setup() {
  createCanvas(400, 400);
  osc = new p5.Oscillator('sine');
  osc.amp(0);
  env = new p5.Envelope();

  textAlign(CENTER, CENTER);
  textSize(20);
}

function draw() {
  background(220);
  let keyWidth = width / notes.length;
  let keyHeight = height / 2;

  for (let x = 0; x < notes.length; x++) {
    fill(255);
    rect(x * keyWidth, 0, keyWidth, keyHeight);

    if (mouseX > x * keyWidth && mouseX < (x + 1) * keyWidth) {
      f = notes[x];
      fill(255, 220, 100);
      rect(x * keyWidth, 0, keyWidth, keyHeight);
    }

    fill(0);
    text(noteNames[x], x * keyWidth + keyWidth / 2, keyHeight + 25);
  }

  textSize(16);
  text("C, high C, B, G, A, B, C, B, low C, A, G", width / 2, height - 40);
}

function mousePressed() {
  if (f) {
    osc.freq(f);
    osc.start();
    env.ramp(osc, 0, 0.1, 0.2);
  }
}
