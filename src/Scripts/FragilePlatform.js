import { CargoManager } from './CargoManager.js';

// Script de uma plataforma rachada: parte-se se o jogador a pisar
// com demasiadas caveiras às costas. Volta a aparecer passados alguns segundos,
// para o jogador nunca ficar preso sem caminho.
export class FragilePlatform {
  maxSkulls = 2; // aguenta até 2 caveiras; com 3 ou mais parte-se
  breakDelay = 0.35; // segundos entre pisar e partir
  respawnDelay = 4; // segundos até a plataforma voltar
  #breakTimer = -1;
  #respawnTimer = -1;
  #baseX;

  constructor(object) {
    this.object = object;
    this.object.userData.script = this;
  }

  start() {
    this.#baseX = this.object.position.x;
  }

  update(dt) {
    // a tremer, prestes a partir
    if (this.#breakTimer >= 0) {
      this.#breakTimer -= dt;
      this.object.position.x = this.#baseX + Math.sin(this.#breakTimer * 80) * 0.05;
      if (this.#breakTimer < 0) this.#setActive(false);
    }

    // partida, à espera de voltar
    if (this.#respawnTimer >= 0) {
      this.#respawnTimer -= dt;
      if (this.#respawnTimer < 0) this.#setActive(true);
    }
  }

  
  onCollisionEnter(other) {
    if (other.userData.tag !== 'player' || this.#breakTimer >= 0 || this.#respawnTimer >= 0) return; //

    if (CargoManager.carriedCount > this.maxSkulls) {
      this.#breakTimer = this.breakDelay;     
    }
  }

  // Ativa ou desativa a plataforma, escondendo-a e desativando o seu collider.
  #setActive(active) {
    this.object.position.x = this.#baseX;
    this.object.visible = active;
    this.object.userData.collider?.setEnabled(active);
    this.#respawnTimer = active ? -1 : this.respawnDelay;
  }
}
