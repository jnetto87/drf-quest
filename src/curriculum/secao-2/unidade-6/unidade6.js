// Unidade 6: Paginação

export const unidade6 = {
  id: 'u16',
  numero: 6,
  titulo: 'Paginação',
  descricao: 'Listas grandes sem travar a API: páginas, tamanho de página e a resposta com count, next e results.',
  licoes: [
    {
      id: 'u16-l1',
      titulo: 'Por que paginar?',
      conteudo: [
        {
          tipo: 'texto',
          texto:
            'Imagine a API da biblioteca com 50 mil livros cadastrados. Se o GET /livros/ devolver tudo de uma vez, a resposta fica gigante, lenta e cara pro celular de quem consome. Paginação é fatiar a lista: o cliente pede uma página por vez, com poucos itens em cada uma.',
        },
        {
          tipo: 'codigo',
          linguagem: 'python',
          codigo: '# settings.py\nREST_FRAMEWORK = {\n    "DEFAULT_PAGINATION_CLASS": (\n        "rest_framework.pagination"\n        ".PageNumberPagination"\n    ),\n    "PAGE_SIZE": 20,\n}',
        },
        {
          tipo: 'texto',
          texto:
            'Com essas duas linhas, toda listagem da API passa a devolver no máximo 20 itens por página. O cliente navega com ?page=2, ?page=3 e assim por diante — sem você mudar nenhuma view.',
        },
      ],
      exercicios: [
        {
          id: 'u16-l1-e1',
          tipo: 'multipla_escolha',
          enunciado: 'Qual é o problema principal de devolver a lista inteira de livros numa resposta só?',
          opcoes: [
            { id: 'a', texto: 'O JSON não suporta listas grandes' },
            { id: 'b', texto: 'Resposta gigante e lenta, gastando banda e memória à toa' },
            { id: 'c', texto: 'O DRF apaga itens depois de 100 registros' },
            { id: 'd', texto: 'O banco de dados recusa consultas grandes' },
          ],
          correta: 'b',
          explicacao: 'Paginar protege a API e o cliente: cada resposta vem leve, rápida e previsível, mesmo com a tabela crescendo.',
        },
        {
          id: 'u16-l1-e2',
          tipo: 'completar_lacuna',
          enunciado: 'Complete a configuração que define quantos itens vêm por página:',
          textoAntes: 'REST_FRAMEWORK = {\n    "',
          respostaCorreta: 'PAGE_SIZE',
          dica: 'Em inglês: tamanho da página.',
          textoDepois: '": 20,\n}',
          explicacao: 'PAGE_SIZE é o tamanho padrão da página quando a paginação está ligada nas configurações.',
        },
      ],
    },
    {
      id: 'u16-l2',
      titulo: 'A resposta paginada',
      conteudo: [
        {
          tipo: 'texto',
          texto:
            'Com a paginação ligada, a resposta da listagem muda de formato: em vez de uma lista pura, vem um objeto com count (total de itens), next (URL da próxima página, ou null), previous e results (os itens da página atual). Quem consome a API precisa saber disso.',
        },
        {
          tipo: 'codigo',
          linguagem: 'python',
          codigo: '{\n  "count": 5231,\n  "next": ".../livros/?page=2",\n  "previous": null,\n  "results": [\n    {"id": 1, "titulo": "Dom Casmurro"},\n    {"id": 2, "titulo": "Memórias Póstumas"}\n  ]\n}',
        },
        {
          tipo: 'texto',
          texto:
            'Repare: os livros em si moram dentro de results. Se o frontend esperava uma lista e recebeu esse objeto, ele quebra — por isso paginação se decide cedo no projeto, não depois que todo mundo já consome a API.',
        },
      ],
      exercicios: [
        {
          id: 'u16-l2-e1',
          tipo: 'multipla_escolha',
          enunciado: 'Numa resposta paginada, onde ficam os itens da página atual?',
          opcoes: [
            { id: 'a', texto: 'Em count' },
            { id: 'b', texto: 'Em next' },
            { id: 'c', texto: 'Em results' },
            { id: 'd', texto: 'Na raiz, como lista pura' },
          ],
          correta: 'c',
          explicacao: 'results traz os itens da página; count é o total geral e next/previous são as URLs de navegação.',
        },
        {
          id: 'u16-l2-e2',
          tipo: 'verdadeiro_falso',
          enunciado: 'Quando não há próxima página, o campo next vem como null.',
          correta: true,
          explicacao: 'Exatamente: next null é o sinal de que a lista acabou — o cliente usa isso pra parar de pedir páginas.',
        },
      ],
    },
    {
      id: 'u16-l3',
      titulo: 'Ajustando por view e cursor',
      conteudo: [
        {
          tipo: 'texto',
          texto:
            'Nem toda listagem pede o mesmo tamanho. Dá pra criar uma classe de paginação própria e aplicar só numa view — por exemplo, encomendas de 50 em 50, enquanto livros ficam em 20. E quando a lista muda o tempo todo (feed, pedidos chegando), existe a paginação por cursor, que não pula nem repete item entre páginas.',
        },
        {
          tipo: 'codigo',
          linguagem: 'python',
          codigo: 'from rest_framework.pagination import (\n    PageNumberPagination,\n)\n\nclass EncomendaPaginacao(\n    PageNumberPagination\n):\n    page_size = 50\n    page_size_query_param = "tamanho"\n    max_page_size = 200',
        },
        {
          tipo: 'texto',
          texto:
            'Com page_size_query_param, o cliente pode pedir ?tamanho=10 — mas max_page_size coloca um teto, pra ninguém pedir 100 mil itens de uma vez e derrubar sua API.',
        },
      ],
      exercicios: [
        {
          id: 'u16-l3-e1',
          tipo: 'completar_lacuna',
          enunciado: 'Complete o atributo que coloca um teto no tamanho de página pedido pelo cliente:',
          textoAntes: 'class EncomendaPaginacao(\n    PageNumberPagination\n):\n    page_size = 50\n    ',
          respostaCorreta: 'max_page_size',
          dica: 'Máximo + tamanho da página, em inglês.',
          textoDepois: ' = 200',
          explicacao: 'max_page_size limita o que o cliente pode pedir via query param, protegendo a API de páginas gigantes.',
        },
        {
          id: 'u16-l3-e2',
          tipo: 'multipla_escolha',
          enunciado: 'Quando a paginação por cursor vale mais a pena que a por número de página?',
          opcoes: [
            { id: 'a', texto: 'Quando a lista é pequena e fixa' },
            { id: 'b', texto: 'Quando itens entram e saem o tempo todo, evitando pular ou repetir registros' },
            { id: 'c', texto: 'Quando o cliente quer pular direto pra página 10' },
            { id: 'd', texto: 'Nunca, cursor é só um nome bonito' },
          ],
          correta: 'b',
          explicacao: 'Com número de página, um item novo empurra os outros e algo pode repetir ou sumir entre páginas. O cursor ancora num item específico e evita isso.',
        },
      ],
    },
  ],
};
