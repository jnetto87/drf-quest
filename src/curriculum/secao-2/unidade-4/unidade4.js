// Seção 2, Unidade 4: Permissões

export const unidade4 = {
  id: 'u14',
  numero: 4,
  titulo: 'Permissões',
  descricao: 'Autenticado, e daí? IsAuthenticated, IsAdminUser e a regra de ouro das encomendas: cada cliente só mexe no que é dele.',
  licoes: [
    {
      id: 'u14-l1',
      titulo: 'IsAuthenticated e IsAdminUser',
      conteudo: [
        {
          tipo: 'texto',
          texto:
            'Se autenticação diz quem você é, permissão diz o que você pode fazer. As duas mais usadas já vêm prontas: IsAuthenticated barra quem não fez login, e IsAdminUser só deixa passar quem é staff (is_staff=True), como a dona da confeitaria.',
        },
        {
          tipo: 'codigo',
          linguagem: 'python',
          codigo: 'class EncomendaViewSet(\n        viewsets.ModelViewSet):\n    queryset = Encomenda.objects.all()\n    serializer_class = (\n        EncomendaSerializer)\n    permission_classes = [\n        IsAuthenticated]',
        },
        {
          tipo: 'texto',
          texto:
            'Você pode definir a permissão padrão de toda a API no settings (DEFAULT_PERMISSION_CLASSES) e sobrescrever pontualmente na view. E atenção aos status: sem login, 401; logado mas sem permissão, 403. Confundir os dois atrapalha muito na hora de depurar o front.',
        },
      ],
      exercicios: [
        {
          id: 'u14-l1-e1',
          tipo: 'completar_lacuna',
          enunciado: 'Complete pra que só a equipe da confeitaria (staff) acesse o relatório:',
          textoAntes: 'permission_classes = [',
          respostaCorreta: 'IsAdminUser',
          dica: 'É a permissão pronta que exige is_staff=True.',
          textoDepois: ']',
          explicacao: 'IsAdminUser só deixa passar usuário com is_staff=True — cliente comum logado recebe 403.',
        },
        {
          id: 'u14-l1-e2',
          tipo: 'multipla_escolha',
          enunciado: 'Cliente logado, mas sem ser staff, tenta acessar uma view com IsAdminUser. Qual status volta?',
          opcoes: [
            { id: 'a', texto: '401' },
            { id: 'b', texto: '403' },
            { id: 'c', texto: '404' },
            { id: 'd', texto: '200' },
          ],
          correta: 'b',
          explicacao: '401 é "não sei quem você é" (sem login); 403 é "sei quem você é, mas você não pode" (logado sem permissão).',
        },
      ],
    },
    {
      id: 'u14-l2',
      titulo: 'Permissão customizada: dono do objeto',
      conteudo: [
        {
          tipo: 'texto',
          texto:
            'IsAuthenticated não basta: a cliente Ana, logada, não pode editar a encomenda da cliente Bia. Pra isso você escreve uma permissão própria herdando de BasePermission, com o método has_object_permission, que recebe o objeto específico sendo acessado.',
        },
        {
          tipo: 'codigo',
          linguagem: 'python',
          codigo: 'class EhDonoOuSomenteLeitura(\n        permissions.BasePermission):\n    def has_object_permission(\n            self, request, view, obj):\n        if request.method in (\n                permissions.\n                SAFE_METHODS):\n            return True\n        return obj.cliente == request.user',
        },
        {
          tipo: 'texto',
          texto:
            'SAFE_METHODS são GET, HEAD e OPTIONS — leitura liberada pra qualquer um logado, escrita só pro dono. E repare: has_permission (sem "object") decide antes de saber qual objeto é; has_object_permission decide com o objeto na mão. Regra de dono mora sempre na segunda.',
        },
      ],
      exercicios: [
        {
          id: 'u14-l2-e1',
          tipo: 'verdadeiro_falso',
          enunciado: 'A regra "só o dono edita" deve ficar em has_permission, porque ela roda primeiro.',
          correta: false,
          explicacao: 'has_permission não conhece o objeto acessado. Regra de dono precisa do objeto, então mora em has_object_permission.',
        },
        {
          id: 'u14-l2-e2',
          tipo: 'multipla_escolha',
          enunciado: 'Quais métodos estão em permissions.SAFE_METHODS?',
          opcoes: [
            { id: 'a', texto: 'POST, PUT e DELETE' },
            { id: 'b', texto: 'GET, HEAD e OPTIONS' },
            { id: 'c', texto: 'PATCH e GET' },
            { id: 'd', texto: 'Todos os métodos' },
          ],
          correta: 'b',
          explicacao: 'SAFE_METHODS = GET, HEAD, OPTIONS: os que só leem, sem alterar nada no servidor.',
        },
      ],
    },
    {
      id: 'u14-l3',
      titulo: 'Combinando permissões e get_queryset',
      conteudo: [
        {
          tipo: 'texto',
          texto:
            'Permissões se combinam: na lista permission_classes, todas precisam passar (é um E). Com os operadores &, | e ~ você monta regras como "dono OU staff": permission_classes = [IsAuthenticated & (EhDono | IsAdminUser)].',
        },
        {
          tipo: 'codigo',
          linguagem: 'python',
          codigo: 'def get_queryset(self):\n    usuario = self.request.user\n    if usuario.is_staff:\n        return Encomenda.objects.all()\n    return Encomenda.objects.filter(\n        cliente=usuario)',
        },
        {
          tipo: 'texto',
          texto:
            'E tem a defesa em profundidade: além da permissão no objeto, filtrar o get_queryset pelo usuário faz a encomenda alheia nem aparecer — o acesso direto pelo id devolve 404 em vez de 403, sem nem confirmar que ela existe. Permissão barra a ação; queryset esconde o dado. Use os dois.',
        },
      ],
      exercicios: [
        {
          id: 'u14-l3-e1',
          tipo: 'completar_lacuna',
          enunciado: 'Complete pra encomenda ser do dono OU de qualquer staff:',
          textoAntes: 'permission_classes = [\n    IsAuthenticated & (EhDono ',
          respostaCorreta: '|',
          dica: 'É o operador de OU entre permissões.',
          textoDepois: ' IsAdminUser)\n]',
          explicacao: 'Entre permissões, & é E, | é OU e ~ é NÃO. Dono OU staff: EhDono | IsAdminUser.',
        },
        {
          id: 'u14-l3-e2',
          tipo: 'multipla_escolha',
          enunciado: 'Por que filtrar o get_queryset pelo usuário, se já existe permissão de dono?',
          opcoes: [
            { id: 'a', texto: 'Pra deixar a consulta mais lenta' },
            { id: 'b', texto: 'Pra encomenda alheia nem aparecer: acesso pelo id devolve 404, sem confirmar que existe' },
            { id: 'c', texto: 'Porque permissão não funciona em ViewSet' },
            { id: 'd', texto: 'Pra liberar acesso a quem não fez login' },
          ],
          correta: 'b',
          explicacao: 'Defesa em profundidade: a permissão barra a ação (403) e o queryset esconde o dado (404). Juntos, nem vazam a existência do registro.',
        },
      ],
    },
  ],
};
