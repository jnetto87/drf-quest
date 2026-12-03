// Unidade 5: Estrutura interna do Django

export const unidade5 = {
  id: 'u5',
  numero: 5,
  titulo: 'Estrutura interna do Django',
  descricao: 'Os arquivos que formam a espinha dorsal de qualquer projeto: settings, urls, views, models e apps.',
  licoes: [
    {
      id: 'u5-l1',
      titulo: 'settings.py em detalhe',
      conteudo: [
        {
          tipo: 'texto',
          texto:
            'Já vimos DEBUG, ALLOWED_HOSTS e INSTALLED_APPS na Unidade 4. O settings.py também concentra outras configurações centrais: DATABASES (como conectar ao banco), MIDDLEWARE (lista de camadas que processam toda requisição) e LANGUAGE_CODE/TIME_ZONE (idioma e fuso horário padrão).',
        },
        {
          tipo: 'codigo',
          linguagem: 'python',
          codigo: 'DATABASES = {\n    "default": {\n        "ENGINE": "django.db.backends.sqlite3",\n        "NAME": BASE_DIR / "db.sqlite3",\n    }\n}\n\nLANGUAGE_CODE = "pt-br"\nTIME_ZONE = "America/Manaus"',
        },
      ],
      exercicios: [
        {
          id: 'u5-l1-e1',
          tipo: 'multipla_escolha',
          enunciado: 'Qual configuração do settings.py define como o Django se conecta ao banco de dados?',
          opcoes: [
            { id: 'a', texto: 'INSTALLED_APPS' },
            { id: 'b', texto: 'DATABASES' },
            { id: 'c', texto: 'MIDDLEWARE' },
            { id: 'd', texto: 'ALLOWED_HOSTS' },
          ],
          correta: 'b',
          explicacao: 'DATABASES define o motor (engine), nome, host e credenciais de conexão com o banco de dados do projeto.',
        },
        {
          id: 'u5-l1-e2',
          tipo: 'verdadeiro_falso',
          enunciado: 'TIME_ZONE define o fuso horário padrão usado pelo Django ao salvar e exibir datas.',
          correta: true,
          explicacao: 'TIME_ZONE configura o fuso horário de referência do projeto — importante pra datas ficarem consistentes.',
        },
      ],
    },
    {
      id: 'u5-l2',
      titulo: 'urls.py: o mapa de rotas',
      conteudo: [
        {
          tipo: 'texto',
          texto:
            'urls.py é onde cada URL do projeto é associada a uma view específica. Pense nele como um mapa: "quando alguém acessar esse caminho, chame essa função/classe".',
        },
        {
          tipo: 'codigo',
          linguagem: 'python',
          codigo: 'from django.urls import path\nfrom . import views\n\nurlpatterns = [\n    path("produtos/", views.lista_produtos),\n    path("produtos/<int:id>/", views.detalhe_produto),\n]',
        },
        {
          tipo: 'texto',
          texto:
            'O "<int:id>" é um parâmetro dinâmico — captura um número da URL e entrega ele como argumento pra view, permitindo acessar /produtos/5/, /produtos/12/, etc., todos com a mesma função.',
        },
      ],
      exercicios: [
        {
          id: 'u5-l2-e1',
          tipo: 'multipla_escolha',
          enunciado: 'Qual é a função do urls.py num projeto Django?',
          opcoes: [
            { id: 'a', texto: 'Guardar os dados do banco' },
            { id: 'b', texto: 'Conectar cada URL a uma view responsável por tratá-la' },
            { id: 'c', texto: 'Definir o layout visual das páginas' },
            { id: 'd', texto: 'Armazenar as senhas dos usuários' },
          ],
          correta: 'b',
          explicacao: 'urls.py mapeia caminhos (URLs) para as views que devem processá-los — é o roteador do projeto.',
        },
        {
          id: 'u5-l2-e2',
          tipo: 'completar_lacuna',
          enunciado: 'Complete o nome da função usada pra declarar uma rota em urls.py:',
          textoAntes: 'urlpatterns = [\n    ',
          respostaCorreta: 'path',
          dica: 'É a função que "define um caminho" — mesma palavra em inglês.',
          textoDepois: '("produtos/", views.lista_produtos),\n]',
          explicacao: '"path()" é a função usada pra declarar cada rota, associando uma URL a uma view.',
        },
      ],
    },
    {
      id: 'u5-l3',
      titulo: 'views.py: onde a lógica acontece',
      conteudo: [
        {
          tipo: 'texto',
          texto:
            'Uma view é uma função (ou classe) Python que recebe uma requisição e devolve uma resposta. É aqui que a lógica de negócio roda: consultar o banco, validar dados, decidir o que devolver.',
        },
        {
          tipo: 'codigo',
          linguagem: 'python',
          codigo: 'from django.http import JsonResponse\n\ndef lista_produtos(request):\n    dados = [{"id": 1, "nome": "Camiseta"}]\n    return JsonResponse(dados, safe=False)',
        },
      ],
      exercicios: [
        {
          id: 'u5-l3-e1',
          tipo: 'verdadeiro_falso',
          enunciado: 'Toda view Django precisa obrigatoriamente devolver uma resposta.',
          correta: true,
          explicacao: 'Se uma view não devolver nenhuma resposta, o Django lança um erro — toda requisição precisa de uma resposta correspondente.',
        },
        {
          id: 'u5-l3-e2',
          tipo: 'multipla_escolha',
          enunciado: 'O que uma view recebe como primeiro argumento, por convenção?',
          opcoes: [
            { id: 'a', texto: 'O objeto request, representando a requisição recebida' },
            { id: 'b', texto: 'O nome do banco de dados' },
            { id: 'c', texto: 'A URL completa como string' },
            { id: 'd', texto: 'O arquivo settings.py' },
          ],
          correta: 'a',
          explicacao: 'Por convenção, toda view recebe "request" como primeiro parâmetro — o objeto que representa a requisição HTTP recebida.',
        },
      ],
    },
    {
      id: 'u5-l4',
      titulo: 'models.py e apps.py',
      conteudo: [
        {
          tipo: 'texto',
          texto:
            'models.py define as entidades do seu sistema (ex: Produto, Cliente) como classes Python, que o Django traduz em tabelas no banco de dados. apps.py, por sua vez, é um arquivo de configuração pequeno que identifica o app dentro do projeto.',
        },
        {
          tipo: 'codigo',
          linguagem: 'python',
          codigo: '# models.py\nfrom django.db import models\n\nclass Produto(models.Model):\n    nome = models.CharField(max_length=100)\n    preco = models.DecimalField(max_digits=10, decimal_places=2)',
        },
        {
          tipo: 'texto',
          texto:
            'Veremos Models e o ORM do Django com profundidade mais pra frente — aqui a ideia é só reconhecer onde esse arquivo mora e o papel dele na estrutura.',
        },
      ],
      exercicios: [
        {
          id: 'u5-l4-e1',
          tipo: 'multipla_escolha',
          enunciado: 'O que normalmente é definido dentro de models.py?',
          opcoes: [
            { id: 'a', texto: 'As rotas da API' },
            { id: 'b', texto: 'As entidades do sistema (como Produto, Cliente), que viram tabelas no banco' },
            { id: 'c', texto: 'O layout visual das telas' },
            { id: 'd', texto: 'As variáveis de ambiente' },
          ],
          correta: 'b',
          explicacao: 'models.py concentra as classes que representam as entidades do domínio, traduzidas pelo Django em tabelas do banco.',
        },
        {
          id: 'u5-l4-e2',
          tipo: 'verdadeiro_falso',
          enunciado: 'apps.py é o arquivo responsável por guardar os dados reais salvos no banco.',
          correta: false,
          explicacao: 'apps.py só identifica/configura o app dentro do projeto — quem guarda os dados é o banco, através dos models.',
        },
      ],
    },
  ],
};
