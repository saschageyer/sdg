import { tsParticles } from '@tsparticles/engine';
import { loadBasic } from '@tsparticles/basic';
import { loadInteractivityPlugin } from '@tsparticles/plugin-interactivity';
import { loadParticlesLinksInteraction } from '@tsparticles/interaction-particles-links';
import { loadExternalRepulseInteraction } from '@tsparticles/interaction-external-repulse';
import { loadExternalPushInteraction } from '@tsparticles/interaction-external-push';

const options = {
  fullScreen: { enable: false },
  detectRetina: true,
  particles: {
    // 80 particles per 1000×800 CSS px, same density as the old particles.js `value_area: 800`.
    number: { value: 80, density: { enable: true, width: 1000, height: 800 } },
    paint: { fill: { color: '#fff' } },
    shape: { type: 'circle' },
    opacity: { value: 0.5 },
    size: { value: { min: 1, max: 3 } },
    links: { enable: true, distance: 150, color: '#fff', opacity: 0.4, width: 1 },
    move: { enable: true, speed: 3, outModes: 'out' },
  },
  interactivity: {
    detectsOn: 'canvas',
    events: {
      onHover: { enable: true, mode: 'repulse' },
      onClick: { enable: true, mode: 'push' },
    },
    modes: {
      repulse: { distance: 100, duration: 0.4 },
      push: { quantity: 4 },
    },
  },
};

export async function initParticles(id) {
  // The interaction plugins below require the interactivity plugin to be registered first.
  await loadInteractivityPlugin(tsParticles);
  await Promise.all([
    loadBasic(tsParticles),
    loadParticlesLinksInteraction(tsParticles),
    loadExternalRepulseInteraction(tsParticles),
    loadExternalPushInteraction(tsParticles),
  ]);
  return tsParticles.load({ id, options });
}
