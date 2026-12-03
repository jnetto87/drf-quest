// Unidade 8: Primeira API

export const unidade8 = {
  id: 'u8',
  numero: 8,
  titulo: 'Primeira API',
  descricao: 'Juntando tudo que vimos até aqui pra criar, expor e testar um endpoint de verdade.',
  licoes: [
    {
      id: 'u8-l1',
      titulo: 'Criando a view',
      conteudo: [
        {
          tipo: 'texto',
          texto:
            'Vamos montar, passo a passo, uma API simples de lista de tarefas. Primeiro, a view que lista as tarefas — por enquanto, com dados fixos em uma lista Python (sem banco de dados ainda, isso vem na Seção 4).',
        },
        {
          tipo: 'codigo',
          linguagem: 'python',
          codigo: '# views.py\nfrom rest_framework.views import APIView\nfrom rest_framework.response import Response\n\nTAREFAS = [\n    {"id": 1, "titulo": "Estudar DRF", "feita": False},\n    {"id": 2, "titulo": "Fazer compras", "feita": True},\n]\n\nclass ListaTarefas(APIView):\n    def get(self, request):\n        return Response(TAREFAS)',
        },
      ],
      exercicios: [
        {
          id: 'u8-l1-e1',
          tipo: 'multipla_escolha',
          enunciado: 'No exemplo da lista de tarefas, por que ainda não usamos um banco de dados?',
          opcoes: [
            { id: 'a', texto: 'Porque o DRF não suporta banco de dados' },
            { id: 'b', texto: 'Porque o foco aqui é entender o fluxo da API; bancos e Models/ORM são aprofundados mais pra frente' },
            { id: 'c', texto: 'Porque listas Python são mais rápidas que qualquer banco' },
            { id: 'd', texto: 'Porque Response não aceita dados vindos de um banco' },
          ],
          correta: 'b',
          explicacao: 'A ideia é isolar o aprendizado: primeiro entender como uma API funciona, depois (Seção 4) aprofundar em bancos e ORM.',
        },
        {
          id: 'u8-l1-e2',
          tipo: 'completar_lacuna',
          enunciado: 'Complete o método da APIView que trata requisições GET:',
          textoAntes: 'class ListaTarefas(APIView):\n    def ',
          respostaCorreta: 'get',
          dica: 'O mesmo nome do método HTTP, em minúsculas.',
          textoDepois: '(self, request):\n        return Response(TAREFAS)',
          explicacao: 'O método get() dentro da classe é chamado automaticamente pelo DRF quando chega uma requisição GET.',
        },
      ],
    },
    {
      id: 'u8-l2',
      titulo: 'Configurando as URLs',
      conteudo: [
        {
          tipo: 'texto',
          texto:
            'Com a view pronta, falta conectá-la a uma URL. Como ListaTarefas é uma classe (não uma função), usamos o método .as_view() dela no urls.py — é isso que transforma a classe numa função que o Django sabe chamar.',
        },
        {
          tipo: 'codigo',
          linguagem: 'python',
          codigo: '# urls.py\nfrom django.urls import path\nfrom .views import ListaTarefas\n\nurlpatterns = [\n    path("tarefas/", ListaTarefas.as_view()),\n]',
        },
      ],
      exercicios: [
        {
          id: 'u8-l2-e1',
          tipo: 'multipla_escolha',
          enunciado: 'Por que precisamos chamar ".as_view()" ao conectar uma APIView numa URL?',
          opcoes: [
            { id: 'a', texto: 'Porque é só um enfeite visual, não muda nada' },
            { id: 'b', texto: 'Porque urls.py espera uma função, e .as_view() transforma a classe numa função compatível' },
            { id: 'c', texto: 'Porque .as_view() cria o banco de dados' },
            { id: 'd', texto: 'Porque sem isso a URL não é reconhecida como texto' },
          ],
          correta: 'b',
          explicacao: '.as_view() é o método que "traduz" a classe baseada em view pra algo que o roteador de URLs do Django sabe chamar.',
        },
        {
          id: 'u8-l2-e2',
          tipo: 'verdadeiro_falso',
          enunciado: 'É possível conectar uma APIView direto no urls.py sem chamar .as_view().',
          correta: false,
          explicacao: '.as_view() é obrigatório pra views baseadas em classe — sem ele, o Django não sabe como "executar" a classe como uma view.',
        },
      ],
    },
    {
      id: 'u8-l3',
      titulo: 'Retornando JSON corretamente',
      conteudo: [
        {
          tipo: 'texto',
          texto:
            'Pra completar a API, falta adicionar criação de tarefas (POST). Repare como a mesma classe pode tratar GET e POST, cada um no seu método, e como devolvemos status diferentes conforme o resultado.',
        },
        {
          tipo: 'codigo',
          linguagem: 'python',
          codigo: 'from rest_framework import status\n\nclass ListaTarefas(APIView):\n    def get(self, request):\n        return Response(TAREFAS)\n\n    def post(self, request):\n        nova = {\n            "id": len(TAREFAS) + 1,\n            "titulo": request.data.get("titulo"),\n            "feita": False,\n        }\n        TAREFAS.append(nova)\n        return Response(nova, status=status.HTTP_201_CREATED)',
        },
      ],
      exercicios: [
        {
          id: 'u8-l3-e1',
          tipo: 'multipla_escolha',
          enunciado: 'Ao criar uma nova tarefa com sucesso, qual status a view deve devolver?',
          opcoes: [
            { id: 'a', texto: 'status.HTTP_200_OK' },
            { id: 'b', texto: 'status.HTTP_201_CREATED' },
            { id: 'c', texto: 'status.HTTP_404_NOT_FOUND' },
            { id: 'd', texto: 'status.HTTP_204_NO_CONTENT' },
          ],
          correta: 'b',
          explicacao: '201 Created é o status correto quando um novo recurso é criado com sucesso — visto lá na Unidade 1, agora aplicado na prática.',
        },
        {
          id: 'u8-l3-e2',
          tipo: 'verdadeiro_falso',
          enunciado: 'A mesma classe APIView pode ter métodos diferentes pra GET e POST, cada um com sua própria lógica.',
          correta: true,
          explicacao: 'Exatamente — get() e post() coexistem na mesma classe, cada um tratando seu método HTTP correspondente.',
        },
      ],
    },
    {
      id: 'u8-l4',
      titulo: 'Testando o endpoint',
      conteudo: [
        {
          tipo: 'texto',
          texto:
            'Com o servidor rodando (python manage.py runserver), você pode testar o endpoint de duas formas: abrindo a URL no navegador (vai usar a Browsable API) ou usando uma ferramenta como o Insomnia/Postman pra montar requisições manualmente.',
        },
        {
          tipo: 'codigo',
          linguagem: 'texto',
          codigo: '# testando pelo navegador\nhttp://127.0.0.1:8000/tarefas/\n\n# testando um POST (ex: via Insomnia/Postman)\nPOST http://127.0.0.1:8000/tarefas/\nContent-Type: application/json\n\n{\n  "titulo": "Estudar Serializers"\n}',
        },
        {
          tipo: 'texto',
          texto:
            'Esse é o ciclo completo que você vai repetir em praticamente toda API que construir: criar a view, registrar a URL, testar manualmente. Com a prática, cada etapa fica automática.',
        },
      ],
      exercicios: [
        {
          id: 'u8-l4-e1',
          tipo: 'multipla_escolha',
          enunciado: 'Testando um endpoint diretamente no navegador, qual interface do DRF é usada automaticamente?',
          opcoes: [
            { id: 'a', texto: 'Admin do Django' },
            { id: 'b', texto: 'Browsable API' },
            { id: 'c', texto: 'Painel do Supabase' },
            { id: 'd', texto: 'Terminal interativo do Python' },
          ],
          correta: 'b',
          explicacao: 'A Browsable API entra em ação automaticamente quando um navegador acessa o endpoint — vista na Unidade 7.',
        },
        {
          id: 'u8-l4-e2',
          tipo: 'verdadeiro_falso',
          enunciado: 'Pra testar um POST com corpo JSON, é obrigatório usar o navegador comum (sem outra ferramenta).',
          correta: false,
          explicacao: 'Ferramentas como Insomnia e Postman são as mais usadas pra montar requisições com corpo JSON de forma controlada, embora a Browsable API também permita isso.',
        },
      ],
    },
  ],
};
