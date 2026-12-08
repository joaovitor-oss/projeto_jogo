import * as THREE from 'three';

// A câmara segue o jogador, sem sair dos limites do nível
export class MainCamera {
  minX = -Infinity;
  maxX = Infinity;
  minY = -Infinity;
  smoothing = 8; // quanto maior, mais depressa a câmara apanha o jogador
  #player;
  #offset = new THREE.Vector3(0, 1, 10);

  constructor(object, scene) {
    this.object = object;
    this.scene = scene;
  }

  start() {
    this.#player = this.scene.getObjectByName('Player');
    this.object.position.copy(this.#target());
  }

  lateUpdate(dt = 1 / 60) {
    // aproxima-se suavemente da posição desejada
    const t = 1 - Math.exp(-this.smoothing * dt);
    this.object.position.lerp(this.#target(), t);
  }

  #target() {
    const x = THREE.MathUtils.clamp(this.#player.position.x + this.#offset.x, this.minX, this.maxX);
    const y = Math.max(this.#player.position.y + this.#offset.y, this.minY);
    return new THREE.Vector3(x, y, this.#offset.z);
  }
}
