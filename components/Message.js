export function renderMessage(msg) {
  const div = document.createElement('div');
  div.className = 'msg';
  div.textContent = msg || '';
  return div;
}
