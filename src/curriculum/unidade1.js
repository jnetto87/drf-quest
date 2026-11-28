// Unidade 1: Fundamentos de APIs
// Cada lição segue: introdução -> explicação -> exemplo -> exercícios.
// Tipos de exercício suportados nesta v1: multipla_escolha, verdadeiro_falso, completar_lacuna.

export const unidade1 = {
  id: 'u1',
  numero: 1,
  titulo: 'Fundamentos de APIs',
  descricao: 'O que é um backend, uma API, e como cliente e servidor conversam usando HTTP.',
  licoes: [
    {
      id: 'u1-l1',
      titulo: 'O que é um backend?',
      conteudo: [
        {
          tipo: 'texto',
          texto:
            'Todo aplicativo que você usa tem (pelo menos) duas partes. O frontend é o que você vê e toca: a tela, os botões, o design. O backend é o que roda escondido, em um servidor, cuidando de regras de negócio, banco de dados e segurança.',
        },
        {
          tipo: 'texto',
          texto:
            'Quando você abre um app de delivery e vê a lista de restaurantes, o frontend pediu esses dados pra alguém. Esse "alguém" é o backend: ele consultou o banco de dados, aplicou regras (ex: só restaurantes abertos) e devolveu a resposta.',
        },
        {
          tipo: 'codigo',
          linguagem: 'texto',
          codigo: 'Frontend (app/site)  <---- pergunta e resposta ---->  Backend (servidor)\n                                                            |\n                                                     Banco de Dados',
        },
      ],
      exercicios: [
        {
          id: 'u1-l1-e1',
          tipo: 'multipla_escolha',
          enunciado: 'Qual das alternativas descreve melhor o papel do backend?',
          opcoes: [
            { id: 'a', texto: 'Desenhar a interface visual que o usuário vê' },
            { id: 'b', texto: 'Processar regras de negócio, acessar o banco de dados e responder ao frontend' },
            { id: 'c', texto: 'Apenas armazenar imagens e vídeos' },
            { id: 'd', texto: 'Rodar exclusivamente dentro do navegador do usuário' },
          ],
          correta: 'b',
          explicacao:
            'O backend roda no servidor e é responsável pela lógica da aplicação, acesso a dados e regras — o frontend só exibe o resultado.',
        },
        {
          id: 'u1-l1-e2',
          tipo: 'verdadeiro_falso',
          enunciado: 'O frontend pode acessar diretamente o banco de dados sem passar pelo backend.',
          correta: false,
          explicacao:
            'Por segurança e organização, o frontend normalmente nunca acessa o banco diretamente — ele sempre passa pelo backend, que valida e controla o que pode ser lido ou alterado.',
        },
      ],
    },
    {
      id: 'u1-l2',
      titulo: 'O que é uma API?',
      conteudo: [
        {
          tipo: 'texto',
          texto:
            'API significa "Interface de Programação de Aplicações". É um contrato: um conjunto de regras que diz como um sistema pode pedir informações ou ações para outro sistema, sem precisar saber como ele funciona por dentro.',
        },
        {
          tipo: 'texto',
          texto:
            'Pense em um garçom de restaurante: você (cliente) não entra na cozinha (servidor) pra pegar sua comida. Você faz o pedido ao garçom (API), que leva pra cozinha e traz a resposta pronta.',
        },
      ],
      exercicios: [
        {
          id: 'u1-l2-e1',
          tipo: 'multipla_escolha',
          enunciado: 'Uma API serve principalmente para:',
          opcoes: [
            { id: 'a', texto: 'Definir o design visual de um aplicativo' },
            { id: 'b', texto: 'Permitir que dois sistemas troquem dados e comandos seguindo regras definidas' },
            { id: 'c', texto: 'Substituir o banco de dados' },
            { id: 'd', texto: 'Compilar código Python' },
          ],
          correta: 'b',
          explicacao: 'API é a camada de comunicação entre sistemas — o "contrato" de como pedir e receber dados.',
        },
        {
          id: 'u1-l2-e2',
          tipo: 'completar_lacuna',
          enunciado: 'Complete o conceito:',
          textoAntes: 'Uma API é um conjunto de ',
          respostaCorreta: 'regras',
          dica: 'A palavra descreve um "contrato" que define como pedir e receber dados.',
          textoDepois: ' que permite a comunicação entre sistemas diferentes.',
          explicacao: 'API = conjunto de regras (contrato) de comunicação entre sistemas.',
        },
      ],
    },
    {
      id: 'u1-l3',
      titulo: 'API REST e comunicação cliente-servidor',
      conteudo: [
        {
          tipo: 'texto',
          texto:
            'REST é um estilo de arquitetura para construir APIs. Uma API REST organiza tudo em torno de "recursos" (ex: produtos, clientes, pedidos), e cada recurso tem uma URL própria.',
        },
        {
          tipo: 'texto',
          texto:
            'O cliente (app, site, outro sistema) envia uma requisição para uma URL. O servidor processa e devolve uma resposta. Essa troca segue o protocolo HTTP.',
        },
        {
          tipo: 'codigo',
          linguagem: 'texto',
          codigo: 'Cliente  --- requisição HTTP --->  Servidor\nCliente  <--- resposta HTTP ----  Servidor',
        },
      ],
      exercicios: [
        {
          id: 'u1-l3-e1',
          tipo: 'multipla_escolha',
          enunciado: 'Em uma API REST, cada recurso (como "produtos") é geralmente identificado por:',
          opcoes: [
            { id: 'a', texto: 'Uma URL própria' },
            { id: 'b', texto: 'Uma cor na interface' },
            { id: 'c', texto: 'Um arquivo .env' },
            { id: 'd', texto: 'Uma senha fixa' },
          ],
          correta: 'a',
          explicacao: 'REST organiza a API em torno de recursos, e cada recurso vive em uma URL (ex: /api/produtos/).',
        },
        {
          id: 'u1-l3-e2',
          tipo: 'verdadeiro_falso',
          enunciado: 'Na comunicação cliente-servidor, é o cliente quem sempre inicia a requisição.',
          correta: true,
          explicacao: 'No modelo cliente-servidor, o servidor só responde — quem inicia a conversa é sempre o cliente.',
        },
      ],
    },
    {
      id: 'u1-l4',
      titulo: 'Métodos HTTP',
      conteudo: [
        {
          tipo: 'texto',
          texto:
            'Toda requisição HTTP tem um "método" que indica a intenção da ação. Os principais são: GET (buscar dados), POST (criar), PUT (atualizar por completo), PATCH (atualizar parcialmente) e DELETE (remover).',
        },
        {
          tipo: 'codigo',
          linguagem: 'texto',
          codigo: 'GET    /api/produtos/      -> listar produtos\nGET    /api/produtos/5/    -> ver o produto de id 5\nPOST   /api/produtos/      -> criar um novo produto\nPUT    /api/produtos/5/    -> substituir o produto 5 por completo\nPATCH  /api/produtos/5/    -> atualizar só um campo do produto 5\nDELETE /api/produtos/5/    -> remover o produto 5',
        },
      ],
      exercicios: [
        {
          id: 'u1-l4-e1',
          tipo: 'multipla_escolha',
          enunciado: 'Para atualizar apenas o preço de um produto, sem mexer nos outros campos, o método mais adequado é:',
          opcoes: [
            { id: 'a', texto: 'GET' },
            { id: 'b', texto: 'PUT' },
            { id: 'c', texto: 'PATCH' },
            { id: 'd', texto: 'DELETE' },
          ],
          correta: 'c',
          explicacao: 'PATCH é usado para atualizações parciais — você muda só o campo que precisa, não o recurso inteiro.',
        },
        {
          id: 'u1-l4-e2',
          tipo: 'completar_lacuna',
          enunciado: 'Complete o método HTTP correto:',
          textoAntes: 'Para criar um novo cliente na API, o método correto é ',
          respostaCorreta: 'POST',
          dica: 'É o método usado quando você está enviando dados para criar algo novo.',
          textoDepois: ' /api/clientes/.',
          explicacao: 'POST é o método padrão para criação de um novo recurso.',
        },
        {
          id: 'u1-l4-e3',
          tipo: 'verdadeiro_falso',
          enunciado: 'PUT e PATCH fazem exatamente a mesma coisa.',
          correta: false,
          explicacao: 'PUT substitui o recurso inteiro; PATCH atualiza só os campos enviados.',
        },
      ],
    },
    {
      id: 'u1-l5',
      titulo: 'Status HTTP',
      conteudo: [
        {
          tipo: 'texto',
          texto:
            'Toda resposta HTTP vem acompanhada de um código de status, que informa o resultado da requisição em 3 dígitos. Os mais comuns em APIs: 200 (sucesso), 201 (criado), 204 (sucesso sem conteúdo), 400 (requisição inválida), 401 (não autenticado), 403 (proibido), 404 (não encontrado) e 500 (erro no servidor).',
        },
      ],
      exercicios: [
        {
          id: 'u1-l5-e1',
          tipo: 'multipla_escolha',
          enunciado: 'Um cliente enviou dados inválidos no corpo de um POST (ex: preço como texto em vez de número). Qual status a API deve responder?',
          opcoes: [
            { id: 'a', texto: '200' },
            { id: 'b', texto: '201' },
            { id: 'c', texto: '400' },
            { id: 'd', texto: '500' },
          ],
          correta: 'c',
          explicacao: '400 (Bad Request) indica que o problema está na requisição enviada pelo cliente, como dados inválidos.',
        },
        {
          id: 'u1-l5-e2',
          tipo: 'multipla_escolha',
          enunciado: 'Um POST que criou um novo produto com sucesso deve responder com status:',
          opcoes: [
            { id: 'a', texto: '200' },
            { id: 'b', texto: '201' },
            { id: 'c', texto: '204' },
            { id: 'd', texto: '404' },
          ],
          correta: 'b',
          explicacao: '201 (Created) é o status correto quando um novo recurso é criado com sucesso.',
        },
        {
          id: 'u1-l5-e3',
          tipo: 'verdadeiro_falso',
          enunciado: 'O status 404 significa que o servidor quebrou e não conseguiu processar a requisição.',
          correta: false,
          explicacao: '404 significa "não encontrado" — o recurso pedido não existe. Erro no servidor em si é o 500.',
        },
      ],
    },
    {
      id: 'u1-l6',
      titulo: 'JSON e endpoints',
      conteudo: [
        {
          tipo: 'texto',
          texto:
            'JSON (JavaScript Object Notation) é o formato de dados mais usado por APIs REST pra trocar informação entre cliente e servidor. É leve, legível e fácil de converter em objetos em quase qualquer linguagem.',
        },
        {
          tipo: 'codigo',
          linguagem: 'json',
          codigo: '{\n  "id": 5,\n  "nome": "Camiseta",\n  "preco": "79.90",\n  "estoque": 10\n}',
        },
        {
          tipo: 'texto',
          texto:
            'Um "endpoint" é a combinação de uma URL com um método HTTP — é o ponto exato que o cliente acessa pra realizar uma ação específica. Ex: GET /api/produtos/5/ é um endpoint diferente de DELETE /api/produtos/5/, mesmo usando a mesma URL.',
        },
      ],
      exercicios: [
        {
          id: 'u1-l6-e1',
          tipo: 'verdadeiro_falso',
          enunciado: 'Um endpoint é definido só pela URL, independente do método HTTP usado.',
          correta: false,
          explicacao: 'Um endpoint é a combinação de URL + método. A mesma URL pode ter endpoints diferentes conforme o método (GET, POST, DELETE...).',
        },
        {
          id: 'u1-l6-e2',
          tipo: 'multipla_escolha',
          enunciado: 'Por que JSON é tão usado em APIs REST?',
          opcoes: [
            { id: 'a', texto: 'Porque só funciona em Python' },
            { id: 'b', texto: 'Porque é leve, legível e fácil de converter em quase qualquer linguagem' },
            { id: 'c', texto: 'Porque substitui o HTTP' },
            { id: 'd', texto: 'Porque é um banco de dados' },
          ],
          correta: 'b',
          explicacao: 'JSON é um formato de texto simples, leve e amplamente suportado — por isso virou padrão de facto em APIs.',
        },
      ],
    },
  ],
};

export const unidades = [unidade1];
