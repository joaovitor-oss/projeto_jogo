// Heads-Up Display: vidas, barra de peso (caveiras às costas), caveiras entregues,
// tempo e mensagens para o jogador.
// O HTML do HUD está em level1.html e level2.html; aqui só se atualizam os valores.
const $ = (id) => document.getElementById(id);

export class HUD {
  static #messageTimeout = null;

  // Mostra um coração cheio por cada vida restante e um vazio por cada vida perdida
  static setLives(lives) {
    const hearts = $('lives').children;
    for (let i = 0; i < hearts.length; i++) {
      hearts[i].src = i < lives ? 'assets/Sprites/Objects/hud_heart.png' : 'assets/Sprites/Objects/hud_heart_empty.png';
    }
  }

  // Atualiza a barra de peso (um bloco cheio por cada caveira às costas)
  // e o contador de caveiras entregues
  static setCargo(carried, delivered, required) {
    $('delivered').textContent = `${delivered}/${required}`;

    const weightBar = $('weight-bar');
    const segments = weightBar.children;
    for (let i = 0; i < segments.length; i++) {
      segments[i].className = i < carried ? 'full' : '';
    }
    weightBar.classList.toggle('heavy', carried >= 3);
  }

  static setTime(seconds) {
    $('timer').textContent = HUD.formatTime(seconds);
  }

  static formatTime(seconds) { 
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  // Mostra uma mensagem no centro do ecrã durante alguns segundos
  static message(text, seconds = 3) {
    const message = $('message');
    message.textContent = text;
    message.classList.add('visible');
    clearTimeout(HUD.#messageTimeout);
    HUD.#messageTimeout = setTimeout(() => message.classList.remove('visible'), seconds * 1000);
  }
}
