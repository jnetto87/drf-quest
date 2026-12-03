// Unidade 6: Funcionamento de uma requisição

export const unidade6 = {
  id: 'u6',
  numero: 6,
  titulo: 'Funcionamento de uma requisição',
  descricao: 'O caminho completo que uma requisição percorre dentro do Django, da entrada até a resposta.',
  licoes: [
    {
      id: 'u6-l1',
      titulo: 'O objeto Request',
      conteudo: [
        {
          tipo: 'texto',
          texto:
            'Toda vez que uma requisição chega, o Django empacota tudo que veio nela — método HTTP, dados enviados, cabeçalhos, parâmetros de URL — num único objeto chamado request, que é passado pra view.',
        },
        {
          tipo: 'codigo',
          linguagem: 'python',
          codigo: 'def criar_produto(request):\n    request.method      # "GET", "POST", etc.\n    request.GET          # parâmetros de query string (?busca=camiseta)\n    request.POST         # dados enviados em formulário\n    request.body         # corpo bruto da requisição (ex: JSON)',
        },
      ],
      exercicios: [
        {
          id: 'u6-l1-e1',
          tipo: 'multipla_escolha',
          enunciado: 'O que o objeto "request" representa numa view Django?',
          opcoes: [
            { id: 'a', texto: 'A resposta que será enviada ao cliente' },
            { id: 'b', texto: 'Tudo que veio na requisição recebida: método, dados, cabeçalhos, parâmetros' },
            { id: 'c', texto: 'O banco de dados do projeto' },
            { id: 'd', texto: 'A URL configurada no urls.py' },
          ],
          correta: 'b',
          explicacao: '"request" empacota toda a informação da requisição recebida, disponível pra view processar.',
        },
        {
          id: 'u6-l1-e2',
          tipo: 'completar_lacuna',
          enunciado: 'Complete o atributo que indica qual método HTTP foi usado na requisição:',
          textoAntes: 'request.',
          respostaCorreta: 'method',
          dica: 'A palavra em inglês pra "método".',
          textoDepois: '',
          explicacao: 'request.method retorna o método HTTP usado ("GET", "POST", "DELETE", etc).',
        },
      ],
    },
    {
      id: 'u6-l2',
      titulo: 'O objeto Response',
      conteudo: [
        {
          tipo: 'texto',
          texto:
            'Toda view precisa devolver uma resposta — um objeto Response (ou uma de suas variações, como JsonResponse) que carrega o conteúdo, o status HTTP e os cabeçalhos a serem enviados de volta ao cliente.',
        },
        {
          tipo: 'codigo',
          linguagem: 'python',
          codigo: 'from django.http import JsonResponse\n\ndef detalhe_produto(request, id):\n    produto = {"id": id, "nome": "Camiseta"}\n    return JsonResponse(produto, status=200)',
        },
      ],
      exercicios: [
        {
          id: 'u6-l2-e1',
          tipo: 'verdadeiro_falso',
          enunciado: 'Uma Response carrega só o conteúdo devolvido, sem informação sobre o status HTTP.',
          correta: false,
          explicacao: 'A Response carrega conteúdo, status HTTP e cabeçalhos — as três coisas fazem parte da resposta enviada ao cliente.',
        },
        {
          id: 'u6-l2-e2',
          tipo: 'multipla_escolha',
          enunciado: 'Qual classe é comumente usada pra devolver dados em formato JSON numa view Django tradicional?',
          opcoes: [
            { id: 'a', texto: 'HttpRequest' },
            { id: 'b', texto: 'JsonResponse' },
            { id: 'c', texto: 'Serializer' },
            { id: 'd', texto: 'QuerySet' },
          ],
          correta: 'b',
          explicacao: 'JsonResponse é a classe do Django que já serializa um dicionário Python em JSON e monta a resposta HTTP correta.',
        },
      ],
    },
    {
      id: 'u6-l3',
      titulo: 'O ciclo completo da requisição',
      conteudo: [
        {
          tipo: 'texto',
          texto:
            'Uma requisição passa por várias etapas antes de virar resposta: chega no servidor, atravessa os middlewares, o Django consulta o urls.py pra achar a view certa, a view processa (consultando models se precisar) e devolve uma Response, que atravessa os middlewares de novo no caminho de volta.',
        },
        {
          tipo: 'codigo',
          linguagem: 'texto',
          codigo: 'Requisição\n    |\n    v\nMiddlewares (entrada)\n    |\n    v\nurls.py encontra a URL\n    |\n    v\nView processa (usa Models/Serializers se precisar)\n    |\n    v\nMiddlewares (saída)\n    |\n    v\nResposta HTTP',
        },
      ],
      exercicios: [
        {
          id: 'u6-l3-e1',
          tipo: 'multipla_escolha',
          enunciado: 'Na ordem do ciclo de uma requisição, o que acontece logo depois do urls.py encontrar a URL correspondente?',
          opcoes: [
            { id: 'a', texto: 'A requisição é descartada' },
            { id: 'b', texto: 'A view correspondente é chamada pra processar a requisição' },
            { id: 'c', texto: 'O banco de dados é apagado' },
            { id: 'd', texto: 'O servidor reinicia' },
          ],
          correta: 'b',
          explicacao: 'Depois que o Django acha a URL em urls.py, ele chama a view associada a ela pra processar a requisição.',
        },
        {
          id: 'u6-l3-e2',
          tipo: 'verdadeiro_falso',
          enunciado: 'Os middlewares só atuam na entrada da requisição, nunca no caminho de volta da resposta.',
          correta: false,
          explicacao: 'Middlewares atuam nos dois sentidos: processam a requisição na entrada e também podem processar a resposta antes dela sair.',
        },
      ],
    },
    {
      id: 'u6-l4',
      titulo: 'O que é um middleware?',
      conteudo: [
        {
          tipo: 'texto',
          texto:
            'Middleware é uma camada que processa toda requisição (e toda resposta) que passa pelo Django, antes dela chegar na view e depois dela sair da view. É usado pra tarefas transversais: autenticação de sessão, segurança, compressão, log de acessos.',
        },
        {
          tipo: 'codigo',
          linguagem: 'python',
          codigo: '# settings.py (trecho)\nMIDDLEWARE = [\n    "django.middleware.security.SecurityMiddleware",\n    "django.contrib.sessions.middleware.SessionMiddleware",\n    "django.middleware.common.CommonMiddleware",\n    # ...\n]',
        },
        {
          tipo: 'texto',
          texto:
            'A ordem da lista MIDDLEWARE importa: cada um processa a requisição na ordem declarada (de cima pra baixo) e a resposta na ordem inversa (de baixo pra cima).',
        },
      ],
      exercicios: [
        {
          id: 'u6-l4-e1',
          tipo: 'multipla_escolha',
          enunciado: 'Qual é um bom exemplo de tarefa típica de um middleware?',
          opcoes: [
            { id: 'a', texto: 'Definir o preço de um produto específico' },
            { id: 'b', texto: 'Processar algo transversal a toda requisição, como sessão ou segurança' },
            { id: 'c', texto: 'Criar uma tabela no banco de dados' },
            { id: 'd', texto: 'Validar um único campo de um formulário específico' },
          ],
          correta: 'b',
          explicacao: 'Middlewares tratam de preocupações transversais — que se aplicam a toda requisição, não a uma regra de negócio específica.',
        },
        {
          id: 'u6-l4-e2',
          tipo: 'verdadeiro_falso',
          enunciado: 'A ordem dos middlewares na lista MIDDLEWARE do settings.py não faz nenhuma diferença.',
          correta: false,
          explicacao: 'A ordem importa: cada middleware processa a requisição na ordem da lista e a resposta na ordem inversa.',
        },
      ],
    },
  ],
};
