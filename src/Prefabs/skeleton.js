import { createSprite } from '../Materials/sprite.js';
import { addBoxCollider } from '../Scripts/Fisica.js';
import { DepositPoint } from '../Scripts/DepositPoint.js';

// "Prefab" do esqueleto onde se entregam as caveiras (e checkpoint)
export async function createSkeleton(fisica, x, yTop) {
  const skeleton = await createSprite('assets/Sprites/Objects/Skeleton.png');
  skeleton.name = 'Skeleton';
  skeleton.userData.tag = 'deposit';
  skeleton.scale.set(1.3, 1.3, 1);
  skeleton.position.set(x, yTop + 0.32, 1.5);

  // trigger bem maior que a imagem: basta passar perto do esqueleto para entregar
  const collider = addBoxCollider(fisica, skeleton, 1.6, 4, 0, 1.4);
  collider.setSensor(true);

  new DepositPoint(skeleton);
  return skeleton;
}
