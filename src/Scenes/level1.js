import { startLevel } from './gameScene.js';
import { createGround, createFloatingPlatform } from '../Prefabs/platform.js';
import { createSkull } from '../Prefabs/skull.js';
import { createSkeleton } from '../Prefabs/skeleton.js';
import { createDoor } from '../Prefabs/door.js';
import { createZombie } from '../Prefabs/zombie.js';
import { createDecoration } from '../Prefabs/decoration.js';

// ---------- Nível 1: "O Cemitério" ----------
// Ensina a regra principal: cada caveira pesa. Há uma caveira numa plataforma alta
// que só se alcança de mãos vazias (é preciso entregar primeiro as outras).
const Y = -3; // altura do chão

startLevel({
  sceneName: 'level1',
  nextScene: 'level2',
  requiredSkulls: 5,
  xStart: -8,
  xEnd: 42,
  groundY: Y,
  playerStart: { x: -6, y: Y + 0.8 },

  async build({ mundo, fisica }) {
    // --- chão (com dois buracos pelo meio) ---
    mundo.add(
      await createGround(fisica, 'GroundA', -8, 10, Y),
      await createGround(fisica, 'GroundB', 12.2, 26, Y),
      await createGround(fisica, 'GroundC', 28.2, 42, Y),
    );

    // --- plataformas ---
    // P1: alta (2.9) — só se alcança sem caveiras às costas
    // P2/P3: escada — só se sobe com 2 caveiras ou menos
    mundo.add(
      await createFloatingPlatform(fisica, 'P1', 19, Y + 2.9, 3),
      await createFloatingPlatform(fisica, 'P2', 31.5, Y + 1.7, 2),
      await createFloatingPlatform(fisica, 'P3', 35.5, Y + 3.4, 3),
    );

    // --- decoração ---
    mundo.add(
      await createDecoration('Tree.png', -5, Y, 0.9, 0.7),
      await createDecoration('TombStone (1).png', -1.5, Y),
      await createDecoration('TombStone (2).png', 3.2, Y),
      await createDecoration('ArrowSign.png', 8.6, Y, 0.8),
      await createDecoration('DeadBush.png', 14, Y),
      await createDecoration('TombStone (1).png', 22.5, Y),
      await createDecoration('Bush (1).png', 30, Y),
      await createDecoration('TombStone (2).png', 38, Y),
    );

    // --- esqueleto (onde se entregam as caveiras) ---
    mundo.add(await createSkeleton(fisica, 1.5, Y));

    // --- caveiras ---
    mundo.add(
      await createSkull(fisica, -3.5, Y),
      await createSkull(fisica, 7.5, Y),
      await createSkull(fisica, 19, Y + 2.9), // em cima de P1
      await createSkull(fisica, 24.8, Y),
      await createSkull(fisica, 36, Y + 3.4), // em cima de P3
    );

    // --- inimigo ---
    mundo.add(await createZombie(fisica, 'Male', 14, 24, Y, 1.2));

    // --- porta de saída ---
    const door = await createDoor(fisica, 40.3, Y);
    mundo.add(door);
    return door;
  },
}).catch(console.error);
