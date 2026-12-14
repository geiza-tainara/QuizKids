// ========================================
// QUIZKIDS - SISTEMA PRINCIPAL
// ========================================

const db = window.db;

// ========================================
// ELEMENTOS DAS TELAS
// ========================================

const telaJogo = document.getElementById("telaJogo");
const telaCadastro = document.getElementById("telaCadastro");

const btnJogar = document.getElementById("btnJogar");
const btnCadastrar = document.getElementById("btnCadastrar");

const formAtividade = document.getElementById("formAtividade");
const listaAtividades = document.getElementById("listaAtividades");

const mensagemCadastro = document.getElementById("mensagemCadastro");
const btnSalvarAtividade = document.getElementById("btnSalvarAtividade");

const pontuacaoElemento = document.getElementById("pontuacao");
const numeroQuestaoElemento = document.getElementById("numeroQuestao");

const pilarAtual = document.getElementById("pilarAtual");
const perguntaElemento = document.getElementById("pergunta");
const opcoesElemento = document.getElementById("opcoes");
const feedbackElemento = document.getElementById("feedback");
const btnAcaoJogo = document.getElementById("btnAcaoJogo");

const cartoesPilares = document.querySelectorAll(".card-pilar");

// ========================================
// VARIÁVEIS DO JOGO
// ========================================

let perguntasJogo = [];
let indicePergunta = 0;
let pontos = 0;
let respostaRespondida = false;
let jogoIniciado = false;
let jogoFinalizado = false;

let pilarSelecionado = "todos";

// ========================================
// NOMES DOS PILARES
// ========================================

function nomePilar(pilar) {
    const nomes = {
        decomposicao: "🧩 Decomposição",
        reconhecimento_padroes: "🔍 Reconhecimento de padrões",
        abstracao: "💡 Abstração",
        algoritmos: "⚙️ Algoritmos",
        todos: "🎲 Todos os pilares"
    };

    return nomes[pilar] || "Pensamento Computacional";
}
// ========================================
// ALTERNAR ENTRE AS TELAS
// ========================================

function mostrarTela(tela) {

    if (tela === "jogo") {

        telaJogo.classList.remove("escondida");
        telaCadastro.classList.add("escondida");

        btnJogar.classList.add("ativo");
        btnCadastrar.classList.remove("ativo");

    } else {

        telaJogo.classList.add("escondida");
        telaCadastro.classList.remove("escondida");

        btnJogar.classList.remove("ativo");
        btnCadastrar.classList.add("ativo");

        carregarAtividades();
    }
}

btnJogar.addEventListener("click", () => {
    mostrarTela("jogo");
});

btnCadastrar.addEventListener("click", () => {
    mostrarTela("cadastro");
});

// ========================================
// SELEÇÃO DOS CARTÕES DE PILARES
// ========================================

cartoesPilares.forEach(cartao => {

    cartao.addEventListener("click", () => {

        pilarSelecionado = cartao.dataset.pilar;

        cartoesPilares.forEach(item => {
            item.classList.remove("ativo");
            item.setAttribute("aria-pressed", "false");
        });

        cartao.classList.add("ativo");
        cartao.setAttribute("aria-pressed", "true");

        pilarAtual.textContent = nomePilar(pilarSelecionado);

        // Preparar o jogo para o pilar escolhido
        jogoIniciado = false;
        jogoFinalizado = false;
        respostaRespondida = false;

        indicePergunta = 0;
        pontos = 0;

        pontuacaoElemento.textContent = "0";
        numeroQuestaoElemento.textContent = "0/0";

        perguntaElemento.textContent =
            "Sua aventura está prestes a começar!";

        opcoesElemento.innerHTML = `
            <p class="mensagem-inicial">
                Clique no botão abaixo para começar sua aventura!
            </p>
        `;

        feedbackElemento.textContent = "";
        feedbackElemento.className = "feedback";

        btnAcaoJogo.textContent = "🚀 Começar a jogar!";
    });

});

// ========================================
// LIMPAR FORMULÁRIO
// ========================================

function limparFormulario() {

    formAtividade.reset();

    document.getElementById("atividadeId").value = "";

    btnSalvarAtividade.textContent = "💾 Salvar atividade";
}

// ========================================
// CADASTRAR OU ATUALIZAR ATIVIDADE
// ========================================

formAtividade.addEventListener("submit", async (event) => {

    event.preventDefault();

    if (!db) {
        mensagemCadastro.textContent =
            "Erro: conexão com o Supabase não encontrada.";
        return;
    }

    const id = document.getElementById("atividadeId").value;

    const atividade = {
        title: document.getElementById("titulo").value.trim(),
        pillar: document.getElementById("pilar").value,
        question: document.getElementById("perguntaCadastro").value.trim(),
        option_a: document.getElementById("opcaoA").value.trim(),
        option_b: document.getElementById("opcaoB").value.trim(),
        option_c: document.getElementById("opcaoC").value.trim(),
        option_d: document.getElementById("opcaoD").value.trim(),
        correct_answer: document.getElementById("respostaCorreta").value,
        explanation: document.getElementById("explicacao").value.trim()
    };

    mensagemCadastro.textContent = "Salvando atividade...";

    let resultado;

    if (id) {

        resultado = await db
            .from("activities")
            .update(atividade)
            .eq("id", id);

    } else {

        resultado = await db
            .from("activities")
            .insert([atividade]);

    }

    if (resultado.error) {

        console.error(resultado.error);

        mensagemCadastro.textContent =
            "Não foi possível salvar a atividade.";

        return;
    }

    mensagemCadastro.textContent = id
        ? "Atividade atualizada com sucesso! 💜"
        : "Atividade cadastrada com sucesso! 🎉";

    limparFormulario();
    carregarAtividades();

});

