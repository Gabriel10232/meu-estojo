// Ponto de partida: liga as telas entre si.

import { $ } from './elementos.js';
import { desenharInicio } from './inicio.js';
import { desenharItens, filtrar } from './itens.js';
import * as formulario from './formulario.js';
import { moverBarra } from './barra.js';
import { montarLeque, tocarAbertura } from './abertura.js';

const ABAS = ['inicio', 'itens', 'guardar'];

function ir(aba) {
  for (const id of ABAS) $(id).hidden = id !== aba;
  document.querySelector('main').scrollTop = 0;
  if (aba === 'inicio') desenharInicio(abrirItens);
  if (aba === 'itens') desenharItens(editar);
  if (aba === 'guardar') formulario.prepararFormulario();
  moverBarra(aba);
}

function abrirItens(filtro) {
  filtrar(filtro);
  ir('itens');
}

function editar(item) {
  formulario.carregar(item);
  ir('guardar');
}

document.querySelectorAll('nav button').forEach(botao => {
  botao.onclick = () => {
    const { aba } = botao.dataset;
    if (aba === 'guardar' && formulario.editando()) formulario.limpar();
    if (aba === 'itens') filtrar('Todos');
    ir(aba);
  };
});

formulario.ligarFormulario(() => abrirItens('Todos'));
montarLeque();
$('logo').onclick = tocarAbertura;
ir('inicio');
tocarAbertura();

if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js');
