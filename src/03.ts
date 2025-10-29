
type Origin = {
  x: number;
  y: number;
}

class UIv3 {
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

    // demos
    this.drawOrbs();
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
    this.ctx.reset();
  }

  drawStack() {
    this.ctx.save();
    let origin = this.randomOrigin();
    this.ctx.translate(origin.x, origin.y);
    this.ctx.fillRect(0, 0, 150, 150); // Draw a Black rectangle with default settings
    this.ctx.save(); // Save the original default state

    this.ctx.fillStyle = "#0099ff"; // Make changes to saved settings
    this.ctx.fillRect(15, 15, 120, 120); // Draw a Blue rectangle with new settings
    this.ctx.save(); // Save the current state

    this.ctx.fillStyle = "white"; // Make changes to saved settings
    this.ctx.globalAlpha = 0.5;
    this.ctx.fillRect(30, 30, 90, 90); // Draw a 50%-White rectangle with newest settings

    this.ctx.restore(); // Restore to previous state
    this.ctx.fillRect(45, 45, 60, 60); // Draw a rectangle with restored Blue setting

    this.ctx.restore(); // Restore to original state
    this.ctx.fillRect(60, 60, 30, 30); // Draw a rectangle with restored Black setting
    this.ctx.restore(); 
  }

  randomOrigin(): Origin {
    return {
      x: Math.random() * this.$canvas.width,
      y: Math.random() * this.$canvas.height,
    }
  }

  drawOrbs() {
    this.ctx.save();
    const origin = this.randomOrigin();
    const count = 40;
    this.ctx.translate(origin.x, origin.y)
    // this.circleHelper(100, 5, 5)
    // this.ctx.fill();
    for (let i=0; i < count; i++) {
      this.circleHelper(100, 0, 3);
      this.ctx.fill();
      this.ctx.rotate(radians(360 / count));
    }
    this.ctx.restore();
  }

  circleHelper(x: number, y: number, radius: number) {
    this.ctx.beginPath();
    this.ctx.arc(x, y, radius, 0, Math.PI * 2);
  }

  drawColors(rotate=0) {
    this.ctx.save();
    const origin = {x: 0, y: 0};
    const rows = 6;
    const cols = 6;
    const height = 150;
    const width = 300;
    const rHeight = height / rows;
    const cWidth = width / cols;

    for (let j=1; j <= cols; j++) {
      for (let i=1; i <= rows; i++) {
        const red = Math.floor(256 / rows * i);
        const green = Math.floor(256 / cols * j);
        this.ctx.fillStyle = `rgb(${red} ${green} 0)`
        this.ctx.rotate(Math.PI * 2 / rotate)
        this.ctx.fillRect(origin.x + cWidth * j, origin.y + rHeight * i, cWidth, rHeight);
      }
    }
    this.ctx.restore();
  }

  drawRotateColors(rotate=5) {
    // Not working properly
    this.drawColors(10);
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
    
    this.ctx.save();
    this.ctx.translate(50, 200);

    type ArcArgs = [number, number, number, number, number];

    this.ctx.strokeStyle = "black";
    this.ctx.lineWidth = 1;

    const arcs: Array<ArcArgs> = [
      [this.$canvas.width / 2, 0, 50, radians(0), radians(180)],
      [this.$canvas.width / 2, 100, 50, radians(0), radians(180)],
    ]

    for (let arc of arcs) {
      this.ctx.beginPath();
      this.ctx.arc(...arc);
      this.ctx.stroke();
    }
    this.ctx.restore();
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
  const ui = new UIv3(container);
  // ui.addMethods(drawRects, drawSmiley);
  // ui.getMethodNames();
});