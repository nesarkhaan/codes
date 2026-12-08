let x = 0;
let y = 200;
let direction = "right";
let radius = pacmanconfig.radius;

const initTileSize = Get_TileSize(context);
let pac_x = (1 + 0.5) * initTileSize;
let pac_y = (1 + 0.5) * initTileSize;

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

function laneCenter(pos, tileSize) {
  return (Math.floor(pos / tileSize) + 0.5) * tileSize;
}

function update(now, dt) {
  const moveStep = speed * (dt || 0);
  const TILE_SIZE = Get_TileSize(context);
  const moveRadius = Math.min(radius, TILE_SIZE * 0.35);

  let nextX = pac_x;
  let nextY = pac_y;

  if (direction == "up") {
    nextY -= moveStep;
    nextX = laneCenter(pac_x, TILE_SIZE);
    opentop = pacmanconfig.direction.up.opentop;
    shuttop = pacmanconfig.direction.up.shuttop;
    openbottom = pacmanconfig.direction.up.openbottom;
    shutbottom = pacmanconfig.direction.up.shutbottom;
  }

  if (direction == "down") {
    nextY += moveStep;
    nextX = laneCenter(pac_x, TILE_SIZE);
    opentop = pacmanconfig.direction.down.opentop;
    shuttop = pacmanconfig.direction.down.shuttop;
    openbottom = pacmanconfig.direction.down.openbottom;
    shutbottom = pacmanconfig.direction.down.shutbottom;
  }

  if (direction == "right") {
    nextX += moveStep;
    nextY = laneCenter(pac_y, TILE_SIZE);
    opentop = pacmanconfig.direction.right.opentop;
    shuttop = pacmanconfig.direction.right.shuttop;
    openbottom = pacmanconfig.direction.right.openbottom;
    shutbottom = pacmanconfig.direction.right.shutbottom;
  }

  if (direction == "left") {
    nextX -= moveStep;
    nextY = laneCenter(pac_y, TILE_SIZE);
    opentop = pacmanconfig.direction.left.opentop;
    shuttop = pacmanconfig.direction.left.shuttop;
    openbottom = pacmanconfig.direction.left.openbottom;
    shutbottom = pacmanconfig.direction.left.shutbottom;
  }

  const mapWidth = pacmanMap[0].length * TILE_SIZE;
  const row7CenterY = (7 + 0.5) * TILE_SIZE;
  if (Math.abs(pac_y - row7CenterY) < TILE_SIZE * 0.5) {
    if (nextX < -moveRadius) {
      nextX = mapWidth + moveRadius;
    } else if (nextX > mapWidth + moveRadius) {
      nextX = -moveRadius;
    }
  }

  if (canMoveTo(nextX, nextY, moveRadius, TILE_SIZE)) {
    if (nextX > pac_x) x += 1;
    else if (nextX < pac_x) x -= 1;

    if (nextY > pac_y) y += 1;
    else if (nextY < pac_y) y -= 1;

    pac_x = nextX;
    pac_y = nextY;
  }

  if (now - lastToggle >= mouthIntervalMs) {
    mouthOpen = !mouthOpen;
    lastToggle = now;
  }
}