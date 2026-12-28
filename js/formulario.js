// Tela de guardar e editar um material.

import { dados, gravar, categorias } from './dados.js';
import { $, chip } from './elementos.js';

const emBranco = () => ({ id: null, nome: '', cat: 'Lápis', marca: '', tipo: '', qtd: 1, foto: '' });

let form = emBranco();
let confirmando = false; // apagar pede dois toques

export const editando = () => form.id != null;
export function limpar() { form = emBranco(); }
export function carregar(item) { form = { ...item }; }

// Chamado sempre que a tela é aberta.
export function prepararFormulario() {
  confirmando = false;
  $('erro').hidden = true;
  $('novaLinha').hidden = true;
  desenharFormulario();
}

export function desenharFormulario() {
  $('tituloForm').textContent = editando() ? 'Editar item' : 'Guardar no estojo';
  $('salvar').textContent = editando() ? 'Salvar mudanças' : 'Guardar';
  $('cancelar').hidden = !editando();
  $('apagar').hidden = !editando();
  $('apagar').textContent = confirmando ? 'Toque de novo pra apagar de vez' : 'Apagar este item';

  for (const [id, campo] of [['nomeItem', 'nome'], ['marca', 'marca'], ['tipo', 'tipo']]) {
    if ($(id).value !== form[campo]) $(id).value = form[campo];
  }
  $('qtd').textContent = form.qtd;

  $('previa').hidden = !form.foto;
  $('tiraFoto').hidden = !form.foto;
  if (form.foto) $('previa').src = form.foto;
  $('fotoTexto').textContent = form.foto ? 'Trocar foto' : 'Foto (se quiser)';

  const chips = Object.entries(categorias()).map(([nome, cor]) =>
    chip(nome, cor, form.cat === nome, () => {
      form.cat = nome;
      desenharFormulario();
    }));
  chips.push(chip('+ Nova', null, false, () => {
    $('novaLinha').hidden = !$('novaLinha').hidden;
    if (!$('novaLinha').hidden) $('novaCat').focus();
  }));
  $('cats').replaceChildren(...chips);
}

function mostrarErro(mensagem) {
  $('erro').textContent = mensagem;
  $('erro').hidden = false;
}

function criarCategoria() {
  const nome = $('novaCat').value.trim();
  if (!nome) return;
  const igual = [...Object.keys(categorias()), 'Todos', 'Repor']
    .find(c => c.toLowerCase() === nome.toLowerCase());
  if (igual === 'Todos' || igual === 'Repor') {
    mostrarErro('Escolha outro nome pra categoria.');
    return;
  }
  if (!igual) {
    dados.novas.push(nome);
    gravar();
  }
  form.cat = igual || nome;
  $('novaCat').value = '';
  $('novaLinha').hidden = true;
  desenharFormulario();
}

// Reduz a foto para não encher a memória do celular.
function lerFoto(evento) {
  const arquivo = evento.target.files[0];
  if (!arquivo) return;
  const url = URL.createObjectURL(arquivo);
  const img = new Image();
  img.onload = () => {
    const escala = Math.min(1, 480 / Math.max(img.width, img.height));
    const tela = document.createElement('canvas');
    tela.width = Math.round(img.width * escala);
    tela.height = Math.round(img.height * escala);
    tela.getContext('2d').drawImage(img, 0, 0, tela.width, tela.height);
    form.foto = tela.toDataURL('image/jpeg', 0.75);
    URL.revokeObjectURL(url);
    desenharFormulario();
  };
  img.onerror = () => mostrarErro('Não consegui abrir essa foto.');
  img.src = url;
  evento.target.value = '';
}

// Devolve true quando salvou.
function salvar() {
  const nome = form.nome.trim();
  if (!nome) {
    mostrarErro('Escreva o nome do material.');
    $('nomeItem').focus();
    return false;
  }
  const antes = dados.itens;
  const item = { ...form, nome, marca: form.marca.trim(), tipo: form.tipo.trim() };
  if (item.id == null) {
    item.id = Date.now();
    item.repor = false;
    dados.itens = [item, ...antes];
  } else {
    dados.itens = antes.map(x => (x.id === item.id ? item : x));
  }
  if (!gravar()) {
    dados.itens = antes;
    mostrarErro('Não deu pra salvar no celular. Tente sem a foto.');
    return false;
  }
  limpar();
  return true;
}

export function ligarFormulario(voltarParaItens) {
  $('nomeItem').oninput = e => { form.nome = e.target.value; $('erro').hidden = true; };
  $('marca').oninput = e => { form.marca = e.target.value; };
  $('tipo').oninput = e => { form.tipo = e.target.value; };
  $('menos').onclick = () => {
    form.qtd = Math.max(editando() ? 0 : 1, form.qtd - 1);
    desenharFormulario();
  };
  $('mais').onclick = () => { form.qtd++; desenharFormulario(); };
  $('criar').onclick = criarCategoria;
  $('foto').onchange = lerFoto;
  $('tiraFoto').onclick = () => { form.foto = ''; desenharFormulario(); };
  $('salvar').onclick = () => { if (salvar()) voltarParaItens(); };
  $('cancelar').onclick = () => { limpar(); voltarParaItens(); };
  $('apagar').onclick = () => {
    if (!confirmando) {
      confirmando = true;
      desenharFormulario();
      return;
    }
    dados.itens = dados.itens.filter(x => x.id !== form.id);
    gravar();
    limpar();
    voltarParaItens();
  };
}
