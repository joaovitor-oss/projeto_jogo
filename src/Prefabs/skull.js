import * as THREE from 'three';
import { createSprite } from '../Materials/sprite.js';
import { addCircleCollider } from '../Scripts/Fisica.js';
import { SkullPickup } from '../Scripts/SkullPickup.js';

// "Prefab" de uma caveira para apanhar: Group + imagem + collider (trigger) + script
// yTop = altura do chão onde a caveira está pousada
export async function createSkull(fisica, x, yTop) {
  const skull = new THREE.Group();
  skull.name = 'Skull';
  skull.userData.tag = 'skull';
  skull.position.set(x, yTop + 0.45, 0);

  const image = await createSprite('assets/Sprites/Objects/Skull.png');
  image.name = 'SkullImage';
  image.position.set(0, 0, 1.5); // à frente do fundo e das plataformas
  skull.add(image);

  addCircleCollider(fisica, skull, true, 1.4); // trigger um pouco maior que a imagem
  new SkullPickup(skull);

  return skull;
}
