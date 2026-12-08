import * as THREE from 'three';
import RAPIER from '@dimforge/rapier2d-compat';

// Para cada collider, guarda o objeto do Three.js a que pertence
const objectsByCollider = new Map();

function registerCollider(fisica, object, collider) {
  object.userData.collider = collider;
  object.userData.physics = fisica;
  objectsByCollider.set(collider.handle, object);
}

// Adiciona um Rigidbody (corpo dinâmico) ao objeto
// mass: massa do corpo (quanto maior, mais difícil de empurrar)
export function addRigidbody(fisica, object, mass = 1, lockRotation = false) {
  const desc = RAPIER.RigidBodyDesc.dynamic()
    .setTranslation(object.position.x, object.position.y)
    .setAdditionalMass(mass);
  if (lockRotation) desc.lockRotations();

  const body = fisica.createRigidBody(desc);
  object.userData.rigidBody = body; // guardamos o "componente" no próprio objeto
  return body;
}
// Adiciona um Box Collider (caixa de colisão) ao objeto
// fitX / fitY: percentagem da imagem que a caixa ocupa (1 = 100%)

// Adiciona um Rigidbody cinemático ao objeto: não é afetado pela gravidade
// nem pelas colisões; é o script do objeto que o movimenta
export function addKinematicRigidbody(fisica, object) {
  const desc = RAPIER.RigidBodyDesc.kinematicPositionBased()
    .setTranslation(object.position.x, object.position.y);

  const body = fisica.createRigidBody(desc);
  object.userData.rigidBody = body;
  return body;
}



// offsetX / offsetY: quanto a caixa se desloca do centro da imagem,
// em percentagem da largura/altura (ex.: -0.2 = 20% para a esquerda)
export function addBoxCollider(fisica, object, fitX = 1, fitY = 1, offsetX = 0, offsetY = 0) {
  const box = new THREE.Box3().setFromObject(object);
  const size = box.getSize(new THREE.Vector3());
  const center = box.getCenter(new THREE.Vector3());
  const dx = size.x * offsetX;
  const dy = size.y * offsetY;

  const desc = RAPIER.ColliderDesc.cuboid(
    (size.x / 2) * fitX, // o cuboid recebe METADE da largura
    (size.y / 2) * fitY, // e METADE da altura
  ).setActiveEvents(RAPIER.ActiveEvents.COLLISION_EVENTS);

  const body = object.userData.rigidBody;
  let collider;
  if (body) {
    // tem Rigidbody: o collider acompanha o corpo (posição relativa ao corpo)
    desc.setTranslation(dx, dy);
    collider = fisica.createCollider(desc, body);
  } else {
    // sem Rigidbody: collider estático (fixo), no centro do objeto
    desc.setTranslation(center.x + dx, center.y + dy);
    collider = fisica.createCollider(desc);
  }
  registerCollider(fisica, object, collider);
  return collider;
}

// Adiciona um Circle Collider (círculo de colisão) fixo ao objeto
// isTrigger: true = sensor (deteta o toque, mas não bloqueia o movimento)
// radiusScale: multiplica o raio (ex.: 1.5 = círculo 50% maior que a imagem)
export function addCircleCollider(fisica, object, isTrigger = false, radiusScale = 1) {
  const box = new THREE.Box3().setFromObject(object);
  const size = box.getSize(new THREE.Vector3());
  const center = box.getCenter(new THREE.Vector3());

  const desc = RAPIER.ColliderDesc.ball((size.x / 2) * radiusScale) // raio = metade da largura
    .setTranslation(center.x, center.y)
    .setSensor(isTrigger)
    .setActiveEvents(RAPIER.ActiveEvents.COLLISION_EVENTS);

  const collider = fisica.createCollider(desc);
  registerCollider(fisica, object, collider);
  return collider;
}

// Lê os eventos de colisão e avisa os scripts dos objetos envolvidos
export function handleCollisions(fisica, events) {
  events.drainCollisionEvents((handle1, handle2, started) => {
    if (!started) return; // só nos interessa o início do toque

    const collider1 = fisica.getCollider(handle1);
    const collider2 = fisica.getCollider(handle2);
    const object1 = objectsByCollider.get(handle1);
    const object2 = objectsByCollider.get(handle2);
    if (!collider1 || !collider2 || !object1 || !object2) return;

    if (collider1.isSensor() || collider2.isSensor()) {
      object1.userData.script?.onTriggerEnter?.(object2);
      object2.userData.script?.onTriggerEnter?.(object1);
    } else {
      object1.userData.script?.onCollisionEnter?.(object2);
      object2.userData.script?.onCollisionEnter?.(object1);
    }
  });
}


// Destrói um objeto: remove o collider e o Rigidbody da física e o objeto da cena
export function destroyObject(object) { 
  const collider = object.userData.collider;
  if (collider) {
    objectsByCollider.delete(collider.handle);
    object.userData.physics.removeCollider(collider, false);
    object.userData.collider = null;
  }
  const body = object.userData.rigidBody;
  if (body) {
    object.userData.physics.removeRigidBody(body);
    object.userData.rigidBody = null;
  }
  object.removeFromParent();
}

// Raycast: dispara um raio a partir de uma posição (origin), numa direção,
// até uma distância máxima. Devolve o primeiro objeto com collider que o raio
// encontrar (ou null, se não encontrar nenhum).
// Os sensores (triggers) são ignorados; excludeBody permite ignorar o próprio corpo
export function raycast(fisica, origin, direction, distance, excludeBody = null) {
  const ray = new RAPIER.Ray({ x: origin.x, y: origin.y }, { x: direction.x, y: direction.y });
  const hit = fisica.castRay(
    ray,
    distance,
    true,
    RAPIER.QueryFilterFlags.EXCLUDE_SENSORS,
    undefined,
    undefined,
    excludeBody ?? undefined,
  );
  if (!hit) return null;
  return objectsByCollider.get(hit.collider.handle) ?? null;
}

// Copia a posição/rotação dos corpos físicos para os objetos gráficos
export function syncPhysics(scene) {
  scene.traverse((object) => {
    const body = object.userData.rigidBody;
    if (body) {
      const pos = body.translation();
      object.position.x = pos.x;
      object.position.y = pos.y;
      object.rotation.z = body.rotation();
    }
  });
}