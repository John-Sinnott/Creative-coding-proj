
// EXERCISE 3: Random Generation
class Circle {
    constructor(x, y, r){
        // Store position and radius
        this.x = x;
        this.y = y;
        this.r = r;
    }
    
    draw(){
        // r * 2 because the diameter of a circle is radius *2
        ellipse(this.x, this.y, this.r*2); 
    }
}

let circles = [];

function setup(){
    createCanvas(800,800);
}

function draw() {
    background(255);

    // Generate random postion and size for circles.
    let x = random(width); //Random x position
    let y = random(height); //Random y postition
    let r = random(5, 20); //Random Radius

    // Creates new circle and stores it
    circles.push(new Circle(x, y, r));

    // Draws all circles
    for(let c of circles){ 
        c.draw();
    }
  }

//   Key additions: Added random generation for the circles x, y and radius. made circles an array so it can store mutiple circles.

