// Ajudantes para montar a tela.

export const $ = id => document.getElementById(id);

export function criar(tag, classe, texto) {
  const e = document.createElement(tag);
  if (classe) e.className = classe;
  if (texto != null) e.textContent = texto;
  return e;
}

export function chip(texto, cor, ligado, aoClicar) {
  const botao = criar('button', 'chip');
  botao.setAttribute('aria-pressed', ligado);
  if (cor) {
    const bolinha = criar('i');
    bolinha.style.background = cor;
    botao.append(bolinha);
  }
  botao.append(texto);
  botao.onclick = aoClicar;
  return botao;
}
