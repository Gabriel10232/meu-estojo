// Abertura: o leque de apara abre e o lápis escreve o nome.

import { $ } from './elementos.js';

// Ponto no círculo do leque, a partir do ângulo (graus) e do raio.
const ponto = (angulo, raio) => {
  const rad = angulo * Math.PI / 180;
  return `${(130 + raio * Math.cos(rad)).toFixed(1)} ${(150 + raio * Math.sin(rad)).toFixed(1)}`;
};

export function montarLeque() {
  let desenho = '';
  for (let i = 0; i < 8; i++) {
    const a = 160 + 30 * i;
    const b = a + 30;
    const raio = 112 - i * 3;
    const borda = `M${ponto(a, raio)}Q${ponto(a + 15, raio + 20)} ${ponto(b, raio - 3)}`;
    desenho += `<g class="gomo">
      <path d="M130 150L${ponto(a, raio)}Q${ponto(a + 15, raio + 20)} ${ponto(b, raio - 3)}Z" fill="#E7C99A"/>
      <path d="M${ponto(a, 24)}L${ponto(a, raio)}M${ponto(b, 24)}L${ponto(b, raio - 3)}" stroke="#8A5A2B" stroke-width="2" fill="none"/>
      <path d="${borda}" stroke="#C0301C" stroke-width="15" fill="none" stroke-linecap="round"/>
      <path d="${borda}" stroke="#2A2724" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    </g>`;
  }
  desenho += '<circle cx="130" cy="150" r="24" fill="#F7F3E8" stroke="#2A2724" stroke-width="3"/>';
  desenho += '<circle cx="130" cy="150" r="9" fill="#2A2724"/>';

  document.querySelector('.leque').innerHTML = desenho;
  $('logo').innerHTML =
    `<svg viewBox="0 0 260 240" stroke-linejoin="round" aria-hidden="true">${desenho}</svg>`;
}

const limitar = x => Math.max(0, Math.min(1, x));
let quadro;
let reserva;

export function tocarAbertura() {
  const gomos = document.querySelectorAll('.leque .gomo');
  const texto = document.querySelector('#nome span');
  const esconder = () => { $('intro').hidden = true; };
  cancelAnimationFrame(quadro);
  clearTimeout(reserva);
  $('intro').hidden = false;

  let inicio = null;
  const passo = agora => {
    inicio ??= agora;
    const t = (agora - inicio) / 1000; // segundos
    const abre = 1 - (1 - limitar((t - 0.3) / 0.9)) ** 3;
    const escreve = limitar((t - 1.25) / 1.2);

    gomos.forEach((g, i) =>
      g.setAttribute('transform', `rotate(${(1 - abre) * (270 - (175 + 30 * i))} 130 150)`));
    texto.style.clipPath = `inset(-15% ${100 - escreve * 100}% -15% 0)`;

    const lapis = $('lapis').style;
    lapis.left = `${escreve * 100}%`;
    lapis.opacity = t > 1.15 && escreve < 1 ? 1 : 0;
    lapis.transform = `translateY(${8 + 7 * Math.sin(t * 38)}px)`;

    if (t < 3) quadro = requestAnimationFrame(passo);
    else esconder();
  };
  passo(performance.now());
  // Se o navegador pausar a animação, a abertura some mesmo assim.
  reserva = setTimeout(esconder, 4500);
}
