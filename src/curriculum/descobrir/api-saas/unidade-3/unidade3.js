// Descobrir — Minicurso API pra SaaS, Unidade 3: Pagamento via Pix + webhook

export const unidade3 = {
  id: 'saas-u3',
  numero: 3,
  titulo: 'Pagamento via Pix + webhook',
  descricao: 'Cobrança com status pendente/pago, webhook confirmando o pagamento e idempotência pra confirmação repetida não virar bagunça.',
  licoes: [
    {
      id: 'saas-u3-l1',
      titulo: 'A cobrança nasce pendente',
      conteudo: [
        {
          tipo: 'texto',
          texto:
            'Pix na API funciona assim: seu sistema pede uma cobrança pro provedor de pagamento (banco ou gateway), recebe de volta o código Pix pra cliente pagar e guarda essa cobrança com status pendente. Pagamento não é instantâneo no seu banco — entre gerar e pagar, existe um estado de espera que precisa morar em algum lugar: no campo status.',
        },
        {
          tipo: 'codigo',
          linguagem: 'python',
          codigo: 'class Cobranca(models.Model):\n    loja = models.ForeignKey(\n        Loja,\n        on_delete=models.CASCADE)\n    encomenda = models.\n        ForeignKey(Encomenda,\n        on_delete=models.CASCADE)\n    valor = models.DecimalField(\n        max_digits=10,\n        decimal_places=2)\n    status = models.CharField(\n        max_length=10,\n        default="pendente")\n    id_externo = models.\n        CharField(max_length=80,\n        unique=True)',
        },
        {
          tipo: 'texto',
          texto:
            'Dois campos fazem o trabalho pesado: status (pendente, pago, expirado) e id_externo, o identificador que o provedor deu pra cobrança. É pelo id_externo que, quando a confirmação chegar, você sabe qual cobrança foi paga. Sem ele, webhook vira adivinhação.',
        },
      ],
      exercicios: [
        {
          id: 'saas-u3-l1-e1',
          tipo: 'multipla_escolha',
          enunciado: 'Pra que serve guardar o id_externo da cobrança?',
          opcoes: [
            { id: 'a', texto: 'Pra mostrar um número bonito pro cliente' },
            { id: 'b', texto: 'Pra casar a confirmação do provedor com a cobrança certa no seu banco' },
            { id: 'c', texto: 'Pra calcular o valor do Pix' },
            { id: 'd', texto: 'Pra substituir o status' },
          ],
          correta: 'b',
          explicacao: 'Quando o provedor avisar "pagou", ele manda o id dele. O id_externo é a ponte entre esse aviso e a sua cobrança.',
        },
        {
          id: 'saas-u3-l1-e2',
          tipo: 'verdadeiro_falso',
          enunciado: 'Ao gerar a cobrança Pix, já podemos marcar a encomenda como paga, porque a cliente vai pagar em seguida.',
          correta: false,
          explicacao: 'Gerar cobrança não é receber. A encomenda só vira paga quando a confirmação chega — até lá, status pendente.',
        },
      ],
    },
    {
      id: 'saas-u3-l2',
      titulo: 'Webhook: o provedor te avisa',
      conteudo: [
        {
          tipo: 'texto',
          texto:
            'Como seu sistema fica sabendo que pagou? Webhook: um endpoint seu que o provedor chama sozinho quando o pagamento confirma. É o contrário do normal — em vez de você perguntar toda hora "pagou? pagou?", o provedor bate na sua porta com a notícia.',
        },
        {
          tipo: 'codigo',
          linguagem: 'python',
          codigo: 'class WebhookPixView(APIView):\n    permission_classes = [\n        AllowAny]\n\n    def post(self, request):\n        id_externo = (\n            request.data["id"])\n        cobranca = get_object_or_404(\n            Cobranca,\n            id_externo=id_externo)\n        cobranca.status = "pago"\n        cobranca.save()\n        return Response(status=200)',
        },
        {
          tipo: 'texto',
          texto:
            'Repara: AllowAny, porque quem chama é o provedor, sem login seu. Isso exige cuidado dobrado — provedor sério assina o webhook com um segredo, e você confere a assinatura antes de acreditar. E a regra que resume a unidade: nunca confie no front pra dizer que pagou. Tela de "pagamento confirmado" qualquer um forja; quem confirma é o webhook do provedor.',
        },
      ],
      exercicios: [
        {
          id: 'saas-u3-l2-e1',
          tipo: 'multipla_escolha',
          enunciado: 'A cliente mostra a tela "Pix pago" no celular e pede a encomenda. O que o sistema deve fazer?',
          opcoes: [
            { id: 'a', texto: 'Liberar, a tela prova o pagamento' },
            { id: 'b', texto: 'Só liberar se o webhook do provedor já confirmou no banco' },
            { id: 'c', texto: 'Pedir pra ela pagar de novo' },
            { id: 'd', texto: 'Ligar pro banco na hora' },
          ],
          correta: 'b',
          explicacao: 'Tela se forja com print editado. A fonte da verdade é a confirmação do provedor via webhook gravada no seu banco.',
        },
        {
          id: 'saas-u3-l2-e2',
          tipo: 'completar_lacuna',
          enunciado: 'Complete a busca da cobrança pelo identificador que o provedor mandou:',
          textoAntes: 'cobranca = get_object_or_404(\n    Cobranca, ',
          respostaCorreta: 'id_externo=id_externo',
          dica: 'É o campo que guarda o id do provedor.',
          textoDepois: ')',
          explicacao: 'O casamento é pelo id_externo: o provedor avisa o id dele, você acha a sua cobrança correspondente.',
        },
      ],
    },
    {
      id: 'saas-u3-l3',
      titulo: 'Idempotência: aviso repetido não quebra',
      conteudo: [
        {
          tipo: 'texto',
          texto:
            'Provedor de pagamento reenvia webhook se não receber seu 200 a tempo — e às vezes reenvia mesmo recebendo. Resultado: o mesmo "pagou" pode chegar duas, três vezes. Idempotência é o sistema aguentar isso: processar o mesmo aviso de novo não muda nada, não duplica saldo, não dispara dois e-mails.',
        },
        {
          tipo: 'codigo',
          linguagem: 'python',
          codigo: 'if cobranca.status == "pago":\n    return Response(\n        status=200)\ncobranca.status = "pago"\ncobranca.save()\nencomenda = cobranca.\n    encomenda\nencomenda.status = "paga"\nencomenda.save()\nreturn Response(status=200)',
        },
        {
          tipo: 'texto',
          texto:
            'A defesa é simples: antes de agir, confira o estado atual. Já está pago? Responda 200 e não faça mais nada. O 200 importa: é ele que diz pro provedor "recebi, pode parar de reenviar". Erro ou silêncio só gera mais reenvio.',
        },
      ],
      exercicios: [
        {
          id: 'saas-u3-l3-e1',
          tipo: 'multipla_escolha',
          enunciado: 'O webhook de pagamento confirmado chega pela segunda vez. Qual é o comportamento certo?',
          opcoes: [
            { id: 'a', texto: 'Creditar o valor de novo, vai que pagou duas vezes' },
            { id: 'b', texto: 'Responder 200 sem mudar nada, porque já está pago' },
            { id: 'c', texto: 'Responder 500 pra provedor parar' },
            { id: 'd', texto: 'Apagar a cobrança' },
          ],
          correta: 'b',
          explicacao: 'Isso é idempotência: repetir o mesmo aviso não repete o efeito. E o 200 encerra os reenvios do provedor.',
        },
        {
          id: 'saas-u3-l3-e2',
          tipo: 'verdadeiro_falso',
          enunciado: 'Se o endpoint de webhook demorar ou falhar, o provedor pode reenviar o mesmo aviso depois.',
          correta: true,
          explicacao: 'É o comportamento padrão: sem 200, o provedor tenta de novo. Por isso o endpoint precisa ser idempotente.',
        },
      ],
    },
  ],
};
