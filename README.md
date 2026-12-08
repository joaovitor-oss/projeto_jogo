# Jack: Carga Pesada

Jogo de plataformas 2D feito com **Three.js** e **Rapier** para a UC Desenvolvimento de Jogos Web e Móveis
(Universidade da Beira Interior).

O Jack-O-Lantern tem de recolher as caveiras espalhadas pelo cemitério e devolvê-las ao esqueleto.
O problema: **cada caveira às costas pesa**. Quanto mais leva, mais devagar anda e menos alto salta.
Levar tudo de uma vez é rápido mas arriscado; levar poucas de cada vez é seguro mas demora.

---

## Como jogar

### Controlos

| Tecla | Ação |
| --- | --- |
| ← → ou A D | Mover |
| Espaço, W ou ↑ | Saltar |
| Esc | Pausa |
| R | Reiniciar o nível |

### Regras

- Apanha as caveiras e entrega-as num **esqueleto**. O esqueleto também é o **checkpoint**.
- Cada caveira às costas reduz a velocidade e a altura do salto. Algumas plataformas só se alcançam de mãos vazias.
- **Zombies, espinhos e buracos** tiram uma vida, e as caveiras que levavas voltam ao sítio onde estavam.
- Entregar todas as caveiras abre a **porta da cripta**, que leva ao nível seguinte.
- **Vitória**: sair pela porta do nível 2. **Derrota**: ficar sem vidas (3).

### HUD

| Elemento | Significado |
| --- | --- |
| Corações | Vidas restantes |
| Barra de peso | Caveiras às costas (fica vermelha com 3 ou mais) |
| Entregues | Caveiras entregues / necessárias |
| Relógio | Tempo total de jogo (soma dos dois níveis) |

---

## Níveis

| | Nível 1, "O Cemitério" | Nível 2, "A Cripta" |
| --- | --- | --- |
| Objetivo | Ensinar que cada caveira pesa | Combinar todas as mecânicas |
| Caveiras | 5 | 7 |
| Esqueletos | 1 | 2 |
| Inimigos | 1 zombie | 2 zombies (a feminina é mais rápida) |
| Novidades | Plataforma alta que só se alcança sem carga | Espinhos e plataformas rachadas que partem com 3+ caveiras |

---

## Como correr

```bash
npm install
npm run dev      # desenvolvimento (inclui o painel "Inspector" do lil-gui)
npm run build    # gera a pasta dist, para pôr no servidor
```

Para ver os colliders e os raycasts, acrescenta `?debug` ao URL de um nível (ex.: `level1.html?debug`).

---

## Estrutura do projeto

```
index.html                 menu principal (Jogar, Como jogar, Créditos, Sair)
level1.html, level2.html   níveis (incluem o HTML do HUD)
gameover.html, victory.html  ecrãs de derrota e de vitória

public/assets/Sprites/     imagens: Player, Enemy, Objects, Tiles

src/
  Scenes/      gameScene.js (código comum a todos os níveis), level1.js, level2.js,
               menu.js, endScreen.js (vitória/derrota) e os ficheiros CSS
  Scripts/     comportamento: Player, Enemy, CargoManager, SkullPickup, DepositPoint,
               ExitDoor, FragilePlatform, LevelManager, GameManager, HUD, MainCamera,
               Parallax, Animator, Fisica, Input, ...
  Prefabs/     objetos prontos a usar: jogador, zombie, plataformas, caveira, esqueleto,
               porta, espinhos, decoração, fundo, limite
  Animation/   animações e controllers (Jack e zombies)
  Materials/   sprite.js (transforma uma imagem num objeto do Three.js)
```

### Como está organizado

- **`gameScene.js`** tem a função `startLevel(config)`, com tudo o que é igual em todos os níveis:
  renderer, câmara, física, jogador, HUD e game loop (`update`, `fixedUpdate` a 50 Hz, `lateUpdate`).
- **`level1.js` / `level2.js`** só descrevem o cenário de cada nível (onde ficam as plataformas,
  caveiras, inimigos e a porta).
- **`CargoManager.js`** é a mecânica principal: guarda as caveiras às costas e as entregues.
  O `Player` lê o número de caveiras para calcular a velocidade e o salto.
- O tempo passa de um nível para o outro através do `localStorage`.

---

## Créditos

### Assets

Todos os assets de terceiros usados no jogo estão em **domínio público (CC0)**.

| Elemento | Asset | Autor | Fonte | Licença |
| --- | --- | --- | --- | --- |
| Jogador | Jack-O-Lantern | GameArt2D (pzUH) | https://www.gameart2d.com/freebies.html | CC0 — https://www.gameart2d.com/license.html |
| Inimigos | The Zombies (masculino e feminino) | GameArt2D (pzUH) | https://www.gameart2d.com/freebies.html | CC0 — https://www.gameart2d.com/license.html |
| Cenário, caveiras, esqueleto, decoração | Free Graveyard Platformer Tileset | GameArt2D (pzUH) | https://www.gameart2d.com/freebies.html | CC0 — https://www.gameart2d.com/license.html |
| Espinhos | `Spike.png` do Free Desert Platformer Tileset | GameArt2D (pzUH) | https://www.gameart2d.com/freebies.html | CC0 — https://www.gameart2d.com/license.html |
| Porta e corações do HUD | New Platformer Pack | Kenney | https://opengameart.org/content/new-platformer-pack | CC0 — http://creativecommons.org/publicdomain/zero/1.0/ |

Alterações feitas aos assets: as imagens das personagens foram reduzidas (240 px de altura),
a caveira foi recortada do tile `Bone (2).png` e a porta foi montada a partir das duas metades
(`door_*_top.png` + `door_*.png`).

### Documentação e tutoriais consultados

Ver [`LINKS.txt`](LINKS.txt).
