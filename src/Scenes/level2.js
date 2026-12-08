import { startLevel } from './gameScene.js';
import { createGround, createFloatingPlatform } from '../Prefabs/platform.js';
import { createSkull } from '../Prefabs/skull.js';
import { createSkeleton } from '../Prefabs/skeleton.js';
import { createDoor } from '../Prefabs/door.js';
import { createZombie } from '../Prefabs/zombie.js';
import { createSpikes } from '../Prefabs/spikes.js';
import { createDecoration } from '../Prefabs/decoration.js';

// ---------- Nível 2: "A Cripta" ----------
// Novidades: dois esqueletos, espinhos, uma zombie mais rápida e uma ponte de
// plataformas rachadas que se partem com 3 ou mais caveiras às costas.
const Y = -3; // altura do chão

startLevel({
  sceneName: 'level2',
  nextScene: 'victory',
  requiredSkulls: 7,
  xStart: -8,
  xEnd: 53,
  groundY: Y,
  playerStart: { x: -6, y: Y + 0.8 },

  async build({ mundo, fisica }) {
    // --- chão ---
    mundo.add(
      await createGround(fisica, 'GroundA', -8, 8, Y),
      await createGround(fisica, 'GroundB', 10.2, 26, Y),
      await createGround(fisica, 'GroundC', 34, 53, Y),
    );

    // --- plataformas ---
    mundo.add(
      await createFloatingPlatform(fisica, 'P1', 17, Y + 2.3, 3), // só se alcança com 0 ou 1 caveira
      await createFloatingPlatform(fisica, 'Fragile1', 28.2, Y, 2, true), // ponte rachada
      await createFloatingPlatform(fisica, 'Fragile2', 31.8, Y, 2, true),
      await createFloatingPlatform(fisica, 'P2', 44, Y + 2.9, 3), // só sem caveiras
    );

    // --- decoração ---
    mundo.add(
      await createDecoration('Tree.png', -5.5, Y, 0.9, 0.7),
      await createDecoration('TombStone (2).png', -1.2, Y),
      await createDecoration('DeadBush.png', 12, Y),
      await createDecoration('Sign.png', 25, Y, 0.7),
      await createDecoration('TombStone (1).png', 37.5, Y),
      await createDecoration('Bush (1).png', 49, Y),
    );

    // --- esqueletos ---
    mundo.add(await createSkeleton(fisica, 0, Y), await createSkeleton(fisica, 36, Y));

    // --- espinhos ---
    mundo.add(await createSpikes(fisica, 21.5, Y), await createSpikes(fisica, 48.3, Y));

    // --- caveiras ---
    mundo.add(
      await createSkull(fisica, 5.5, Y),
      await createSkull(fisica, 15, Y),
      await createSkull(fisica, 17, Y + 2.3), // em cima de P1
      await createSkull(fisica, 24.5, Y),
      await createSkull(fisica, 41, Y),
      await createSkull(fisica, 44, Y + 2.9), // em cima de P2
      await createSkull(fisica, 46.5, Y),
    );

    // --- inimigos ---
    mundo.add(
      await createZombie(fisica, 'Male', 12, 19.5, Y, 1.4),
      await createZombie(fisica, 'Female', 39, 47, Y, 2.2), // mais rápida
    );

    // --- porta de saída ---
    const door = await createDoor(fisica, 51.3, Y);
    mundo.add(door);
    return door;
  },
}).catch(console.error);