// ========================================
// CARREGAR ATIVIDADES CADASTRADAS
// ========================================

async function carregarAtividades() {

    if (!db) return;

    const { data, error } = await db
        .from("activities")
        .select("*")
        .order("created_at", { ascending: false });

    if (error) {

        console.error("Erro ao carregar atividades:", error);

        listaAtividades.innerHTML =
            "<p>Não foi possível carregar as atividades.</p>";

        return;
    }

    listaAtividades.innerHTML = "";

    if (!data || data.length === 0) {

        listaAtividades.innerHTML =
            "<p>Nenhuma atividade cadastrada ainda.</p>";

        return;
    }

    data.forEach(atividade => {

        const card = document.createElement("div");
        card.className = "card-atividade";

        const titulo = document.createElement("h3");
        titulo.textContent = atividade.title;

        const pilar = document.createElement("p");
        pilar.textContent = nomePilar(atividade.pillar);

        const pergunta = document.createElement("p");
        pergunta.textContent = atividade.question;

        const botoes = document.createElement("div");
        botoes.className = "acoes-atividade";

        const btnEditar = document.createElement("button");
        btnEditar.type = "button";
        btnEditar.textContent = "✏️ Editar";

        btnEditar.addEventListener("click", () => {
            editarAtividade(atividade);
        });

        const btnExcluir = document.createElement("button");
        btnExcluir.type = "button";
        btnExcluir.textContent = "🗑️ Excluir";

        btnExcluir.addEventListener("click", () => {
            excluirAtividade(atividade.id);
        });

        botoes.appendChild(btnEditar);
        botoes.appendChild(btnExcluir);

        card.appendChild(titulo);
        card.appendChild(pilar);
        card.appendChild(pergunta);
        card.appendChild(botoes);

        listaAtividades.appendChild(card);

    });

}

// ========================================
// EDITAR ATIVIDADE
// ========================================

function editarAtividade(atividade) {

    document.getElementById("atividadeId").value = atividade.id;

    document.getElementById("titulo").value = atividade.title;
    document.getElementById("pilar").value = atividade.pillar;
    document.getElementById("perguntaCadastro").value = atividade.question;

    document.getElementById("opcaoA").value = atividade.option_a;
    document.getElementById("opcaoB").value = atividade.option_b;
    document.getElementById("opcaoC").value = atividade.option_c;
    document.getElementById("opcaoD").value = atividade.option_d;

    document.getElementById("respostaCorreta").value =
        atividade.correct_answer;

    document.getElementById("explicacao").value = atividade.explanation;

    btnSalvarAtividade.textContent = "💾 Atualizar atividade";

    mensagemCadastro.textContent =
        "Editando atividade. Faça as alterações e salve.";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}

// ========================================
// EXCLUIR ATIVIDADE
// ========================================

async function excluirAtividade(id) {

    const confirmar = confirm(
        "Tem certeza de que deseja excluir esta atividade?"
    );

    if (!confirmar) return;

    const { error } = await db
        .from("activities")
        .delete()
        .eq("id", id);

    if (error) {

        console.error("Erro ao excluir:", error);

        mensagemCadastro.textContent =
            "Não foi possível excluir a atividade.";

        return;
    }

    mensagemCadastro.textContent =
        "Atividade excluída com sucesso!";

    carregarAtividades();

}

// ========================================
// INICIAR JOGO
// ========================================

