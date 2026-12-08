// Script do inimigo (zombie): anda de um lado para o outro entre minX e maxX.
// Toca no jogador = o jogador perde uma vida (ver Player.onCollisionEnter).
export class Enemy {
  minX = 0;
  maxX = 0;
  speed = 1;
  isMovingLeft = true;
  #baseScale;

  constructor(object) {
    this.object = object;
    this.object.userData.script = this;
    this.#baseScale = object.scale.x;
  }

  fixedUpdate(dt) {
    // chegou a um dos extremos: muda de direção
    if (this.isMovingLeft && this.object.position.x <= this.minX) this.isMovingLeft = false;
    if (!this.isMovingLeft && this.object.position.x >= this.maxX) this.isMovingLeft = true;

    const direction = this.isMovingLeft ? -1 : 1;
    this.object.position.x += direction * this.speed * dt;

    // As imagens do zombie olham para a direita: quando anda para a esquerda, espelha-se (scale.x negativo)
    this.object.scale.x = direction * this.#baseScale;

    // o Rigidbody (e, com ele, o collider) acompanha a nova posição do objeto
    this.object.userData.rigidBody?.setNextKinematicTranslation({
      x: this.object.position.x,
      y: this.object.position.y,
    });
  }
}
