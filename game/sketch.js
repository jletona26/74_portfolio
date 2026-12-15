let ballX = 300;
let ballY = 300;
let ballSize = 40;
let score = 0; 
let gameState = "START";
let img;
let pizzaimg;
let coffeeimg; 
let lasagnaimg;
let garfieldimg;

async function setup() {
  createCanvas(600, 600);
  textAlign(CENTER);
  textSize (20);
  imageMode(CENTER);
  
img = await loadImage ("garfield full body.png");
img.resize(80, 0);
  
pizzaimg = await loadImage ("pizza slice.png");
pizzaimg.resize(100, 0);

coffeeimg = await loadImage ("coffee cup.png");
coffeeimg.resize (60, 0);

lasagnaimg = await loadImage ("lasagna.png");
lasagnaimg.resize (40,0);

garfieldimg = await loadImage ("garfield endscreen.png");
garfieldimg.resize (300,0);


}

function draw() {
  background(220);

if (gameState == "START") {
  startScreen();
}
  
if (gameState == "L1") {
  levelOne();
}
if (gameState == "L2") {
  levelTwo();
}
if (gameState == "L3") {
  levelThree();
}
if (gameState == "WIN") {
  winScreen();
}
}
  //START SCREEN FOR GAME
function startScreen() {
background(222, 106, 49);
  
fill(0);
textStyle (BOLD);
text ("Help Garfield Reach The Lasagna", width / 2, height / 2 - 30);
textStyle (BOLDITALIC)
text ("Press any key to Start!", width / 2, height / 2 + 10);
  
if (keyIsPressed) {
  gameState = "L1"
  }
}

  //LEVEL 1
function levelOne() {
background (252, 164, 129);
if (score >= 5) {
  gameState = "L2";
}
text("Score: " + score, width / 2, 40);

text("Level One", width / 2, height - 20);
let distToBall= dist(ballX, ballY, mouseX, mouseY);
if (distToBall < ballSize / 2) {
  ballX = random (width);
  ballY = random (height);
  score = score + 1;
}

image(pizzaimg,ballX,ballY);
image(img, mouseX, mouseY);

}

  //LEVEL 2
function levelTwo() {
background (252, 164, 129);
if (score >= 10) {
  gameState = "L3";
}
text("Score: " + score, width / 2, 40);

text("Level Two", width / 2, height - 20);
let distToBall= dist(ballX, ballY, mouseX, mouseY);
if (distToBall < ballSize / 2) {
  ballX = random (width);
  ballY = random (height);
  score = score + 1;
} 
image(coffeeimg,ballX, ballY);
image(img, mouseX, mouseY);
}

  //LEVEL 3 
function levelThree() {
background (252, 164, 129);
if (score >= 20) {
  gameState = "WIN";
}
text("Score: " + score, width / 2, 40);

text("Level Three", width / 2, height - 20);
let distToBall= dist(ballX, ballY, mouseX, mouseY);
if (distToBall < ballSize / 2) {
  ballX = random (width);
  ballY = random (height);
  score = score + 1;
}
image(lasagnaimg,ballX, ballY);
image(img, mouseX, mouseY);
}

  //END SCREEN FOR GAME
function winScreen () {
background (222, 106, 49);
fill (0);
text ("YOU WIN!", width / 2, height / 2); 
image (garfieldimg,350,500);
}
