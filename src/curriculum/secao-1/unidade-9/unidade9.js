// Unidade 9: Organização de APIs

export const unidade9 = {
  id: 'u9',
  numero: 9,
  titulo: 'Organização de APIs',
  descricao: 'Convenções de nomenclatura e estrutura que separam uma API profissional de uma API amadora.',
  licoes: [
    {
      id: 'u9-l1',
      titulo: 'Recursos e coleções',
      conteudo: [
        {
          tipo: 'texto',
          texto:
            'Em REST, pensamos em "recursos" (uma entidade, como um produto) e "coleções" (um conjunto deles, como todos os produtos). A URL de uma coleção é o nome no plural; a de um recurso específico é a coleção + um identificador.',
        },
        {
          tipo: 'codigo',
          linguagem: 'texto',
          codigo: 'GET /produtos/        → coleção: lista todos os produtos\nGET /produtos/5/      → recurso: o produto de id 5\nPOST /produtos/       → cria um novo produto na coleção\nDELETE /produtos/5/   → remove o recurso específico',
        },
      ],
      exercicios: [
        {
          id: 'u9-l1-e1',
          tipo: 'multipla_escolha',
          enunciado: 'O que representa a URL "/clientes/" (sem id no final)?',
          opcoes: [
            { id: 'a', texto: 'Um cliente específico' },
            { id: 'b', texto: 'A coleção de todos os clientes' },
            { id: 'c', texto: 'Um erro de URL' },
            { id: 'd', texto: 'O banco de dados inteiro' },
          ],
          correta: 'b',
          explicacao: '"/clientes/" sem identificador representa a coleção inteira — todos os clientes.',
        },
        {
          id: 'u9-l1-e2',
          tipo: 'verdadeiro_falso',
          enunciado: 'A URL de um recurso específico normalmente é a coleção seguida de um identificador, como "/produtos/5/".',
          correta: true,
          explicacao: 'Essa é a convenção REST: coleção no plural + identificador do recurso específico.',
        },
      ],
    },
    {
      id: 'u9-l2',
      titulo: 'Nomenclatura de endpoints',
      conteudo: [
        {
          tipo: 'texto',
          texto:
            'Boas APIs REST seguem convenções consistentes de nome: substantivos no plural (não verbos), minúsculas, e palavras separadas por hífen quando precisar de mais de uma palavra.',
        },
        {
          tipo: 'codigo',
          linguagem: 'texto',
          codigo: '✅ /produtos/\n✅ /pedidos-cancelados/\n✅ /categorias/5/produtos/\n\n❌ /pegarProdutos/     (verbo, e camelCase)\n❌ /Produto/            (singular, maiúscula)\n❌ /produtos_lista/     (underscore em vez de hífen, palavra redundante)',
        },
      ],
      exercicios: [
        {
          id: 'u9-l2-e1',
          tipo: 'multipla_escolha',
          enunciado: 'Qual dessas URLs segue melhor as convenções REST de nomenclatura?',
          opcoes: [
            { id: 'a', texto: '/pegarTodosPedidos/' },
            { id: 'b', texto: '/pedidos/' },
            { id: 'c', texto: '/Pedido_Lista/' },
            { id: 'd', texto: '/listaDePedidos/' },
          ],
          correta: 'b',
          explicacao: '"/pedidos/" é substantivo, plural, minúsculo — exatamente a convenção REST. As outras usam verbo, camelCase ou nomenclatura inconsistente.',
        },
        {
          id: 'u9-l2-e2',
          tipo: 'verdadeiro_falso',
          enunciado: 'Endpoints REST devem conter verbos de ação no nome, como "/criarProduto/".',
          correta: false,
          explicacao: 'O verbo de ação já está implícito no método HTTP (POST = criar, DELETE = remover) — o endpoint deve ser só o substantivo.',
        },
      ],
    },
    {
      id: 'u9-l3',
      titulo: 'Recursos aninhados',
      conteudo: [
        {
          tipo: 'texto',
          texto:
            'Às vezes um recurso só faz sentido dentro de outro — por exemplo, os produtos de uma categoria específica. Nesses casos, aninhamos a URL pra deixar a relação explícita.',
        },
        {
          tipo: 'codigo',
          linguagem: 'texto',
          codigo: 'GET /categorias/3/produtos/        → produtos da categoria 3\nGET /pedidos/10/itens/             → itens do pedido 10\nGET /pedidos/10/itens/2/           → item específico (id 2) do pedido 10',
        },
        {
          tipo: 'texto',
          texto:
            'O cuidado aqui é não exagerar — aninhar demais (3, 4 níveis) deixa a URL difícil de ler e manter. Geralmente, 1 ou 2 níveis de aninhamento já resolvem bem a maioria dos casos.',
        },
      ],
      exercicios: [
        {
          id: 'u9-l3-e1',
          tipo: 'multipla_escolha',
          enunciado: 'Qual URL representa corretamente "os itens do pedido de id 7"?',
          opcoes: [
            { id: 'a', texto: '/itens/pedidos/7/' },
            { id: 'b', texto: '/pedidos/7/itens/' },
            { id: 'c', texto: '/pedidos/itens/7/' },
            { id: 'd', texto: '/7/pedidos/itens/' },
          ],
          correta: 'b',
          explicacao: 'A ordem segue a hierarquia real: primeiro o pedido (com seu id), depois a sub-coleção de itens dele.',
        },
        {
          id: 'u9-l3-e2',
          tipo: 'verdadeiro_falso',
          enunciado: 'É uma boa prática aninhar URLs em 4 ou 5 níveis sempre que possível, pra deixar a relação bem explícita.',
          correta: false,
          explicacao: 'Aninhar demais prejudica a legibilidade e manutenção. O ideal costuma ser no máximo 1 ou 2 níveis.',
        },
      ],
    },
    {
      id: 'u9-l4',
      titulo: 'Convenções REST na prática',
      conteudo: [
        {
          tipo: 'texto',
          texto:
            'Juntando tudo que vimos nessa unidade: uma API bem organizada usa substantivos no plural, minúsculas, hífen em nomes compostos, aninhamento com moderação, e sempre deixa o método HTTP cuidar da "ação" (nunca o nome da URL).',
        },
        {
          tipo: 'texto',
          texto:
            'Seguir essas convenções não é só estética — facilita MUITO pra quem (incluindo você mesmo, no futuro) for consumir ou dar manutenção na API, porque o comportamento fica previsível só de olhar a URL e o método.',
        },
      ],
      exercicios: [
        {
          id: 'u9-l4-e1',
          tipo: 'multipla_escolha',
          enunciado: 'Qual é o principal benefício de seguir convenções REST consistentes numa API?',
          opcoes: [
            { id: 'a', texto: 'A API fica automaticamente mais rápida' },
            { id: 'b', texto: 'O comportamento fica previsível, facilitando uso e manutenção por qualquer desenvolvedor' },
            { id: 'c', texto: 'Isso é exigido pelo Python pra rodar o código' },
            { id: 'd', texto: 'Reduz o tamanho do banco de dados' },
          ],
          correta: 'b',
          explicacao: 'Convenções consistentes tornam a API previsível — quem conhece o padrão REST consegue "adivinhar" como usar endpoints novos.',
        },
        {
          id: 'u9-l4-e2',
          tipo: 'completar_lacuna',
          enunciado: 'Complete a regra: a ação de uma requisição (criar, listar, remover) deve ser definida pelo:',
          textoAntes: '',
          respostaCorreta: 'método HTTP',
          dica: 'GET, POST, DELETE... são exemplos disso.',
          textoDepois: ', nunca pelo nome da URL.',
          explicacao: 'O método HTTP (GET, POST, DELETE, etc.) é quem define a ação — o nome da URL deve ser só o substantivo do recurso.',
        },
      ],
    },
  ],
};
