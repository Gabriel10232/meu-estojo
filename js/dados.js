// Dados guardados no próprio celular (localStorage).

const CHAVE = 'meu-estojo-v1';
const BASE = {
  'Lápis': '#B97F14',
  'Tinta': '#1F4E9C',
  'Papel': '#1F6F5C',
  'Caneta': '#C0301C',
  'Outros': '#6B5B4B',
};
// Cores das categorias criadas pelo aluno.
const TONS = ['#8E3B6B', '#2A7F8E', '#A0522D', '#55702B', '#3F4A7A'];

export const dados = carregar();

function carregar() {
  try {
    const salvo = JSON.parse(localStorage.getItem(CHAVE));
    if (salvo && Array.isArray(salvo.itens)) {
      return { itens: salvo.itens, novas: salvo.novas || [] };
    }
  } catch (e) {
    // Sem acesso ou dado corrompido: começa vazio.
  }
  return { itens: [], novas: [] };
}

// Devolve false quando o celular não deixa salvar (memória cheia, por exemplo).
export function gravar() {
  try {
    localStorage.setItem(CHAVE, JSON.stringify(dados));
    return true;
  } catch (e) {
    return false;
  }
}

// Todas as categorias com suas cores.
export function categorias() {
  const todas = { ...BASE };
  dados.novas.forEach((nome, i) => { todas[nome] = TONS[i % TONS.length]; });
  return todas;
}
