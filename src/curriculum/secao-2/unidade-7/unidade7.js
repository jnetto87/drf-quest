// Unidade 7: Upload de arquivos e imagens

export const unidade7 = {
  id: 'u17',
  numero: 7,
  titulo: 'Upload de arquivos e imagens',
  descricao: 'Foto da capa do livro, comprovante da encomenda: como a API recebe, guarda e valida arquivos.',
  licoes: [
    {
      id: 'u17-l1',
      titulo: 'ImageField e FileField',
      conteudo: [
        {
          tipo: 'texto',
          texto:
            'Arquivo não mora na tabela: o model guarda só o caminho, e o arquivo em si fica numa pasta (ou num serviço de storage). No Django, quem faz isso é o FileField — e o ImageField, que é um FileField que ainda valida se o arquivo é imagem de verdade.',
        },
        {
          tipo: 'codigo',
          linguagem: 'python',
          codigo: '# models.py\nclass Livro(models.Model):\n    titulo = models.CharField(\n        max_length=200\n    )\n    capa = models.ImageField(\n        upload_to="capas/",\n        blank=True, null=True,\n    )',
        },
        {
          tipo: 'texto',
          texto:
            'O upload_to diz em qual subpasta o arquivo cai. No serializer, o campo entra como qualquer outro — o DRF sabe receber o arquivo e devolver a URL dele na resposta.',
        },
      ],
      exercicios: [
        {
          id: 'u17-l1-e1',
          tipo: 'multipla_escolha',
          enunciado: 'O que o ImageField guarda no banco de dados?',
          opcoes: [
            { id: 'a', texto: 'Os bytes da imagem inteira' },
            { id: 'b', texto: 'Só o caminho do arquivo; a imagem fica no disco/storage' },
            { id: 'c', texto: 'Uma miniatura em texto' },
            { id: 'd', texto: 'Nada, ele é só decorativo' },
          ],
          correta: 'b',
          explicacao: 'Banco guarda o caminho; arquivo mora fora da tabela. É assim que a API devolve uma URL em vez de despejar bytes no JSON.',
        },
        {
          id: 'u17-l1-e2',
          tipo: 'completar_lacuna',
          enunciado: 'Complete o argumento que define a subpasta onde as capas serão salvas:',
          textoAntes: 'capa = models.ImageField(\n    ',
          respostaCorreta: 'upload_to',
          dica: 'Enviar para, em inglês.',
          textoDepois: '="capas/",\n)',
          explicacao: 'upload_to organiza os arquivos por tipo dentro da pasta de mídia, em vez de jogar tudo misturado.',
        },
      ],
    },
    {
      id: 'u17-l2',
      titulo: 'multipart/form-data e mídia',
      conteudo: [
        {
          tipo: 'texto',
          texto:
            'JSON não carrega arquivo. Upload viaja como multipart/form-data: o corpo da requisição é dividido em partes, uma pra cada campo, e o arquivo vai numa delas. O DRF já entende esse formato — o cliente é que precisa enviar do jeito certo.',
        },
        {
          tipo: 'codigo',
          linguagem: 'python',
          codigo: '# settings.py\nMEDIA_URL = "/media/"\nMEDIA_ROOT = BASE_DIR / "media"\n\n# urls.py (só em desenvolvimento)\nurlpatterns += static(\n    settings.MEDIA_URL,\n    document_root=settings.MEDIA_ROOT,\n)',
        },
        {
          tipo: 'texto',
          texto:
            'MEDIA_ROOT é a pasta física onde os arquivos ficam; MEDIA_URL é o endereço público deles. Em produção, quem serve esses arquivos é o servidor web ou um storage na nuvem — o Django sai dessa função.',
        },
      ],
      exercicios: [
        {
          id: 'u17-l2-e1',
          tipo: 'completar_lacuna',
          enunciado: 'Complete o formato de envio usado pra mandar arquivo junto com os outros campos:',
          textoAntes: 'Content-Type: ',
          respostaCorreta: 'multipart/form-data',
          dica: 'Multipart = várias partes; form-data = dados de formulário.',
          textoDepois: '',
          explicacao: 'É o formato padrão de upload na web: cada campo vira uma parte da requisição, incluindo o arquivo.',
        },
        {
          id: 'u17-l2-e2',
          tipo: 'verdadeiro_falso',
          enunciado: 'Dá pra enviar uma imagem dentro de um JSON comum, como se fosse um campo de texto.',
          correta: false,
          explicacao: 'JSON é texto. Arquivo binário viaja em multipart/form-data (ou convertido em base64, que é exceção, não regra).',
        },
      ],
    },
    {
      id: 'u17-l3',
      titulo: 'Validando tamanho e tipo',
      conteudo: [
        {
          tipo: 'texto',
          texto:
            'Upload sem validação é porta aberta: alguém manda um arquivo de 500 MB ou um executável disfarçado de foto. A defesa mora no serializer, com um método validate_capa que confere tamanho e extensão antes de salvar qualquer coisa.',
        },
        {
          tipo: 'codigo',
          linguagem: 'python',
          codigo: 'def validate_capa(self, arquivo):\n    limite = 2 * 1024 * 1024  # 2 MB\n    if arquivo.size > limite:\n        raise serializers.ValidationError(\n            "Imagem maior que 2 MB."\n        )\n    return arquivo',
        },
        {
          tipo: 'texto',
          texto:
            'O ImageField já barra o que não é imagem, mas tamanho e dimensões são responsabilidade sua. E nunca confie só na extensão do nome: quem manda o arquivo controla o nome dele.',
        },
      ],
      exercicios: [
        {
          id: 'u17-l3-e1',
          tipo: 'multipla_escolha',
          enunciado: 'Onde é o lugar certo de barrar uma imagem grande demais?',
          opcoes: [
            { id: 'a', texto: 'No frontend, escondendo o botão' },
            { id: 'b', texto: 'Num validate_<campo> do serializer, antes de salvar' },
            { id: 'c', texto: 'Depois de salvar, apagando se for grande' },
            { id: 'd', texto: 'Não precisa barrar, o disco aguenta' },
          ],
          correta: 'b',
          explicacao: 'Validação no serializer rejeita com erro 400 limpo, antes de qualquer arquivo tocar o disco.',
        },
        {
          id: 'u17-l3-e2',
          tipo: 'completar_lacuna',
          enunciado: 'Complete o atributo do arquivo enviado que diz o tamanho dele em bytes:',
          textoAntes: 'if arquivo.',
          respostaCorreta: 'size',
          dica: 'Tamanho, em inglês.',
          textoDepois: ' > limite:\n    raise serializers.ValidationError(\n        "Imagem maior que 2 MB."\n    )',
          explicacao: 'arquivo.size vem em bytes — por isso o limite é calculado como 2 * 1024 * 1024 pra representar 2 MB.',
        },
      ],
    },
  ],
};
