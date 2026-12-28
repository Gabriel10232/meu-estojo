// Tela "Meus itens": filtros e cartões.

import { dados, gravar, categorias } from './dados.js';
import { $, criar, chip } from './elementos.js';

let filtro = 'Todos';

export function filtrar(nome) {
  filtro = nome;
}

export function desenharItens(editar) {
  const cores = categorias();
  const { itens } = dados;
  const temRepor = itens.some(x => x.repor);
  const usadas = Object.keys(cores).filter(c => itens.some(x => x.cat === c));
  const opcoes = ['Todos', ...(temRepor ? ['Repor'] : []), ...usadas];
  if (!opcoes.includes(filtro)) filtro = 'Todos';

  $('filtros').replaceChildren(...opcoes.map(nome => {
    const cor = cores[nome] || (nome === 'Repor' ? '#C0301C' : null);
    return chip(nome, cor, filtro === nome, () => {
      filtro = nome;
      desenharItens(editar);
    });
  }));

  const lista = itens.filter(x =>
    filtro === 'Todos' || (filtro === 'Repor' ? x.repor : x.cat === filtro));
  $('vazio').hidden = lista.length > 0;
  $('lista').replaceChildren(...lista.map(x => cartao(x, cores[x.cat], editar)));
}

function cartao(item, cor, editar) {
  const card = criar('div', 'cartao');

  const topo = criar('button', 'topo');
  const marca = criar(item.foto ? 'img' : 'i');
  if (item.foto) {
    marca.src = item.foto;
    marca.alt = '';
  } else {
    marca.style.background = cor;
  }
  const texto = criar('div');
  texto.append(
    criar('strong', null, item.nome),
    criar('small', null, [item.marca, item.tipo, item.cat].filter(Boolean).join(' · ')),
  );
  topo.append(marca, texto, criar('em', null, 'Editar'));
  topo.onclick = () => editar(item);

  const mudar = acao => () => {
    acao();
    gravar();
    desenharItens(editar);
  };

  const passo = criar('div', 'passo');
  const menos = criar('button', null, '−');
  const mais = criar('button', null, '+');
  menos.setAttribute('aria-label', 'Diminuir quantidade');
  mais.setAttribute('aria-label', 'Aumentar quantidade');
  menos.onclick = mudar(() => { item.qtd = Math.max(0, item.qtd - 1); });
  mais.onclick = mudar(() => { item.qtd++; });
  passo.append(menos, criar('b', null, item.qtd), mais);

  const repor = criar('button', 'repor', item.repor ? 'Na lista de compras' : 'Preciso repor');
  repor.setAttribute('aria-pressed', !!item.repor);
  repor.onclick = mudar(() => { item.repor = !item.repor; });

  const linha = criar('div', 'linha');
  linha.append(passo, repor);
  card.append(topo, linha);
  return card;
}
