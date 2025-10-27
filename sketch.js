let snows = [];
let ground = [];

class Snow {
  constructor() {
    this.x = random(width);
    this.y = random(-height, 0);
    this.size = random(2, 6);
    this.speed = random(1, 3);
  }

  move() {
    this.y += this.speed;
    // when snow hits the pile or ground, add to ground height
    let g = ground[floor(this.x)];
    if (this.y >= height - g - this.size / 2) {
      for (let i = -this.size; i < this.size; i++) {
        let idx = floor(this.x + i);
        if (idx >= 0 && idx < width) {
          ground[idx] += 0.5; // make the pile grow
        }
      }
      this.reset();
    }
  }

  reset() {
    this.x = random(width);
    this.y = random(-50, 0);
    this.size = random(2, 6);
    this.speed = random(1, 3);
  }

  show() {
    fill(255);
    noStroke();
    ellipse(this.x, this.y, this.size);
  }
}

let c 
function setup() {
  c = createCanvas(windowWidth, windowHeight);
  c.position(0,0)
  c.style('z-index', -1)
  for (let i = 0; i < 200; i++) {
    snows.push(new Snow());
  }
  ground = new Array(width).fill(0);
}

function draw() {
  background(0);

  // draw the snow pile
  noStroke();
  fill(255);
  beginShape();
  vertex(0, height);
  for (let x = 0; x < width; x++) {
    vertex(x, height - ground[x]);
  }
  vertex(width, height);
  endShape(CLOSE);

  // move and show snowflakes
  for (let s of snows) {
    s.move();
    s.show();
  }
}
