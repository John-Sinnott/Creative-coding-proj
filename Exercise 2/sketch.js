
// EXERCISE 2: Turn into a Class.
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

let circle;

function setup(){
    createCanvas(800,800);
    // Create's a circle object
    circle = new Circle(400, 400, 50);
}

function draw() {
    background(255);
    // Calls the object's draw method
    circle.draw();
  }

//   Key additions: Turned drawing a basic circle into a Class.

