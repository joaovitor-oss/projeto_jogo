import { Input } from './Input.js';
import { HUD } from './HUD.js';
import { SceneManager } from './SceneManager.js';

// Script do nível: conta o tempo, reinicia o nível (tecla R) e passa ao nível seguinte.
export class LevelManager {
  nextScene = '';
  #time = 0; // tempo total de jogo (soma de todos os níveis)

  constructor(sceneName) {
    this.sceneName = sceneName;
  }

  start() {
    this.#time = Number(localStorage.getItem('time')) || 0;
    localStorage.setItem('lastLevel', this.sceneName); // para o "Tentar de novo" do game over
  }

  update(dt) {
    // dt já vem multiplicado por Time.timeScale: em pausa, o tempo não conta
    this.#time += dt;
    HUD.setTime(this.#time);

    if (Input.getButton('Restart')) this.restartLevel();
  }

  restartLevel() {
    SceneManager.loadScene(this.sceneName);
  }

  // Guarda o tempo e passa ao nível seguinte (ou ao ecrã de vitória)
  completeLevel() {
    localStorage.setItem('time', this.#time);
    SceneManager.loadScene(this.nextScene);
  }
}
