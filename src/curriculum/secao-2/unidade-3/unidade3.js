// Seção 2, Unidade 3: Autenticação

export const unidade3 = {
  id: 'u13',
  numero: 3,
  titulo: 'Autenticação',
  descricao: 'Quem é você? Session, Token e JWT — como a API de encomendas sabe qual cliente está falando com ela.',
  licoes: [
    {
      id: 'u13-l1',
      titulo: 'Session x Token: os dois clássicos',
      conteudo: [
        {
          tipo: 'texto',
          texto:
            'Autenticação responde "quem é você?" antes de qualquer permissão. O DRF traz duas formas clássicas: SessionAuthentication, que usa o cookie de login do Django (ótima pra Browsable API e site no mesmo domínio), e TokenAuthentication, onde cada usuário tem uma chave fixa enviada no cabeçalho.',
        },
        {
          tipo: 'codigo',
          linguagem: 'python',
          codigo: '# settings.py\nREST_FRAMEWORK = {\n    "DEFAULT_AUTHENTICATION_CLASSES": [\n        "rest_framework.authentication"\n        ".TokenAuthentication",\n    ],\n}',
        },
        {
          tipo: 'texto',
          texto:
            'O cliente manda a chave assim: Authorization: Token abc123... Sem esse cabeçalho, request.user vira AnonymousUser. O ponto fraco do token clássico: ele nunca expira e é um só por usuário — vazou, vale pra sempre até alguém apagar no banco. É aí que entra o JWT.',
        },
      ],
      exercicios: [
        {
          id: 'u13-l1-e1',
          tipo: 'completar_lacuna',
          enunciado: 'Complete o cabeçalho de uma requisição autenticada por token:',
          textoAntes: 'Authorization: ',
          respostaCorreta: 'Token',
          dica: 'É o nome do esquema, antes da chave.',
          textoDepois: ' abc123def456',
          explicacao: 'No TokenAuthentication o esquema é a palavra Token seguida da chave do usuário: Authorization: Token <chave>.',
        },
        {
          id: 'u13-l1-e2',
          tipo: 'multipla_escolha',
          enunciado: 'Qual é a maior fraqueza do TokenAuthentication clássico do DRF?',
          opcoes: [
            { id: 'a', texto: 'Ele só funciona no navegador' },
            { id: 'b', texto: 'O token nunca expira e é um só por usuário' },
            { id: 'c', texto: 'Ele exige senha em toda requisição' },
            { id: 'd', texto: 'Ele não identifica o usuário' },
          ],
          correta: 'b',
          explicacao: 'Token fixo e eterno: se vazar, dá acesso até ser apagado manualmente. JWT resolve com expiração curta.',
        },
      ],
    },
    {
      id: 'u13-l2',
      titulo: 'JWT com SimpleJWT: access e refresh',
      conteudo: [
        {
          tipo: 'texto',
          texto:
            'JWT é um token assinado que carrega os dados dentro dele (quem é o usuário, quando expira) — o servidor confere a assinatura sem consultar o banco. A biblioteca padrão pra isso no DRF é o SimpleJWT, que trabalha com dois tokens: access, de vida curta, e refresh, pra renovar sem novo login.',
        },
        {
          tipo: 'codigo',
          linguagem: 'python',
          codigo: '# settings.py\nREST_FRAMEWORK = {\n    "DEFAULT_AUTHENTICATION_CLASSES": (\n        "rest_framework_simplejwt"\n        ".authentication"\n        ".JWTAuthentication",\n    ),\n}',
        },
        {
          tipo: 'texto',
          texto:
            'O fluxo: o cliente faz login com usuário e senha, recebe access + refresh, e manda o access em cada requisição. Quando o access expira (minutos), ele troca o refresh por um access novo — sem pedir a senha de novo. Se o refresh vazar ou expirar, aí sim é login de novo.',
        },
      ],
      exercicios: [
        {
          id: 'u13-l2-e1',
          tipo: 'verdadeiro_falso',
          enunciado: 'Com JWT, o servidor precisa consultar o banco a cada requisição pra saber se o token é válido.',
          correta: false,
          explicacao: 'O JWT é assinado: o servidor confere a assinatura e a expiração contidas no próprio token, sem ir ao banco.',
        },
        {
          id: 'u13-l2-e2',
          tipo: 'multipla_escolha',
          enunciado: 'O access token expirou, mas o refresh ainda é válido. O que o cliente faz?',
          opcoes: [
            { id: 'a', texto: 'Pede a senha do usuário de novo' },
            { id: 'b', texto: 'Troca o refresh por um access novo na rota de refresh' },
            { id: 'c', texto: 'Continua usando o access vencido' },
            { id: 'd', texto: 'Cria uma conta nova' },
          ],
          correta: 'b',
          explicacao: 'É pra isso que o refresh existe: renovar o access sem novo login, enquanto o refresh estiver válido.',
        },
      ],
    },
    {
      id: 'u13-l3',
      titulo: 'Login e o cabeçalho Authorization',
      conteudo: [
        {
          tipo: 'texto',
          texto:
            'Com SimpleJWT, o login é uma view pronta: você liga TokenObtainPairView numa URL (ex.: /api/token/) e ela recebe username/password, devolvendo o par access/refresh. A renovação é outra view pronta, TokenRefreshView, em /api/token/refresh/.',
        },
        {
          tipo: 'codigo',
          linguagem: 'python',
          codigo: '# urls.py\nurlpatterns = [\n    path("api/token/",\n         TokenObtainPairView.as_view()),\n    path("api/token/refresh/",\n         TokenRefreshView.as_view()),\n]',
        },
        {
          tipo: 'texto',
          texto:
            'Daí pra frente, toda requisição autenticada leva o cabeçalho Authorization: Bearer <access>. Repare na troca de esquema: Token clássico usa a palavra Token, JWT usa Bearer. Misturar os dois é o erro número um de quem está começando — a API responde 401 e a pessoa jura que a senha está errada.',
        },
      ],
      exercicios: [
        {
          id: 'u13-l3-e1',
          tipo: 'completar_lacuna',
          enunciado: 'Complete o cabeçalho de uma requisição com JWT:',
          textoAntes: 'Authorization: ',
          respostaCorreta: 'Bearer',
          dica: 'Com JWT o esquema não é Token, é outra palavra em inglês.',
          textoDepois: ' eyJhbGciOiJIUzI1NiIs...',
          explicacao: 'JWT usa o esquema Bearer: Authorization: Bearer <access>. Usar "Token" aqui devolve 401.',
        },
        {
          id: 'u13-l3-e2',
          tipo: 'multipla_escolha',
          enunciado: 'O cliente manda o access válido, mas com o esquema errado no cabeçalho. O que a API devolve?',
          opcoes: [
            { id: 'a', texto: '200, ela entende mesmo assim' },
            { id: 'b', texto: '401, como se não estivesse autenticado' },
            { id: 'c', texto: '404, rota não encontrada' },
            { id: 'd', texto: '500, erro interno' },
          ],
          correta: 'b',
          explicacao: 'Esquema errado = credencial não reconhecida = 401 Unauthorized. O token estava certo, o envelope é que estava errado.',
        },
      ],
    },
  ],
};
