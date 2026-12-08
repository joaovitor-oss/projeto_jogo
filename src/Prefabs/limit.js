import * as THREE from 'three';
import { addBoxCollider } from '../Scripts/Fisica.js';

// "Prefab" do limite inferior: um objeto invisível com um Box Collider.
// Se o jogador cair num buraco e tocar aqui, perde uma vida.
export function createLimit(fisica, x, y, width) {
  const limit = new THREE.Mesh(new THREE.PlaneGeometry(width, 1), new THREE.MeshBasicMaterial());
  limit.name = 'ScreenLimit';
  limit.userData.tag = 'limit';
  limit.position.set(x, y, 1);
  limit.visible = false;

  addBoxCollider(fisica, limit);
  return limit;
}
