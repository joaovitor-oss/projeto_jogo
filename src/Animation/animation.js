import * as THREE from 'three';



const loader = new THREE.TextureLoader();

// Cria uma animação a partir de uma sequência de imagens numeradas:
// "prefix (1).png", "prefix (2).png", ..., "prefix (numImages).png"
// loop: true = recomeça no fim; false = fica parada na última imagem
export async function createAnimation(prefix, numImages, imagesPerSecond = 12, loop = true) {
  const images = [];
  
  for (let i = 1; i <= numImages; i++) {
    const texture = await loader.loadAsync(`${prefix} (${i}).png`);
    texture.colorSpace = THREE.SRGBColorSpace; // cores corretas
    images.push(texture);
  }
  
  return { images, imagesPerSecond, loop };
}
