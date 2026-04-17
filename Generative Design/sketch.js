// P_2_2_4_02
//
// Generative Gestaltung – Creative Coding im Web
// ISBN: 978-3-87439-902-9, First Edition, Hermann Schmidt, Mainz, 2018
// Benedikt Groß, Hartmut Bohnacker, Julia Laub, Claudius Lazzeroni
// with contributions by Joey Lee and Niels Poldervaart
// Copyright 2018
//
// http://www.generative-gestaltung.de
//
// Licensed under the Apache License, Version 2.0 (the "License");
// you may not use this file except in compliance with the License.
// You may obtain a copy of the License at http://www.apache.org/licenses/LICENSE-2.0
// Unless required by applicable law or agreed to in writing, software
// distributed under the License is distributed on an "AS IS" BASIS,
// WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
// See the License for the specific language governing permissions and
// limitations under the License.

/**
 * limited diffusion aggregation
 *
 * KEYS
 * 1 : toggle draw original position of circles
 * s : save png
 */

// Exercise 6: Full System
// Global Variables
let maxCount = 5000; // stops infinite growth
let circles = [];
let drawGhosts = false;

class Circle {
  constructor(x, y, r) {
    // each circle has an X,Y value and a size r, original x + y used for debugging.
    this.x = x;
    this.y = y;
    this.r = r;

    //stores original positions.
    this.originalX = x;
    this.originalY = y;
  }

  draw(isFirst = false) {
    if (isFirst) {
      noFill();
    } else {
      fill(50, 0, 0);
    }
    // this.r*2 because were storing radius, and we need to diameter, which is radius * 2
    ellipse(this.x, this.y, this.r * 2);
  }

  drawGhost() {
    // this shows where the circle wanted to be, before snapping to the nearest circle instead
    fill(230);
    ellipse(this.originalX, this.originalY, this.r * 2);
    line(this.originalX, this.originalY, this.x, this.y);
  }
}

function setup() {
  createCanvas(800, 800);

  // first circle to start growth
  circles.push(new Circle(width / 2, height / 2, 360));
}

function draw() {
  background(255);

  strokeWeight(0.5);
  noFill();

  // create a random set of parameters
  // Ensures random circle sizes and direction of growth
  let newR = random(1, 7);
  let newX = random(newR, width - newR);
  let newY = random(newR, height - newR);

  let closestDist = Infinity;
  let closestCircle = null;

  // finds out what the closest existing circle is.
  for (let c of circles) {
    // let d formula to calculate distance between new circle and closest circle.
    let d = dist(newX, newY, c.x, c.y);
    // d < closestDist to find and attach to nearest circle
    if (d < closestDist) {
      closestDist = d;
      closestCircle = c;
    }
  }

  // calculates angle toward closest circle
  // without atan2, we'd only know the distance not the direction
  let angle = atan2(newY - closestCircle.y, newX - closestCircle.x);

  // Makes new circle touch previous circle.
  let newCircle = new Circle(
    // Converting Angle to Position
    closestCircle.x + cos(angle) * (closestCircle.r + newR), //cos(angle) -> Horizontal direction
    closestCircle.y + sin(angle) * (closestCircle.r + newR), //sin(angle) -> Vertical direction
    // Multiplys by distance, r1 + r2 = distance between centers.
    // So the Horizontal angle is multiplyed by the distance between centers.
    // Starts at the closest circle, moves in the correct direction, and stops exactly where the edges touch
    newR,
    newX,
    newY,
  );

  circles.push(newCircle);

  if (drawGhosts) {
    for (let i = 1; i < circles.length; i++) {
      circles[i].drawGhost();
    }
  }

  // draws actual circles
  for (let i = 0; i < circles.length; i++) {
    circles[i].draw(i === 0);
  }

  if (circles.length >= maxCount) {
    noLoop();
  }
}

function keyReleased() {
  if (key === "s" || key === "S") {
    saveCanvas("dla", "png");
  }

  if (key === "1") {
    drawGhosts = !drawGhosts;
  }
}
