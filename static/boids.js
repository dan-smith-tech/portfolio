const BOID_SIZE = 3;
const BOID_COUNT = 15;
const BOID_SPEED = 85;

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

    const dir = Math.random() * Math.PI * 2;
    this.dx = Math.cos(dir);
    this.dy = Math.sin(dir);
  }

  update(delta, others) {
    this.x += this.dx * BOID_SPEED * delta;
    this.y += this.dy * BOID_SPEED * delta;

    if (this.x >= this.bounds.right || this.x <= this.bounds.left) {
      this.dx = -this.dx;
    }
    if (this.y <= this.bounds.top || this.y >= this.bounds.bottom) {
      this.dy = -this.dy;
    }
  }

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
    this.timestamp = performance.now();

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

      const delta = (time - this.timestamp) / 1000;
      this.timestamp = time;

      for (const boid of this.boids) {
        boid.update(
          delta,
          this.boids.filter((element) => element != boid),
        );
        boid.draw(this.ctx);
      }
    };
    requestAnimationFrame(frame);
    return this;
  }
}

new Flock(document.getElementById("boids")).start();
