export function renderEngineStatus(engine, power) {
  const span = document.createElement('span');
  span.id = "engine";
  if (!power) {
    span.className = '';
    span.textContent = `🔴 Engine OFF`;
  } else if (engine === 'OK') {
    span.className = 'engine-ok';
    span.textContent = `✅ Engine Status: OK`;
  } else {
    span.className = 'engine-warn';
    span.textContent = `⚠️ Engine Status: ${engine}`;
  }
  return span;
}
