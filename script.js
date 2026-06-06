const canvas = document.getElementById("chipCanvas");
const ctx = canvas.getContext("2d");

function drawRoundedRect(x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function drawChip() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
  gradient.addColorStop(0, "#1b2f4a");
  gradient.addColorStop(0.46, "#0e1828");
  gradient.addColorStop(1, "#0a141f");
  ctx.fillStyle = gradient;
  drawRoundedRect(150, 92, 620, 500, 24);
  ctx.fill();

  ctx.strokeStyle = "rgba(162, 190, 225, 0.28)";
  ctx.lineWidth = 2;
  drawRoundedRect(150, 92, 620, 500, 24);
  ctx.stroke();

  for (let i = 0; i < 28; i += 1) {
    const x = 126 + i * 24;
    ctx.fillStyle = i % 3 === 0 ? "#2fe6d6" : "rgba(174, 195, 221, 0.58)";
    ctx.fillRect(x, 70, 10, 18);
    ctx.fillRect(x, 596, 10, 18);
  }

  for (let i = 0; i < 20; i += 1) {
    const y = 128 + i * 22;
    ctx.fillStyle = i % 4 === 0 ? "#3578e5" : "rgba(174, 195, 221, 0.52)";
    ctx.fillRect(126, y, 18, 10);
    ctx.fillRect(776, y, 18, 10);
  }

  const modules = [
    [210, 154, 150, 98, "#00a89d", "CPU"],
    [390, 154, 220, 98, "#3578e5", "NoC"],
    [640, 154, 82, 98, "#d94b5c", "I/O"],
    [210, 284, 210, 92, "#d89b2b", "MEM"],
    [450, 284, 140, 92, "#7c5cff", "SEC"],
    [620, 284, 102, 92, "#47a85b", "VER"],
    [210, 410, 512, 108, "#8fb3e8", "Reference platform"],
  ];

  modules.forEach(([x, y, w, h, color, label]) => {
    ctx.fillStyle = "rgba(255, 255, 255, 0.055)";
    drawRoundedRect(x, y, w, h, 12);
    ctx.fill();
    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    drawRoundedRect(x, y, w, h, 12);
    ctx.stroke();
    ctx.fillStyle = color;
    ctx.font = "700 22px Segoe UI, Arial";
    ctx.fillText(label, x + 18, y + 42);
    ctx.fillStyle = "rgba(233, 243, 255, 0.58)";
    ctx.font = "12px Segoe UI, Arial";
    ctx.fillText("configurable IP block", x + 18, y + 68);
  });

  ctx.strokeStyle = "rgba(47, 230, 214, 0.55)";
  ctx.lineWidth = 2;
  for (let y = 264; y <= 396; y += 44) {
    ctx.beginPath();
    ctx.moveTo(248, y);
    ctx.bezierCurveTo(350, y + 16, 430, y - 24, 530, y + 8);
    ctx.bezierCurveTo(600, y + 30, 670, y - 18, 720, y + 10);
    ctx.stroke();
  }

  ctx.fillStyle = "rgba(47, 230, 214, 0.86)";
  const t = (Date.now() / 800) % 1;
  for (let i = 0; i < 8; i += 1) {
    const x = 236 + ((i * 74 + t * 120) % 500);
    const y = 262 + (i % 4) * 44;
    ctx.beginPath();
    ctx.arc(x, y, 4, 0, Math.PI * 2);
    ctx.fill();
  }
}

function animate() {
  drawChip();
  window.requestAnimationFrame(animate);
}

animate();
