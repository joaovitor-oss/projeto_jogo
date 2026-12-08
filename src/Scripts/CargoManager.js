import { HUD } from './HUD.js';

// Gere a "carga" do jogador: as caveiras que leva às costas e as que já entregou.
// É a mecânica principal do jogo: quanto mais caveiras às costas, mais pesado fica o Jack.
export class CargoManager {
  static #carried = []; // caveiras às costas (objetos do Three.js)
  static #delivered = 0; // caveiras já entregues nos esqueletos
  static required = 0; // caveiras necessárias para abrir a porta
  static onAllDelivered = null; // função chamada quando todas forem entregues

  static reset(required) {
    CargoManager.#carried = [];
    CargoManager.#delivered = 0;
    CargoManager.required = required;
    CargoManager.onAllDelivered = null; 
    CargoManager.#refreshHUD();
  }

  static get carriedCount() {
    return CargoManager.#carried.length; 
  }

  static get deliveredCount() {
    return CargoManager.#delivered;
  }

  static get missingCount() {  
    return CargoManager.required - CargoManager.#delivered;
  }

  // O jogador apanhou uma caveira
  static pickUp(skull) {
    CargoManager.#carried.push(skull);
    CargoManager.#refreshHUD();
  }

  // O jogador chegou a um esqueleto: entrega tudo o que traz. Devolve quantas entregou
  static deliverAll() {
    const count = CargoManager.#carried.length;
    if (count === 0) return 0;

    for (const skull of CargoManager.#carried) skull.userData.script.deliver(); 
    CargoManager.#carried = [];
    CargoManager.#delivered += count;
    CargoManager.#refreshHUD();

    if (CargoManager.#delivered >= CargoManager.required) {
      CargoManager.onAllDelivered?.();
    }
    return count;
  }

  // O jogador sofreu dano: as caveiras que levava voltam aos sítios onde estavam
  static dropAll() {
    for (const skull of CargoManager.#carried) skull.userData.script.respawn();
    CargoManager.#carried = [];
    CargoManager.#refreshHUD();
  }
  
  static #refreshHUD() {
    HUD.setCargo(CargoManager.#carried.length, CargoManager.#delivered, CargoManager.required);
  }
}
