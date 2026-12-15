# QuizKids — Pensamento Computacional

## 1. Sobre o projeto

O QuizKids é uma aplicação web educacional desenvolvida para apoiar o ensino e a aprendizagem do Pensamento Computacional.

A aplicação apresenta atividades interativas organizadas de acordo com os quatro pilares do Pensamento Computacional:

- **Decomposição:** divisão de problemas complexos em partes menores.
- **Reconhecimento de padrões:** identificação de semelhanças e regularidades.
- **Abstração:** identificação dos elementos essenciais de um problema.
- **Algoritmos:** organização de instruções para solucionar problemas.

O sistema permite cadastrar atividades e utilizá-las em um jogo de perguntas e respostas.

## 2. Tecnologias utilizadas

- HTML5 — estrutura das páginas.
- CSS3 — estilização e identidade visual.
- JavaScript — funcionalidades e interatividade.
- Supabase — serviço de backend e banco de dados PostgreSQL.
- Git e GitHub — versionamento e disponibilização do código-fonte.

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
│   └── supabase.js
├── .gitignore
├── index.html
└── README.md
```

O arquivo `js/supabase.js` contém a configuração pública de conexão com o projeto Supabase utilizado pela aplicação e está incluído no repositório. Assim, não é necessário criar um projeto Supabase nem informar credenciais para executar o QuizKids.

## 4. Requisitos

Para executar o projeto, são necessários:

- Navegador atualizado.
- Visual Studio Code ou outro editor de código.
- Extensão Live Server ou servidor local equivalente.

## 5. Instalação

### 5.1. Obter o código-fonte

Clone o repositório:

```bash
git clone URL_DO_REPOSITORIO
```

Acesse a pasta do projeto:

```bash
cd QuizKids
```

Não é necessário configurar o Supabase: a aplicação já usa a configuração incluída em `js/supabase.js`.

### 5.2. Configurar um banco próprio (opcional)

Para usar uma instância própria do Supabase, execute `database/schema.sql` no SQL Editor dessa instância e atualize a URL e a chave pública em `js/supabase.js`.

## 6. Execução

1. Abra a pasta do projeto no Visual Studio Code.
2. Abra o arquivo `index.html`.
3. Execute a aplicação utilizando a extensão Live Server.
4. A aplicação será aberta no navegador.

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

## 8. Observações de segurança

A aplicação utiliza uma chave pública (publishable) do Supabase para se conectar pelo navegador. Essa configuração está compartilhada no repositório para permitir a execução do projeto sem configuração adicional; a chave pública não deve ser tratada como segredo. As políticas de segurança em nível de linha (RLS) permitem as operações utilizadas pelo protótipo.

A chave secreta `service_role` não deve ser utilizada no código do frontend nem publicada no GitHub. Não substitua a chave pública incluída por essa chave secreta.

As permissões públicas configuradas neste projeto destinam-se ao protótipo acadêmico e devem ser restringidas antes de uma utilização em produção.

## 9. Finalidade acadêmica

O QuizKids foi desenvolvido como projeto educacional, utilizando tecnologias de desenvolvimento web para apresentar conteúdos de Pensamento Computacional de maneira interativa.
