import './menu.css';
import { MainMenu } from '../Scripts/MainMenu.js';

const menu = new MainMenu();
menu.levelToLoad = 'level1';

const botoes = document.getElementById('menu-botoes');
const paineis = document.querySelectorAll('.painel');

// Mostra um painel (Como jogar / Créditos) e esconde os botões do menu
function mostrarPainel(id) {
  botoes.hidden = true;
  for (const painel of paineis) painel.hidden = painel.id !== id;
}

function voltarAoMenu() {
  botoes.hidden = false;
  for (const painel of paineis) painel.hidden = true;
}

document.getElementById('btn-play').addEventListener('click', () => menu.newGame());
document.getElementById('btn-howto').addEventListener('click', () => mostrarPainel('painel-howto'));
document.getElementById('btn-credits').addEventListener('click', () => mostrarPainel('painel-credits'));
document.getElementById('btn-quit').addEventListener('click', () => menu.quitGame());
for (const botao of document.querySelectorAll('.btn-voltar')) botao.addEventListener('click', voltarAoMenu);
