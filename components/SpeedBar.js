export function renderSpeedBar(speed) {
  const bar = document.createElement('div');
  bar.className = 'bar speed-bar';
  bar.style.width = `${speed}%`;
  return bar;
}
