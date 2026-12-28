// Tela de início: total, lista de compras e gavetas.

import { dados, categorias } from './dados.js';
import { $, criar } from './elementos.js';

export function desenharInicio(abrirItens) {
  const { itens } = dados;
  const repor = itens.filter(x => x.repor);

  $('total').textContent = itens.length === 1
    ? 'Seu estojo tem 1 material.'
    : `Seu estojo tem ${itens.length} materiais.`;
  $('resumo').textContent = repor.length
    ? `${repor.length} pra repor: ${repor.map(x => x.nome).join(', ')}`
    : 'Nada pra repor por enquanto.';
  $('compras').onclick = () => abrirItens(repor.length ? 'Repor' : 'Todos');

  // Só aparecem as categorias que o aluno realmente tem.
  $('semGaveta').hidden = itens.length > 0;
  const gavetas = Object.entries(categorias())
    .map(([nome, cor]) => ({ nome, cor, total: itens.filter(x => x.cat === nome).length }))
    .filter(g => g.total > 0)
    .map(g => {
      const botao = criar('button', 'gaveta');
      const faixa = criar('i');
      const rotulo = criar('span');
      faixa.style.background = g.cor;
      rotulo.append(g.nome, criar('b', null, g.total));
      botao.append(faixa, rotulo);
      botao.onclick = () => abrirItens(g.nome);
      return botao;
    });
  $('gavetas').replaceChildren(...gavetas);
}
