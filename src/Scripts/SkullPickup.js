import { CargoManager } from './CargoManager.js';
import { HUD } from './HUD.js';

// Script de uma caveira: o jogador apanha-a ao tocar-lhe.
// A caveira não é destruída: fica escondida, para poder voltar ao sítio
// se o jogador sofrer dano antes de a entregar.
export class SkullPickup {
  #taken = false;
  #time = Math.random() * 10; // para as caveiras não "flutuarem" todas ao mesmo ritmo
  #image;

  constructor(object) {
    this.object = object;
    this.object.userData.script = this;
  }

  start() {
    this.#image = this.object.getObjectByName('SkullImage');
  }

  update(dt) {
    // pequena animação a flutuar para cima e para baixo
    this.#time += dt;
    if (this.#image) this.#image.position.y = Math.sin(this.#time * 3) * 0.08;
  }

  onTriggerEnter(other) {
    if (this.#taken || other.userData.tag !== 'player') return;

    this.#taken = true;
    this.#setActive(false);
    CargoManager.pickUp(this.object);

    const n = CargoManager.carriedCount;
  }

  // Volta ao sítio de origem (o jogador perdeu-a)
  respawn() {
    this.#taken = false;
    this.#setActive(true);
  }

  // Foi entregue num esqueleto: fica escondida para sempre
  deliver() {
    this.#taken = true;
    this.#setActive(false);
  }

  #setActive(active) {
    this.object.visible = active;
    this.object.userData.collider?.setEnabled(active);
  }
}
