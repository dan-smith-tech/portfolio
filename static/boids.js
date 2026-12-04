const BOID_SIZE = 3;
const BOID_COUNT = 15;

class Boid {
  constructor(boundsWidth, boundsHeight) {
    this.bounds = {
      width: boundsWidth,
      height: boundsHeight,
      top: BOID_SIZE,
      right: boundsWidth - BOID_SIZE,
      bottom: boundsHeight - BOID_SIZE,
      left: BOID_SIZE,
    };
    this.x = Math.random() * (this.bounds.width - BOID_SIZE * 2) + BOID_SIZE;
    this.y = Math.random() * (this.bounds.height - BOID_SIZE * 2) + BOID_SIZE;
  }

  update(others) {}

  draw(ctx) {
    ctx.beginPath();
    ctx.arc(this.x, this.y, BOID_SIZE, 0, Math.PI * 2);
    ctx.fillStyle = "white";
    ctx.fill();
  }
}

class Flock {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d");

    this.boids = Array.from(
      { length: BOID_COUNT },
      (_, i) => new Boid(this.canvas.clientWidth, this.canvas.clientHeight),
    );

    new ResizeObserver(() => this.resize()).observe(canvas);
    this.resize();
  }

  resize() {
    const dpr = window.devicePixelRatio || 1;
    this.canvas.width = this.canvas.clientWidth * dpr;
    this.canvas.height = this.canvas.clientHeight * dpr;
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  start() {
    const frame = (time) => {
      requestAnimationFrame(frame);
      this.ctx.clearRect(
        0,
        0,
        this.canvas.clientWidth,
        this.canvas.clientHeight,
      );

      for (const boid of this.boids) {
        boid.update(this.boids.filter((element) => element != boid));
        boid.draw(this.ctx);
      }
    };
    requestAnimationFrame(frame);
    return this;
  }
}

new Flock(document.getElementById("boids")).start();
