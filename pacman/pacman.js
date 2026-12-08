let x = 0;
let y = 200;
let pac_x = 50;
let pac_y = 150;
let direction = "right";
let radius = pacmanconfig.radius;

document.addEventListener("keydown", (event) => {
  if (event.key === "ArrowUp") {
    direction = "up";
  } else if (event.key === "ArrowDown") {
    direction = "down";
  } else if (event.key === "ArrowLeft") {
    direction = "left";
  } else if (event.key === "ArrowRight") {
    direction = "right";
  }
});

function update(now, dt) {
  const moveStep = speed * (dt || 0);

  if (direction == "up") {
    if (pac_y < 0) {
      pac_y = context.canvas.height + radius;
    } else {
      y -= 1;
      pac_y -= moveStep;
    }

    opentop = pacmanconfig.direction.up.opentop;
    shuttop = pacmanconfig.direction.up.shuttop;
    openbottom = pacmanconfig.direction.up.openbottom;
    shutbottom = pacmanconfig.direction.up.shutbottom;
  }

  if (direction == "down") {
    if (pac_y > context.canvas.height) {
      pac_y = 0 - radius;
    } else {
      y += 1;
      pac_y += moveStep;
    }

    opentop = pacmanconfig.direction.down.opentop;
    shuttop = pacmanconfig.direction.down.shuttop;
    openbottom = pacmanconfig.direction.down.openbottom;
    shutbottom = pacmanconfig.direction.down.shutbottom;
  }

  if (direction == "right") {
    if (pac_x > context.canvas.width) {
      pac_x = 0 - radius;
    } else {
      x += 1;
      pac_x += moveStep;
    }

    opentop = pacmanconfig.direction.right.opentop;
    shuttop = pacmanconfig.direction.right.shuttop;
    openbottom = pacmanconfig.direction.right.openbottom;
    shutbottom = pacmanconfig.direction.right.shutbottom;
  }

  if (direction == "left") {
    if (pac_x  < 0) {
      pac_x = context.canvas.width + radius;
    } else {
      x -= 1;
      pac_x -= moveStep;
    }

    opentop = pacmanconfig.direction.left.opentop;
    shuttop = pacmanconfig.direction.left.shuttop;
    openbottom = pacmanconfig.direction.left.openbottom;
    shutbottom = pacmanconfig.direction.left.shutbottom;
  }

  if (now - lastToggle >= mouthIntervalMs) {
    mouthOpen = !mouthOpen;
    lastToggle = now;
  }
}

function draw(ctx) {
  ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
  draw_grid(ctx);

  const r1 = mouthOpen ? opentop : shuttop;
  const r2 = mouthOpen ? openbottom : shutbottom;

  draw_pacman(ctx, pac_x, pac_y, pacmanconfig.radius, r1, r2, pacmanconfig.color);
}
