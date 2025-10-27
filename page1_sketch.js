let cam;
let pixelSize = 20;

function setup() {
  createCanvas(windowWidth,windowHeight);
  cam = createCapture(VIDEO);
  cam.size(width / pixelSize, height / pixelSize);
  cam.hide();
  noStroke();
}

function draw() {
  cam.loadPixels();
  for (let y = 0; y < cam.height; y++) {
    for (let x = 0; x < cam.width; x++) {
      let i = (x + y * cam.width) * 4;
      let r = cam.pixels[i];
      let g = cam.pixels[i + 1];
      let b = cam.pixels[i + 2];
      fill(r, g, b);
      rect(x * pixelSize, y * pixelSize, pixelSize, pixelSize);
    }
  }
}
