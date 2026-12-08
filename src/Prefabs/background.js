import * as THREE from 'three';
import { createSprite } from '../Materials/sprite.js';

// "Prefab" do fundo: várias cópias da imagem BG.png lado a lado,
// suficientes para cobrir o nível inteiro (com o efeito de paralaxe)
export async function createBackground(levelWidth) {
  const bg = await createSprite('assets/Sprites/Objects/BG.png');
  const largura = bg.geometry.parameters.width; // 20 unidades

  const fundos = new THREE.Group();
  fundos.name = 'Background';
  for (let x = -largura; x <= levelWidth * 0.3 + largura; x += largura) {
    const copia = bg.clone();
    copia.position.set(x, 0, 0);
    fundos.add(copia);
  }
  return fundos;
}
