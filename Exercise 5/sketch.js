// EXERCISE 5: Using Trigonometry to attach circles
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
  frameRate(10);

  // Start with a circle in the middle
  circles.push(new Circle(width / 2, height / 2, 50));
}

function draw() {
  background(255);

  // Generate random postion and size for circles.
  let newX = random(width); //Random x position
  let newY = random(height); //Random y postition
  let newR = random(5, 10); //Random Radius

  let closestDist = Infinity;
  let closestCircle = null;

  // Loop through all exisiting circles
  for (let c of circles) {
    // Calculate distance between two points
    let d = dist(newX, newY, c.x, c.y);

    // find the closest circle
    if (d < closestDist) {
      closestDist = d;
      closestCircle = c;
    }
  }

  //Show original random position
  fill(255, 0, 0);
  noStroke();
  ellipse(newX, newY, 8);

  //Show direction line
  stroke(0, 0, 255);
  line(newX, newY, closestCircle.x, closestCircle.y);

  //   Calculate angle between new point and closest circle
  let angle = atan2(newY - closestCircle.y, newX - closestCircle.x);

  //   Calculate correct position, so that the circles are touching
  let x = closestCircle.x + cos(angle) * (closestCircle.r + newR);
  let y = closestCircle.y + sin(angle) * (closestCircle.r + newR);

  // Creates new circle attached to closest and stores it
  circles.push(new Circle(x, y, newR));

  // Draws all circles
  for (let c of circles) {
    c.draw();
  }
}

//   Key additions: We compare distance from newest circle to the closest one to it.
