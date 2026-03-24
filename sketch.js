let x = 50, y = 50;

let yVel = 8;
let xVel = 5;

let mic;
let barY = 0;

function setup() {
  createCanvas(windowWidth, windowHeight);
  
  mic = new p5.AudioIn();
  mic.start();
}

function draw() {
  background(220);


  let vol = mic.getLevel();


  barY = map(vol, 0, 0.3, height, 0); 


  rect(120, barY, 30, 100);

  ellipse(x, y, 100);


  if (y > height - 50) yVel *= -1;
  if (y < 50) yVel *= -1;
  if (x > width - 50) xVel *= -1;
  if (x < 50) xVel *= -1;

  if (x <= 200 && xVel < 0) {
    if (y >= barY && y <= barY + 100) {
      xVel *= -1;
    }
  }

  x += xVel;
  y += yVel;
}