// Seção 2, Unidade 2: ViewSets e Routers

export const unidade2 = {
  id: 'u12',
  numero: 2,
  titulo: 'ViewSets e Routers',
  descricao: 'Um CRUD inteiro em poucas linhas: ModelViewSet gera as ações e o DefaultRouter gera as URLs da biblioteca e das encomendas.',
  licoes: [
    {
      id: 'u12-l1',
      titulo: 'ModelViewSet: o CRUD pronto',
      conteudo: [
        {
          tipo: 'texto',
          texto:
            'Na Seção 1 você escreveu get() e post() na mão. O ModelViewSet junta as seis ações de um CRUD — list, create, retrieve, update, partial_update e destroy — numa classe só. Você declara de onde vêm os dados (queryset) e como traduzir (serializer_class), e o DRF faz o resto.',
        },
        {
          tipo: 'codigo',
          linguagem: 'python',
          codigo: 'class LivroViewSet(\n        viewsets.ModelViewSet):\n    queryset = Livro.objects.all()\n    serializer_class = (\n        LivroSerializer)',
        },
        {
          tipo: 'texto',
          texto:
            'Repare que os métodos mudam de nome: em vez de get/post/put/delete, as ações se chamam list/create/retrieve/update/destroy. Quem traduz método HTTP pra ação é o Router, na próxima lição. E se precisar de comportamento próprio, você sobrescreve só a ação — ex.: perform_create() pra gravar quem criou o registro.',
        },
      ],
      exercicios: [
        {
          id: 'u12-l1-e1',
          tipo: 'completar_lacuna',
          enunciado: 'Complete a classe que gera o CRUD completo de encomendas:',
          textoAntes: 'class EncomendaViewSet(\n        viewsets.',
          respostaCorreta: 'ModelViewSet',
          dica: 'É o ViewSet que já traz list, create, retrieve, update e destroy.',
          textoDepois: '):\n    queryset = Encomenda.objects.all()\n    serializer_class = EncomendaSerializer',
          explicacao: 'ModelViewSet é o pacote completo: as seis ações de CRUD prontas, ligadas ao queryset e ao serializer.',
        },
        {
          id: 'u12-l1-e2',
          tipo: 'multipla_escolha',
          enunciado: 'Num ModelViewSet, qual ação responde ao DELETE /livros/8/?',
          opcoes: [
            { id: 'a', texto: 'delete()' },
            { id: 'b', texto: 'remove()' },
            { id: 'c', texto: 'destroy()' },
            { id: 'd', texto: 'partial_update()' },
          ],
          correta: 'c',
          explicacao: 'As ações do ViewSet têm nome próprio: destroy() é quem apaga. partial_update() é o PATCH, update() é o PUT.',
        },
      ],
    },
    {
      id: 'u12-l2',
      titulo: 'DefaultRouter: URLs geradas',
      conteudo: [
        {
          tipo: 'texto',
          texto:
            'ViewSet não se liga com path() um a um. Você registra a classe num Router com um prefixo, e ele gera todas as URLs do CRUD: a coleção (/livros/) e o detalhe (/livros/8/), já ligando cada método HTTP à ação certa.',
        },
        {
          tipo: 'codigo',
          linguagem: 'python',
          codigo: '# urls.py\nrouter = DefaultRouter()\nrouter.register(\n    "livros", LivroViewSet)\nrouter.register(\n    "encomendas",\n    EncomendaViewSet)\n\nurlpatterns = router.urls',
        },
        {
          tipo: 'texto',
          texto:
            'O register() também cria nomes de rota automáticos, como livro-list e livro-detail, úteis pra montar URLs pelo nome em testes e redirects. Se o ViewSet não tiver queryset definido, é preciso passar basename= no register(), senão o Router não sabe que nome dar às rotas.',
        },
      ],
      exercicios: [
        {
          id: 'u12-l2-e1',
          tipo: 'verdadeiro_falso',
          enunciado: 'Ao registrar LivroViewSet no prefixo "livros", o Router cria tanto /livros/ quanto /livros/<id>/ automaticamente.',
          correta: true,
          explicacao: 'É o trabalho do Router: coleção e detalhe gerados do registro, cada método HTTP ligado à sua ação.',
        },
        {
          id: 'u12-l2-e2',
          tipo: 'multipla_escolha',
          enunciado: 'Pra que serve o basename= no router.register()?',
          opcoes: [
            { id: 'a', texto: 'Pra definir a senha do banco' },
            { id: 'b', texto: 'Pra nomear as rotas quando o ViewSet não tem queryset de onde tirar o nome' },
            { id: 'c', texto: 'Pra mudar o prefixo da URL' },
            { id: 'd', texto: 'Pra ativar o modo debug' },
          ],
          correta: 'b',
          explicacao: 'Sem queryset, o Router não infere o nome das rotas (livro-list etc.) — o basename= fornece esse nome manualmente.',
        },
      ],
    },
    {
      id: 'u12-l3',
      titulo: 'Actions: rotas além do CRUD',
      conteudo: [
        {
          tipo: 'texto',
          texto:
            'Nem tudo é CRUD. "Marcar encomenda como entregue" e "listar encomendas de hoje" são ações próprias — e o decorador @action cria a rota extra direto no ViewSet, sem você escrever URL na mão.',
        },
        {
          tipo: 'codigo',
          linguagem: 'python',
          codigo: '@action(detail=True,\n        methods=["post"])\ndef entregar(self, request,\n             pk=None):\n    encomenda = self.get_object()\n    encomenda.status = "entregue"\n    encomenda.save()\n    return Response(\n        {"status": "entregue"})',
        },
        {
          tipo: 'texto',
          texto:
            'O detail decide o formato da rota: detail=True gera /encomendas/8/entregar/ (age num objeto, recebe pk); detail=False gera /encomendas/hoje/ (age na coleção inteira). O nome do método vira o pedaço final da URL, com underline trocado por hífen.',
        },
      ],
      exercicios: [
        {
          id: 'u12-l3-e1',
          tipo: 'completar_lacuna',
          enunciado: 'Complete pra criar a rota /encomendas/hoje/ (na coleção, sem id):',
          textoAntes: '@action(detail=',
          respostaCorreta: 'False',
          dica: 'Sem objeto específico, não é detalhe.',
          textoDepois: ', methods=["get"])\ndef hoje(self, request):\n    ...',
          explicacao: 'detail=False pendura a rota na coleção (/encomendas/hoje/); detail=True pendura num objeto (/encomendas/8/entregar/).',
        },
        {
          id: 'u12-l3-e2',
          tipo: 'multipla_escolha',
          enunciado: 'Um método chamado marcar_entregue com @action(detail=True) gera qual URL?',
          opcoes: [
            { id: 'a', texto: '/encomendas/marcar_entregue/' },
            { id: 'b', texto: '/encomendas/8/marcar-entregue/' },
            { id: 'c', texto: '/marcar-entregue/encomendas/' },
            { id: 'd', texto: '/encomendas/8/entregar/' },
          ],
          correta: 'b',
          explicacao: 'detail=True coloca o id antes, e o nome do método vira o final da URL com underline virando hífen: marcar-entregue.',
        },
      ],
    },
  ],
};
