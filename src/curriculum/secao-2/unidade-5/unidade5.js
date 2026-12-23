// Seção 2, Unidade 5: Filtros, busca e ordenação

export const unidade5 = {
  id: 'u15',
  numero: 5,
  titulo: 'Filtros, busca e ordenação',
  descricao: 'A lista de encomendas cresceu: django-filter pra filtrar por campo, SearchFilter pra buscar texto e OrderingFilter pra ordenar.',
  licoes: [
    {
      id: 'u15-l1',
      titulo: 'Filtrando por campo com django-filter',
      conteudo: [
        {
          tipo: 'texto',
          texto:
            'Listar tudo não serve quando a confeitaria tem 400 encomendas. O django-filter deixa o cliente filtrar por campo na própria URL: /encomendas/?status=pendente&data_entrega=2026-12-24. Você declara quais campos aceitam filtro em filterset_fields.',
        },
        {
          tipo: 'codigo',
          linguagem: 'python',
          codigo: 'class EncomendaViewSet(\n        viewsets.ModelViewSet):\n    queryset = Encomenda.objects.all()\n    serializer_class = (\n        EncomendaSerializer)\n    filter_backends = [\n        DjangoFilterBackend]\n    filterset_fields = [\n        "status", "data_entrega"]',
        },
        {
          tipo: 'texto',
          texto:
            'Pra funcionar: instalar o pacote django-filter, colocar "django_filters" no INSTALLED_APPS e ligar o DjangoFilterBackend — na view, como acima, ou como padrão global no settings. Campo fora do filterset_fields é simplesmente ignorado na URL, o que também é uma proteção: ninguém filtra por campo que você não liberou.',
        },
      ],
      exercicios: [
        {
          id: 'u15-l1-e1',
          tipo: 'completar_lacuna',
          enunciado: 'Complete pra permitir filtrar encomendas por status na URL:',
          textoAntes: 'filterset_fields = ["',
          respostaCorreta: 'status',
          dica: 'É o nome do campo do model que vai na URL.',
          textoDepois: '", "data_entrega"]',
          explicacao: 'filterset_fields lista os campos liberados pra filtro: ?status=pendente passa a funcionar.',
        },
        {
          id: 'u15-l1-e2',
          tipo: 'verdadeiro_falso',
          enunciado: 'Se o cliente passar ?cliente=5 e "cliente" não estiver em filterset_fields, a API devolve erro 400.',
          correta: false,
          explicacao: 'Parâmetro fora do filterset_fields é ignorado em silêncio — a lista volta sem esse filtro, sem erro.',
        },
      ],
    },
    {
      id: 'u15-l2',
      titulo: 'Busca textual com SearchFilter',
      conteudo: [
        {
          tipo: 'texto',
          texto:
            'Filtro por campo exato não resolve "acha a encomenda da Maria". Pra busca em texto livre existe o SearchFilter, que já vem no DRF: o cliente manda ?search=maria e ele procura nos campos que você listar em search_fields.',
        },
        {
          tipo: 'codigo',
          linguagem: 'python',
          codigo: 'filter_backends = [\n    filters.SearchFilter]\nsearch_fields = [\n    "cliente__nome",\n    "descricao"]',
        },
        {
          tipo: 'texto',
          texto:
            'Por padrão a busca é "contém, sem diferenciar maiúsculas" (icontains) e vários termos separados por espaço precisam todos aparecer. Repare no cliente__nome: dá pra buscar em campo de tabela relacionada usando o duplo underline do ORM, igual você já fazia nas consultas.',
        },
      ],
      exercicios: [
        {
          id: 'u15-l2-e1',
          tipo: 'multipla_escolha',
          enunciado: 'Com SearchFilter ativo, qual URL busca encomendas com "bolo" na descrição?',
          opcoes: [
            { id: 'a', texto: '/encomendas/?descricao=bolo' },
            { id: 'b', texto: '/encomendas/?search=bolo' },
            { id: 'c', texto: '/encomendas/bolo/' },
            { id: 'd', texto: '/encomendas/?q=bolo' },
          ],
          correta: 'b',
          explicacao: 'O SearchFilter escuta o parâmetro search: ?search=bolo procura nos campos de search_fields.',
        },
        {
          id: 'u15-l2-e2',
          tipo: 'completar_lacuna',
          enunciado: 'Complete pra buscar também pelo nome do cliente relacionado:',
          textoAntes: 'search_fields = ["cliente',
          respostaCorreta: '__nome',
          dica: 'Campo relacionado usa duplo underline, igual no ORM.',
          textoDepois: '", "descricao"]',
          explicacao: 'cliente__nome atravessa o relacionamento e busca no campo nome da tabela de clientes.',
        },
      ],
    },
    {
      id: 'u15-l3',
      titulo: 'Ordenação e get_queryset dinâmico',
      conteudo: [
        {
          tipo: 'texto',
          texto:
            'Pra ordenar, o OrderingFilter libera ?ordering=data_entrega (crescente) e ?ordering=-data_entrega (decrescente, com o sinal de menos). Você declara ordering_fields com o que pode ser ordenado e ordering com a ordem padrão da lista.',
        },
        {
          tipo: 'codigo',
          linguagem: 'python',
          codigo: 'filter_backends = [\n    DjangoFilterBackend,\n    filters.SearchFilter,\n    filters.OrderingFilter]\nordering_fields = [\n    "data_entrega", "total"]\nordering = ["data_entrega"]',
        },
        {
          tipo: 'texto',
          texto:
            'E quando a regra é sua, não do cliente, você sobrescreve get_queryset(): por exemplo, a lista pública de livros só mostra os disponíveis, e encomendas atrasadas ganham uma rota própria. Os três backends trabalham juntos sobre o queryset que o get_queryset devolver — filtro, busca e ordenação se somam na mesma requisição.',
        },
      ],
      exercicios: [
        {
          id: 'u15-l3-e1',
          tipo: 'multipla_escolha',
          enunciado: 'Qual URL lista as encomendas da entrega mais distante pra mais próxima?',
          opcoes: [
            { id: 'a', texto: '/encomendas/?ordering=data_entrega' },
            { id: 'b', texto: '/encomendas/?ordering=-data_entrega' },
            { id: 'c', texto: '/encomendas/?sort=data_entrega' },
            { id: 'd', texto: '/encomendas/?order=desc' },
          ],
          correta: 'b',
          explicacao: 'O sinal de menos inverte a ordem: -data_entrega é decrescente, da mais distante pra mais próxima.',
        },
        {
          id: 'u15-l3-e2',
          tipo: 'verdadeiro_falso',
          enunciado: 'Filtro, busca e ordenação podem ser usados juntos na mesma requisição, ex.: ?status=pendente&search=maria&ordering=data_entrega.',
          correta: true,
          explicacao: 'Os filter_backends se somam: cada um refina o queryset do anterior na mesma chamada.',
        },
      ],
    },
  ],
};
