import { CargoManager } from './CargoManager.js';

// Script do esqueleto: é aqui que o jogador entrega as caveiras.
// Também funciona como checkpoint: o jogador volta a aparecer aqui quando sofre dano.
export class DepositPoint {
  #pulse = 0; // tempo restante da animação de "entrega"
  #baseScale;

  constructor(object) {
    this.object = object;
    this.object.userData.script = this;
    this.#baseScale = object.scale.x;
  }

  update(dt) {
    // quando recebe caveiras, o esqueleto "salta" um pouco
    if (this.#pulse > 0) {
      this.#pulse = Math.max(0, this.#pulse - dt);
      const s = this.#baseScale * (1 + Math.sin(this.#pulse * Math.PI * 4) * 0.15);
      this.object.scale.set(s, s, 1);
    }
  }

  onTriggerEnter(other) {
    if (other.userData.tag !== 'player') return;

    // checkpoint: o jogador passa a reaparecer aqui
    other.userData.script.respawnPoint.set(this.object.position.x, this.object.position.y + 1);

    const delivered = CargoManager.deliverAll();
    if (delivered > 0) {
      this.#pulse = 0.5;
    }
  }
}
