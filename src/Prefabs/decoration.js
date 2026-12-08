import { createSprite } from '../Materials/sprite.js';

// "Prefab" de uma decoração (árvore, campa, arbusto, placa): só imagem, sem física
export async function createDecoration(file, x, yTop, scale = 1, z = 0.8) {
  const deco = await createSprite(`assets/Sprites/Objects/${file}`);
  deco.name = file.replace('.png', '');
  deco.scale.set(scale, scale, 1);
  const altura = deco.geometry.parameters.height * scale;
  deco.position.set(x, yTop + altura / 2 - 0.05, z);
  return deco;
}
