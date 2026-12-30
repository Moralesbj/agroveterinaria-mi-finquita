/**
 * Deja las palabras "como suenan", para que la búsqueda funcione
 * aunque se escriba sin tildes o con errores: "guadana", "motocierra",
 * "vomba", "estil".
 */
export function comoSuena(texto) {
  return String(texto)
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\b(e?stil+|e?sti[hl]+|esthil|sthil)\b/g, 'stil')
    .replace(/ch/g, '#')
    .replace(/h/g, '')
    .replace(/v/g, 'b')
    .replace(/z/g, 's')
    .replace(/c(?=[ei])/g, 's')
    .replace(/qu/g, 'k')
    .replace(/c/g, 'k')
    .replace(/ll/g, 'y')
    .replace(/([a-z])\1+/g, '$1')
    .replace(/[^a-z0-9# ]+/g, ' ')
    .trim();
}

const VACIAS = new Set(['de', 'la', 'el', 'para', 'un', 'una', 'los', 'las', 'con', 'y', 'a']);
/** Quita el plural para que "motosierras" encuentre "motosierra". */
const raiz = (p) => (p.length > 4 ? p.replace(/(es|s)$/, '') : p);

export function coincide(indice, consulta) {
  const palabras = comoSuena(consulta).split(' ').filter((p) => p && !VACIAS.has(p));
  return palabras.every((p) => indice.includes(raiz(p)));
}
