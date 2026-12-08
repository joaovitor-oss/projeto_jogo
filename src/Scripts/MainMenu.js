import { SceneManager } from './SceneManager.js';

export class MainMenu {
  levelToLoad = 'level1';

  // Novo jogo: o tempo total volta a zero
  newGame() {
    localStorage.setItem('time', 0);
    SceneManager.loadScene(this.levelToLoad);
  }

  quitGame() {
    window.close();
    document.body.innerHTML = '<h1 style="text-align:center;font-family:sans-serif">Obrigado por jogar!</h1>';
  }
}
