import { createAnimation } from './animation.js';

// Guarda os controllers já criados, para não carregar as mesmas imagens duas vezes
const cache = {};

// Devolve o "controller" de animações de um zombie
// type: 'Male' ou 'Female' (nome da pasta em assets/Sprites/Enemy)
export async function createZombieController(type) {
  if (!cache[type]) {
    const pasta = `assets/Sprites/Enemy/${type}/`;
    const walk = await createAnimation(`${pasta}Walk`, 10, 10);

    cache[type] = {
      parameters: {},
      states: { walk }, // o zombie está sempre a andar
      transitions: [],
    };
  }
  return cache[type];
}
