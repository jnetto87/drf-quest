// Descobrir — Minicurso API pra SaaS, Unidade 2: Check-in por QR Code

export const unidade2 = {
  id: 'saas-u2',
  numero: 2,
  titulo: 'Check-in por QR Code',
  descricao: 'Código único por reserva, endpoint que valida na porta e a marca de usado que impede o mesmo QR de entrar duas vezes.',
  licoes: [
    {
      id: 'saas-u2-l1',
      titulo: 'Um código único pra cada reserva',
      conteudo: [
        {
          tipo: 'texto',
          texto:
            'Check-in por QR Code parece mágica, mas por baixo é simples: cada reserva ganha um código único e impossível de adivinhar, e o QR é só esse código desenhado. Na retirada da encomenda, a cliente mostra o QR, a loja escaneia e o sistema confere. O segredo está no código, não no desenho.',
        },
        {
          tipo: 'codigo',
          linguagem: 'python',
          codigo: 'import uuid\n\nclass Reserva(models.Model):\n    loja = models.ForeignKey(\n        Loja,\n        on_delete=models.CASCADE)\n    codigo = models.UUIDField(\n        default=uuid.uuid4,\n        unique=True,\n        editable=False)\n    usada_em = models.\n        DateTimeField(\n        null=True, blank=True)',
        },
        {
          tipo: 'texto',
          texto:
            'Por que UUID e não o ID sequencial? Porque ID se adivinha: se a minha reserva é a 42, a da vizinha é a 43 — qualquer um forjaria QR alheio. UUID é aleatório e gigante, inviável de chutar. E o campo usada_em nasce vazio: ele é a memória de que o check-in já aconteceu.',
        },
      ],
      exercicios: [
        {
          id: 'saas-u2-l1-e1',
          tipo: 'multipla_escolha',
          enunciado: 'Por que o código do QR deve ser um UUID aleatório, e não o ID da reserva?',
          opcoes: [
            { id: 'a', texto: 'Porque UUID é mais bonito no QR' },
            { id: 'b', texto: 'Porque ID sequencial se adivinha: quem tem a reserva 42 chuta a 43' },
            { id: 'c', texto: 'Porque o Django não aceita ID em QR' },
            { id: 'd', texto: 'Porque UUID ocupa menos espaço' },
          ],
          correta: 'b',
          explicacao: 'Código de check-in é uma chave: precisa ser impossível de adivinhar. UUID aleatório cumpre isso; ID sequencial, não.',
        },
        {
          id: 'saas-u2-l1-e2',
          tipo: 'completar_lacuna',
          enunciado: 'Complete pra cada reserva nascer com um UUID novo gerado automaticamente:',
          textoAntes: 'codigo = models.UUIDField(\n    default=',
          respostaCorreta: 'uuid.uuid4',
          dica: 'É a função do módulo uuid que gera valor aleatório.',
          textoDepois: ',\n    unique=True, editable=False)',
          explicacao: 'default=uuid.uuid4 (sem parênteses) faz o Django chamar a função a cada reserva nova — cada uma com seu código.',
        },
      ],
    },
    {
      id: 'saas-u2-l2',
      titulo: 'O endpoint que valida na porta',
      conteudo: [
        {
          tipo: 'texto',
          texto:
            'Escanear o QR dispara um POST pra um endpoint de check-in com o código. A view procura a reserva por esse código — e aqui o multi-tenant volta: a busca é dentro da loja do dono logado. QR de outra loja, mesmo válido, não faz check-in aqui.',
        },
        {
          tipo: 'codigo',
          linguagem: 'python',
          codigo: '@action(detail=False,\n        methods=["post"])\n    def checkin(self, request):\n        codigo = request.data.\n            get("codigo")\n        reserva = get_object_or_404(\n            Reserva,\n            codigo=codigo,\n            loja=request.user.\n                perfil.loja)\n        ...',
        },
        {
          tipo: 'texto',
          texto:
            'Repara no filtro duplo: codigo E loja. Sem o filtro de loja, um QR vazado de outra confeitaria passaria na sua porta. E get_object_or_404 devolve 404 pra código inexistente — sem vazar se o código existe em outra loja ou não existe em lugar nenhum.',
        },
      ],
      exercicios: [
        {
          id: 'saas-u2-l2-e1',
          tipo: 'verdadeiro_falso',
          enunciado: 'No endpoint de check-in, basta procurar a reserva pelo código; filtrar pela loja é opcional.',
          correta: false,
          explicacao: 'Sem o filtro de loja, QR de outro tenant faz check-in na sua loja. A busca é sempre código + loja do dono logado.',
        },
        {
          id: 'saas-u2-l2-e2',
          tipo: 'multipla_escolha',
          enunciado: 'O que o endpoint deve responder pra um código que não existe naquela loja?',
          opcoes: [
            { id: 'a', texto: '200, pra não constranger o cliente' },
            { id: 'b', texto: '404, sem revelar se o código existe em outra loja' },
            { id: 'c', texto: '500, porque é erro do servidor' },
            { id: 'd', texto: 'Uma lista de códigos parecidos' },
          ],
          correta: 'b',
          explicacao: '404 genérico não vaza informação: quem testa códigos alheios não descobre nada sobre outras lojas.',
        },
      ],
    },
    {
      id: 'saas-u2-l3',
      titulo: 'Marcar usado e barrar o reuso',
      conteudo: [
        {
          tipo: 'texto',
          texto:
            'QR Code se copia com um print. Se o mesmo código entrar duas vezes, duas pessoas retiram a mesma encomenda. Por isso o check-in tem duas metades: conferir se usada_em ainda está vazio e, se estiver, gravar o momento do uso. Na segunda tentativa, o campo já está preenchido e a porta fecha.',
        },
        {
          tipo: 'codigo',
          linguagem: 'python',
          codigo: 'if reserva.usada_em:\n    return Response(\n        {"detail":\n         "QR já utilizado."},\n        status=400)\nreserva.usada_em = (\n    timezone.now())\nreserva.save(\n    update_fields=["usada_em"])\nreturn Response(\n    {"detail": "Check-in ok."})',
        },
        {
          tipo: 'texto',
          texto:
            'Detalhe de gente grande: duas leituras ao mesmo tempo podem passar juntas pela conferência antes de qualquer uma gravar. Em sistema sério, a marcação usa update condicional no banco — só atualiza se usada_em ainda for nulo, e quem perder a corrida recebe o erro. Por agora, guarda o conceito: conferir e marcar precisam ser uma operação só.',
        },
      ],
      exercicios: [
        {
          id: 'saas-u2-l3-e1',
          tipo: 'multipla_escolha',
          enunciado: 'A cliente manda print do QR pra amiga, que tenta retirar a mesma encomenda depois. O que barra a segunda retirada?',
          opcoes: [
            { id: 'a', texto: 'O QR expira sozinho em 1 hora' },
            { id: 'b', texto: 'O campo usada_em já está preenchido do primeiro check-in' },
            { id: 'c', texto: 'O sistema reconhece o rosto' },
            { id: 'd', texto: 'Nada barra; QR sempre funciona' },
          ],
          correta: 'b',
          explicacao: 'O primeiro check-in grava usada_em. Na segunda leitura, o endpoint vê o campo preenchido e recusa com 400.',
        },
        {
          id: 'saas-u2-l3-e2',
          tipo: 'completar_lacuna',
          enunciado: 'Complete a gravação do momento do check-in:',
          textoAntes: 'reserva.usada_em = ',
          respostaCorreta: 'timezone.now()',
          dica: 'É a função do Django que devolve o agora ciente de fuso.',
          textoDepois: '\nreserva.save(update_fields=["usada_em"])',
          explicacao: 'timezone.now() grava o instante certo no fuso configurado — e update_fields salva só esse campo.',
        },
      ],
    },
  ],
};
