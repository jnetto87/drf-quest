// Unidade 9: Deploy

export const unidade9 = {
  id: 'u19',
  numero: 9,
  titulo: 'Deploy',
  descricao: 'Da sua máquina pro mundo: DEBUG desligado, segredos fora do código, Gunicorn, CORS e arquivos estáticos.',
  licoes: [
    {
      id: 'u19-l1',
      titulo: 'DEBUG=False e ALLOWED_HOSTS',
      conteudo: [
        {
          tipo: 'texto',
          texto:
            'O servidor de desenvolvimento perdoa tudo; produção não. A primeira regra do deploy é DEBUG=False: com DEBUG ligado, um erro mostra a página amarela com código, variáveis e até pedaços das configurações pra qualquer visitante.',
        },
        {
          tipo: 'codigo',
          linguagem: 'python',
          codigo: '# settings.py\nDEBUG = False\n\nALLOWED_HOSTS = [\n    "api.minha-loja.com.br",\n]',
        },
        {
          tipo: 'texto',
          texto:
            'ALLOWED_HOSTS é a lista de domínios que podem servir sua API. Domínio fora da lista recebe erro 400 — é uma trava contra requisições forjadas com Host falso. Em produção, nada de "*" liberando geral.',
        },
      ],
      exercicios: [
        {
          id: 'u19-l1-e1',
          tipo: 'multipla_escolha',
          enunciado: 'Por que DEBUG=True em produção é perigoso?',
          opcoes: [
            { id: 'a', texto: 'Deixa a API mais lenta por causa da cor amarela' },
            { id: 'b', texto: 'Erros expõem código e configurações pra qualquer visitante' },
            { id: 'c', texto: 'O Django cobra licença com DEBUG ligado' },
            { id: 'd', texto: 'Impede o uso de JSON nas respostas' },
          ],
          correta: 'b',
          explicacao: 'A página de erro do DEBUG é um raio-x do seu projeto. Em produção, erro vira página genérica e detalhe vai pro log.',
        },
        {
          id: 'u19-l1-e2',
          tipo: 'completar_lacuna',
          enunciado: 'Complete a configuração que lista os domínios autorizados a servir a API:',
          textoAntes: '',
          respostaCorreta: 'ALLOWED_HOSTS',
          dica: 'Hosts permitidos, em inglês e maiúsculas.',
          textoDepois: ' = [\n    "api.minha-loja.com.br",\n]',
          explicacao: 'Sem o domínio nessa lista, o Django recusa a requisição com 400 — clássico erro de primeiro deploy.',
        },
      ],
    },
    {
      id: 'u19-l2',
      titulo: 'Segredos em variáveis de ambiente',
      conteudo: [
        {
          tipo: 'texto',
          texto:
            'SECRET_KEY, senha do banco e chaves de API nunca moram no código — código vai pro GitHub, e o que vai pro GitHub um dia vaza. O lugar dos segredos é variável de ambiente: o servidor injeta, o Django lê com os.environ.',
        },
        {
          tipo: 'codigo',
          linguagem: 'python',
          codigo: 'import os\n\nSECRET_KEY = os.environ["SECRET_KEY"]\n\nDEBUG = os.environ.get(\n    "DEBUG", "False"\n) == "True"',
        },
        {
          tipo: 'texto',
          texto:
            'Repare no truque do DEBUG: variável de ambiente é sempre texto, então comparamos com a string "True". E se a SECRET_KEY não existir no ambiente, o projeto nem sobe — falhar alto é melhor que subir inseguro.',
        },
      ],
      exercicios: [
        {
          id: 'u19-l2-e1',
          tipo: 'verdadeiro_falso',
          enunciado: 'Se o repositório é privado, pode deixar a SECRET_KEY escrita direto no settings.py.',
          correta: false,
          explicacao: 'Repositório privado vaza: ex-funcionário, token roubado, print descuidado. Segredo mora no ambiente, nunca no código.',
        },
        {
          id: 'u19-l2-e2',
          tipo: 'completar_lacuna',
          enunciado: 'Complete a leitura da SECRET_KEY a partir do ambiente:',
          textoAntes: 'import os\n\nSECRET_KEY = os.',
          respostaCorreta: 'environ',
          dica: 'O dicionário das variáveis de ambiente do Python.',
          textoDepois: '["SECRET_KEY"]',
          explicacao: 'os.environ é onde o servidor entrega os segredos em tempo de execução, fora do código-fonte.',
        },
      ],
    },
    {
      id: 'u19-l3',
      titulo: 'Gunicorn, CORS e collectstatic',
      conteudo: [
        {
          tipo: 'texto',
          texto:
            'Quem roda sua API em produção não é o runserver: é um servidor de aplicação como o Gunicorn, que aguenta várias requisições ao mesmo tempo. Na frente dele costuma ir um Nginx ou a plataforma de hospedagem cuidando de HTTPS.',
        },
        {
          tipo: 'codigo',
          linguagem: 'python',
          codigo: '# comando no servidor\ngunicorn config.wsgi:application \\\n    --bind 0.0.0.0:8000\n\n# antes de subir:\npython manage.py collectstatic',
        },
        {
          tipo: 'texto',
          texto:
            'Dois clássicos do primeiro deploy: o collectstatic junta CSS/JS do admin numa pasta só pra ser servida em produção; e o CORS — se o frontend mora em outro domínio, o navegador bloqueia as chamadas até você liberar a origem certa com django-cors-headers. Liberar "*" pra todo mundo resolve rápido e cria problema devagar.',
        },
      ],
      exercicios: [
        {
          id: 'u19-l3-e1',
          tipo: 'multipla_escolha',
          enunciado: 'Qual é o papel do Gunicorn no deploy?',
          opcoes: [
            { id: 'a', texto: 'É o banco de dados de produção' },
            { id: 'b', texto: 'É o servidor de aplicação que roda o Django em produção' },
            { id: 'c', texto: 'É um framework de frontend' },
            { id: 'd', texto: 'É o substituto do Git no servidor' },
          ],
          correta: 'b',
          explicacao: 'O runserver é só pra desenvolver. Em produção, Gunicorn (ou similar) recebe as requisições e entrega pro Django.',
        },
        {
          id: 'u19-l3-e2',
          tipo: 'completar_lacuna',
          enunciado: 'Complete o comando que junta os arquivos estáticos pra produção:',
          textoAntes: 'python manage.py ',
          respostaCorreta: 'collectstatic',
          dica: 'Coletar estáticos, em inglês, tudo junto.',
          textoDepois: '',
          explicacao: 'Sem collectstatic, o admin sobe sem CSS em produção — outro clássico do primeiro deploy.',
        },
      ],
    },
  ],
};
