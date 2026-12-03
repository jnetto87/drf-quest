// Unidade 4: Primeiros passos com Django

export const unidade4 = {
  id: 'u4',
  numero: 4,
  titulo: 'Primeiros passos com Django',
  descricao: 'Criando um projeto Django do zero, subindo o servidor e entendendo as configurações iniciais.',
  licoes: [
    {
      id: 'u4-l1',
      titulo: 'Criando um projeto Django',
      conteudo: [
        {
          tipo: 'texto',
          texto:
            'Depois de instalar o Django (pip install django), o comando "django-admin startproject" cria toda a estrutura inicial de um projeto: pastas, settings.py, urls.py e o famoso manage.py.',
        },
        {
          tipo: 'codigo',
          linguagem: 'texto',
          codigo: '# instalar o Django\npip install django\n\n# criar um projeto novo chamado "core"\ndjango-admin startproject core\n\ncore/\n├── manage.py\n└── core/\n    ├── settings.py\n    ├── urls.py\n    ├── asgi.py\n    └── wsgi.py',
        },
      ],
      exercicios: [
        {
          id: 'u4-l1-e1',
          tipo: 'completar_lacuna',
          enunciado: 'Complete o comando que cria um novo projeto Django chamado "core":',
          textoAntes: 'django-admin startproject ',
          respostaCorreta: 'core',
          dica: 'É só o nome do projeto, sem mais nada.',
          textoDepois: '',
          explicacao: '"django-admin startproject core" gera toda a estrutura inicial do projeto com esse nome.',
        },
        {
          id: 'u4-l1-e2',
          tipo: 'multipla_escolha',
          enunciado: 'Antes de rodar "django-admin startproject", o que precisa ter sido feito?',
          opcoes: [
            { id: 'a', texto: 'Nada, esse comando já vem pronto em qualquer sistema' },
            { id: 'b', texto: 'O Django precisa estar instalado no ambiente (ex: via pip install django)' },
            { id: 'c', texto: 'Precisa ter um banco de dados PostgreSQL configurado' },
            { id: 'd', texto: 'Precisa criar um app antes do projeto' },
          ],
          correta: 'b',
          explicacao: '"django-admin" é instalado junto com o pacote Django — sem instalar o Django antes, o comando não existe.',
        },
      ],
    },
    {
      id: 'u4-l2',
      titulo: 'Iniciando o servidor local',
      conteudo: [
        {
          tipo: 'texto',
          texto:
            'Com o projeto criado, você entra na pasta que contém o manage.py e roda o servidor de desenvolvimento. Ele fica escutando requisições localmente enquanto você programa, recarregando sozinho a cada alteração salva.',
        },
        {
          tipo: 'codigo',
          linguagem: 'texto',
          codigo: 'cd core\npython manage.py runserver\n\n# por padrão sobe em:\n# http://127.0.0.1:8000/',
        },
        {
          tipo: 'texto',
          texto:
            'Esse servidor é só pra desenvolvimento — ele não é seguro nem rápido o suficiente pra produção (isso é assunto lá na frente, na Seção 10 de Deploy).',
        },
      ],
      exercicios: [
        {
          id: 'u4-l2-e1',
          tipo: 'verdadeiro_falso',
          enunciado: 'O servidor criado por "python manage.py runserver" é adequado pra rodar em produção, atendendo usuários reais.',
          correta: false,
          explicacao: 'Esse servidor é só pra desenvolvimento local. Produção exige um servidor de aplicação como Gunicorn ou Uvicorn, visto mais pra frente.',
        },
        {
          id: 'u4-l2-e2',
          tipo: 'multipla_escolha',
          enunciado: 'Por padrão, em qual endereço o servidor de desenvolvimento do Django fica disponível?',
          opcoes: [
            { id: 'a', texto: 'http://127.0.0.1:8000/' },
            { id: 'b', texto: 'http://localhost:3000/' },
            { id: 'c', texto: 'http://django.com/' },
            { id: 'd', texto: 'http://0.0.0.0:80/' },
          ],
          correta: 'a',
          explicacao: 'O comando "runserver" sobe por padrão em 127.0.0.1 (localhost) na porta 8000.',
        },
      ],
    },
    {
      id: 'u4-l3',
      titulo: 'Configurações iniciais do settings.py',
      conteudo: [
        {
          tipo: 'texto',
          texto:
            'Logo de cara, o settings.py traz algumas configurações que você vai mexer com frequência: DEBUG (modo de depuração, mostra erros detalhados), ALLOWED_HOSTS (quais domínios podem servir essa aplicação) e INSTALLED_APPS (lista de apps ativos no projeto).',
        },
        {
          tipo: 'codigo',
          linguagem: 'python',
          codigo: '# settings.py (trecho)\nDEBUG = True\n\nALLOWED_HOSTS = []  # vazio = só localhost em modo DEBUG\n\nINSTALLED_APPS = [\n    "django.contrib.admin",\n    "django.contrib.auth",\n    # ...\n]',
        },
        {
          tipo: 'texto',
          texto:
            'DEBUG = True é ótimo pra desenvolver (mostra o erro completo na tela), mas é um risco de segurança grave se ficar ligado em produção — isso expõe detalhes internos do sistema pra qualquer visitante.',
        },
      ],
      exercicios: [
        {
          id: 'u4-l3-e1',
          tipo: 'multipla_escolha',
          enunciado: 'Por que deixar DEBUG = True em produção é perigoso?',
          opcoes: [
            { id: 'a', texto: 'Porque deixa o site mais lento' },
            { id: 'b', texto: 'Porque expõe detalhes internos e informações sensíveis do sistema em caso de erro' },
            { id: 'c', texto: 'Porque impede o banco de dados de funcionar' },
            { id: 'd', texto: 'Não tem problema nenhum, pode deixar sempre True' },
          ],
          correta: 'b',
          explicacao: 'Com DEBUG=True, qualquer erro mostra uma página detalhada com código-fonte, variáveis e configurações — um vazamento de informação grave em produção.',
        },
        {
          id: 'u4-l3-e2',
          tipo: 'completar_lacuna',
          enunciado: 'Complete o nome da configuração que lista quais apps estão ativos no projeto:',
          textoAntes: '',
          respostaCorreta: 'INSTALLED_APPS',
          dica: 'Duas palavras em inglês maiúsculas, separadas por underscore.',
          textoDepois: ' = [...]',
          explicacao: 'INSTALLED_APPS é a lista de todos os apps (do Django e os seus) que estão ativos no projeto.',
        },
      ],
    },
    {
      id: 'u4-l4',
      titulo: 'manage.py e comandos úteis',
      conteudo: [
        {
          tipo: 'texto',
          texto:
            'manage.py é o canivete suíço de um projeto Django — é através dele que você roda o servidor, cria apps, aplica migrações no banco e cria o primeiro usuário administrador.',
        },
        {
          tipo: 'codigo',
          linguagem: 'texto',
          codigo: 'python manage.py runserver        # sobe o servidor local\npython manage.py startapp nome     # cria um novo app\npython manage.py makemigrations    # gera as migrações a partir dos models\npython manage.py migrate           # aplica as migrações no banco\npython manage.py createsuperuser   # cria um usuário admin',
        },
      ],
      exercicios: [
        {
          id: 'u4-l4-e1',
          tipo: 'multipla_escolha',
          enunciado: 'Qual comando cria o primeiro usuário administrador do projeto?',
          opcoes: [
            { id: 'a', texto: 'python manage.py migrate' },
            { id: 'b', texto: 'python manage.py createsuperuser' },
            { id: 'c', texto: 'python manage.py runserver' },
            { id: 'd', texto: 'python manage.py startapp' },
          ],
          correta: 'b',
          explicacao: '"createsuperuser" é o comando que cria um usuário com acesso total, inclusive ao painel administrativo do Django.',
        },
        {
          id: 'u4-l4-e2',
          tipo: 'completar_lacuna',
          enunciado: 'Complete o comando que aplica as migrações pendentes no banco de dados:',
          textoAntes: 'python manage.py ',
          respostaCorreta: 'migrate',
          dica: 'É o comando que "migra" as mudanças dos models pro banco de verdade.',
          textoDepois: '',
          explicacao: '"migrate" aplica no banco de dados as migrações já geradas (criadas antes por "makemigrations").',
        },
      ],
    },
  ],
};
