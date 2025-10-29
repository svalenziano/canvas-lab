var UIv3 = /** @class */ (function () {
    function UIv3($buttonContainer) {
        this.$buttonContainer = $buttonContainer;
        var canvas = document.querySelector("canvas");
        var c = canvas === null || canvas === void 0 ? void 0 : canvas.getContext("2d");
        if (!canvas || !c)
            throw new Error("Canvas not found");
        canvas.width = 300;
        canvas.height = 600;
        this.$canvas = canvas;
        this.ctx = c;
        this.$methods = [];
        this.addButtons();
        this.enableResize();
    }
    UIv3.prototype.enableResize = function () {
        var _this = this;
        document.addEventListener("keydown", function (ev) {
            if (ev.key === "w") {
                _this.$canvas.height += 100;
            }
            else if (ev.key === "s") {
                _this.$canvas.height -= 100;
            }
        });
    };
    UIv3.prototype.addButtons = function () {
        var _this = this;
        var methods = [];
        for (var _i = 0; _i < arguments.length; _i++) {
            methods[_i] = arguments[_i];
        }
        /*
        - create list item with method.name
        - add listener that calls the method when clicked
        - Add list item to container
        */
        for (var _a = 0, _b = this.getDrawMethods(); _a < _b.length; _a++) {
            var methodName = _b[_a];
            this.$methods.push(methodName);
            var $button = document.createElement("BUTTON");
            $button.textContent = methodName;
            $button.addEventListener("click", function (ev) {
                if (ev.currentTarget) {
                    _this.invokeMethod(ev.currentTarget.textContent);
                }
            });
            this.$buttonContainer.append($button);
        }
    };
    // invokeMethod(methodName:string) {
    //   if (methodName in this && typeof this[methodName] === "function") {
    //     const method = (this[methodName] as Function);
    //     this[methodName]();
    //   }
    // }
    UIv3.prototype.invokeMethod = function (methodName) {
        if (methodName in this) {
            var method = this[methodName];
            if (typeof method === "function") {
                method.call(this);
            }
        }
    };
    UIv3.prototype.getDrawMethods = function () {
        var allMethods = Object.getOwnPropertyNames(this.constructor.prototype);
        return allMethods.filter(function (name) { return name.startsWith("draw"); });
    };
    UIv3.prototype.drawClear = function () {
        this.ctx.clearRect(0, 0, this.$canvas.width, this.$canvas.height);
    };
    UIv3.prototype.drawColors = function () {
        var origin = { x: 0, y: 0 };
        var rows = 6;
        var cols = 6;
        var height = 300;
        var width = 300;
        var rHeight = height / rows;
        var cWidth = width / cols;
        for (var i = 0; i < rows; i++) {
            for (var j = 0; j < cols; j++) {
                var red = Math.floor(256 / rows * i);
                var green = Math.floor(256 / cols * j);
                this.ctx.fillStyle = "rgb(".concat(red, " ").concat(green, " 0)");
                this.ctx.fillRect(origin.x, origin.y, width, height);
            }
        }
    };
    UIv3.prototype.drawTriangle = function () {
        // draw triangle
        this.ctx.beginPath();
        this.ctx.moveTo(75, 350);
        this.ctx.lineTo(100, 375);
        this.ctx.lineTo(100, 325);
        this.ctx.fill();
    };
    UIv3.prototype.drawSmiley = function () {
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
    };
    UIv3.prototype.drawRects = function () {
        this.ctx.fillRect(25, 25, 100, 100);
        this.ctx.clearRect(45, 45, 60, 60);
        this.ctx.strokeRect(50, 50, 50, 50);
        this.ctx.fillRect(25, 150, 100, 100);
        this.ctx.clearRect(65, 145, 60, 60);
        this.ctx.strokeRect(75, 150, 50, 50);
    };
    UIv3.prototype.drawArcs = function () {
        var _a;
        this.ctx.strokeStyle = "black";
        this.ctx.lineWidth = 1;
        var arcs = [
            [this.$canvas.width / 2, 300, 50, radians(0), radians(180)]
        ];
        for (var _i = 0, arcs_1 = arcs; _i < arcs_1.length; _i++) {
            var arc = arcs_1[_i];
            this.ctx.beginPath();
            (_a = this.ctx).arc.apply(_a, arc);
            this.ctx.stroke();
        }
    };
    return UIv3;
}());
function radians(degrees) {
    return (Math.PI / 180) * degrees;
}
// MAIN
///////////////////////////////////////////////////////////
document.addEventListener("DOMContentLoaded", function () {
    // draw();
    var container = document.querySelector("div#buttons");
    var ui = new UI(container);
    // ui.addMethods(drawRects, drawSmiley);
    // ui.getMethodNames();
});
