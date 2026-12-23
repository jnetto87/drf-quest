// Descobrir — Minicurso API pra SaaS, Unidade 1: Modelagem multi-tenant

export const unidade1 = {
  id: 'saas-u1',
  numero: 1,
  titulo: 'Modelagem multi-tenant',
  descricao: 'Uma API servindo muitas lojas sem misturar os dados: a loja como tenant, FK em tudo e isolamento garantido no get_queryset.',
  licoes: [
    {
      id: 'saas-u1-l1',
      titulo: 'O que é multi-tenant: a loja é o tenant',
      conteudo: [
        {
          tipo: 'texto',
          texto:
            'SaaS é um sistema só servindo muitos clientes ao mesmo tempo. Pensa num sistema de encomendas que a Marília usa, a Sorella usa e mais cinquenta confeitarias usam — mesmo código, mesmo banco, dados separados. Cada loja é um tenant (inquilino): mora no mesmo prédio, mas não entra no apartamento do vizinho.',
        },
        {
          tipo: 'codigo',
          linguagem: 'python',
          codigo: 'class Loja(models.Model):\n    nome = models.CharField(\n        max_length=120)\n    slug = models.SlugField(\n        unique=True)\n\nclass Encomenda(models.Model):\n    loja = models.ForeignKey(\n        Loja,\n        on_delete=models.CASCADE,\n        related_name="encomendas")\n    cliente = models.CharField(\n        max_length=120)\n    total = models.DecimalField(\n        max_digits=10,\n        decimal_places=2)',
        },
        {
          tipo: 'texto',
          texto:
            'A regra de ouro do multi-tenant simples: toda tabela de negócio carrega uma ForeignKey pra loja. Encomenda tem loja, produto tem loja, cliente tem loja. É essa FK que permite responder "de quem é esse dado?" em qualquer consulta — sem ela, separar depois vira pesadelo.',
        },
      ],
      exercicios: [
        {
          id: 'saas-u1-l1-e1',
          tipo: 'multipla_escolha',
          enunciado: 'Num SaaS de encomendas multi-loja, o que é o "tenant"?',
          opcoes: [
            { id: 'a', texto: 'O servidor onde a API roda' },
            { id: 'b', texto: 'Cada loja cliente do sistema, com seus dados isolados' },
            { id: 'c', texto: 'O banco de dados inteiro' },
            { id: 'd', texto: 'O usuário administrador do Django' },
          ],
          correta: 'b',
          explicacao: 'Tenant é cada cliente do SaaS — aqui, cada loja. Todos dividem código e banco, mas os dados de um nunca aparecem pro outro.',
        },
        {
          id: 'saas-u1-l1-e2',
          tipo: 'verdadeiro_falso',
          enunciado: 'Num modelo multi-tenant, basta a tabela de usuários ter FK pra loja; encomendas e produtos não precisam.',
          correta: false,
          explicacao: 'Toda tabela de negócio precisa da FK pra loja. É ela que permite filtrar e isolar qualquer consulta — sem FK na encomenda, você não sabe de quem ela é.',
        },
      ],
    },
    {
      id: 'saas-u1-l2',
      titulo: 'Dois tipos de usuário: dono e cliente',
      conteudo: [
        {
          tipo: 'texto',
          texto:
            'No nosso sistema moram dois tipos de usuário. A dona da loja, que gerencia as encomendas dela. E o cliente final, que faz pedido e acompanha. São papéis diferentes, com permissões diferentes — e o vínculo com a loja é o que diz onde cada um pode mexer.',
        },
        {
          tipo: 'codigo',
          linguagem: 'python',
          codigo: 'class Perfil(models.Model):\n    usuario = models.OneToOneField(\n        settings.AUTH_USER_MODEL,\n        on_delete=models.CASCADE)\n    loja = models.ForeignKey(\n        Loja,\n        on_delete=models.CASCADE,\n        null=True, blank=True)\n    papel = models.CharField(\n        max_length=10,\n        choices=[("dono", "Dono"),\n                 ("cliente",\n                  "Cliente")])',
        },
        {
          tipo: 'texto',
          texto:
            'O perfil amarra usuário, loja e papel. Dono tem loja preenchida e enxerga o backoffice dela. Cliente pode não ter loja fixa — ele compra de várias. E atenção: papel não é só um rótulo bonito, ele vira permissão na view, como você viu na Seção 2. Quem decide o que cada um pode fazer é sempre o servidor, nunca o front.',
        },
      ],
      exercicios: [
        {
          id: 'saas-u1-l2-e1',
          tipo: 'multipla_escolha',
          enunciado: 'Por que guardar o papel (dono/cliente) no perfil, em vez de confiar no que o front envia?',
          opcoes: [
            { id: 'a', texto: 'Porque o front é lento' },
            { id: 'b', texto: 'Porque qualquer um pode falsificar o pedido; quem decide permissão é o servidor' },
            { id: 'c', texto: 'Porque o Django exige um campo papel' },
            { id: 'd', texto: 'Porque economiza espaço no banco' },
          ],
          correta: 'b',
          explicacao: 'O cliente controla o que envia — se o papel viesse no pedido, qualquer cliente se declararia dono. Papel mora no banco e a view confere.',
        },
        {
          id: 'saas-u1-l2-e2',
          tipo: 'completar_lacuna',
          enunciado: 'Complete a relação que liga cada usuário a um único perfil:',
          textoAntes: 'usuario = models.',
          respostaCorreta: 'OneToOneField',
          dica: 'Um usuário, um perfil: relação um pra um.',
          textoDepois: '(\n    settings.AUTH_USER_MODEL,\n    on_delete=models.CASCADE)',
          explicacao: 'OneToOneField garante um perfil por usuário — é onde moram loja e papel sem sujar o modelo de usuário do Django.',
        },
      ],
    },
    {
      id: 'saas-u1-l3',
      titulo: 'Isolamento de verdade: get_queryset',
      conteudo: [
        {
          tipo: 'texto',
          texto:
            'Modelar certo não basta: se a view devolver Encomenda.objects.all(), a Marília vê as encomendas da Sorella. O isolamento mora no get_queryset: a consulta já nasce filtrada pela loja do usuário logado. Assim, nem pedindo o ID da encomenda da vizinha ela aparece — pra ela, é 404, como se não existisse.',
        },
        {
          tipo: 'codigo',
          linguagem: 'python',
          codigo: 'class EncomendaViewSet(\n        viewsets.ModelViewSet):\n    serializer_class = (\n        EncomendaSerializer)\n\n    def get_queryset(self):\n        loja = (\n            self.request.user\n            .perfil.loja)\n        return Encomenda.objects.\n            filter(loja=loja)',
        },
        {
          tipo: 'texto',
          texto:
            'E na criação, a loja nunca vem do pedido — vem do usuário logado, via perform_create. Se o front pudesse mandar loja_id, um dono malandro criaria encomenda na loja do concorrente. Regra prática: tenant se deriva da autenticação, jamais de dado enviado pelo cliente.',
        },
      ],
      exercicios: [
        {
          id: 'saas-u1-l3-e1',
          tipo: 'escrever_codigo',
          enunciado: 'Escreva o get_queryset da EncomendaViewSet devolvendo só as encomendas da loja do usuário logado.',
          codigoInicial: 'class EncomendaViewSet(viewsets.ModelViewSet):\n    serializer_class = EncomendaSerializer\n\n    # escreva o método aqui\n',
          verificacoes: [
            { padrao: 'def get_queryset\\(self\\)', mensagem: 'Defina o método get_queryset(self).' },
            { padrao: 'self\\.request\\.user', mensagem: 'Pegue a loja a partir de self.request.user.' },
            { padrao: 'filter\\(loja=', mensagem: 'Filtre as encomendas por loja=...' },
          ],
          solucao: 'class EncomendaViewSet(viewsets.ModelViewSet):\n    serializer_class = EncomendaSerializer\n\n    def get_queryset(self):\n        loja = self.request.user.perfil.loja\n        return Encomenda.objects.filter(loja=loja)',
          dica: 'A loja vem do perfil do usuário logado: self.request.user.perfil.loja.',
          explicacao: 'O queryset já nasce filtrado pela loja do dono logado — encomenda de outra loja nem existe pra ele, retorna 404.',
        },
        {
          id: 'saas-u1-l3-e2',
          tipo: 'multipla_escolha',
          enunciado: 'Na criação da encomenda, de onde deve vir a loja gravada no banco?',
          opcoes: [
            { id: 'a', texto: 'Do campo loja_id enviado pelo front' },
            { id: 'b', texto: 'Do usuário autenticado, via perform_create' },
            { id: 'c', texto: 'Da primeira loja cadastrada' },
            { id: 'd', texto: 'De um parâmetro na URL' },
          ],
          correta: 'b',
          explicacao: 'Tenant se deriva da autenticação. Se viesse do pedido, qualquer dono criaria dado na loja do concorrente só trocando o ID.',
        },
      ],
    },
  ],
};
