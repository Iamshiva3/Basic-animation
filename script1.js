const page = document.getElementById('page');
const getStep = () => Math.round(Math.min(window.innerWidth, window.innerHeight) * 0.85);
let position = { x: 0, y: 0 };

const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

function updatePage() {
  page.style.transform = `translate(${position.x}px, ${position.y}px)`;
}

function bounds() {
  return {
    minX: -window.innerWidth,
    maxX: 0,
    minY: -window.innerHeight,
    maxY: 0,
  };
}

function move(dx, dy) {
  const limit = bounds();
  position.x = clamp(position.x + dx, limit.minX, limit.maxX);
  position.y = clamp(position.y + dy, limit.minY, limit.maxY);
  updatePage();
}

function applyDirection(direction) {
  const step = getStep();
  if (direction === 'up') move(0, step);
  if (direction === 'down') move(0, -step);
  if (direction === 'left') move(step, 0);
  if (direction === 'right') move(-step, 0);
}

window.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowUp') applyDirection('up');
  if (event.key === 'ArrowDown') applyDirection('down');
  if (event.key === 'ArrowLeft') applyDirection('left');
  if (event.key === 'ArrowRight') applyDirection('right');
});

window.addEventListener('resize', updatePage);
updatePage();
