import * as THREE from 'three';
import { Input } from './Input.js';
import { raycast } from './Fisica.js';
import { DebugFisica } from './DebugFisica.js';
import { CargoManager } from './CargoManager.js';
import { HUD } from './HUD.js';
import { SceneManager } from './SceneManager.js';

// Script do jogador (Jack-O-Lantern)
// A velocidade e a força do salto diminuem com cada caveira que leva às costas.
export class Player {
  // ---------- Movimento (valores sem carga) ----------
  baseSpeed = 5; // unidades por segundo
  baseJump = 11.5; // velocidade vertical no início do salto
  speedLossPerSkull = 0.6; // velocidade perdida por cada caveira
  jumpLossPerSkull = 1.2; // força de salto perdida por cada caveira
  minSpeed = 2.4; // por muito pesado que esteja, nunca anda mais devagar que isto
  minJump = 6;

  // ---------- Vida ----------
  maxLives = 3;
  lives = 3;
  invulnerableTime = 1.5; // segundos sem sofrer dano depois de ser atingido
  respawnPoint = new THREE.Vector2(); // onde volta a aparecer quando sofre dano

  #rb;
  #animator;
  #horizontal = 0;
  #jumpPressed = false;
  #grounded = false;
  #facing = 1; // 1 = direita, -1 = esquerda
  #invulnerable = 0;
  #deadTimer = -1; // >= 0 quando o jogador morreu
  #baseScale;

  constructor(object, fisica) {
    this.object = object;
    this.fisica = fisica;
    this.object.userData.script = this;
    this.#baseScale = object.scale.x;
  }

  // Velocidade atual: depende do peso (número de caveiras às costas)
  get movementSpeed() {
    const speed = this.baseSpeed - CargoManager.carriedCount * this.speedLossPerSkull;
    return Math.max(this.minSpeed, speed);
  }

  // Força do salto atual: também depende do peso
  get jumpPower() {
    const jump = this.baseJump - CargoManager.carriedCount * this.jumpLossPerSkull; 
    return Math.max(this.minJump, jump);
  }

  start() {
    this.#rb = this.object.userData.rigidBody;
    this.#animator = this.object.userData.animator;
    this.respawnPoint.set(this.object.position.x, this.object.position.y);
    HUD.setLives(this.lives);
  }

  update(dt) {
    if (this.#deadTimer >= 0) {
      this.#deadTimer += dt;
      if (this.#deadTimer > 1.5) SceneManager.loadScene('gameover');
      return;
    }

    this.#horizontal = Input.getAxis('Horizontal');

    // Salto: só no momento em que a tecla é premida e se estiver no chão
    const jump = Input.getButton('Jump');
    if (jump && !this.#jumpPressed && this.#grounded) {
      this.#rb.setLinvel({ x: this.#rb.linvel().x, y: this.jumpPower }, true);
      this.#grounded = false;
    }
    this.#jumpPressed = jump;

    // Depois de sofrer dano, o jogador pisca enquanto está invulnerável
    if (this.#invulnerable > 0) {
      this.#invulnerable -= dt;
      this.object.visible = this.#invulnerable <= 0 || Math.floor(this.#invulnerable * 10) % 2 === 0;
    }
  }

  fixedUpdate() {
    if (this.#deadTimer >= 0) return;

    this.#grounded = this.#checkGround();

    this.#rb.setLinvel({ x: this.#horizontal * this.movementSpeed, y: this.#rb.linvel().y }, true);

    // Vira a imagem para o lado para onde está a andar
    if (this.#horizontal !== 0) this.#facing = Math.sign(this.#horizontal);
    this.object.scale.x = this.#facing * this.#baseScale;

    this.#animator.setFloat('speed', Math.abs(this.#horizontal));
    this.#animator.setFloat('grounded', this.#grounded ? 1 : 0);
  }

  // Está no chão? Dispara 3 raios para baixo (esquerda, centro e direita dos pés)
  #checkGround() {
    if (this.#rb.linvel().y > 0.5) return false; // a subir num salto

    const collider = this.object.userData.collider;
    const center = collider.translation();
    const half = collider.halfExtents();
    const down = new THREE.Vector3(0, -1, 0);
    const distance = half.y + 0.08;

    for (const offsetX of [-half.x * 0.9, 0, half.x * 0.9]) {
      const origin = new THREE.Vector3(center.x + offsetX, center.y, 0);
      DebugFisica.drawRay(origin, down.clone().multiplyScalar(distance));
      if (raycast(this.fisica, origin, down, distance, this.#rb) !== null) return true;
    }
    return false;
  }

  onCollisionEnter(other) {
    const tag = other.userData.tag;
    if (tag === 'enemy') this.takeDamage();
    if (tag === 'limit') {
      // caiu num buraco: perde uma vida (se não estiver invulnerável) e volta sempre ao respawn
      if (this.#invulnerable > 0) this.#respawn();
      else this.takeDamage();
    }
  }

  onTriggerEnter(other) {
    if (other.userData.tag === 'spike') this.takeDamage();
  }

  takeDamage() {
    if (this.#invulnerable > 0 || this.#deadTimer >= 0) return;

    this.lives--;
    HUD.setLives(this.lives);

    CargoManager.dropAll(); // as caveiras às costas voltam aos sítios de origem

    if (this.lives <= 0) {
      this.#die();
      return;
    }

    this.#invulnerable = this.invulnerableTime;
    this.#respawn();
  }

  #respawn() {
    this.#rb.setTranslation({ x: this.respawnPoint.x, y: this.respawnPoint.y }, true);
    this.#rb.setLinvel({ x: 0, y: 0 }, true);
  }

  #die() {
    this.#deadTimer = 0;
    this.object.visible = true;
    this.#rb.setLinvel({ x: 0, y: this.#rb.linvel().y }, true);
    this.#animator.play('dead');
  }
}
