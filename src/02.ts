let canvas: HTMLCanvasElement;
let ctx: CanvasRenderingContext2D;

class UI {
  
}

document.addEventListener("DOMContentLoaded", () => {
  ctx = init();
  draw();
})

document.addEventListener("keydown", (ev) => {
  if (ev.key === "w") {
    canvas.height += 100;
    draw();
  } else if (ev.key === "s") {
    canvas.height -= 100;
    draw();
  }
})

function init(): CanvasRenderingContext2D {
  canvas = document.querySelector("canvas") as HTMLCanvasElement;
  const ctx = canvas?.getContext("2d");
  if (!ctx || !canvas) throw new Error("Canvas not found!")

  canvas.width = 300;
  canvas.height = 600;
  return ctx;
}

function radians(degrees:number): number {
  return (Math.PI / 180) * degrees;
}


function draw() {
  ctx.fillRect(25, 25, 100, 100);
  ctx.clearRect(45, 45, 60, 60);
  ctx.strokeRect(50, 50, 50, 50);

  ctx.fillRect(25, 150, 100, 100);
  ctx.clearRect(65, 145, 60, 60);
  ctx.strokeRect(75, 150, 50, 50);

  // draw triangle
  ctx.beginPath();
  ctx.moveTo(75, 350);
  ctx.lineTo(100, 375);
  ctx.lineTo(100, 325);
  ctx.fill();

  // draw smiley face
  ctx.lineWidth = 4;
  ctx.strokeStyle = "red";
  ctx.beginPath();
  ctx.arc(75, 75, 50, 0, Math.PI * 2, true); // Outer circle
  ctx.moveTo(110, 75);
  ctx.arc(75, 75, 35, 0, Math.PI, false); // Mouth (clockwise)
  ctx.moveTo(65, 65);
  ctx.arc(60, 65, 5, 0, Math.PI * 2, true); // Left eye
  ctx.moveTo(95, 65);
  ctx.arc(90, 65, 5, 0, Math.PI * 2, true); // Right eye
  ctx.stroke();

  // Let's draw some arcs
  type ArcArgs = [number, number, number, number, number];

  ctx.strokeStyle = "black";
  ctx.lineWidth = 1;

  const arcs: Array<ArcArgs> = [
    [canvas.width / 2, 300, 50, radians(0), radians(180)]
  ]

  for (let arc of arcs) {
    ctx.beginPath();
    ctx.arc(...arc);
    ctx.stroke();
  }
}