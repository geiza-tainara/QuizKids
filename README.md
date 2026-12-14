
# QuizKids — Pensamento Computacional

## 1. Sobre o projeto

O QuizKids é uma aplicação web educacional desenvolvida para apoiar o ensino e a aprendizagem do Pensamento Computacional.

A aplicação apresenta atividades interativas organizadas de acordo com os quatro pilares do Pensamento Computacional:

- Decomposição: divisão de problemas complexos em partes menores.
- Reconhecimento de padrões: identificação de semelhanças e regularidades.
- Abstração: identificação dos elementos essenciais de um problema.
- Algoritmos: organização de instruções para solucionar problemas.

O sistema permite cadastrar atividades e utilizá-las em um jogo de perguntas e respostas.

## 2. Tecnologias utilizadas

- HTML5: estrutura da aplicação.
- CSS3: estilização e identidade visual.
- JavaScript: funcionalidades e interatividade.
- Supabase: serviço de backend e banco de dados PostgreSQL.
- Git e GitHub: versionamento e disponibilização do código-fonte.

## 3. Estrutura do projeto

```text
quizkids/
├── assets/
│   └── quizkids-banner.png
├── css/
│   └── style.css
├── database/
│   └── schema.sql
├── js/
│   ├── app.js
│   └── supabase.example.js
├── .gitignore
├── index.html
└── README.md
```

O arquivo `supabase.js` é criado localmente durante a configuração e não é disponibilizado no repositório.

## 4. Requisitos

- Navegador atualizado.
- Visual Studio Code ou outro editor de código.
- Extensão Live Server ou servidor local equivalente.
- Conta e projeto no Supabase.
- Conexão com a internet.

## 5. Instalação e configuração

### 5.1. Obter o código-fonte

Clone o repositório:

```bash
git clone https://github.com/geiza-tainara/QuizKids/blob/main/README.md
```

Entre na pasta do projeto:

```bash
cd QuizKids
```

### 5.2. Configurar o Supabase

1. Crie um projeto no Supabase.
2. Acesse as informações de conexão do projeto.
3. Localize o arquivo `js/supabase.example.js` e faça uma cópia dele.
4. Renomeie a cópia para `supabase.js`, mantendo os dois arquivos na pasta `js`. Não apague nem renomeie o arquivo original `supabase.example.js`.
5. Abra o arquivo `js/supabase.js` e preencha a URL do projeto e a chave pública (publishable/anon key) fornecidas pelo Supabase.
6. Utilize somente a chave pública do Supabase (publishable key ou anon key) na configuração do arquivo `supabase.js`. Nunca utilize a chave secreta `service_role`, pois ela concede permissões administrativas e não deve ser exposta no frontend.

### 5.3. Configurar o banco de dados

1. Acesse o SQL Editor do Supabase.
2. Abra o arquivo `database/schema.sql`.
3. Copie o conteúdo e execute o código SQL no projeto Supabase.

Esse procedimento cria a tabela necessária para armazenar as atividades e configura as políticas de acesso utilizadas pelo protótipo.

## 6. Execução

1. Abra a pasta do projeto no Visual Studio Code.
2. Verifique se o arquivo `js/supabase.js` está configurado.
3. Abra o arquivo `index.html`.
4. Execute a aplicação utilizando a extensão Live Server.
5. A aplicação será aberta no navegador.

É necessário estar conectado à internet para utilizar os serviços do Supabase.

## 7. Banco de dados

O projeto utiliza a tabela `activities`, responsável por armazenar:

- Identificação da atividade.
- Título.
- Pilar do Pensamento Computacional.
- Pergunta.
- Quatro alternativas.
- Resposta correta.
- Explicação.
- Data de criação.

A estrutura da tabela está documentada em `database/schema.sql`.

## 8. Segurança

A aplicação utiliza uma chave pública do Supabase para realizar a conexão pelo navegador. As políticas de segurança em nível de linha (RLS) permitem as operações utilizadas pelo protótipo.

A chave secreta `service_role` não deve ser utilizada no código do frontend nem publicada no GitHub.

As permissões públicas configuradas neste projeto destinam-se ao protótipo acadêmico e devem ser restringidas antes de uma utilização em produção.

## 9. Finalidade acadêmica

O QuizKids foi desenvolvido como projeto educacional, utilizando tecnologias de desenvolvimento web para apresentar conteúdos de Pensamento Computacional de maneira interativa.

