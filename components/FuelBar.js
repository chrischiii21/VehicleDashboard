export function renderFuelBar(fuel) {
  const bar = document.createElement('div');
  bar.className = 'bar fuel-bar';
  bar.style.width = `${fuel}%`;
  return bar;
}
