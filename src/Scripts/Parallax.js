// Efeito de paralaxe: o fundo acompanha a câmara, mas mais devagar,
// o que dá a sensação de que está mais longe
export class Parallax {
  factor = 0.7; // 0 = fundo parado no mundo, 1 = fundo colado à câmara

  constructor(object, camera) {
    this.object = object;
    this.camera = camera;
    this.object.userData.script = this;
  }

  lateUpdate() {
    this.object.position.x = this.camera.position.x * this.factor;
    this.object.position.y = this.camera.position.y; // na vertical, acompanha sempre
  }
}
