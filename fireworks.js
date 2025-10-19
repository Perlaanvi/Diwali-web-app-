const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let fireworks = [];

function random(min, max) {
  return Math.random() * (max - min) + min;
}

class Firework {
  constructor(x, y, colors) {
    this.x = x;
    this.y = y;
    this.colors = colors;
    this.particles = [];

    for (let i = 0; i < 40; i++) {
      this.particles.push({
        x: this.x,
        y: this.y,
        angle: Math.random() * 2 * Math.PI,
        speed: random(1, 6),
        radius: 2,
        opacity: 1,
        decay: random(0.01, 0.02)
      });
    }
  }

  update() {
    this.particles.forEach(p => {
      p.x += Math.cos(p.angle) * p.speed;
      p.y += Math.sin(p.angle) * p.speed + 0.5; 
      p.opacity -= p.decay;
    });
    this.particles = this.particles.filter(p => p.opacity > 0);
  }

  draw() {
    this.particles.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, 2 * Math.PI);
      ctx.fillStyle = `rgba(${this.colors}, ${p.opacity})`;
      ctx.fill();
    });
  }
}

function animate() {
  ctx.fillStyle = "rgba(0, 0, 0, 0.2)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  fireworks.forEach(firework => {
    firework.update();
    firework.draw();
  });

  fireworks = fireworks.filter(fw => fw.particles.length > 0);
  requestAnimationFrame(animate);
}

setInterval(() => {
  const x = random(100, canvas.width - 100);
  const y = random(50, canvas.height / 2);
  const color = `${Math.floor(random(100,255))}, ${Math.floor(random(100,255))}, ${Math.floor(random(100,255))}`;
  fireworks.push(new Firework(x, y, color));
}, 700);

animate();

window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});
