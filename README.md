# Meu Estojo

App para organizar materiais de arte: o que você tem, a marca, o tipo, a quantidade e o que precisa repor.

**Abrir:** https://gabriel10232.github.io/meu-estojo/

No Android, abra o link no Chrome e escolha "Instalar app" ou "Adicionar à tela inicial".

## O que faz

- Guarda materiais com nome, categoria, marca, tipo, quantidade e foto opcional
- Cria novas categorias
- Monta a lista de compras com o botão "Preciso repor"
- Funciona sem internet depois de aberto uma vez
- Os dados ficam só no aparelho, sem login nem servidor

## Organização

HTML, CSS e JavaScript puro, sem bibliotecas e sem etapa de build.

| Pasta ou arquivo | Conteúdo |
| --- | --- |
| `index.html` | Estrutura das telas |
| `css/` | Estilos e fontes |
| `js/app.js` | Ponto de partida e troca de telas |
| `js/dados.js` | Salvar e carregar (localStorage) |
| `js/inicio.js`, `js/itens.js`, `js/formulario.js` | Uma tela em cada arquivo |
| `js/barra.js` | Barra de navegação líquida |
| `js/abertura.js` | Animação do leque e do lápis |
| `sw.js`, `manifest.webmanifest` | Instalação e uso offline |

## Rodar no computador

```
python3 -m http.server 8000
```

Depois, abra http://localhost:8000.

## Fontes

Young Serif, Kalam e Karla, sob a SIL Open Font License.
