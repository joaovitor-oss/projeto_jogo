import { CargoManager } from './CargoManager.js';
import { HUD } from './HUD.js';

// Script da porta de saída: começa fechada e abre quando todas as caveiras
// forem entregues. Entrar na porta aberta leva ao nível seguinte.
export class ExitDoor {
  isOpen = false;
  openTexture = null; // imagem da porta aberta (definida no prefab)
  onEnter = null; // função chamada quando o jogador entra na porta aberta

  constructor(object) {
    this.object = object;
    this.object.userData.script = this;
  }

  open() {
    this.isOpen = true;
    if (this.openTexture) this.object.material.map = this.openTexture;
  }

  onTriggerEnter(other) {
    if (other.userData.tag !== 'player') return;

    if (this.isOpen) {
      this.onEnter?.();
    } else {
      HUD.message(`A porta está fechada. Faltam ${CargoManager.missingCount} caveira(s).`, 2.5);
    }
  }
}
