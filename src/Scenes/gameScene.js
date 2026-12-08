import * as THREE from 'three';
import RAPIER from '@dimforge/rapier2d-compat';
import { handleCollisions, syncPhysics } from '../Scripts/Fisica.js';
import { DebugFisica } from '../Scripts/DebugFisica.js';
import { MainCamera } from '../Scripts/MainCamera.js';
import { GameManager } from '../Scripts/GameManager.js';
import { LevelManager } from '../Scripts/LevelManager.js';
import { CargoManager } from '../Scripts/CargoManager.js';
import { SceneManager } from '../Scripts/SceneManager.js';
import { Parallax } from '../Scripts/Parallax.js';
import { Time } from '../Scripts/Time.js';
import { createBackground } from '../Prefabs/background.js';
import { createPlayer } from '../Prefabs/player.js';
import { createLimit } from '../Prefabs/limit.js';
import { createWall } from '../Prefabs/platform.js';
import './hud.css';

// Código comum a todos os níveis: renderer, câmara, física, jogador e ciclo de jogo.
// Cada nível (level1.js, level2.js) só descreve o seu cenário na função "build".
//
// config = {
//   sceneName, nextScene, requiredSkulls,
//   xStart, xEnd, groundY,  -> limites do nível e altura do chão
//   playerStart: { x, y },
//   build: async (ctx) => door  -> cria o cenário e devolve a porta de saída
// }
export async function startLevel(config) {
  Time.timeScale = 1;

  // ---------- Renderer: desenha a cena num canvas ----------
  const renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setPixelRatio(window.devicePixelRatio);
  document.body.appendChild(renderer.domElement);

  // ---------- Câmara ----------
  const TAMANHO_CAMERA = 5; // metade da altura visível, em unidades
  const camera = new THREE.OrthographicCamera();

  function ajustarEcra() {
    const aspeto = window.innerWidth / window.innerHeight; 
    camera.left = -TAMANHO_CAMERA * aspeto;
    camera.right = TAMANHO_CAMERA * aspeto;
    camera.top = TAMANHO_CAMERA;
    camera.bottom = -TAMANHO_CAMERA;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  }
  ajustarEcra();
  window.addEventListener('resize', ajustarEcra); 

  // ---------- Cena & Física ----------
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x1d1a2e);

  await RAPIER.init();
  const fisica = new RAPIER.World({ x: 0, y: -20 }); // gravidade mais forte = saltos menos "flutuantes"

  // ---------- Regras do nível (o HUD já está no HTML do nível) ----------
  CargoManager.reset(config.requiredSkulls);

  // ---------- Cenário ----------
  const mundo = new THREE.Group();
  mundo.name = 'World';
  scene.add(mundo);

  const levelWidth = config.xEnd - config.xStart;
  const fundo = await createBackground(levelWidth);
  scene.add(fundo);
  new Parallax(fundo, camera);

  const ctx = { scene, mundo, fisica, groundY: config.groundY };
  const door = await config.build(ctx);

  // paredes invisíveis nos extremos e limite inferior (buracos)
  mundo.add(createWall(fisica, config.xStart - 0.5, config.groundY));
  mundo.add(createWall(fisica, config.xEnd + 0.5, config.groundY));
  mundo.add(createLimit(fisica, (config.xStart + config.xEnd) / 2, config.groundY - 7, levelWidth + 40));

  // ---------- Jogador ----------
  const player = await createPlayer(fisica, config.playerStart.x, config.playerStart.y);
  scene.add(player);

  // ---------- Scripts do nível ----------
  const levelManager = new LevelManager(config.sceneName);
  levelManager.nextScene = config.nextScene;

  // quando todas as caveiras forem entregues, a porta abre; entrar nela termina o nível
  CargoManager.onAllDelivered = () => door.userData.script.open();
  door.userData.script.onEnter = () => levelManager.completeLevel();

  const mainCamera = new MainCamera(camera, scene);
  const metadeLargura = TAMANHO_CAMERA * (window.innerWidth / window.innerHeight);
  mainCamera.minX = config.xStart + metadeLargura;
  mainCamera.maxX = Math.max(mainCamera.minX, config.xEnd - metadeLargura);
  mainCamera.minY = config.groundY + 2.9; // não mostra demasiada terra por baixo do chão

  const gameManager = new GameManager();
  gameManager.pauseMenu = document.querySelector('#pauseMenu');
  ligarMenuPausa(gameManager, levelManager);

  const debug = new DebugFisica(scene, fisica);
  const modoDebug = new URLSearchParams(location.search).has('debug'); // ?debug no URL mostra os colliders
  debug.linhas.visible = modoDebug;
  if (modoDebug) window.cena = scene; // permite inspecionar a cena na consola do browser

  // Junta os scripts (e animators) de todos os objetos da cena
  // (a câmara vem primeiro, para o fundo com paralaxe usar a posição já atualizada)
  const scripts = [debug, mainCamera];
  scene.traverse((object) => {
    if (object.userData.script) scripts.push(object.userData.script);
    if (object.userData.animator) scripts.push(object.userData.animator);
  });
  scripts.push(levelManager, gameManager);

  // Inspector (lil-gui) só em modo de desenvolvimento (npm run dev)
  if (import.meta.env.DEV) {
    const { default: GUI } = await import('lil-gui');
    const gui = new GUI({ title: 'Inspector' });
    const playerScript = player.userData.script;
    gui.add(playerScript, 'baseSpeed', 1, 10, 0.1);
    gui.add(playerScript, 'baseJump', 5, 20, 0.1);
    gui.add(playerScript, 'speedLossPerSkull', 0, 2, 0.05);
    gui.add(playerScript, 'jumpLossPerSkull', 0, 3, 0.05);
    gui.add(debug.linhas, 'visible').name('debug física');
    gui.close();
  }

  // ---------- Ciclo de jogo (Game Loop) ----------
  const PASSO_FIXO = 1 / 50;
  fisica.timestep = PASSO_FIXO;
  let acumulador = 0;
  let tempoAnterior = performance.now();

  for (const script of scripts) script.start?.();

  const events = new RAPIER.EventQueue(true);

  renderer.setAnimationLoop((agora) => {
    const dt = Math.min((agora - tempoAnterior) / 1000, 0.1) * Time.timeScale;
    tempoAnterior = agora;

    for (const script of scripts) script.update?.(dt);

    acumulador += dt;
    while (acumulador >= PASSO_FIXO) {
      for (const script of scripts) script.fixedUpdate?.(PASSO_FIXO);
      fisica.step(events);
      handleCollisions(fisica, events);
      acumulador -= PASSO_FIXO;
    }

    syncPhysics(scene);
    for (const script of scripts) script.lateUpdate?.(dt);

    renderer.render(scene, camera);
  });
}

// Liga os botões do menu de pausa
function ligarMenuPausa(gameManager, levelManager) {
  document.querySelector('#btnResume').addEventListener('click', () => {
    gameManager.isPaused = false;
    gameManager.resumeGame();
  });
  document.querySelector('#btnRestart').addEventListener('click', () => levelManager.restartLevel());
  document.querySelector('#btnMenu').addEventListener('click', () => SceneManager.loadScene('index'));
}
