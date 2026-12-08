import * as THREE from 'three';
import { createSprite } from '../Materials/sprite.js';
import { addBoxCollider } from '../Scripts/Fisica.js';
import { FragilePlatform } from '../Scripts/FragilePlatform.js';

// Tamanho de cada tile do tileset do cemitério: 128 píxeis = 1.28 unidades
export const TILE = 1.28;
const PASTA = 'assets/Sprites/Tiles/';

// Cria uma fila de tiles: esquerda, centro (repetido) e direita
async function createRow(left, center, right, count, y) {
  const row = new THREE.Group();
  for (let i = 0; i < count; i++) {
    let image = center;
    if (i === 0) image = left;
    if (i === count - 1) image = right;
    const tile = await createSprite(`${PASTA}${image}`);
    tile.position.set(i * TILE + TILE / 2, y, 0);
    row.add(tile);
  }
  return row;
}

// "Prefab" do chão: vai de xStart até xEnd e tem a superfície (onde se pisa) em yTop.
// Tem uma fila de relva por cima e duas de terra por baixo.
export async function createGround(fisica, name, xStart, xEnd, yTop) {
  const count = Math.max(2, Math.round((xEnd - xStart) / TILE));

  const ground = new THREE.Group();
  ground.name = name;
  ground.userData.tag = 'platform';
  ground.add(await createRow('Tile (1).png', 'Tile (2).png', 'Tile (3).png', count, -TILE / 2));
  ground.add(await createRow('Tile (5).png', 'Tile (5).png', 'Tile (5).png', count, -TILE * 1.5));
  ground.add(await createRow('Tile (5).png', 'Tile (5).png', 'Tile (5).png', count, -TILE * 2.5));
  ground.position.set(xStart, yTop, 1);

  addBoxCollider(fisica, ground);
  return ground;
}

// "Prefab" de uma plataforma flutuante centrada em x, com a superfície em yTop.
// width = número de tiles (mínimo 2). fragile = true: parte-se com peso a mais
export async function createFloatingPlatform(fisica, name, x, yTop, width = 3, fragile = false) {
  const count = Math.max(2, width);

  const platform = await createRow('Tile (14).png', 'Tile (15).png', 'Tile (16).png', count, -TILE / 2);
  platform.name = name;
  platform.userData.tag = 'platform';
  platform.position.set(x - (count * TILE) / 2, yTop, 1);

  // O collider só ocupa a parte de cima do tile (a parte de baixo é arredondada)
  addBoxCollider(fisica, platform, 1, 0.6, 0, 0.2);

  if (fragile) {
    // Plataforma rachada: mais escura e avermelhada, para o jogador perceber que é diferente
    platform.traverse((child) => {
      if (child.material) child.material.color.set(0xb06a5a);
    });
    new FragilePlatform(platform);
  }
  return platform;
}

// "Prefab" de uma parede invisível (impede o jogador de sair pelos lados do nível)
export function createWall(fisica, x, yTop) {
  const wall = new THREE.Mesh(new THREE.PlaneGeometry(1, 30), new THREE.MeshBasicMaterial());
  wall.name = 'Wall';
  wall.userData.tag = 'wall';
  wall.position.set(x, yTop + 10, 1);
  wall.visible = false;
  addBoxCollider(fisica, wall);
  return wall;
}
