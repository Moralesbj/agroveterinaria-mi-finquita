// El botón de WhatsApp se guarda mientras la página se mueve. Al detenerse busca,
// abajo a la derecha, un lugar donde no tape botones, filtros ni textos.
const flota = document.querySelector('[data-flota]');
const boton = flota.matches('.flota-boton') ? flota : flota.querySelector('.flota-boton');
const controles = 'a, button, input, select, summary, .buscador';
const puntos = [0.03, 0.35, 0.65, 0.97].flatMap((x) => [0.03, 0.2, 0.4, 0.6, 0.8, 0.97].map((y) => [x, y]));

/** Verdadero si alguna línea de texto del elemento cruza el cuadro. */
function hayTexto(el, c) {
  for (const n of el.childNodes) {
    if (n.nodeType !== 3 || !n.data.trim()) continue;
    const r = document.createRange();
    r.selectNodeContents(n);
    for (const l of r.getClientRects()) if (l.right > c.x && l.left < c.x + c.w && l.bottom > c.y && l.top < c.y + c.h) return true;
  }
  return false;
}
function tapaAlgo(subir) {
  const w = boton.offsetWidth, h = boton.offsetHeight, e = getComputedStyle(flota);
  const c = { w, h, x: document.documentElement.clientWidth - parseFloat(e.right) - w, y: innerHeight - parseFloat(e.bottom) - h - subir };
  const vistos = new Set();
  return puntos.some(([x, y]) =>
    document.elementsFromPoint(c.x + w * x, c.y + h * y).some((el) => {
      if (vistos.has(el) || flota.contains(el)) return false;
      vistos.add(el);
      return el.closest(controles)?.matches(':not(.tarjeta-texto a)') || hayTexto(el, c);
    })
  );
}
const usando = () => flota.open || flota.contains(document.activeElement);

function acomodar() {
  if (usando()) return;
  let subir = 0;
  while (subir <= 200 && tapaAlgo(subir)) subir += 20;
  flota.classList.toggle('guardada', subir > 200);
  flota.style.setProperty('--subir', `${subir > 200 ? 0 : -subir}px`);
}
function mostrar() {
  flota.classList.remove('guardada');
  flota.style.setProperty('--subir', '0px');
}

let antes = scrollY, reloj;
/** Junta varios avisos seguidos en una sola revisión. */
const luego = (ms) => {
  clearTimeout(reloj);
  reloj = setTimeout(acomodar, ms);
};
addEventListener('scroll', () => {
  if (Math.abs(scrollY - antes) > 4 && !usando()) flota.classList.add('guardada');
  antes = scrollY;
  luego(200);
}, { passive: true });
addEventListener('resize', () => luego(200));
flota.addEventListener('focusin', mostrar);
flota.addEventListener('toggle', () => (flota.open ? mostrar() : acomodar()), true);
luego(300);
// Las secciones suben un poco al aparecer: se revisa otra vez cuando terminan.
document.addEventListener('transitionend', (e) => {
  if (e.propertyName === 'transform' && e.target.matches('[data-aparece]')) luego(120);
});
