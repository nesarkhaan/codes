// Draws a single Pac-Man
function draw_pacman(context, x, y, radius, r1, r2, color = "yellow") {
  context.save();
  context.beginPath();
  context.arc(x, y, radius, r1 * Math.PI, r2 * Math.PI);
  context.lineTo(x, y);
  context.fillStyle = color;
  context.fill();
  context.restore();
}

// Single tile (wall or open space)
function draw_space(context, x, y, tilesize, color) {
  context.fillStyle = color;
  context.fillRect(x, y, tilesize, tilesize);
}

function Get_TileSize(context) {
  const cols = pacmanMap[0].length; // 17
  const rows = pacmanMap.length;    // 15
  return Math.min(context.canvas.width / cols, context.canvas.height / rows);
}

let pacmanMap = [
  [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
  [1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1],
  [1, 0, 1, 1, 0, 1, 1, 0, 1, 0, 1, 1, 0, 1, 1, 0, 1],
  [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
  [1, 0, 1, 1, 0, 1, 0, 1, 1, 1, 0, 1, 0, 1, 1, 0, 1],
  [1, 0, 0, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 0, 0, 1],
  [1, 1, 1, 1, 0, 1, 1, 0, 0, 0, 1, 1, 0, 1, 1, 1, 1],
  [0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0],
  [1, 1, 1, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 1, 1, 1],
  [1, 0, 0, 0, 0, 0, 0, 1, 1, 1, 0, 0, 0, 0, 0, 0, 1],
  [1, 0, 1, 1, 0, 1, 0, 0, 0, 0, 0, 1, 0, 1, 1, 0, 1],
  [1, 0, 0, 1, 0, 1, 1, 1, 0, 1, 1, 1, 0, 1, 0, 0, 1],
  [1, 1, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 1, 1],
  [1, 0, 0, 0, 0, 1, 1, 0, 1, 0, 1, 1, 0, 0, 0, 0, 1],
  [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
];

function draw_map(context) {
  const TILE_SIZE = Get_TileSize(context);

  for (let row = 0; row < pacmanMap.length; row++) {
    for (let col = 0; col < pacmanMap[row].length; col++) {
      const x = col * TILE_SIZE;
      const y = row * TILE_SIZE;
      const tile = pacmanMap[row][col];

      if (tile === 1) {
        draw_space(context, x, y, TILE_SIZE, "blue");
      } else if (tile === 0) {
        draw_space(context, x, y, TILE_SIZE, "black");
      }
    }
  }
}

function isWall(x, y, tileSize) {
  const col = Math.floor(x / tileSize);
  const row = Math.floor(y / tileSize);

  // Block top/bottom out-of-bounds
  if (row < 0 || row >= pacmanMap.length) {
    return true;
  }

  // Allow wrapping only through the side tunnel on row 7
  if (col < 0 || col >= pacmanMap[0].length) {
    return row !== 7;
  }

  return pacmanMap[row][col] === 1;
}

function canMoveTo(nextX, nextY, radius, tileSize) {
  const d = radius * 0.7071;
  const probes = [
    [nextX + radius, nextY],
    [nextX - radius, nextY],
    [nextX, nextY + radius],
    [nextX, nextY - radius],
    [nextX + d, nextY + d],
    [nextX - d, nextY + d],
    [nextX + d, nextY - d],
    [nextX - d, nextY - d],
  ];

  for (const [px, py] of probes) {
    if (isWall(px, py, tileSize)) {
      return false;
    }
  }
  return true;
}

function draw(ctx) {
  ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
  draw_map(ctx);

  const r1 = mouthOpen ? opentop : shuttop;
  const r2 = mouthOpen ? openbottom : shutbottom;

  draw_pacman(ctx, pac_x, pac_y, pacmanconfig.radius, r1, r2, pacmanconfig.color);
}