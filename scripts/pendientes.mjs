// Muestra los datos y permisos que faltan. Uso: npm run pendientes
import fs from 'node:fs';
const raiz = (f) => fs.readFileSync(new URL(`../${f}`, import.meta.url), 'utf8');
const leer = (f) => JSON.parse(raiz(`src/data/${f}`));
const falta = (v) => JSON.stringify(v ?? '').includes('PENDIENTE');

/** Lee un CSV sencillo, con comillas para los textos que llevan comas. */
const csv = (texto) =>
  texto.replace(/^\uFEFF/, '').split(/\r?\n/).filter(Boolean).map((linea) => {
    const sep = linea.includes(';') && !linea.includes(',') ? ';' : ',';
    return [...linea.matchAll(new RegExp(`(?:^|${sep})(?:"((?:[^"]|"")*)"|([^${sep}]*))`, 'g'))].map((m) => (m[1]?.replace(/""/g, '"') ?? m[2]).trim());
  });

const { sedes, ...negocio } = leer('negocio.json');
console.log('\nSEDES (src/data/negocio.json)');
for (const s of sedes) {
  const f = Object.keys(s).filter((k) => falta(s[k]));
  if (f.length) console.log(`  - ${s.ciudad}: ${f.join(', ')}`);
}
console.log('\nDATOS DEL NEGOCIO (src/data/negocio.json)');
for (const [k, v] of Object.entries(negocio)) if (falta(v)) console.log('  -', k);

const productos = leer('productos.json');
console.log('\nPRODUCTOS SIN MARCA O MODELO (src/data/productos.json)');
for (const p of productos) {
  const f = ['marca', 'modelo'].filter((c) => falta(p[c]));
  if (f.length) console.log(`  - ${p.nombre}: ${f.join(', ')}`);
}
const porConfirmar = productos.filter((p) => p.porConfirmar);
console.log(`\nPRODUCTOS POR CONFIRMAR: ${porConfirmar.length} de ${productos.length} (quite "porConfirmar" cuando sepa que lo vende)`);
for (const p of porConfirmar) console.log('  -', p.nombre);

const [titulos, ...filas] = csv(raiz('fuentes-imagenes.csv'));
const col = (n) => titulos.indexOf(n);
const sinPermiso = filas.filter((f) => !/^s[ií]$/i.test(f[col('permiso')] ?? ''));
console.log(`\nFOTOS SIN PERMISO: ${sinPermiso.length} de ${filas.length} (fuentes-imagenes.csv)`);
const porDueno = Object.groupBy(sinPermiso, (f) => f[col('dueño')]);
for (const [dueno, lista] of Object.entries(porDueno)) {
  console.log(`  ${dueno}: ${lista.length}`);
  for (const f of lista) console.log(`    - ${f[col('archivo')]}`);
}
const registradas = new Set(filas.map((f) => f[col('archivo')]));
const sinRegistro = fs.readdirSync(new URL('../src/assets/fotos', import.meta.url)).filter((f) => !f.startsWith('.') && !registradas.has(f));
if (sinRegistro.length) console.log('\nFOTOS QUE NO ESTÁN EN EL CSV:\n  - ' + sinRegistro.join('\n  - '));

console.log('\nPREGUNTAS FRECUENTES (src/data/preguntas.json)');
for (const p of leer('preguntas.json')) if (falta(p)) console.log('  -', p.pregunta);
console.log();
