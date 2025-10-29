let canvas: HTMLCanvasElement;

class UI {
  protected $methods: string[];
  protected ctx: CanvasRenderingContext2D;
  protected $canvas: HTMLCanvasElement;

  constructor(
    protected $buttonContainer: HTMLDivElement,
  ) {
    const canvas = document.querySelector("canvas") as HTMLCanvasElement;
    const c = canvas?.getContext("2d");

    if (!canvas || !c) throw new Error("Canvas not found")

    canvas.width = 300;
    canvas.height = 600;

    this.$canvas = canvas;
    this.ctx = c;
    this.$methods = [];
    this.addButtons();
    this.enableResize();
  }

  enableResize() {
    document.addEventListener("keydown", (ev) => {
      if (ev.key === "w") {
        this.$canvas.height += 100;
      } else if (ev.key === "s") {
        this.$canvas.height -= 100;
      }
    });
  }

  addButtons(...methods: string[]) {
    /*
    - create list item with method.name
    - add listener that calls the method when clicked
    - Add list item to container
    */
    for (let methodName of this.getDrawMethods()) {
      this.$methods.push(methodName);
      
      const $button = document.createElement("BUTTON");

      $button.textContent = methodName;
      $button.addEventListener("click", (ev) => {
        if (ev.currentTarget) {
          this.invokeMethod((ev.currentTarget as any).textContent as string);
        }
      });
      this.$buttonContainer.append($button);
    }
  }

  // invokeMethod(methodName:string) {
  //   if (methodName in this && typeof this[methodName] === "function") {
  //     const method = (this[methodName] as Function);
  //     this[methodName]();
  //   }
  // }
  invokeMethod(methodName: string) {
    if (methodName in this) {
      const method = (this as any)[methodName];
      if (typeof method === "function") {
        method.call(this);
      }
    }
  }

  getDrawMethods() {
    const allMethods = Object.getOwnPropertyNames(this.constructor.prototype);
    return allMethods.filter((name: string) => name.startsWith("draw"));
  }

  drawClear() {
    this.ctx.clearRect(0, 0, this.$canvas.width, this.$canvas.height)
  }

  drawTriangle() {
    // draw triangle
    this.ctx.beginPath();
    this.ctx.moveTo(75, 350);
    this.ctx.lineTo(100, 375);
    this.ctx.lineTo(100, 325);
    this.ctx.fill();
  }

  drawSmiley() {
    // draw smiley face
    this.ctx.lineWidth = 4;
    this.ctx.strokeStyle = "red";
    this.ctx.beginPath();
    this.ctx.arc(75, 75, 50, 0, Math.PI * 2, true); // Outer circle
    this.ctx.moveTo(110, 75);
    this.ctx.arc(75, 75, 35, 0, Math.PI, false); // Mouth (clockwise)
    this.ctx.moveTo(65, 65);
    this.ctx.arc(60, 65, 5, 0, Math.PI * 2, true); // Left eye
    this.ctx.moveTo(95, 65);
    this.ctx.arc(90, 65, 5, 0, Math.PI * 2, true); // Right eye
    this.ctx.stroke();
  }

  drawRects() {
    this.ctx.fillRect(25, 25, 100, 100);
    this.ctx.clearRect(45, 45, 60, 60);
    this.ctx.strokeRect(50, 50, 50, 50);

    this.ctx.fillRect(25, 150, 100, 100);
    this.ctx.clearRect(65, 145, 60, 60);
    this.ctx.strokeRect(75, 150, 50, 50);
  }

  drawArcs() {
        // Let's draw some arcs
    type ArcArgs = [number, number, number, number, number];

    this.ctx.strokeStyle = "black";
    this.ctx.lineWidth = 1;

    const arcs: Array<ArcArgs> = [
      [this.$canvas.width / 2, 300, 50, radians(0), radians(180)]
    ]

    for (let arc of arcs) {
      this.ctx.beginPath();
      this.ctx.arc(...arc);
      this.ctx.stroke();
    }
  }

}


function radians(degrees:number): number {
  return (Math.PI / 180) * degrees;
}






// MAIN
///////////////////////////////////////////////////////////
document.addEventListener("DOMContentLoaded", () => {
  // draw();
  const container = document.querySelector("div#buttons") as HTMLDivElement;
  const ui = new UI(container);
  // ui.addMethods(drawRects, drawSmiley);
  // ui.getMethodNames();
});