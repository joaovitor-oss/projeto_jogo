import { createSprite } from '../Materials/sprite.js';
import { addBoxCollider } from '../Scripts/Fisica.js';

// "Prefab" dos espinhos: tocar-lhes tira uma vida (ver Player.onTriggerEnter)
export async function createSpikes(fisica, x, yTop) {
  const spikes = await createSprite('assets/Sprites/Objects/Spike.png');
  spikes.name = 'Spikes';
  spikes.userData.tag = 'spike';
  spikes.scale.set(0.8, 0.8, 1);
  spikes.position.set(x, yTop + 0.27, 1.4);

  const collider = addBoxCollider(fisica, spikes, 0.8, 0.5, 0, -0.15);
  collider.setSensor(true);
  return spikes;
}
