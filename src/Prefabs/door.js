import * as THREE from 'three';
import { createSprite } from '../Materials/sprite.js';
import { addBoxCollider } from '../Scripts/Fisica.js';
import { ExitDoor } from '../Scripts/ExitDoor.js';

const loader = new THREE.TextureLoader();

// "Prefab" da porta da cripta (saída do nível): começa fechada
export async function createDoor(fisica, x, yTop) {
  const door = await createSprite('assets/Sprites/Objects/DoorClosed.png');
  door.name = 'Door';
  door.userData.tag = 'door';
  door.scale.set(0.8, 0.8, 1);
  door.position.set(x, yTop + 1.02, 1.2);
  door.material.color.set(0x9a9aa8); // escurece a porta para combinar com o cemitério

  const collider = addBoxCollider(fisica, door, 0.6, 0.9);
  collider.setSensor(true);

  const script = new ExitDoor(door);
  script.openTexture = await loader.loadAsync('assets/Sprites/Objects/DoorOpen.png');
  script.openTexture.colorSpace = THREE.SRGBColorSpace;

  return door;
}
