// Unidade 10: Revisão e primeiro projeto — fechamento da Seção 1

export const unidade10 = {
  id: 'u10',
  numero: 10,
  titulo: 'Revisão e primeiro projeto',
  descricao: 'Juntando tudo que a Seção 1 ensinou num projeto único: uma API de biblioteca.',
  licoes: [
    {
      id: 'u10-l1',
      titulo: 'Revisão: fundamentos e Django',
      conteudo: [
        {
          tipo: 'texto',
          texto:
            'Vamos revisar as duas primeiras unidades antes de partir pro projeto final. Lembrando: API é o contrato de comunicação entre sistemas, REST organiza isso em recursos acessados por URL + método HTTP, e Django é o framework que o DRF usa como base.',
        },
        {
          tipo: 'texto',
          texto:
            'Projeto da seção: vamos imaginar uma API de biblioteca, com os recursos "livros" e "autores". Cada exercício daqui pra frente usa esse cenário.',
        },
      ],
      exercicios: [
        {
          id: 'u10-l1-e1',
          tipo: 'multipla_escolha',
          enunciado: 'Pra listar todos os livros da biblioteca, qual URL e método são corretos?',
          opcoes: [
            { id: 'a', texto: 'POST /livros/' },
            { id: 'b', texto: 'GET /livros/' },
            { id: 'c', texto: 'GET /livro/' },
            { id: 'd', texto: 'DELETE /livros/' },
          ],
          correta: 'b',
          explicacao: 'Listar é sempre GET, na URL da coleção no plural — "/livros/".',
        },
        {
          id: 'u10-l1-e2',
          tipo: 'multipla_escolha',
          enunciado: 'rest_framework precisa estar em qual configuração do settings.py pra funcionar?',
          opcoes: [
            { id: 'a', texto: 'MIDDLEWARE' },
            { id: 'b', texto: 'INSTALLED_APPS' },
            { id: 'c', texto: 'DATABASES' },
            { id: 'd', texto: 'ALLOWED_HOSTS' },
          ],
          correta: 'b',
          explicacao: 'Revisão da Unidade 2: "rest_framework" precisa estar na lista INSTALLED_APPS.',
        },
      ],
    },
    {
      id: 'u10-l2',
      titulo: 'Revisão: do servidor ao DRF',
      conteudo: [
        {
          tipo: 'texto',
          texto:
            'Revisando as Unidades 3 a 6: um ambiente virtual isola as dependências do projeto, manage.py comanda o projeto Django, e toda requisição percorre middlewares antes e depois de chegar na view, que devolve uma Response.',
        },
      ],
      exercicios: [
        {
          id: 'u10-l2-e1',
          tipo: 'completar_lacuna',
          enunciado: 'Pra criar um ambiente virtual isolado pro projeto da biblioteca, o comando é:',
          textoAntes: 'python -m ',
          respostaCorreta: 'venv venv',
          dica: 'Dois comandos: o módulo do Python, seguido do nome da pasta.',
          textoDepois: '',
          explicacao: '"python -m venv venv" cria a pasta do ambiente virtual isolado.',
        },
        {
          id: 'u10-l2-e2',
          tipo: 'verdadeiro_falso',
          enunciado: 'Na API da biblioteca, se uma requisição buscar "/livros/999/" e esse livro não existir, o status correto é 404.',
          correta: true,
          explicacao: '404 (Not Found) é o status correto quando o recurso pedido não existe — revisão da Unidade 1.',
        },
        {
          id: 'u10-l2-e3',
          tipo: 'multipla_escolha',
          enunciado: 'No ciclo de uma requisição, o que acontece logo antes da view ser chamada?',
          opcoes: [
            { id: 'a', texto: 'A resposta já foi enviada' },
            { id: 'b', texto: 'Os middlewares de entrada processam a requisição, e urls.py encontra a view certa' },
            { id: 'c', texto: 'O banco de dados é recriado' },
            { id: 'd', texto: 'Nada acontece antes da view' },
          ],
          correta: 'b',
          explicacao: 'Revisão da Unidade 6: middlewares de entrada → urls.py encontra a URL → a view é chamada.',
        },
      ],
    },
    {
      id: 'u10-l3',
      titulo: 'Revisão: construindo a API',
      conteudo: [
        {
          tipo: 'texto',
          texto:
            'Revisando as Unidades 7 a 9: usamos APIView com métodos get()/post(), request.data pra ler o corpo recebido (em qualquer formato), Response pra devolver o resultado, e seguimos convenções REST na nomenclatura dos endpoints.',
        },
      ],
      exercicios: [
        {
          id: 'u10-l3-e1',
          tipo: 'completar_lacuna',
          enunciado: 'Na view de autores da biblioteca, complete o nome do método que trata a criação de um novo autor (POST):',
          textoAntes: 'class ListaAutores(APIView):\n    def ',
          respostaCorreta: 'post',
          dica: 'O mesmo nome do método HTTP, em minúsculas.',
          textoDepois: '(self, request):\n        ...',
          explicacao: 'post() é o método chamado pelo DRF quando a APIView recebe uma requisição POST.',
        },
        {
          id: 'u10-l3-e2',
          tipo: 'multipla_escolha',
          enunciado: 'Pra pegar os livros de um autor específico (id 4), qual URL segue melhor as convenções REST?',
          opcoes: [
            { id: 'a', texto: '/pegarLivrosDoAutor/4/' },
            { id: 'b', texto: '/autores/4/livros/' },
            { id: 'c', texto: '/livros/autor/4/' },
            { id: 'd', texto: '/autor_4_livros/' },
          ],
          correta: 'b',
          explicacao: 'Recurso aninhado: a coleção pai (autores) com o id, seguida da sub-coleção (livros) — revisão da Unidade 9.',
        },
        {
          id: 'u10-l3-e3',
          tipo: 'verdadeiro_falso',
          enunciado: 'Ao conectar uma APIView no urls.py, é necessário chamar ".as_view()" nela.',
          correta: true,
          explicacao: '.as_view() transforma a classe numa função que o roteador de URLs do Django sabe chamar — revisão da Unidade 8.',
        },
      ],
    },
    {
      id: 'u10-l4',
      titulo: 'Fechamento: projeto da API de biblioteca',
      conteudo: [
        {
          tipo: 'texto',
          texto:
            'Última etapa da Seção 1: juntando tudo, o desenho completo da API de biblioteca ficaria assim — dois recursos (livros e autores), endpoints RESTful, e cada ação usando o método e status corretos.',
        },
        {
          tipo: 'codigo',
          linguagem: 'texto',
          codigo: 'GET    /livros/              → lista todos os livros\nPOST   /livros/              → cria um livro novo\nGET    /livros/8/            → detalhe do livro 8\nDELETE /livros/8/            → remove o livro 8\nGET    /autores/4/livros/    → livros do autor 4',
        },
        {
          tipo: 'texto',
          texto:
            'Essa estrutura — pensar nos recursos, desenhar os endpoints, só depois escrever a view — é o mesmo raciocínio que você vai aplicar em toda API de verdade, inclusive nas muito mais complexas das próximas seções.',
        },
      ],
      exercicios: [
        {
          id: 'u10-l4-e1',
          tipo: 'multipla_escolha',
          enunciado: 'Ao desenhar uma API nova, qual é a ordem de raciocínio mais produtiva?',
          opcoes: [
            { id: 'a', texto: 'Escrever a view primeiro, decidir os endpoints depois' },
            { id: 'b', texto: 'Identificar os recursos, desenhar os endpoints RESTful, só então implementar as views' },
            { id: 'c', texto: 'Criar o banco de dados e nunca mais pensar na API' },
            { id: 'd', texto: 'Não existe ordem, tanto faz' },
          ],
          correta: 'b',
          explicacao: 'Pensar primeiro nos recursos e no desenho RESTful evita retrabalho — é o fio condutor de toda a Seção 1.',
        },
        {
          id: 'u10-l4-e2',
          tipo: 'verdadeiro_falso',
          enunciado: 'Remover um livro da biblioteca (DELETE /livros/8/) deveria, numa API bem desenhada, devolver status 200 obrigatoriamente.',
          correta: false,
          explicacao: 'Um DELETE bem-sucedido costuma devolver 204 (No Content) — não tem corpo pra devolver, só confirma que a remoção deu certo.',
        },
      ],
    },
  ],
};
