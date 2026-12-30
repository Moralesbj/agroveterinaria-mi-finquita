import { ilustraciones } from '../lib/ilustraciones.js';
export const GET = () =>
  new Response(
    `<svg xmlns="http://www.w3.org/2000/svg">${Object.entries(ilustraciones)
      .map(([id, d]) => `<symbol id="${id}" viewBox="0 0 320 240">${d.replace(/\n\s*/g, '')}</symbol>`)
      .join('')}</svg>`,
    { headers: { 'Content-Type': 'image/svg+xml' } }
  );
