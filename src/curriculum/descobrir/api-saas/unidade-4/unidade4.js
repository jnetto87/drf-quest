// Descobrir — Minicurso API pra SaaS, Unidade 4: Avaliação do minicurso

export const unidade4 = {
  id: 'saas-u4',
  numero: 4,
  titulo: 'Avaliação do minicurso',
  descricao: 'O sistema inteiro junto: multi-tenant, QR Code e Pix com webhook trabalhando no mesmo cenário de negócio.',
  licoes: [
    {
      id: 'saas-u4-l1',
      titulo: 'Cenário: duas lojas, um sistema',
      conteudo: [
        {
          tipo: 'texto',
          texto:
            'Hora de juntar tudo. A Marília e a Sorella usam o mesmo sistema de encomendas. Cada uma tem suas encomendas, suas reservas com QR e suas cobranças Pix. Um cliente da Sorella tenta, de propósito ou sem querer, acessar dados da Marília. Sua missão: nada vaza.',
        },
        {
          tipo: 'codigo',
          linguagem: 'python',
          codigo: 'def get_queryset(self):\n    loja = (self.request.user\n            .perfil.loja)\n    return Encomenda.objects.\n        filter(loja=loja)',
        },
        {
          tipo: 'texto',
          texto:
            'O isolamento que você montou na Unidade 1 é a fundação: FK de loja em toda tabela de negócio, queryset sempre filtrado pelo tenant do usuário logado e loja derivada da autenticação, nunca do pedido. Sem isso, QR e Pix viram enfeite em cima de vazamento.',
        },
      ],
      exercicios: [
        {
          id: 'saas-u4-l1-e1',
          tipo: 'multipla_escolha',
          enunciado: 'A dona da Sorella pede GET /encomendas/152/, que é uma encomenda da Marília. Com o isolamento certo, a resposta é:',
          opcoes: [
            { id: 'a', texto: '200 com a encomenda, afinal o ID existe' },
            { id: 'b', texto: '404, porque no queryset dela essa encomenda não existe' },
            { id: 'c', texto: '403 com o nome da outra loja' },
            { id: 'd', texto: 'A lista inteira das duas lojas' },
          ],
          correta: 'b',
          explicacao: 'Queryset filtrado por loja faz dado alheio simplesmente não existir pra quem pede — 404 sem vazar nada.',
        },
        {
          id: 'saas-u4-l1-e2',
          tipo: 'verdadeiro_falso',
          enunciado: 'Se o front esconder o botão de ver encomendas de outra loja, o backend não precisa filtrar.',
          correta: false,
          explicacao: 'Front escondendo botão é cosmético: qualquer um chama a API direto. Isolamento de verdade mora no get_queryset do servidor.',
        },
      ],
    },
    {
      id: 'saas-u4-l2',
      titulo: 'Cenário: retirada com QR e Pix pago',
      conteudo: [
        {
          tipo: 'texto',
          texto:
            'A cliente pagou o sinal via Pix, o webhook confirmou, a encomenda ficou pronta e ela chega pra retirar mostrando o QR. O sistema precisa conferir três coisas na ordem: o QR é desta loja, ainda não foi usado e a cobrança está paga. Só então entrega.',
        },
        {
          tipo: 'codigo',
          linguagem: 'python',
          codigo: 'reserva = get_object_or_404(\n    Reserva, codigo=codigo,\n    loja=request.user.\n        perfil.loja)\nif reserva.usada_em:\n    return Response(\n        {"detail":\n         "QR já utilizado."},\n        status=400)',
        },
        {
          tipo: 'texto',
          texto:
            'Repara como as peças se encaixam: filtro de tenant na busca do QR, marca de usado barrando reuso e status da cobrança vindo do webhook — nunca da tela da cliente. Cada camada cobre um tipo de fraude diferente.',
        },
      ],
      exercicios: [
        {
          id: 'saas-u4-l2-e1',
          tipo: 'escrever_codigo',
          enunciado: 'Escreva a conferência de reuso do QR: se a reserva já foi usada, devolva erro 400; senão, grave o momento do uso e salve.',
          codigoInicial: '# reserva já encontrada e filtrada pela loja\n',
          verificacoes: [
            { padrao: 'if reserva\\.usada_em', mensagem: 'Confira se reserva.usada_em já está preenchido.' },
            { padrao: 'status=400', mensagem: 'Devolva Response com status=400 no reuso.' },
            { padrao: 'reserva\\.usada_em\\s*=\\s*timezone\\.now\\(\\)', mensagem: 'Grave reserva.usada_em = timezone.now().' },
            { padrao: 'reserva\\.save\\(', mensagem: 'Salve a reserva com reserva.save(...).' },
          ],
          solucao: 'if reserva.usada_em:\n    return Response({"detail": "QR já utilizado."}, status=400)\nreserva.usada_em = timezone.now()\nreserva.save(update_fields=["usada_em"])',
          dica: 'Primeiro a conferência com if, depois gravar timezone.now() e salvar.',
          explicacao: 'Conferir antes de marcar é o que barra o print do QR: na segunda leitura, usada_em já está preenchido e a resposta é 400.',
        },
        {
          id: 'saas-u4-l2-e2',
          tipo: 'multipla_escolha',
          enunciado: 'Na retirada, a cobrança consta pendente, mas a cliente jura que pagou e mostra o comprovante no celular. O que vale?',
          opcoes: [
            { id: 'a', texto: 'O comprovante na tela, libera a encomenda' },
            { id: 'b', texto: 'O status no banco, confirmado pelo webhook do provedor' },
            { id: 'c', texto: 'A palavra da cliente' },
            { id: 'd', texto: 'O horário em que ela chegou' },
          ],
          correta: 'b',
          explicacao: 'Comprovante se forja; webhook assinado do provedor, não. Sem confirmação no banco, não libera — no máximo, aguarda e confere de novo.',
        },
      ],
    },
    {
      id: 'saas-u4-l3',
      titulo: 'Cenário final: o dia em que tudo acontece',
      conteudo: [
        {
          tipo: 'texto',
          texto:
            'Sábado de manhã, pico de retiradas. O provedor de Pix reenvia o mesmo webhook três vezes, uma cliente tenta reusar o QR da irmã e um dono curioso testa IDs de encomenda em sequência. Seu sistema aguenta os três ao mesmo tempo se cada defesa estiver no lugar.',
        },
        {
          tipo: 'codigo',
          linguagem: 'python',
          codigo: 'if cobranca.status == "pago":\n    return Response(\n        status=200)\n# idempotente: aviso\n# repetido não repete\n# o efeito',
        },
        {
          tipo: 'texto',
          texto:
            'Resumo do minicurso em três frases: tenant se deriva da autenticação e filtra todo queryset; QR é código impossível de adivinhar, com marca de usado; pagamento quem confirma é o webhook, de forma idempotente. Com isso, você já sabe desenhar a espinha de um SaaS de verdade.',
        },
      ],
      exercicios: [
        {
          id: 'saas-u4-l3-e1',
          tipo: 'multipla_escolha',
          enunciado: 'No sábado de pico, qual defesa cuida de cada problema: webhook repetido, QR reusado e ID de outra loja?',
          opcoes: [
            { id: 'a', texto: 'Cache, senha forte e backup' },
            { id: 'b', texto: 'Idempotência, marca de usado e queryset filtrado por tenant' },
            { id: 'c', texto: 'Front bem feito resolve os três' },
            { id: 'd', texto: 'Reiniciar o servidor' },
          ],
          correta: 'b',
          explicacao: 'Cada problema tem sua camada: idempotência pro webhook, usada_em pro QR e isolamento multi-tenant pros dados alheios.',
        },
        {
          id: 'saas-u4-l3-e2',
          tipo: 'completar_lacuna',
          enunciado: 'Complete a defesa de idempotência do webhook:',
          textoAntes: 'if cobranca.status == "pago":\n    return Response(status=',
          respostaCorreta: '200',
          dica: 'É o código que diz ao provedor: recebi, pode parar de reenviar.',
          textoDepois: ')',
          explicacao: 'Já pago? Responde 200 sem mudar nada. O 200 encerra os reenvios e o efeito não se repete.',
        },
      ],
    },
  ],
};
