const canvasWidth = 800;
const canvasHeight = 600;
const snake = [];
const w = 40;
var cols;
var rows;
var direction = "east";
var food;
var ateThisRound;
var moved = false;
var dead = false;
var ouch = new Audio('ouch.mp3')

function setup() {
  var cnv = createCanvas(canvasWidth, canvasHeight);
  var x = (windowWidth - width) / 2;
  var y = (windowHeight - height) / 2;
  cnv.position(x, y);
  cols = floor(canvasWidth / w);
  rows = floor(canvasHeight / w);
  direction = "east";
  snake.push(new Cell(2, 2));
  snake.push(new Cell(3, 2));
  snake.push(new Cell(4, 2, "head"));
  food = spawnFood();
  frameRate(10);
}

function draw() {
  moved = false;
  background(166, 247, 198); // #a6f7c6
  snake.forEach((cell) => {
    cell.render();
  });
  slither();
  checkDeath();
  if (snakeAte()) {
    grow();
    food = spawnFood();
  }
  food.render();
}

function checkDeath() {
  var head = snake.at(-1);
  for (var cell of snake) {
    if (head === cell) {
      continue;
    }
    if (cell.x === head.x && cell.y === head.y) {
      dead = true;
      fill(80, 0, 0, 200)
      rect(0, 0, canvasWidth, canvasHeight)
      ouch.play()
      noLoop();
    }
  }
}

function grow() {
  var tail = snake[0];
  for (var i = 0; i < 2; i++) {
    snake.unshift(new Cell(tail.x, tail.y));
  }
}

function snakeAte() {
  var head = snake.at(-1);
  if (head.x === food.x && head.y === food.y) {
    return true;
  }
  return false;
}

function indexToCoords(index) {
  var x = index % cols;
  var y = floor(index / cols);
  return [x, y];
}

function coordsToIndex(x, y) {
  return x + y * cols;
}

function spawnFood() {
  var squares = cols * rows;
  var r = floor(random(0, squares));
  var validSquare = false;
  while (!validSquare) {
    validSquare = true
    for (var cell of snake) {
      if (r === coordsToIndex(cell.x, cell.y)) {
        r = (r + 1) % squares;
        validSquare = false
        break
      }
    } 
  }

  var x = indexToCoords(r)[0];
  var y = indexToCoords(r)[1];

  return new Cell(x, y, "food");
}

function slither() {
  var oldHead = snake.at(-1);
  var head = new Cell(oldHead.x, oldHead.y, "head");
  if (direction === "north") {
    head.y -= 1;
  }
  if (direction === "east") {
    head.x += 1;
  }
  if (direction === "south") {
    head.y += 1;
  }
  if (direction === "west") {
    head.x -= 1;
  }

  if (head.x < 0) {
    head.x = cols - 1;
  }
  if (head.x > cols - 1) {
    head.x = 0;
  }
  if (head.y < 0) {
    head.y = rows - 1;
  }
  if (head.y > rows - 1) {
    head.y = 0;
  }

  snake.at(-1).type = "body";
  snake.push(head);
  snake.shift();

  // add collision detection here
}

function keyPressed() {
  if (key === "ArrowUp" && direction !== "south" && !moved) {
    direction = "north";
    moved = true;
  }
  if (key === "ArrowRight" && direction !== "west" && !moved) {
    direction = "east";
    moved = true;
  }
  if (key === "ArrowDown" && direction !== "north" && !moved) {
    direction = "south";
    moved = true;
  }
  if (key === "ArrowLeft" && direction !== "east" && !moved) {
    direction = "west";
    moved = true;
  }
  if (key === " ") {
    // spacebar
    noLoop();
    redraw();
    console.log([food.x, food.y]);
  }
  if (key === "a" && !dead) {
    loop();
  }
  console.log(key);
}

class Cell {
  constructor(x, y, type = "body") {
    this.x = x;
    this.y = y;
    this.type = type;
  }

  render() {
    var x = this.x * w;
    var y = this.y * w;
    noStroke();
    if (this.type === "head") {
      fill(36, 94, 17); // #245e11
    } else if (this.type === "food") {
      fill(209, 8, 8); // #d10808
    } else {
      fill(28, 138, 42); // #1c8a2a
    }
    rect(x, y, w);
  }
}
