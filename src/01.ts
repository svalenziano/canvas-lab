document.addEventListener("DOMContentLoaded", () => {
  const canvas = document.querySelector("canvas");

  // get reference to 'drawing context'
  if (canvas?.getContext) {
    const ctx = canvas.getContext("2d");  
    if (!ctx) throw new Error("Canvas is unspported ☹️")

    console.log("Got context.  yay!")
    
    ctx.fillStyle = "rgba(154, 182, 115, 1)";
    ctx.fillRect(10, 10, 70, 70);

    ctx.fillStyle = "rgba(110, 68, 182, 0.71)";
    ctx.fillRect(25, 25, 80, 15);

  } else {
    console.error("Canvas is unsupported")
  }
})