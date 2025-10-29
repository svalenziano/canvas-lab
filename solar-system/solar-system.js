const sun = new Image();
const moon = new Image();
const earth = new Image();
const $canvas = document.getElementById("canvas");
const ctx = $canvas.getContext("2d");

const EARTH = {
  revolutionsPerMinute: 1,
  radiansPerSecond: (2 * Math.PI) / (60 / this.revolutionsPerMinute),
  radiansPerMillisecond: (2 * Math.PI) / (60 / this.revolutionsPerMinute) / 1000,
}

function init() {
  sun.src = "canvas_sun.png";
  moon.src = "canvas_moon.png";
  earth.src = "canvas_earth.png";
  window.requestAnimationFrame(draw);
}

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
    ((2 * Math.PI) / 60) * time.getSeconds() +
      ((2 * Math.PI) / 60000) * time.getMilliseconds(),
  );
  
  ctx.translate(105, 0);
  ctx.fillRect(0, -12, 40, 24); // Earth's Shadow
  ctx.drawImage(earth, -12, -12);

  // Moon
  ctx.save();
  ctx.rotate(
    ((2 * Math.PI) / 6) * time.getSeconds() +
      ((2 * Math.PI) / 6000) * time.getMilliseconds(),
  );
  ctx.translate(0, 28.5);  // Moon's orbit around earth
  ctx.drawImage(moon, -3.5, -3.5);
  ctx.restore();

  ctx.restore();

  ctx.beginPath();
  ctx.arc(150, 150, 105, 0, Math.PI * 2, false); // Earth orbit
  ctx.stroke();

  ctx.drawImage(sun, 0, 0, 300, 300);

  window.requestAnimationFrame(draw);
}

init();