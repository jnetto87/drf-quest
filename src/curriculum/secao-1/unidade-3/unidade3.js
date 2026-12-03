// Unidade 3: Ambiente de desenvolvimento

export const unidade3 = {
  id: 'u3',
  numero: 3,
  titulo: 'Ambiente de desenvolvimento',
  descricao: 'Python, ambientes virtuais, gerenciamento de dependências e organização do projeto.',
  licoes: [
    {
      id: 'u3-l1',
      titulo: 'Python e versões',
      conteudo: [
        {
          tipo: 'texto',
          texto:
            'Django e DRF evoluem junto com o Python, e cada versão do framework exige uma faixa mínima de versão do Python. Rodar uma versão muito antiga pode te deixar sem recursos novos da linguagem, ou até impedir que uma lib instale.',
        },
        {
          tipo: 'codigo',
          linguagem: 'texto',
          codigo: '# verificar a versão instalada\npython --version\n# ou, em alguns sistemas:\npython3 --version',
        },
        {
          tipo: 'texto',
          texto:
            'Por isso, antes de começar um projeto novo, é um hábito profissional checar qual versão do Python está disponível e se ela é compatível com a versão do Django que você pretende usar.',
        },
      ],
      exercicios: [
        {
          id: 'u3-l1-e1',
          tipo: 'multipla_escolha',
          enunciado: 'Por que a versão do Python instalada importa ao começar um projeto Django?',
          opcoes: [
            { id: 'a', texto: 'Porque o Django só roda em Windows' },
            { id: 'b', texto: 'Porque versões diferentes do Python podem não ser compatíveis com a versão do Django/DRF usada' },
            { id: 'c', texto: 'Porque a versão do Python muda o formato do JSON' },
            { id: 'd', texto: 'Isso não importa, qualquer versão funciona igual' },
          ],
          correta: 'b',
          explicacao:
            'Cada versão do Django declara uma faixa de versões de Python suportadas — usar uma versão fora dessa faixa pode causar erros de instalação ou de execução.',
        },
        {
          id: 'u3-l1-e2',
          tipo: 'completar_lacuna',
          enunciado: 'Complete o comando pra verificar a versão do Python instalada:',
          textoAntes: 'python --',
          respostaCorreta: 'version',
          dica: 'É a mesma palavra em inglês que aparece em "versão".',
          textoDepois: '',
          explicacao: '"python --version" imprime a versão instalada no terminal.',
        },
      ],
    },
    {
      id: 'u3-l2',
      titulo: 'Ambientes virtuais',
      conteudo: [
        {
          tipo: 'texto',
          texto:
            'Um ambiente virtual (venv) é uma pasta isolada que guarda uma instalação própria do Python e das bibliotecas de um projeto específico. Sem isso, instalar uma biblioteca afeta o sistema inteiro — e projetos diferentes podem precisar de versões diferentes da mesma lib.',
        },
        {
          tipo: 'codigo',
          linguagem: 'texto',
          codigo: '# criar o ambiente virtual\npython -m venv venv\n\n# ativar (Linux/Mac/Termux)\nsource venv/bin/activate\n\n# ativar (Windows)\nvenv\\Scripts\\activate',
        },
        {
          tipo: 'texto',
          texto:
            'Com o ambiente ativado, tudo que você instalar com pip fica isolado só naquele projeto, sem interferir em outros projetos no mesmo computador.',
        },
      ],
      exercicios: [
        {
          id: 'u3-l2-e1',
          tipo: 'multipla_escolha',
          enunciado: 'Qual é a principal vantagem de usar um ambiente virtual?',
          opcoes: [
            { id: 'a', texto: 'Deixa o código mais rápido' },
            { id: 'b', texto: 'Isola as dependências de cada projeto, evitando conflito de versões' },
            { id: 'c', texto: 'Substitui a necessidade de instalar o Python' },
            { id: 'd', texto: 'Criptografa o código automaticamente' },
          ],
          correta: 'b',
          explicacao: 'Ambientes virtuais existem pra isolar as dependências — cada projeto tem suas próprias versões de bibliotecas, sem conflitar com outros.',
        },
        {
          id: 'u3-l2-e2',
          tipo: 'verdadeiro_falso',
          enunciado: 'Depois de criado, um ambiente virtual já fica ativado automaticamente sempre que você abre o terminal.',
          correta: false,
          explicacao: 'Você precisa ativar manualmente o ambiente (com "source venv/bin/activate" ou equivalente) toda vez que abrir um novo terminal.',
        },
      ],
    },
    {
      id: 'u3-l3',
      titulo: 'pip e dependências',
      conteudo: [
        {
          tipo: 'texto',
          texto:
            'pip é o gerenciador de pacotes do Python — é ele quem instala Django, DRF e qualquer outra biblioteca. Pra manter um projeto reproduzível, listamos as dependências usadas num arquivo chamado requirements.txt.',
        },
        {
          tipo: 'codigo',
          linguagem: 'texto',
          codigo: '# instalar uma biblioteca\npip install djangorestframework\n\n# gerar o arquivo de dependências\npip freeze > requirements.txt\n\n# instalar tudo que está no arquivo (ex: num outro computador)\npip install -r requirements.txt',
        },
      ],
      exercicios: [
        {
          id: 'u3-l3-e1',
          tipo: 'multipla_escolha',
          enunciado: 'Qual é a função do arquivo requirements.txt?',
          opcoes: [
            { id: 'a', texto: 'Guardar as senhas do banco de dados' },
            { id: 'b', texto: 'Listar as bibliotecas e versões que o projeto depende, pra recriar o ambiente em outro lugar' },
            { id: 'c', texto: 'Configurar as URLs do projeto' },
            { id: 'd', texto: 'Armazenar os dados do banco' },
          ],
          correta: 'b',
          explicacao: 'requirements.txt documenta exatamente quais bibliotecas (e versões) o projeto precisa, permitindo recriar o ambiente em qualquer máquina.',
        },
        {
          id: 'u3-l3-e2',
          tipo: 'completar_lacuna',
          enunciado: 'Complete o comando que instala tudo que está listado em requirements.txt:',
          textoAntes: 'pip install -r ',
          respostaCorreta: 'requirements.txt',
          dica: 'É o nome do próprio arquivo que lista as dependências.',
          textoDepois: '',
          explicacao: '"pip install -r requirements.txt" lê o arquivo e instala cada dependência listada nele.',
        },
      ],
    },
    {
      id: 'u3-l4',
      titulo: 'Organização do ambiente',
      conteudo: [
        {
          tipo: 'texto',
          texto:
            'Além do venv e do requirements.txt, um projeto bem organizado costuma ter um arquivo .gitignore, que diz ao Git quais pastas e arquivos NÃO devem ser versionados — como a própria pasta do ambiente virtual e arquivos de configuração sensíveis.',
        },
        {
          tipo: 'codigo',
          linguagem: 'texto',
          codigo: '# .gitignore (exemplo mínimo)\nvenv/\n__pycache__/\n*.pyc\n.env\ndb.sqlite3',
        },
        {
          tipo: 'texto',
          texto:
            'Isso evita subir pro repositório arquivos pesados, gerados automaticamente, ou que contêm segredos (como senhas em variáveis de ambiente).',
        },
      ],
      exercicios: [
        {
          id: 'u3-l4-e1',
          tipo: 'verdadeiro_falso',
          enunciado: 'É uma boa prática incluir a pasta do ambiente virtual (venv/) no repositório Git do projeto.',
          correta: false,
          explicacao: 'O ambiente virtual é gerado localmente a partir do requirements.txt — não deve ir pro repositório, por isso entra no .gitignore.',
        },
        {
          id: 'u3-l4-e2',
          tipo: 'multipla_escolha',
          enunciado: 'Qual arquivo diz ao Git quais pastas/arquivos ele deve ignorar ao versionar o projeto?',
          opcoes: [
            { id: 'a', texto: 'settings.py' },
            { id: 'b', texto: 'requirements.txt' },
            { id: 'c', texto: '.gitignore' },
            { id: 'd', texto: 'manage.py' },
          ],
          correta: 'c',
          explicacao: 'O .gitignore lista padrões de arquivos e pastas que o Git deve ignorar ao controlar versões do projeto.',
        },
      ],
    },
  ],
};
