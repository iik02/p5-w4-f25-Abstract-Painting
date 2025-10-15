
let columSize, rowSize, colum1, colum2, colum3, colum4, colum5, colum6, colum7, row1, row2, row3, row4,row5,row6,row7;

let angle1, angle2, angle3, angle4; 

function setup() {
  // Create a canvas that fills the entire browser window
  createCanvas(windowWidth, windowHeight);

  angleMode(DEGREES);

  angle1 = 0;
  angle2 = 0;
  angle3 = 0;
  angle4 = 0;
  
  columSize = width/8;
  rowSize = height/8;

  colum1 = columSize * 1;
  colum2 = columSize * 2;
  colum3 = columSize * 3;
  colum4 = columSize * 4;
  colum5 = columSize * 5;
  colum6 = columSize * 6;
  colum7 = columSize * 7;

  row1 = rowSize * 1;
  row2 = rowSize * 2;
  row3 = rowSize * 3;
  row4 = rowSize * 4;
  row5 = rowSize * 5;
  row6 = rowSize * 6;
  row7 = rowSize * 7;



}

function draw() {
background(151,205,209);

stroke(255);
line(colum1,0,colum1,height);
line(colum2,0,colum2,height);
line(colum3,0,colum3,height);
line(colum4,0,colum4,height);
line(colum5,0,colum5,height);
line(colum6,0,colum6,height);
line(colum7,0,colum7,height);

line(0,row1,width,row1);
line(0,row2,width,row2);
line(0,row3,width,row3);
line(0,row4,width,row4);
line(0,row5,width,row5);
line(0,row6,width,row6);
line(0,row7,width,row7);

noStroke();
//background
fill(217,197,191);
triangle(500,0,0,height,width,height);
fill(191,217,201);
triangle(colum2, row4, width, row4, width, height,);

//rectangles
fill(57,102,209);
rect(0,row6,columSize*6,rowSize*2);
fill(191,191,217);
rect(colum1,row3, columSize*3, rowSize*3);

//rotate
push();
translate(colum4,row3+rowSize/2);
fill(219,113,68);
rectMode(CENTER);
rotate(angle1);
rect(0,0,columSize*2,rowSize*2);
pop();


//roate 2
push();
translate(colum4, row5);
rectMode(CENTER);
fill(219,68,94);
rotate(angle2);
rect(0,0,columSize*2,rowSize*3);
pop();

//circle top left
push();
stroke(0);
strokeWeight(4);

//local variable
let circleSize = columSize*2;
translate(colum7,row1);
fill(219,163,68);
rotate(angle3);
circle(0,0,circleSize);
line(0,0,circleSize/2,0);

pop();






angle1 += 1;
angle2 -= 0.5;
angle3 += 30;

 


}
