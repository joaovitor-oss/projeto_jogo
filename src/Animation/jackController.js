import { createAnimation } from './animation.js';

// Imagens do Jack-O-Lantern (jogador)
const PASTA = 'assets/Sprites/Player/';

const idle = await createAnimation(`${PASTA}Idle`, 10);
const run = await createAnimation(`${PASTA}Run`, 8, 14);
const jump = await createAnimation(`${PASTA}Jump`, 10, 16, false); // não repete
const dead = await createAnimation(`${PASTA}Dead`, 10, 12, false); // não repete

// "Controller" do jogador: estados, parâmetros e transições das animações
export const jackController = {
  // speed: 0 = parado, 1 = a correr | grounded: 1 = no chão, 0 = no ar
  parameters: { speed: 0, grounded: 1 },

  // o primeiro estado da lista é o estado inicial
  states: { idle, run, jump, dead },

  transitions: [
    { from: 'idle', to: 'run', parameter: 'speed', condition: 'greater', value: 0.01 },
    { from: 'run', to: 'idle', parameter: 'speed', condition: 'less', value: 0.01 },
    { from: 'idle', to: 'jump', parameter: 'grounded', condition: 'equals', value: 0 },
    { from: 'run', to: 'jump', parameter: 'grounded', condition: 'equals', value: 0 },
    { from: 'jump', to: 'idle', parameter: 'grounded', condition: 'equals', value: 1 },
  ],
};
