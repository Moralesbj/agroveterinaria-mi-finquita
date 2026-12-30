// Cierra los menús al tocar afuera, al escoger un enlace o con Escape.
const menus = [...document.querySelectorAll('[data-menu]')];
const cerrar = (menos) => menus.forEach((m) => m !== menos && (m.open = false));
document.addEventListener('click', (e) => {
  const dentro = e.target.closest('[data-menu]');
  cerrar(e.target.closest('a') ? null : dentro);
});
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  const abierto = menus.find((m) => m.open);
  if (abierto) {
    abierto.open = false;
    abierto.querySelector('summary').focus();
  }
});
