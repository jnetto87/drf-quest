// Unidade 10: Avaliação final da Seção 2

export const unidade10 = {
  id: 'u20',
  numero: 10,
  titulo: 'Avaliação final da Seção 2',
  descricao: 'Tudo junto num cenário só: a API da confeitaria, do serializer ao deploy, sem rede de proteção.',
  licoes: [
    {
      id: 'u20-l1',
      titulo: 'Desafio: serializer e viewset',
      conteudo: [
        {
          tipo: 'texto',
          texto:
            'Cenário: a confeitaria da Marília vende bolo por encomenda e você é o dev da API. A encomenda tem cliente, valor total e sinal pago. O saldo que falta não existe na tabela — ele é calculado. E encomenda com sinal maior que o total não pode nem nascer.',
        },
        {
          tipo: 'codigo',
          linguagem: 'python',
          codigo: 'class EncomendaSerializer(\n    serializers.ModelSerializer\n):\n    saldo = (\n        serializers.SerializerMethodField()\n    )\n\n    def get_saldo(self, obj):\n        return obj.total - obj.sinal',
        },
      ],
      exercicios: [
        {
          id: 'u20-l1-e1',
          tipo: 'multipla_escolha',
          enunciado: 'O campo saldo é calculado e não existe na tabela. Qual recurso do serializer resolve isso?',
          opcoes: [
            { id: 'a', texto: 'SerializerMethodField com um método get_saldo' },
            { id: 'b', texto: 'Um CharField com default' },
            { id: 'c', texto: 'Salvar o saldo no banco a cada leitura' },
            { id: 'd', texto: 'Pedir pro frontend calcular sempre' },
          ],
          correta: 'a',
          explicacao: 'SerializerMethodField expõe valor calculado na leitura, sem poluir a tabela com dado derivado que pode dessincronizar.',
        },
        {
          id: 'u20-l1-e2',
          tipo: 'multipla_escolha',
          enunciado: 'Onde você barra uma encomenda com sinal maior que o valor total?',
          opcoes: [
            { id: 'a', texto: 'No frontend, desabilitando o botão' },
            { id: 'b', texto: 'Num validate() do serializer, comparando os dois campos' },
            { id: 'c', texto: 'No urls.py, antes da view' },
            { id: 'd', texto: 'Não barra: sinal maior é lucro' },
          ],
          correta: 'b',
          explicacao: 'Regra que envolve dois campos mora no validate() do serializer — erro 400 limpo, antes de tocar o banco.',
        },
      ],
    },
    {
      id: 'u20-l2',
      titulo: 'Desafio: acesso, filtro e página',
      conteudo: [
        {
          tipo: 'texto',
          texto:
            'A API cresceu: qualquer pessoa pode ver o cardápio, mas só usuário logado cria encomenda, e cada confeiteira só enxerga as encomendas dela. A lista de encomendas já passa de mil registros e a tela precisa buscar por nome da cliente.',
        },
        {
          tipo: 'codigo',
          linguagem: 'python',
          codigo: 'class EncomendaViewSet(\n    viewsets.ModelViewSet\n):\n    permission_classes = [\n        IsAuthenticatedOrReadOnly\n    ]\n    search_fields = ["cliente"]',
        },
      ],
      exercicios: [
        {
          id: 'u20-l2-e1',
          tipo: 'multipla_escolha',
          enunciado: 'Como garantir que cada confeiteira só veja as próprias encomendas?',
          opcoes: [
            { id: 'a', texto: 'Escondendo o botão no frontend' },
            { id: 'b', texto: 'Sobrescrevendo get_queryset() pra filtrar pelo request.user' },
            { id: 'c', texto: 'Criando uma URL separada pra cada confeiteira' },
            { id: 'd', texto: 'Confiando que ninguém vai tentar acessar a dos outros' },
          ],
          correta: 'b',
          explicacao: 'Permissão decide quem entra; get_queryset filtrado pelo usuário decide o que cada um enxerga. Os dois juntos fecham a porta.',
        },
        {
          id: 'u20-l2-e2',
          tipo: 'multipla_escolha',
          enunciado: 'A lista tem mil encomendas e a tela mostra 20 por vez, com busca por cliente. O que a API precisa?',
          opcoes: [
            { id: 'a', texto: 'Devolver tudo e deixar o frontend se virar' },
            { id: 'b', texto: 'Paginação ligada e SearchFilter com search_fields' },
            { id: 'c', texto: 'Um endpoint novo pra cada página' },
            { id: 'd', texto: 'Apagar encomendas antigas pra lista caber' },
          ],
          correta: 'b',
          explicacao: 'Paginação fatia a resposta (count/next/results) e o SearchFilter resolve a busca por nome — combinação padrão de API profissional.',
        },
      ],
    },
    {
      id: 'u20-l3',
      titulo: 'Desafio: teste e deploy',
      conteudo: [
        {
          tipo: 'texto',
          texto:
            'Hora de provar e publicar. Você escreve um teste que cria encomenda logado e outro que tenta sem login. Depois sobe pra produção: domínio novo, frontend em outro endereço e a SECRET_KEY fora do código.',
        },
        {
          tipo: 'codigo',
          linguagem: 'python',
          codigo: 'def test_sem_login_nao_cria(self):\n    resposta = self.client.post(\n        "/api/encomendas/",\n        {"cliente": "Ana"},\n        format="json",\n    )\n    self.assertEqual(\n        resposta.status_code, 401\n    )',
        },
      ],
      exercicios: [
        {
          id: 'u20-l3-e1',
          tipo: 'multipla_escolha',
          enunciado: 'No teste de criação logado, qual é a forma certa de autenticar o client?',
          opcoes: [
            { id: 'a', texto: 'force_authenticate(user=...) antes do POST' },
            { id: 'b', texto: 'Desligar as permissões da view durante o teste' },
            { id: 'c', texto: 'Usar a senha real da Marília no teste' },
            { id: 'd', texto: 'Testes não precisam de autenticação' },
          ],
          correta: 'a',
          explicacao: 'force_authenticate injeta o usuário direto no teste, sem login de verdade — e o par 401/201 prova a proteção.',
        },
        {
          id: 'u20-l3-e2',
          tipo: 'multipla_escolha',
          enunciado: 'No deploy, o frontend em outro domínio recebe bloqueio do navegador ao chamar a API. Qual é a correção certa?',
          opcoes: [
            { id: 'a', texto: 'Liberar CORS pra "*" e seguir a vida' },
            { id: 'b', texto: 'Configurar django-cors-headers liberando só a origem do frontend' },
            { id: 'c', texto: 'Desligar o DEBUG de novo' },
            { id: 'd', texto: 'Mudar a API pra HTTP sem criptografia' },
          ],
          correta: 'b',
          explicacao: 'CORS se libera por origem conhecida. "*" abre sua API pra qualquer site do mundo usar o navegador do visitante.',
        },
      ],
    },
  ],
};
