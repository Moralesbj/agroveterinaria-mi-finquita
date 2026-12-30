import datos from '../data/negocio.json';
import productosJson from '../data/productos.json';
import categoriasJson from '../data/categorias.json';

export const PENDIENTE = '[PENDIENTE]';
/** Verdadero si el dato existe y ya no está marcado como pendiente. */
export const listo = (v) => v != null && v !== '' && !String(v).includes('PENDIENTE');

export const negocio = datos;
export const productos = productosJson;
export const categorias = categoriasJson;
export const categoriaDe = (id) => {
  const c = categorias.find((x) => x.id === id);
  if (!c) throw new Error(`La categoría "${id}" no existe en categorias.json`);
  return c;
};
export const productoDe = (id) => {
  const p = productos.find((x) => x.id === id);
  if (!p) throw new Error(`El producto "${id}" no existe en productos.json (se usa en tareas.json)`);
  return p;
};

/* ---------- Sedes ---------- */
/** Deja solo los números y agrega el 57 si escribieron el celular sin indicativo. */
export const soloNumero = (v) => {
  if (!listo(v)) return '';
  const n = String(v).replace(/\D/g, '');
  return n.length === 10 ? `57${n}` : n;
};
export const sedes = datos.sedes.map((s) => ({ ...s, numero: soloNumero(s.whatsapp) }));
export const principal = sedes.find((s) => s.principal) ?? sedes[0];
export const enPueblos = `en ${new Intl.ListFormat('es').format(sedes.map((s) => s.ciudad))}`;

const conNumero = sedes.filter((s) => s.numero);
const numeros = new Set(conNumero.map((s) => s.numero));
/** Sedes para escoger en el botón flotante. Vacío si solo hay un número: ahí se abre directo. */
export const sedesParaEscoger = numeros.size === 1 ? [] : numeros.size ? conNumero : sedes;

/* ---------- WhatsApp ---------- */
const numeroGeneral = principal.numero || conNumero[0]?.numero || '';
/** Sin número, WhatsApp abre igual y deja escoger el contacto. */
export const whatsapp = (mensaje, numero = numeroGeneral) =>
  `https://wa.me/${numero}?text=${encodeURIComponent(mensaje)}`;
export const mensajeProducto = (nombre) =>
  `Hola, ${datos.nombre}. Me interesa ${nombre}. ¿Está disponible y qué precio tiene?`;
export const mensajeGeneral = `Hola, ${datos.nombre}. Necesito ayuda para escoger un producto.`;

/* ---------- Productos ---------- */
export const precio = (p) =>
  typeof p.precio === 'number'
    ? new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(p.precio)
    : null;
export const disponibilidad = (p) =>
  ({ disponible: 'Disponible', agotado: 'Agotado por ahora' })[p.disponibilidad] ?? null;
export const CONSULTE = 'Consulte precio y disponibilidad';
/** El nombre con el modelo pegado, para que "MS 250" no se parta en dos líneas. */
export const conModelo = (p) =>
  listo(p.modelo) ? p.nombre.replace(p.modelo, p.modelo.replaceAll(' ', '\u00a0')) : p.nombre;
export const marcaDe = (p) => (listo(p.marca) ? p.marca : null);
/** Marcas reales del catálogo, con STIHL de primera. */
export const marcas = [...new Set(productos.map(marcaDe).filter(Boolean))].sort((a, b) =>
  a === 'STIHL' ? -1 : b === 'STIHL' ? 1 : a.localeCompare(b, 'es')
);
/** Mezcla las categorías: el primero de cada una, luego el segundo, y así. */
export const productosMezclados = (() => {
  const grupos = categorias.map((c) => productos.filter((p) => p.categoria === c.id));
  const largo = Math.max(...grupos.map((g) => g.length));
  return Array.from({ length: largo }, (_, i) => grupos.map((g) => g[i]).filter(Boolean)).flat();
})();
