const token = localStorage.getItem("newworld_token");

const nomeCampanha =
    document.getElementById("nome-campanha");

const descricaoCampanha =
    document.getElementById("descricao-campanha");

const botaoSair =
    document.getElementById("botao-sair");

const secaoConvite =
    document.getElementById("secao-convite");

const codigoConvite =
    document.getElementById("codigo-convite");

const botaoCopiarCodigoConvite =
    document.getElementById("copiar-codigo-convite");

const quantidadeParticipantes =
    document.getElementById("quantidade-participantes");

const listaParticipantes =
    document.getElementById("lista-participantes");

const parametros = new URLSearchParams(window.location.search);

const idCampanha = parametros.get("id");

if (!token) {
    window.location.href = "login.html";
} else if (!idCampanha) {
    window.location.href = "dashboard.html";
} else {
    carregarCampanha();
    carregarParticipantes();
}

async function carregarCampanha() {
    try {
        const resposta = await fetch(
            `http://localhost:3000/api/campanhas/${idCampanha}`,
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        const dados = await resposta.json();

        if (!resposta.ok) {
            alert(
                dados.erro ||
                "Não foi possível acessar esta campanha."
            );

            window.location.href = "dashboard.html";
            return;
        }

        nomeCampanha.textContent = dados.campanha.nome;

        descricaoCampanha.textContent =
            dados.campanha.descricao ||
            "Sem descrição.";

        document.title =
            `${dados.campanha.nome} — New World`;

        if (dados.campanha.papel === "MESTRE") {
            secaoConvite.hidden = false;

            codigoConvite.textContent =
                dados.campanha.codigo_convite;
        }

    } catch (erro) {
        console.error("Erro ao carregar campanha:", erro);

        alert("Não foi possível conectar ao servidor.");

        window.location.href = "dashboard.html";
    }
}

async function carregarParticipantes() {
    try {
        const resposta = await fetch(
            `http://localhost:3000/api/campanhas/${idCampanha}/participantes`,
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        const dados = await resposta.json();

        if (!resposta.ok) {
            throw new Error(
                dados.erro ||
                "Não foi possível carregar os participantes."
            );
        }

        exibirParticipantes(dados.participantes);

    } catch (erro) {
        console.error(
            "Erro ao carregar participantes:",
            erro
        );

        quantidadeParticipantes.textContent = "0";

        listaParticipantes.innerHTML = `
            <p class="mensagem-vazia">
                Não foi possível carregar os participantes.
            </p>
        `;
    }
}

function exibirParticipantes(participantes) {
    quantidadeParticipantes.textContent = participantes.length;

    listaParticipantes.innerHTML = "";

    participantes.forEach((participante) => {
        const elementoParticipante =
            document.createElement("div");

        elementoParticipante.classList.add("item-participante");

        const papel =
            participante.papel === "MESTRE"
                ? "MESTRE"
                : "JOGADOR";

        elementoParticipante.innerHTML = `
            <div class="informacoes-participante">

                <span class="nome-participante"></span>

                <span class="papel-participante"></span>

            </div>
        `;

        elementoParticipante
            .querySelector(".nome-participante")
            .textContent = participante.nome_usuario;

        elementoParticipante
            .querySelector(".papel-participante")
            .textContent = papel;

        listaParticipantes.appendChild(elementoParticipante);
    });
}

botaoCopiarCodigoConvite.addEventListener("click", async () => {
    try {
        await navigator.clipboard.writeText(
            codigoConvite.textContent
        );

        botaoCopiarCodigoConvite.textContent = "COPIADO!";

        setTimeout(() => {
            botaoCopiarCodigoConvite.textContent = "COPIAR";
        }, 2000);

    } catch (erro) {
        console.error(
            "Erro ao copiar código de convite:",
            erro
        );

        alert("Não foi possível copiar o código.");
    }
});

botaoSair.addEventListener("click", (evento) => {
    evento.preventDefault();

    localStorage.removeItem("newworld_token");

    window.location.href = "login.html";
});
