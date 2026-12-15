
function setup() {
  createCanvas(600, 700);

}
function draw() {
background(58,46,71);

  //torso
noStroke()
fill (221,184,155);
ellipse (300,598,430,210);

  //hair
fill(51,30,0)
strokeWeight(0);

  //hair behind head  
  //hair on the left
ellipse (150,310,70,150);
ellipse (150,410,70,150);
ellipse (189,470,70,150);
ellipse (230,510,70,150);
  //hair on the right
ellipse (450,310,70,150);
ellipse (450,410,70,150);
ellipse (417,470,70,150);
ellipse (370,510,70,150);

  //left arm
fill (221,184,155)
rect (93,620,120)
  
  //right arm
fill (221,184,155)
rect (386,585,120) //right
  
   //neck
fill(221,184,155);
rect (255,410,90,110); //left
  
   //head
noStroke();
fill (221,184,155);
ellipse (300,300,310,335);

  //eyewhites
fill (255)
circle (245,290,45); //left
circle (355,290,45); //right

  //pupils
fill(36,22,18);
circle (245,290,25); //left
circle (355,290,25); //right

  //pupil details
fill(246)
circle (253,280,10,3); //left
fill(246)
circle (363,280,10,3); //right

  //left eyebrow
fill (51,30,0)
arc (235,250,90,15,PI,TWO_PI); 

  //right eyebrow
fill (51,30,0)
arc (365,250,90,15,PI,TWO_PI);

  //eyeliner 
stroke (0);
strokeWeight (13);
arc (235,274,60,2, PI, TWO_PI); //left
arc (365,274,60,2, PI, TWO_PI); //right

  //left eyelid
noFill();
stroke(0);
strokeWeight(2);
fill(61,51,58); 
arc (240,270,60,30,PI,TWO_PI); 

  //right eyelid
noFill();
stroke(0);
strokeWeight(2);
fill(61,51,58); 
arc (358,270,60,30,PI,TWO_PI); 

  //nose
stroke (170,120,100);
strokeWeight (3);
line(300,310,292,365)

if (mouseIsPressed) {
fill (191,134, 156)
arc(300,400,80,50,0,PI); 
}

  //mouth 
stroke (150,80,90);
strokeWeight (5);
noFill();
stroke(0);
strokeWeight(4);
arc(300,400,80,3,0,PI); 
  
  //hair in front
fill(51,30,0)
strokeWeight(1);
  //left strands
ellipse (155,329,50,190); //left bang
fill (43,26,61)
ellipse (175,330,20,190); 
  //right strands
fill (51,30,0)
ellipse (452,329,50,190); //right bang
fill (43,26,61)
ellipse (430,330,20,190);

 //tank top

let shirtX =300;
let shirtY =530;

push();
translate(shirtX, shirtY);
noStroke();
fill(31,30,33); 

beginShape();
vertex(-150,-10); //left side
vertex(-60,-40); //left corner on neck 
vertex(-40,-10); //left side neck
vertex(40,-10);  //right side neck
vertex(60,-40);  //right corner on neck
vertex(150,-10); //right side
vertex(100,270); //right bottom
vertex(-100,270); //left bottom 
endShape(CLOSE);

   //tanktop cutout
fill(221,184,155);
ellipse(0,-15,83,30);

  //top hair
fill(51,30,0)
ellipse (85,15,70,190); //right strands
ellipse (-85,15,70,190); //left strands

fill(51,30,0);
noStroke();
strokeWeight(2);
  
arc (80,-340, 155, 160, PI, TWO_PI); //right
arc (-70,-340, 180, 195, PI, TWO_PI); //left
arc (1,-340, 155, 145, PI, TWO_PI); //center

  //top bangs
push();
translate (-44,-15); 
rotate (-120);
ellipse (330,-150,70,190); //left

push();
translate (-2,-15); 
rotate (-30);
ellipse (-263,-150,70,190); //right

push();
fill (43,26,61);
translate (-2,-15); 
rotate (-30);
ellipse (-295,50,70,130); //left detail

push();
translate (-180,-60); 
rotate (-30);
ellipse (250,28,70,180); //right detail

}
  


  

  

 
  
    

  













  





