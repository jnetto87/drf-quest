// Unidade 2: Conhecendo Django e DRF

export const unidade2 = {
  id: 'u2',
  numero: 2,
  titulo: 'Conhecendo Django e DRF',
  descricao: 'O que é Django, como um projeto é organizado e como o DRF se encaixa nisso tudo.',
  licoes: [
    {
      id: 'u2-l1',
      titulo: 'O que é Django?',
      conteudo: [
        {
          tipo: 'texto',
          texto:
            'Django é um framework web escrito em Python. Ele já vem com praticamente tudo que um backend precisa: ORM pra conversar com o banco de dados, sistema de autenticação, painel administrativo, roteamento de URLs e muito mais — por isso é chamado de "framework com baterias inclusas".',
        },
        {
          tipo: 'texto',
          texto:
            'Sozinho, o Django tradicionalmente gera páginas HTML prontas (o que chamamos de servidor "full-stack"). Mas hoje em dia é extremamente comum usar o Django só como backend de dados, devolvendo JSON em vez de HTML — e é exatamente aí que o DRF entra.',
        },
      ],
      exercicios: [
        {
          id: 'u2-l1-e1',
          tipo: 'multipla_escolha',
          enunciado: 'Por que o Django é chamado de framework "com baterias inclusas"?',
          opcoes: [
            { id: 'a', texto: 'Porque ele roda sem precisar de internet' },
            { id: 'b', texto: 'Porque já vem com ORM, autenticação, admin e roteamento prontos' },
            { id: 'c', texto: 'Porque ele substitui o Python' },
            { id: 'd', texto: 'Porque ele só funciona em celulares' },
          ],
          correta: 'b',
          explicacao:
            'Django já traz as ferramentas essenciais de um backend prontas pra uso, sem precisar instalar várias bibliotecas separadas.',
        },
        {
          id: 'u2-l1-e2',
          tipo: 'verdadeiro_falso',
          enunciado: 'O Django tradicional, sozinho, já devolve JSON automaticamente pra qualquer view.',
          correta: false,
          explicacao:
            'O Django tradicional gera HTML por padrão. Pra devolver JSON de forma estruturada e profissional, usamos o Django REST Framework por cima dele.',
        },
      ],
    },
    {
      id: 'u2-l2',
      titulo: 'Estrutura de um projeto Django',
      conteudo: [
        {
          tipo: 'texto',
          texto:
            'Quando você cria um projeto Django, alguns arquivos aparecem automaticamente. Os três mais importantes no início são: manage.py (o "controle remoto" do projeto, usado pra rodar comandos), settings.py (onde ficam todas as configurações do projeto) e urls.py (onde as URLs são conectadas às views).',
        },
        {
          tipo: 'codigo',
          linguagem: 'texto',
          codigo: 'meu_projeto/\n├── manage.py\n└── meu_projeto/\n    ├── settings.py\n    ├── urls.py\n    ├── asgi.py\n    └── wsgi.py',
        },
        {
          tipo: 'texto',
          texto:
            'O comando mais usado no dia a dia é "python manage.py runserver", que sobe o servidor de desenvolvimento local pra você testar a API enquanto programa.',
        },
      ],
      exercicios: [
        {
          id: 'u2-l2-e1',
          tipo: 'multipla_escolha',
          enunciado: 'Qual arquivo concentra as configurações gerais de um projeto Django (banco de dados, apps instalados, etc)?',
          opcoes: [
            { id: 'a', texto: 'manage.py' },
            { id: 'b', texto: 'urls.py' },
            { id: 'c', texto: 'settings.py' },
            { id: 'd', texto: 'wsgi.py' },
          ],
          correta: 'c',
          explicacao: 'settings.py é o arquivo central de configuração: banco de dados, apps instalados, middlewares, idioma, etc.',
        },
        {
          id: 'u2-l2-e2',
          tipo: 'completar_lacuna',
          enunciado: 'Complete o comando usado pra subir o servidor local de desenvolvimento:',
          textoAntes: 'python manage.py ',
          respostaCorreta: 'runserver',
          dica: 'O nome do comando é literalmente "rodar servidor", em inglês.',
          textoDepois: '',
          explicacao: '"python manage.py runserver" inicia o servidor local pra testar a aplicação.',
        },
      ],
    },
    {
      id: 'u2-l3',
      titulo: 'O que são apps Django?',
      conteudo: [
        {
          tipo: 'texto',
          texto:
            'Um projeto Django é dividido em "apps" — módulos independentes, cada um responsável por uma parte específica do sistema. Um e-commerce, por exemplo, pode ter os apps produtos, clientes e pedidos, cada um cuidando só da sua parte.',
        },
        {
          tipo: 'texto',
          texto:
            'Essa divisão existe pra manter o projeto organizado e reutilizável: um app bem feito pode até ser aproveitado em outro projeto. Pra criar um app novo, o comando é "python manage.py startapp nome_do_app".',
        },
      ],
      exercicios: [
        {
          id: 'u2-l3-e1',
          tipo: 'verdadeiro_falso',
          enunciado: 'Um projeto Django só pode ter um único app.',
          correta: false,
          explicacao: 'Um projeto pode (e geralmente deve) ter vários apps, cada um responsável por uma parte do sistema.',
        },
        {
          id: 'u2-l3-e2',
          tipo: 'completar_lacuna',
          enunciado: 'Complete o comando pra criar um novo app chamado "produtos":',
          textoAntes: 'python manage.py ',
          respostaCorreta: 'startapp produtos',
          dica: 'O comando começa com "start" + o tipo de coisa que você está começando.',
          textoDepois: '',
          explicacao: '"startapp" gera a estrutura inicial de arquivos de um novo app Django.',
        },
      ],
    },
    {
      id: 'u2-l4',
      titulo: 'Django REST Framework: pra que serve?',
      conteudo: [
        {
          tipo: 'texto',
          texto:
            'O Django REST Framework (DRF) é uma biblioteca construída em cima do Django especificamente pra criar APIs REST. Ele adiciona ferramentas que o Django puro não tem prontas: serializers (converter dados Python em JSON e vice-versa), autenticação por token, permissões detalhadas, navegação interativa da API, e muito mais.',
        },
        {
          tipo: 'texto',
          texto:
            'Em resumo: Django cuida da estrutura geral do backend (models, banco de dados, rotas), e o DRF entra como uma camada especializada em transformar isso tudo em uma API JSON profissional.',
        },
      ],
      exercicios: [
        {
          id: 'u2-l4-e1',
          tipo: 'multipla_escolha',
          enunciado: 'Qual das opções descreve melhor a relação entre Django e DRF?',
          opcoes: [
            { id: 'a', texto: 'São concorrentes — você escolhe um ou outro, nunca os dois juntos' },
            { id: 'b', texto: 'DRF substitui o Django completamente' },
            { id: 'c', texto: 'DRF é uma biblioteca construída em cima do Django, especializada em APIs REST' },
            { id: 'd', texto: 'Django só funciona depois que o DRF é instalado' },
          ],
          correta: 'c',
          explicacao: 'DRF roda por cima do Django, usando a base dele (models, projeto, apps) e adicionando ferramentas específicas pra APIs.',
        },
        {
          id: 'u2-l4-e2',
          tipo: 'verdadeiro_falso',
          enunciado: 'Serializers são uma ferramenta do DRF pra converter dados entre o formato Python e o formato JSON.',
          correta: true,
          explicacao: 'Exatamente essa é a função central dos serializers — veremos em profundidade na Unidade 4.',
        },
      ],
    },
    {
      id: 'u2-l5',
      titulo: 'Instalando e configurando o DRF',
      conteudo: [
        {
          tipo: 'texto',
          texto:
            'Pra usar o DRF em um projeto Django, primeiro instalamos a biblioteca, e depois avisamos o Django que ela existe, adicionando "rest_framework" na lista INSTALLED_APPS do settings.py.',
        },
        {
          tipo: 'codigo',
          linguagem: 'python',
          codigo: '# terminal\npip install djangorestframework\n\n# settings.py\nINSTALLED_APPS = [\n    "django.contrib.admin",\n    "django.contrib.auth",\n    "django.contrib.contenttypes",\n    "django.contrib.sessions",\n    "django.contrib.messages",\n    "django.contrib.staticfiles",\n    "rest_framework",\n    # ^ adicionado aqui\n]',
        },
      ],
      exercicios: [
        {
          id: 'u2-l5-e1',
          tipo: 'completar_lacuna',
          enunciado: 'Complete o nome exato que deve ser adicionado em INSTALLED_APPS pra ativar o DRF:',
          textoAntes: 'INSTALLED_APPS = [..., "',
          respostaCorreta: 'rest_framework',
          dica: 'É o nome do pacote Python instalado via pip, com underscore.',
          textoDepois: '"]',
          explicacao: '"rest_framework" é o nome exato que precisa estar em INSTALLED_APPS pra o Django reconhecer o DRF.',
        },
        {
          id: 'u2-l5-e2',
          tipo: 'multipla_escolha',
          enunciado: 'Depois de instalar o DRF com pip, o que falta pra ele funcionar no projeto?',
          opcoes: [
            { id: 'a', texto: 'Nada, ele já funciona sozinho' },
            { id: 'b', texto: 'Adicionar "rest_framework" em INSTALLED_APPS no settings.py' },
            { id: 'c', texto: 'Reinstalar o Python' },
            { id: 'd', texto: 'Criar um novo projeto do zero' },
          ],
          correta: 'b',
          explicacao: 'Instalar a biblioteca não basta — o Django só carrega apps registrados explicitamente em INSTALLED_APPS.',
        },
      ],
    },
  ],
};
