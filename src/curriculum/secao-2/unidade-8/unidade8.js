// Unidade 8: Testes de API

export const unidade8 = {
  id: 'u18',
  numero: 8,
  titulo: 'Testes de API',
  descricao: 'Provar que a API funciona sem clicar em nada: APITestCase, status codes e autenticação nos testes.',
  licoes: [
    {
      id: 'u18-l1',
      titulo: 'APITestCase e o client',
      conteudo: [
        {
          tipo: 'texto',
          texto:
            'Teste de API é um robô que faz requisições na sua API e confere as respostas. O DRF traz o APITestCase, que já vem com um client capaz de fazer GET, POST e companhia sem subir servidor nenhum — tudo roda dentro do teste, rápido e isolado.',
        },
        {
          tipo: 'codigo',
          linguagem: 'python',
          codigo: 'from rest_framework.test import (\n    APITestCase,\n)\n\nclass LivroAPITests(APITestCase):\n    def test_lista_livros(self):\n        resposta = self.client.get(\n            "/api/livros/"\n        )\n        self.assertEqual(\n            resposta.status_code, 200\n        )',
        },
        {
          tipo: 'texto',
          texto:
            'Cada método test_ é um cenário independente, com banco limpo. Se amanhã alguém quebrar a listagem sem querer, o teste grita antes do cliente perceber.',
        },
      ],
      exercicios: [
        {
          id: 'u18-l1-e1',
          tipo: 'multipla_escolha',
          enunciado: 'Pra que serve o client dentro de um APITestCase?',
          opcoes: [
            { id: 'a', texto: 'Pra abrir o navegador automaticamente' },
            { id: 'b', texto: 'Pra fazer requisições na API dentro do teste, sem servidor' },
            { id: 'c', texto: 'Pra conectar no banco de produção' },
            { id: 'd', texto: 'Pra gerar a documentação da API' },
          ],
          correta: 'b',
          explicacao: 'O client simula um consumidor da API: chama as URLs e devolve a resposta pra você conferir.',
        },
        {
          id: 'u18-l1-e2',
          tipo: 'completar_lacuna',
          enunciado: 'Complete o atributo da resposta que guarda o código HTTP retornado:',
          textoAntes: 'self.assertEqual(\n    resposta.',
          respostaCorreta: 'status_code',
          dica: 'Código de status, em inglês.',
          textoDepois: ', 200\n)',
          explicacao: 'status_code é a primeira coisa a conferir: 200, 201, 400, 403... ele já conta metade da história.',
        },
      ],
    },
    {
      id: 'u18-l2',
      titulo: 'Testando criação e erros',
      conteudo: [
        {
          tipo: 'texto',
          texto:
            'Teste bom cobre o caminho feliz e o caminho triste: criar encomenda válida devolve 201 e grava no banco; criar sem os campos obrigatórios devolve 400 e não grava nada. É assim que você prova que a validação do serializer está trabalhando.',
        },
        {
          tipo: 'codigo',
          linguagem: 'python',
          codigo: 'def test_cria_encomenda(self):\n    dados = {\n        "cliente": "Marília",\n        "sinal": "50.00",\n    }\n    resposta = self.client.post(\n        "/api/encomendas/",\n        dados, format="json",\n    )\n    self.assertEqual(\n        resposta.status_code, 201\n    )',
        },
        {
          tipo: 'texto',
          texto:
            'Repare no format="json": ele avisa o client pra enviar os dados como JSON, do mesmo jeito que o frontend faria. E além do status, vale conferir o conteúdo: resposta.data traz o que a API devolveu.',
        },
      ],
      exercicios: [
        {
          id: 'u18-l2-e1',
          tipo: 'completar_lacuna',
          enunciado: 'Complete o status esperado ao criar uma encomenda com sucesso:',
          textoAntes: 'self.assertEqual(\n    resposta.status_code, ',
          respostaCorreta: '201',
          dica: 'Created — recurso novo nasceu.',
          textoDepois: '\n)',
          explicacao: '201 Created é a assinatura de uma criação bem-sucedida; 200 seria só "deu certo" genérico.',
        },
        {
          id: 'u18-l2-e2',
          tipo: 'verdadeiro_falso',
          enunciado: 'Testar só o caminho feliz já é suficiente, porque erro é problema do cliente.',
          correta: false,
          explicacao: 'O caminho triste é onde mora o contrato da API: 400 com mensagem clara, 403 sem permissão, 404 no que não existe. Sem teste, isso quebra em silêncio.',
        },
      ],
    },
    {
      id: 'u18-l3',
      titulo: 'force_authenticate',
      conteudo: [
        {
          tipo: 'texto',
          texto:
            'Suas rotas protegidas exigem login — mas teste não deveria precisar fazer login de verdade a cada cenário. O force_authenticate coloca um usuário direto na requisição do teste, pulando senha e token, pra você focar no comportamento da rota.',
        },
        {
          tipo: 'codigo',
          linguagem: 'python',
          codigo: 'def test_lista_exige_login(self):\n    resposta = self.client.get(\n        "/api/encomendas/"\n    )\n    self.assertEqual(\n        resposta.status_code, 401\n    )\n\n    self.client.force_authenticate(\n        user=self.usuario\n    )\n    resposta = self.client.get(\n        "/api/encomendas/"\n    )\n    self.assertEqual(\n        resposta.status_code, 200\n    )',
        },
        {
          tipo: 'texto',
          texto:
            'Esse par de asserts é ouro: sem login, 401; com login, 200. Se alguém afrouxar a permissão sem querer numa refatoração, o teste acusa na hora.',
        },
      ],
      exercicios: [
        {
          id: 'u18-l3-e1',
          tipo: 'multipla_escolha',
          enunciado: 'O que o force_authenticate faz num teste?',
          opcoes: [
            { id: 'a', texto: 'Cria um usuário admin no banco de produção' },
            { id: 'b', texto: 'Autentica o client como um usuário, sem passar por login/token' },
            { id: 'c', texto: 'Desliga todas as permissões da API' },
            { id: 'd', texto: 'Força a API a aceitar qualquer senha' },
          ],
          correta: 'b',
          explicacao: 'Ele injeta o usuário direto na requisição do teste — rápido e direto ao ponto que você quer provar.',
        },
        {
          id: 'u18-l3-e2',
          tipo: 'completar_lacuna',
          enunciado: 'Complete o status esperado ao acessar uma rota protegida sem login:',
          textoAntes: 'resposta = self.client.get(\n    "/api/encomendas/"\n)\nself.assertEqual(\n    resposta.status_code, ',
          respostaCorreta: '401',
          dica: 'Unauthorized: quem é você?',
          textoDepois: '\n)',
          explicacao: '401 é "não autenticado". Já 403 é "sei quem você é, mas você não pode" — diferença que cai em entrevista.',
        },
      ],
    },
  ],
};
