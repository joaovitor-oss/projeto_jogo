import './endScreen.css';
import { SceneManager } from '../Scripts/SceneManager.js';
import { HUD } from '../Scripts/HUD.js';

// Script dos ecrãs de vitória e de derrota (victory.html e gameover.html)
const vitoria = document.body.classList.contains('vitoria');

document.querySelector('#tempo').textContent = HUD.formatTime(Number(localStorage.getItem('time')) || 0); // tempo total do jogador (em segundos) guardado no localStorage

document.querySelector('#btn-retry').addEventListener('click', () => {
  if (vitoria) {
    // jogar de novo: recomeça do nível 1 com o tempo a zero
    localStorage.setItem('time', 0);
    SceneManager.loadScene('level1');
  } else {
    // tentar de novo: volta ao nível onde perdeu
    SceneManager.loadScene(localStorage.getItem('lastLevel') ?? 'level1');
  }
});

document.querySelector('#btn-menu').addEventListener('click', () => SceneManager.loadScene('index'));
