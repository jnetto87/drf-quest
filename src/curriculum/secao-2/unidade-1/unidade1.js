// Seção 2, Unidade 1: Serializers a fundo

export const unidade1 = {
  id: 'u11',
  numero: 1,
  titulo: 'Serializers a fundo',
  descricao: 'Validação campo a campo e do objeto inteiro, campos calculados e controle de leitura/escrita — o serializer da biblioteca virando profissional.',
  licoes: [
    {
      id: 'u11-l1',
      titulo: 'Validando um campo: validate_<campo>',
      conteudo: [
        {
          tipo: 'texto',
          texto:
            'Na Seção 1 o serializer só traduzia objeto pra JSON e de volta. Agora ele vira porteiro: antes de salvar, cada campo pode passar por uma validação própria. Pra isso, você cria um método chamado validate_ seguido do nome do campo — o DRF chama ele sozinho durante o is_valid().',
        },
        {
          tipo: 'codigo',
          linguagem: 'python',
          codigo: 'class LivroSerializer(\n        serializers.ModelSerializer):\n    class Meta:\n        model = Livro\n        fields = ["id", "titulo",\n                  "ano_publicacao"]\n\n    def validate_ano_publicacao(\n            self, valor):\n        if valor < 1450:\n            raise serializers.\n                ValidationError(\n                "Ano impossível."\n            )\n        return valor',
        },
        {
          tipo: 'texto',
          texto:
            'Dois detalhes que pegam júnior: o método recebe o valor já convertido pro tipo do campo, e precisa DEVOLVER o valor no final (pode devolver modificado, ex.: titulo.strip()). Se levantar ValidationError, o is_valid() retorna False e o erro aparece em serializer.errors, com status 400 pro cliente.',
        },
      ],
      exercicios: [
        {
          id: 'u11-l1-e1',
          tipo: 'escrever_codigo',
          enunciado: 'Escreva o método que valida o campo "preco" da encomenda: se o valor for menor ou igual a zero, levante ValidationError; senão, devolva o valor.',
          codigoInicial: 'class EncomendaSerializer(serializers.ModelSerializer):\n    # escreva o método aqui\n',
          verificacoes: [
            { padrao: 'def validate_preco\\(self,', mensagem: 'Defina o método validate_preco(self, valor).' },
            { padrao: '<=\\s*0', mensagem: 'Compare se o valor é menor ou igual a zero.' },
            { padrao: 'raise serializers\\.ValidationError', mensagem: 'Levante serializers.ValidationError quando inválido.' },
            { padrao: 'return valor', mensagem: 'Devolva o valor no final com return valor.' },
          ],
          solucao: 'class EncomendaSerializer(serializers.ModelSerializer):\n    def validate_preco(self, valor):\n        if valor <= 0:\n            raise serializers.ValidationError("Preço inválido.")\n        return valor',
          dica: 'É validate_ seguido do nome exato do campo, e o método precisa devolver o valor.',
          explicacao: 'O DRF procura métodos no padrão validate_<campo> — o sufixo é o nome exato do campo, e o retorno é o valor que segue.',
        },
        {
          id: 'u11-l1-e2',
          tipo: 'multipla_escolha',
          enunciado: 'Dentro de validate_titulo, o que acontece se você esquecer o "return valor" no final?',
          opcoes: [
            { id: 'a', texto: 'Nada, o DRF usa o valor original' },
            { id: 'b', texto: 'O campo vira None, porque o retorno do método é o valor que segue' },
            { id: 'c', texto: 'O Django levanta um erro de sintaxe' },
            { id: 'd', texto: 'A validação é ignorada nas próximas vezes' },
          ],
          correta: 'b',
          explicacao: 'O valor devolvido pelo validate_<campo> é o que entra em validated_data. Sem return, entra None — bug clássico e silencioso.',
        },
      ],
    },
    {
      id: 'u11-l2',
      titulo: 'Validando o objeto inteiro: validate()',
      conteudo: [
        {
          tipo: 'texto',
          texto:
            'Algumas regras envolvem mais de um campo ao mesmo tempo. Na API de encomendas da confeitaria: a data de entrega não pode ser antes da data do pedido, e o sinal não pode ser maior que o valor total. Isso mora no método validate(self, dados), que recebe todos os campos já validados individualmente.',
        },
        {
          tipo: 'codigo',
          linguagem: 'python',
          codigo: 'def validate(self, dados):\n    if dados["sinal"] > dados["total"]:\n        raise serializers.\n            ValidationError(\n            "Sinal maior que o total."\n        )\n    return dados',
        },
        {
          tipo: 'texto',
          texto:
            'A ordem importa: primeiro rodam os validate_<campo> de cada campo, depois o validate() do objeto. E atenção numa atualização parcial (PATCH): nem todo campo vem no pedido, então dados.get("sinal") pode ser None — use .get() e trate a ausência, ou a validação quebra justo no PATCH.',
        },
      ],
      exercicios: [
        {
          id: 'u11-l2-e1',
          tipo: 'verdadeiro_falso',
          enunciado: 'O método validate() do objeto roda antes das validações individuais de cada campo.',
          correta: false,
          explicacao: 'É o contrário: primeiro cada validate_<campo>, depois o validate() com todos os dados já limpos.',
        },
        {
          id: 'u11-l2-e2',
          tipo: 'multipla_escolha',
          enunciado: 'Num PATCH que só muda o status da encomenda, por que dados["sinal"] pode quebrar o validate()?',
          opcoes: [
            { id: 'a', texto: 'Porque PATCH não passa por serializer' },
            { id: 'b', texto: 'Porque o campo não veio no pedido, então a chave não existe em dados' },
            { id: 'c', texto: 'Porque sinal é sempre read_only' },
            { id: 'd', texto: 'Porque validate() não roda em PATCH' },
          ],
          correta: 'b',
          explicacao: 'Em atualização parcial, dados só traz os campos enviados. Use dados.get("sinal") e compare só quando o valor existir.',
        },
      ],
    },
    {
      id: 'u11-l3',
      titulo: 'Campos calculados e read_only/write_only',
      conteudo: [
        {
          tipo: 'texto',
          texto:
            'Nem tudo que a API devolve existe no banco. O saldo da encomenda (total menos sinal) é calculado na hora com SerializerMethodField: você declara o campo e escreve um método get_<campo> que recebe o objeto e devolve o valor.',
        },
        {
          tipo: 'codigo',
          linguagem: 'python',
          codigo: 'class EncomendaSerializer(\n        serializers.ModelSerializer):\n    saldo = serializers.\n        SerializerMethodField()\n\n    class Meta:\n        model = Encomenda\n        fields = ["id", "cliente",\n                  "total", "sinal",\n                  "saldo"]\n\n    def get_saldo(self, encomenda):\n        return (encomenda.total\n                - encomenda.sinal)',
        },
        {
          tipo: 'texto',
          texto:
            'E pra controlar direção: read_only=True faz o campo só sair na resposta (id, saldo, criado_em) e ser ignorado se o cliente tentar enviar. write_only=True é o contrário: só entra, nunca sai — o caso clássico é senha no cadastro. Misturar os dois errado é vazamento de dado esperando acontecer.',
        },
      ],
      exercicios: [
        {
          id: 'u11-l3-e1',
          tipo: 'completar_lacuna',
          enunciado: 'Complete pra que o campo "senha" nunca apareça na resposta da API:',
          textoAntes: 'senha = serializers.CharField(\n    ',
          respostaCorreta: 'write_only=True',
          dica: 'É o contrário de read_only: só entra, nunca sai.',
          textoDepois: '\n)',
          explicacao: 'write_only=True aceita o campo na entrada e o esconde de toda resposta — obrigatório pra senha.',
        },
        {
          id: 'u11-l3-e2',
          tipo: 'multipla_escolha',
          enunciado: 'O cliente envia {"saldo": 0} tentando zerar o saldo da encomenda. O que acontece?',
          opcoes: [
            { id: 'a', texto: 'O saldo é zerado no banco' },
            { id: 'b', texto: 'Erro 500 no servidor' },
            { id: 'c', texto: 'Nada: SerializerMethodField é somente leitura, o valor enviado é ignorado' },
            { id: 'd', texto: 'A encomenda é apagada' },
          ],
          correta: 'c',
          explicacao: 'SerializerMethodField nasce read_only — ele só existe na saída, calculado pelo get_saldo. O que o cliente mandar nesse campo é ignorado.',
        },
      ],
    },
  ],
};
