// EXERCISE 4: Finding and visualising Nearest Circle
class Circle {
  constructor(x, y, r) {
    this.x = x;
    this.y = y;
    this.r = r;
  }

  draw() {
    noFill();
    stroke(0);
    ellipse(this.x, this.y, this.r * 2);
  }
}

let circles = [];

function setup() {
  createCanvas(800, 800);
  //Framerate set to 2 frames a second so we can see whats going on.
  frameRate(2);
  // Start with a circle in the middle
  circles.push(new Circle(width / 2, height / 2, 50));
}

function draw() {
  background(255);

  // Generate random postion and size for circles.
  let newX = random(width); //Random x position
  let newY = random(height); //Random y postition
  let newR = random(5, 15); //Random Radius

  let closestDist = Infinity;
  let closestCircle = null;
  
  // Loop through all exisiting circles
  for (let c of circles) {
    // Calculate distance between two points
    let d = dist(newX, newY, c.x, c.y);

    // Keep track of the closest circle
    if (d < closestDist) {
      closestDist = d;
      closestCircle = c;
    }
  }

  //   Draws the line from the new circle to the closest circle to it.
  if (closestCircle) {
    stroke(0, 0, 255);
    line(newX, newY, closestCircle.x, closestCircle.y);
  }

  noStroke();

  // Creates new circle and stores it
  circles.push(new Circle(newX, newY, newR));

  // Draws all circles
  for (let c of circles) {
    c.draw();
  }
}

//   Key additions: We compare distance from newest circle to the closest one to it.