async function iniciarJogo() {

    if (!db) {

        feedbackElemento.textContent =
            "Não foi possível conectar ao banco de dados.";

        feedbackElemento.className = "feedback erro";

        return;
    }

    btnAcaoJogo.disabled = true;
    btnAcaoJogo.textContent = "Carregando...";

    const { data, error } = await db
        .from("activities")
        .select("*");

    btnAcaoJogo.disabled = false;

    if (error) {

        console.error("Erro ao buscar perguntas:", error);

        feedbackElemento.textContent =
            "Erro ao carregar as perguntas. Tente novamente.";

        feedbackElemento.className = "feedback erro";

        btnAcaoJogo.textContent = "Tentar novamente";

        return;
    }

    if (!data || data.length === 0) {

        feedbackElemento.textContent =
            "Ainda não existem atividades cadastradas. Peça ao professor para cadastrar algumas perguntas!";

        feedbackElemento.className = "feedback erro";

        btnAcaoJogo.textContent = "Tentar novamente";

        return;
    }

    if (pilarSelecionado === "todos") {

        perguntasJogo = [...data];

    } else {

        perguntasJogo = data.filter(
            atividade => atividade.pillar === pilarSelecionado
        );

    }

    if (perguntasJogo.length === 0) {

        feedbackElemento.textContent =
            "Ainda não existem atividades cadastradas para este pilar. Escolha outro ou tente novamente mais tarde.";

        feedbackElemento.className = "feedback erro";

        btnAcaoJogo.textContent = "Tentar novamente";

        return;
    }

    // Embaralhar perguntas
    perguntasJogo.sort(() => Math.random() - 0.5);

    indicePergunta = 0;
    pontos = 0;
    respostaRespondida = false;
    jogoIniciado = true;
    jogoFinalizado = false;

    pontuacaoElemento.textContent = pontos;

    btnAcaoJogo.textContent = "Responder";

    mostrarPergunta();

}

// ========================================
// MOSTRAR PERGUNTA
// ========================================

function mostrarPergunta() {

    if (indicePergunta >= perguntasJogo.length) {

        mostrarResultado();

        return;
    }

    const atividade = perguntasJogo[indicePergunta];

    respostaRespondida = false;

    pilarAtual.textContent = nomePilar(atividade.pillar);

    perguntaElemento.textContent = atividade.question;

    numeroQuestaoElemento.textContent =
        `${indicePergunta + 1}/${perguntasJogo.length}`;

    opcoesElemento.innerHTML = "";

    feedbackElemento.textContent = "";
    feedbackElemento.className = "feedback";

    const alternativas = [
        { letra: "A", texto: atividade.option_a },
        { letra: "B", texto: atividade.option_b },
        { letra: "C", texto: atividade.option_c },
        { letra: "D", texto: atividade.option_d }
    ];

    alternativas.forEach(alternativa => {

        const botao = document.createElement("button");

        botao.type = "button";
        botao.className = "opcao";

        botao.textContent =
            `${alternativa.letra}) ${alternativa.texto}`;

        botao.addEventListener("click", () => {
            verificarResposta(alternativa.letra, botao);
        });

        opcoesElemento.appendChild(botao);

    });

    btnAcaoJogo.textContent = "Responder";

}

// ========================================
// VERIFICAR RESPOSTA
// ========================================

function verificarResposta(resposta, botaoSelecionado) {

    if (respostaRespondida) return;

    respostaRespondida = true;

    const atividade = perguntasJogo[indicePergunta];

    const botoes = opcoesElemento.querySelectorAll("button");

    botoes.forEach(botao => {

        botao.disabled = true;

        const letra = botao.textContent.charAt(0);

        if (letra === atividade.correct_answer) {
            botao.classList.add("resposta-correta");
        }

    });

    if (resposta === atividade.correct_answer) {

        pontos += 10;

        pontuacaoElemento.textContent = pontos;

        feedbackElemento.textContent =
            `🎉 Muito bem! Você acertou! ${atividade.explanation}`;

        feedbackElemento.className = "feedback sucesso";

    } else {

        botaoSelecionado.classList.add("resposta-incorreta");

        feedbackElemento.textContent =
            `Quase lá! A resposta correta era ${atividade.correct_answer}. ${atividade.explanation}`;

        feedbackElemento.className = "feedback erro";

    }

    btnAcaoJogo.textContent = "Próxima pergunta";

}

// ========================================
// MOSTRAR RESULTADO FINAL
// ========================================

function mostrarResultado() {

    jogoFinalizado = true;

    const totalQuestoes = perguntasJogo.length;
    const acertos = pontos / 10;

    const pontosPossiveis = totalQuestoes * 10;

    const percentual = pontosPossiveis > 0
        ? Math.round((pontos / pontosPossiveis) * 100)
        : 0;

    pilarAtual.textContent = "🏆 Aventura concluída!";

    perguntaElemento.textContent =
        `Você terminou o desafio e conseguiu ${pontos} pontos!`;

    numeroQuestaoElemento.textContent =
        `${totalQuestoes}/${totalQuestoes}`;

    opcoesElemento.innerHTML = "";

    feedbackElemento.className = "feedback sucesso";

    feedbackElemento.textContent =
        `🌟 Você acertou ${acertos} de ${totalQuestoes} questões. Seu aproveitamento foi de ${percentual}%.`;

    btnAcaoJogo.textContent = "🔄 Jogar novamente";

}

// ========================================
// BOTÃO DE AÇÃO DO JOGO
// ========================================

btnAcaoJogo.addEventListener("click", () => {

    if (!jogoIniciado || jogoFinalizado) {

        iniciarJogo();

        return;
    }

    if (!respostaRespondida) {

        feedbackElemento.textContent =
            "Escolha uma alternativa antes de continuar.";

        feedbackElemento.className = "feedback erro";

        return;
    }

    indicePergunta++;

    mostrarPergunta();

});

// ========================================
// INICIALIZAÇÃO
// ========================================

carregarAtividades();
