'use strict';
// Escala las cantidades de la etiqueta según las porciones elegidas.
const etiqueta = document.querySelector('.label');
const nodos = [];
const walker = document.createTreeWalker(etiqueta, NodeFilter.SHOW_TEXT);
while (walker.nextNode()) {
  const n = walker.currentNode;
  const p = n.parentElement;
  if (p.closest('.note, header')) continue;
  const esCaloria = p.matches('.calories-info > span');
  if (esCaloria || /\d\s?(g|mg|mcg|%)/.test(n.textContent)) nodos.push({ n, original: n.textContent, esCaloria });
}
const f = (x) => String(Math.round(x * 10) / 10);
const control = document.getElementById('porciones');
control.addEventListener('input', () => {
  const k = Number(control.value);
  document.getElementById('n').textContent = k;
  nodos.forEach(({ n, original, esCaloria }) => {
    n.textContent = esCaloria ? f(Number(original) * k) : original.replace(/(\d+(?:\.\d+)?)(\s?(?:mcg|mg|g|%))/g, (_, num, u) => f(num * k) + u);
  });
});
