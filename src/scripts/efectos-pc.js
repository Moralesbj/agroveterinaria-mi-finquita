import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

// matchMedia de GSAP deshace los efectos si cambia el tamaño o la preferencia.
gsap.matchMedia().add('(min-width: 1080px) and (min-height: 640px) and (prefers-reduced-motion: no-preference)', () => {
  // Portada: la foto se mueve un poco más lento que la página.
  gsap.fromTo('[data-fondo]', { scale: 1.08, yPercent: 0 }, {
    scale: 1.08, yPercent: 4, ease: 'none',
    scrollTrigger: { trigger: '.portada', start: 'top top', end: 'bottom top', scrub: true },
  });

  // STIHL: la foto de cada máquina entra desde un lado mientras sube la tarjeta.
  gsap.utils.toArray('.pila-foto picture').forEach((foto) => {
    gsap.from(foto, {
      xPercent: -14, scale: 0.9, ease: 'none',
      scrollTrigger: { trigger: foto.closest('.pila-carta'), start: 'top bottom', end: 'top 25%', scrub: true },
    });
  });

  // STIHL: cada tarjeta se encoge un poco cuando la siguiente la tapa.
  const cartas = gsap.utils.toArray('.pila-carta');
  cartas.slice(0, -1).forEach((carta, i) => {
    gsap.to(carta, {
      scale: 0.93 + i * 0.015, ease: 'none',
      scrollTrigger: { trigger: cartas[i + 1], start: 'top 85%', end: 'top 20%', scrub: true },
    });
  });
});
