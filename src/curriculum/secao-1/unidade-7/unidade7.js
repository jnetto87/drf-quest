// Unidade 7: Introdução ao DRF na prática

export const unidade7 = {
  id: 'u7',
  numero: 7,
  titulo: 'Introdução ao DRF na prática',
  descricao: 'APIView, e os objetos Request e Response do próprio DRF — mais ricos que os do Django puro.',
  licoes: [
    {
      id: 'u7-l1',
      titulo: 'O que é uma APIView?',
      conteudo: [
        {
          tipo: 'texto',
          texto:
            'APIView é a classe base do DRF pra criar views de API. Ela se parece com uma view baseada em classe do Django comum, mas já vem com tratamento de autenticação, permissões e negociação de conteúdo prontos — tudo pensado pra APIs REST.',
        },
        {
          tipo: 'codigo',
          linguagem: 'python',
          codigo: 'from rest_framework.views import APIView\nfrom rest_framework.response import Response\n\nclass ListaProdutos(APIView):\n    def get(self, request):\n        dados = [{"id": 1, "nome": "Camiseta"}]\n        return Response(dados)',
        },
        {
          tipo: 'texto',
          texto:
            'Repare que cada método HTTP vira um método Python dentro da classe: get() trata GET, post() trata POST, e assim por diante — organizando melhor o código do que uma função só cheia de "if".',
        },
      ],
      exercicios: [
        {
          id: 'u7-l1-e1',
          tipo: 'multipla_escolha',
          enunciado: 'Numa APIView do DRF, como cada método HTTP é tratado?',
          opcoes: [
            { id: 'a', texto: 'Com um "if request.method == ..." dentro de uma função só' },
            { id: 'b', texto: 'Cada método HTTP vira um método Python com o mesmo nome dentro da classe (get, post, etc.)' },
            { id: 'c', texto: 'Não é possível tratar métodos diferentes na mesma view' },
            { id: 'd', texto: 'Precisa criar uma classe separada pra cada método' },
          ],
          correta: 'b',
          explicacao: 'APIView organiza por método: get(), post(), put(), delete() — cada um cuida só do seu método HTTP.',
        },
        {
          id: 'u7-l1-e2',
          tipo: 'verdadeiro_falso',
          enunciado: 'APIView já vem com tratamento de autenticação e permissões integrado, diferente de uma view Django comum.',
          correta: true,
          explicacao: 'Esse é justamente o diferencial do DRF — a APIView já integra autenticação, permissões e negociação de conteúdo prontos pra uso.',
        },
      ],
    },
    {
      id: 'u7-l2',
      titulo: 'O Request do DRF',
      conteudo: [
        {
          tipo: 'texto',
          texto:
            'O DRF substitui o HttpRequest do Django por um Request próprio, mais rico. A principal diferença prática: request.data funciona pra qualquer formato de corpo (JSON, formulário, etc.), enquanto o Django puro só tinha request.POST (só formulários) e request.body (bytes crus).',
        },
        {
          tipo: 'codigo',
          linguagem: 'python',
          codigo: 'class CriarProduto(APIView):\n    def post(self, request):\n        nome = request.data.get("nome")\n        preco = request.data.get("preco")\n        # request.data já vem parseado, seja JSON ou form-data',
        },
      ],
      exercicios: [
        {
          id: 'u7-l2-e1',
          tipo: 'multipla_escolha',
          enunciado: 'Qual é a vantagem de request.data em relação a request.POST do Django puro?',
          opcoes: [
            { id: 'a', texto: 'request.data é mais rápido pra renderizar HTML' },
            { id: 'b', texto: 'request.data funciona com qualquer formato de corpo (JSON, form-data, etc.), não só formulários' },
            { id: 'c', texto: 'request.data só funciona com arquivos' },
            { id: 'd', texto: 'Não existe diferença nenhuma' },
          ],
          correta: 'b',
          explicacao: 'request.data é parseado automaticamente conforme o Content-Type da requisição, funcionando com JSON, formulários e mais.',
        },
        {
          id: 'u7-l2-e2',
          tipo: 'completar_lacuna',
          enunciado: 'Complete o atributo usado no DRF pra acessar os dados enviados no corpo da requisição, não importa o formato:',
          textoAntes: 'request.',
          respostaCorreta: 'data',
          dica: 'Uma palavra curta em inglês, significando "dados".',
          textoDepois: '',
          explicacao: 'request.data é o atributo universal do DRF pra ler dados enviados, independente do formato do corpo.',
        },
      ],
    },
    {
      id: 'u7-l3',
      titulo: 'O Response do DRF',
      conteudo: [
        {
          tipo: 'texto',
          texto:
            'Response, do DRF, também é mais inteligente que o JsonResponse do Django puro: ela escolhe automaticamente o formato de saída (JSON por padrão, mas pode ser configurado pra outros formatos) baseado no que o cliente pediu.',
        },
        {
          tipo: 'codigo',
          linguagem: 'python',
          codigo: 'from rest_framework.response import Response\nfrom rest_framework import status\n\nclass DetalheProduto(APIView):\n    def get(self, request, id):\n        produto = {"id": id, "nome": "Camiseta"}\n        return Response(produto, status=status.HTTP_200_OK)',
        },
        {
          tipo: 'texto',
          texto:
            'Repare no uso de "status.HTTP_200_OK" em vez do número 200 direto — é uma convenção do DRF que deixa o código mais legível, evitando números "mágicos" espalhados pelo código.',
        },
      ],
      exercicios: [
        {
          id: 'u7-l3-e1',
          tipo: 'verdadeiro_falso',
          enunciado: 'Response, do DRF, obrigatoriamente só consegue devolver dados em formato XML.',
          correta: false,
          explicacao: 'Response pode devolver vários formatos (JSON por padrão), escolhendo automaticamente conforme a negociação de conteúdo.',
        },
        {
          id: 'u7-l3-e2',
          tipo: 'multipla_escolha',
          enunciado: 'Por que usar "status.HTTP_201_CREATED" em vez de simplesmente o número 201?',
          opcoes: [
            { id: 'a', texto: 'Porque o número 201 não funciona no DRF' },
            { id: 'b', texto: 'Porque deixa o código mais legível e evita "números mágicos" sem contexto' },
            { id: 'c', texto: 'Porque muda o significado do status' },
            { id: 'd', texto: 'Não tem diferença nenhuma, é só estética' },
          ],
          correta: 'b',
          explicacao: 'As constantes de status do DRF (status.HTTP_201_CREATED, etc.) tornam o código autoexplicativo — é uma boa prática, não uma exigência técnica.',
        },
      ],
    },
    {
      id: 'u7-l4',
      titulo: 'Browsable API',
      conteudo: [
        {
          tipo: 'texto',
          texto:
            'Um dos recursos mais queridos do DRF: ao acessar um endpoint pelo navegador (não por um app ou Postman), ele mostra uma interface HTML navegável — com formulário pra testar POST, visualização bonita do JSON, e links pra outros endpoints relacionados.',
        },
        {
          tipo: 'texto',
          texto:
            'Isso acontece automaticamente, sem você precisar programar nada — é um recurso embutido do DRF pra facilitar o desenvolvimento e testes manuais durante a construção da API.',
        },
      ],
      exercicios: [
        {
          id: 'u7-l4-e1',
          tipo: 'multipla_escolha',
          enunciado: 'O que é a Browsable API do DRF?',
          opcoes: [
            { id: 'a', texto: 'Uma ferramenta externa que precisa ser instalada separadamente' },
            { id: 'b', texto: 'Uma interface HTML navegável, gerada automaticamente, pra testar endpoints direto no navegador' },
            { id: 'c', texto: 'Um banco de dados alternativo' },
            { id: 'd', texto: 'Um tipo de autenticação' },
          ],
          correta: 'b',
          explicacao: 'A Browsable API é gerada automaticamente pelo DRF, sem configuração extra, pra visualizar e testar endpoints pelo navegador.',
        },
        {
          id: 'u7-l4-e2',
          tipo: 'verdadeiro_falso',
          enunciado: 'Pra usar a Browsable API, é preciso instalar uma biblioteca separada do DRF.',
          correta: false,
          explicacao: 'A Browsable API já vem embutida no Django REST Framework — não precisa de nada extra pra funcionar.',
        },
      ],
    },
  ],
};
