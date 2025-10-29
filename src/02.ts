let canvas: HTMLCanvasElement;
let ctx: CanvasRenderingContext2D;

class UI {
  protected $methods: {[key: string]: Function};

  constructor(
    protected $container: HTMLDivElement,
    protected ctx: CanvasRenderingContext2D,
  ) {
    this.$methods = {};
  }

  addMethods(...methods: Function[]) {
    /*
    - create list item with method.name
    - add listener that calls the method when clicked
    - Add list item to container
    */
    for (let method of methods) {
      this.$methods[method.name] = method;
      
      const $button = document.createElement("BUTTON");

      $button.textContent = method.name;
      $button.addEventListener("click", (ev) => {
        if (ev.currentTarget) {
          this.invokeMethod((ev.currentTarget as any).textContent as string);
        }
      });
      this.$container.append($button);
    }
  }

  invokeMethod(methodName:string) {
    this.$methods[methodName]();
  }

  getDrawMethods() {
    const allMethods = Object.getOwnPropertyNames(this.constructor.prototype);
    return allMethods.filter((name: string) => name.startsWith("draw"));
  }

  drawTriangle() {
    // draw triangle
    this.ctx.beginPath();
    this.ctx.moveTo(75, 350);
    this.ctx.lineTo(100, 375);
    this.ctx.lineTo(100, 325);
    this.ctx.fill();
  }

}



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



function drawSmiley() {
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
}

function drawRects() {
  ctx.fillRect(25, 25, 100, 100);
  ctx.clearRect(45, 45, 60, 60);
  ctx.strokeRect(50, 50, 50, 50);

  ctx.fillRect(25, 150, 100, 100);
  ctx.clearRect(65, 145, 60, 60);
  ctx.strokeRect(75, 150, 50, 50);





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


// MAIN
///////////////////////////////////////////////////////////
document.addEventListener("DOMContentLoaded", () => {
  ctx = init();
  // draw();
  const container = document.querySelector("div#buttons") as HTMLDivElement;
  const ui = new UI(container, ctx);
  ui.addMethods(drawRects, drawSmiley);
  ui.getMethodNames();
});

document.addEventListener("keydown", (ev) => {
  if (ev.key === "w") {
    canvas.height += 100;
  } else if (ev.key === "s") {
    canvas.height -= 100;
  }
});