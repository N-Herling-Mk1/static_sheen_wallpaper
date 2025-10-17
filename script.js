const canvas = document.getElementById("binary-canvas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const fontSize = 16;
const columns = Math.floor(canvas.width / fontSize);
const rows = Math.floor(canvas.height / fontSize);

const binaryGrid = [];

// Fill grid with random 0s and 1s
for (let y = 0; y < rows; y++) {
  binaryGrid[y] = [];
  for (let x = 0; x < columns; x++) {
    binaryGrid[y][x] = Math.random() < 0.5 ? "0" : "1";
  }
}

// Shimmer settings
const shimmerWidth = 150;       // How wide the shimmer spreads
const shimmerDuration = 6000;   // Time for one shimmer (in ms)
const shimmerAmplitude = 0.8;   // Max extra brightness
const baseAlpha = 0.2;          // Base brightness

function draw(timestamp) {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.font = `${fontSize}px monospace`;
  ctx.textBaseline = "top";

  const t = (timestamp % shimmerDuration) / shimmerDuration; // 0 → 1
  const maxDiagonal = canvas.width + canvas.height;
  const shimmerProgress = -canvas.width + t * (maxDiagonal + shimmerWidth * 2);

  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < columns; x++) {
      const char = binaryGrid[y][x];
      const posX = x * fontSize;
      const posY = y * fontSize;

      // Diagonal projection: x - y = constant
      const shimmerLinePos = posX - posY;
      const dist = shimmerLinePos - shimmerProgress;

      let alpha = baseAlpha;

      if (Math.abs(dist) < shimmerWidth) {
        const wave = Math.sin((dist / shimmerWidth) * Math.PI);
        alpha += shimmerAmplitude * Math.max(0, wave); // 🔥 No negative dip
      }

      ctx.fillStyle = `rgba(0, 255, 0, ${alpha})`;
      ctx.shadowColor = `rgba(0, 255, 0, ${alpha})`;
      ctx.shadowBlur = alpha > 0.5 ? 6 : 0;

      ctx.fillText(char, posX, posY);
    }
  }

  requestAnimationFrame(draw);
}

requestAnimationFrame(draw);

window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});
