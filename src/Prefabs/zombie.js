import { createSprite } from '../Materials/sprite.js';
import { addBoxCollider, addKinematicRigidbody } from '../Scripts/Fisica.js';
import { Enemy } from '../Scripts/Enemy.js';
import { Animator } from '../Scripts/Animator.js';
import { createZombieController } from '../Animation/zombieController.js';

// "Prefab" de um zombie: imagem + Rigidbody cinemático + collider + scripts.
// type: 'Male' ou 'Female' | anda entre minX e maxX à velocidade speed
export async function createZombie(fisica, type, minX, maxX, yTop, speed = 1.2) {
  const zombie = await createSprite(`assets/Sprites/Enemy/${type}/Walk (1).png`);
  zombie.name = `Zombie${type}`;
  zombie.userData.tag = 'enemy';
  zombie.scale.set(0.55, 0.55, 1);
  zombie.position.set((minX + maxX) / 2, yTop + 0.66, 1.6);

  addKinematicRigidbody(fisica, zombie);
  addBoxCollider(fisica, zombie, 0.45, 0.85, 0, -0.05);

  const enemy = new Enemy(zombie);
  enemy.minX = minX;
  enemy.maxX = maxX;
  enemy.speed = speed;

  new Animator(zombie, await createZombieController(type));
  return zombie;
}
