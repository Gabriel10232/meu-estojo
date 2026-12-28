// Barra de navegação líquida: a onda e a bolha seguem a aba escolhida.

import { $ } from './elementos.js';

const POSICAO = { inicio: 1, itens: 3, guardar: 5 }; // em sextos da largura
const COR = { inicio: '#C0301C', itens: '#1F4E9C', guardar: '#1F6F5C' };

let atual = 'inicio';
let ondaX = null;
let quadro;

const centro = () => innerWidth * POSICAO[atual] / 6;

function pintar(x) {
  const largura = innerWidth;
  const altura = document.querySelector('nav').offsetHeight;
  $('onda').firstElementChild.setAttribute('d',
    `M0 14H${x - 65}C${x - 33} 14 ${x - 37} 54 ${x} 54S${x + 33} 14 ${x + 65} 14H${largura}V${altura}H0Z`);
  $('bolha').style.transform = `translateX(${x - 28}px)`;
}

export function moverBarra(aba) {
  atual = aba;
  const de = ondaX ?? centro();
  const para = centro();
  const inicio = performance.now();
  const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
  cancelAnimationFrame(quadro);

  const passo = agora => {
    const p = calmo ? 1 : Math.max(0, Math.min(1, (agora - inicio) / 480));
    const s = 1.4; // quanto a onda passa do ponto antes de voltar
    const suave = 1 + (s + 1) * (p - 1) ** 3 + s * (p - 1) ** 2;
    ondaX = de + (para - de) * suave;
    pintar(ondaX);
    if (p < 1) quadro = requestAnimationFrame(passo);
  };
  passo(inicio);

  $('bolha').style.background = COR[atual];
  document.querySelectorAll('nav button').forEach((botao, i) => {
    botao.style.left = `${innerWidth * (2 * i + 1) / 6 - 42}px`;
    if (botao.dataset.aba === atual) botao.setAttribute('aria-current', 'page');
    else botao.removeAttribute('aria-current');
  });
}

addEventListener('resize', () => {
  ondaX = null;
  moverBarra(atual);
});
