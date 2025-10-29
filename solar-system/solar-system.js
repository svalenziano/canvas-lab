const sun = new Image();
const moon = new Image();
const earth = new Image();
const $canvas = document.getElementById("canvas");
const ctx = $canvas.getContext("2d");

const EARTH = {}
EARTH.revolutionsPerMinute = 1;  // modify if you want a faster orbit
EARTH.radiansPerSecond = (2 * Math.PI) / (60 / EARTH.revolutionsPerMinute);
EARTH.radiansPerMillisecond = EARTH.radiansPerSecond / 1000;

const MOON = {}
MOON.revolutionsPerMinute = 10;  // modify if you want a faster orbit
MOON.radiansPerSecond = (2 * Math.PI) / (60 / MOON.revolutionsPerMinute);
MOON.radiansPerMillisecond = MOON.radiansPerSecond / 1000;

// Performs setup and draws initial frame
function init() {
  sun.src = "canvas_sun.png";
  moon.src = "canvas_moon.png";
  earth.src = "canvas_earth.png";
  window.requestAnimationFrame(draw);
}

// Draws an individual frame, recursively
function draw() {
  
  // New shapes are drawn behind the existing canvas content.
  ctx.globalCompositeOperation = "destination-over";  

  ctx.clearRect(0, 0, $canvas.width, $canvas.height); // clear canvas

  ctx.fillStyle = "rgb(0 0 0 / 40%)";  // Black shadow
  ctx.strokeStyle = "rgb(0 153 255 / 40%)";  // earth orbit line
  ctx.save();
  ctx.translate($canvas.width / 2, $canvas.height / 2);  // ??

  // Earth
  const time = new Date();
  
  // Earth makes one revolution every 60 seconds
  // Note that 60000 is 60 * 1000 (1000 miliseconds in one second)
  ctx.rotate(
    EARTH.radiansPerSecond * time.getSeconds() +
      EARTH.radiansPerMillisecond * time.getMilliseconds(),
  );
  
  ctx.translate(105, 0);
  ctx.fillRect(0, -12, 40, 24); // Earth's Shadow
  ctx.drawImage(earth, earth.width / 2 * -1, earth.height / 2 * -1);

  // Moon
  drawMoon(time);

  ctx.restore();

  ctx.beginPath();
  ctx.arc(150, 150, 105, 0, Math.PI * 2, false); // Earth orbit
  ctx.stroke();

  ctx.drawImage(sun, 0, 0, 300, 300);

  window.requestAnimationFrame(draw);  // recursive call ("keep on drawing!")
}

// Extracted this function just to make sure it would work
function drawMoon(time) {
  ctx.save();
  ctx.rotate(
    MOON.radiansPerSecond * time.getSeconds() +
      MOON.radiansPerMillisecond * time.getMilliseconds(),
  );
  ctx.translate(0, 28.5);  // Moon's orbit around earth
  ctx.drawImage(moon, moon.width / 2 * -1, moon.height / 2 * -1);
  ctx.restore();
}

init();