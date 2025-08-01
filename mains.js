async function handleRequest(request) {
  const url = new URL(request.url);
  
  // URL de destino (a URL original da sua página de vendas)
  const TARGET_URL = 'https://flo.host/FdtdG6c/';

  // Monta a URL completa para o proxy
  const fetchUrl = new URL(TARGET_URL);

  // Faz a requisição para o destino original
  const response = await fetch(fetchUrl, request);

  // Retorna o conteúdo para o navegador mantendo sua URL
  return new Response(response.body, {
    headers: response.headers
  });
}

addEventListener('fetch', event => {
  event.respondWith(handleRequest(event.request));
});
