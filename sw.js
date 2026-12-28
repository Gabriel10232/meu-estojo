// Deixa o app funcionar sem internet: tenta a rede e, se falhar, usa a cópia.

const VERSAO = 'estojo-v2';
const ARQUIVOS = [
  './',
  'index.html',
  'manifest.webmanifest',
  'css/fontes.css',
  'css/estilo.css',
  'js/app.js',
  'js/dados.js',
  'js/elementos.js',
  'js/inicio.js',
  'js/itens.js',
  'js/formulario.js',
  'js/barra.js',
  'js/abertura.js',
  'fontes/young-serif.woff2',
  'fontes/kalam-bold.woff2',
  'fontes/karla.woff2',
  'fontes/karla-bold.woff2',
  'icones/icon-192.png',
  'icones/icon-512.png',
];

self.addEventListener('install', evento => {
  self.skipWaiting();
  evento.waitUntil(caches.open(VERSAO).then(cache => cache.addAll(ARQUIVOS)));
});

self.addEventListener('activate', evento => {
  const limpar = caches.keys().then(nomes =>
    Promise.all(nomes.filter(n => n.startsWith('estojo-') && n !== VERSAO).map(n => caches.delete(n))));
  evento.waitUntil(limpar.then(() => clients.claim()));
});

self.addEventListener('fetch', evento => {
  const pedido = evento.request;
  if (pedido.method !== 'GET') return;
  evento.respondWith(
    fetch(pedido)
      .then(resposta => {
        if (resposta.ok) {
          const copia = resposta.clone();
          caches.open(VERSAO).then(cache => cache.put(pedido, copia));
        }
        return resposta;
      })
      .catch(() => caches.match(pedido, { ignoreSearch: true })),
  );
});
