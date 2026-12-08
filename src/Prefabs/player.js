import RAPIER from '@dimforge/rapier2d-compat';
import { createSprite } from '../Materials/sprite.js';
import { addBoxCollider, addRigidbody } from '../Scripts/Fisica.js';
import { Player } from '../Scripts/Player.js';
import { Animator } from '../Scripts/Animator.js';
import { jackController } from '../Animation/jackController.js';

// "Prefab" do jogador (Jack-O-Lantern): imagem + Rigidbody + collider + scripts
export async function createPlayer(fisica, x, y) {
  const player = await createSprite('assets/Sprites/Player/Idle (1).png');
  player.name = 'Player';
  player.userData.tag = 'player';
  player.scale.set(0.55, 0.55, 1);
  player.position.set(x, y, 2);

  addRigidbody(fisica, player, 1, true); // true = não roda 
  const collider = addBoxCollider(fisica, player, 0.5, 0.88, 0, -0.04); 
  // sem atrito: não fica "colado" às paredes (Min = usa o menor atrito dos dois objetos)
  collider.setFriction(0);
  collider.setFrictionCombineRule(RAPIER.CoefficientCombineRule.Min);

  new Player(player, fisica);
  new Animator(player, jackController);
  return player;
}
