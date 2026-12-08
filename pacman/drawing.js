function draw_pacman(context, x, y, radius, r1, r2, color) {
  context.save();
  context.beginPath();
  context.arc(x, y, radius, r1 * Math.PI, r2 * Math.PI);
  context.lineTo(x, y);
  context.fillStyle = color;
  context.fill();
  context.restore();
}
