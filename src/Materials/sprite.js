import * as THREE from 'three';


// 100 píxeis da imagem = 1 unidade do mundo ("Pixels Per Unit")
export const PIXEIS_POR_UNIDADE = 100;
const loader = new THREE.TextureLoader();
// Carrega uma imagem e devolve um "sprite": um plano com a imagem aplicada
export async function createSprite(caminho) {
 const textura = await loader.loadAsync(caminho);
 textura.colorSpace = THREE.SRGBColorSpace; // cores corretas
 const largura = textura.image.width / PIXEIS_POR_UNIDADE;
 const altura = textura.image.height / PIXEIS_POR_UNIDADE;
 const geometria = new THREE.PlaneGeometry(largura, altura);
 const material = new THREE.MeshBasicMaterial({ map: textura, transparent: true });
 return new THREE.Mesh(geometria, material);
}