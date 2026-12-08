//Pacman configuration

let pacmanconfig = {
  radius: 16,
  color: "red",
  direction: {
    right: {
      opentop: 0.2,
      shuttop: 0.0,
      openbottom: 1.8,
      shutbottom: 2.0,
    },
    left: {
      opentop: 1.2,
      shuttop: 0.0,
      openbottom: 0.8,
      shutbottom: 2.0,
    },
    up: {
      opentop: 1.7,
      shuttop: 0.0,
      openbottom: 1.3,
      shutbottom: 2.0,
    },
    down: {
      opentop: 0.7,
      shuttop: 0.0,
      openbottom: 0.3,
      shutbottom: 2.0,
    },
  },
};


let mouthOpen = true;
let changeDirection = false;
let lastToggle = performance.now();
const mouthIntervalMs = 250;

let lastTime = performance.now();
let speed = 180; // pixels per second

let opentop = pacmanconfig.direction.right.opentop;
let shuttop = pacmanconfig.direction.right.shuttop;
let openbottom = pacmanconfig.direction.right.openbottom;
let shutbottom = pacmanconfig.direction.right.shutbottom;



