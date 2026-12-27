const token = localStorage.getItem("newworld_token");

const usuarioLogado = document.getElementById("usuario-logado");
const botaoSair = document.getElementById("botao-sair");
const gradeCampanhas = document.querySelector(".grade-cartoes");

const botaoAbrirCriacaoCampanha =
    document.getElementById("abrir-criacao-campanha");

const modalCriarCampanha =
    document.getElementById("modal-criar-campanha");

const botaoFecharCriacaoCampanha =
    document.getElementById("fechar-criacao-campanha");

const formularioCriarCampanha =
    document.getElementById("formulario-criar-campanha");

const campoNomeCampanha =
    document.getElementById("nome-campanha");

const campoDescricaoCampanha =
    document.getElementById("descricao-campanha");

const botaoAbrirEntradaCampanha =
    document.getElementById("abrir-entrada-campanha");

const modalEntrarCampanha =
    document.getElementById("modal-entrar-campanha");

const botaoFecharEntradaCampanha =
    document.getElementById("fechar-entrada-campanha");

const formularioEntrarCampanha =
    document.getElementById("formulario-entrar-campanha");

const campoCodigoConvite =
    document.getElementById("codigo-convite");

formularioCriarCampanha.addEventListener("submit", async (evento) => {
    evento.preventDefault();

    const nome = campoNomeCampanha.value.trim();
    const descricao = campoDescricaoCampanha.value.trim();

    try {
        const resposta = await fetch(
            "http://localhost:3000/api/campanhas",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify({
                    nome: nome,
                    descricao: descricao
                })
            }
        );

        const dados = await resposta.json();

        if (!resposta.ok) {
            alert(
                dados.erro ||
                "Não foi possível criar a campanha."
            );

            return;
        }

        alert("Campanha criada com sucesso!");

        formularioCriarCampanha.reset();
        modalCriarCampanha.hidden = true;

        carregarCampanhas();

    } catch (erro) {
        console.error("Erro ao criar campanha:", erro);

        alert("Não foi possível conectar ao servidor.");
    }
});

if (!token) {
    window.location.href = "login.html";
} else {
    carregarUsuario();
    carregarCampanhas();
}

async function carregarUsuario() {
    try {
        const resposta = await fetch("http://localhost:3000/api/usuario-logado", {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });

        if (!resposta.ok) {
            localStorage.removeItem("newworld_token");
            window.location.href = "login.html";
            return;
        }

        const dados = await resposta.json();

        usuarioLogado.textContent =
            `Conectado como: ${dados.usuario.nome_usuario}`;

    } catch (erro) {
        console.error("Erro ao verificar autenticação:", erro);

        localStorage.removeItem("newworld_token");
        window.location.href = "login.html";
    }
}

async function carregarCampanhas() {
    try {
        const resposta = await fetch(
            "http://localhost:3000/api/campanhas",
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        if (!resposta.ok) {
            throw new Error("Não foi possível buscar campanhas.");
        }

        const dados = await resposta.json();

        exibirCampanhas(dados.campanhas);

    } catch (erro) {
        console.error("Erro ao carregar campanhas:", erro);
    }
}

function exibirCampanhas(campanhas) {
    const campanhasExistentes =
        gradeCampanhas.querySelectorAll(".cartao-listagem");

    campanhasExistentes.forEach((campanha) => {
        campanha.remove();
    });

    campanhas.forEach((campanha) => {
        const cartaoCampanha = document.createElement("article");

        cartaoCampanha.classList.add("cartao-listagem");

        cartaoCampanha.innerHTML = `
            <div class="cabecalho-cartao">

                <span class="rotulo-cartao">
                    ATIVA
                </span>

                <span class="papel-campanha">
                    ${campanha.papel === "MESTRE"
                        ? "Mestre"
                        : "Jogador"}
                </span>

            </div>

            <h2></h2>

            <p></p>

            <div class="rodape-cartao">

                <span>
                    ${campanha.papel === "MESTRE"
                        ? "Você é o mestre"
                        : "Você é jogador"}
                </span>

                <button
                    type="button"
                    class="botao-acessar-campanha"
                >
                    ENTRAR
                </button>

            </div>
        `;

        cartaoCampanha.querySelector("h2").textContent =
            campanha.nome;

        cartaoCampanha.querySelector("p").textContent =
            campanha.descricao || "Sem descrição.";

        cartaoCampanha.querySelector(".botao-acessar-campanha")
            .dataset.idCampanha = campanha.id;

        const botaoCriarCampanha =
            gradeCampanhas.querySelector(".botao-criar-item");

        gradeCampanhas.insertBefore(
            cartaoCampanha,
            botaoCriarCampanha
        );
    });
}

formularioEntrarCampanha.addEventListener("submit", async (evento) => {
    evento.preventDefault();

    const codigoConvite = campoCodigoConvite.value.trim();

    try {
        const resposta = await fetch(
            "http://localhost:3000/api/campanhas/entrar",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify({
                    codigo_convite: codigoConvite
                })
            }
        );

        const dados = await resposta.json();

        if (!resposta.ok) {
            alert(
                dados.erro ||
                "Não foi possível entrar na campanha."
            );

            return;
        }

        alert(dados.mensagem);

        formularioEntrarCampanha.reset();
        modalEntrarCampanha.hidden = true;

        carregarCampanhas();

    } catch (erro) {
        console.error("Erro ao entrar na campanha:", erro);

        alert("Não foi possível conectar ao servidor.");
    }
});

botaoAbrirCriacaoCampanha.addEventListener("click", () => {
    modalCriarCampanha.hidden = false;
});

botaoFecharCriacaoCampanha.addEventListener("click", () => {
    modalCriarCampanha.hidden = true;
});

botaoAbrirEntradaCampanha.addEventListener("click", () => {
    modalEntrarCampanha.hidden = false;
});

botaoFecharEntradaCampanha.addEventListener("click", () => {
    modalEntrarCampanha.hidden = true;
});

gradeCampanhas.addEventListener("click", (evento) => {
    const botaoEntrar = evento.target.closest(
        ".botao-acessar-campanha"
    );

    if (!botaoEntrar) {
        return;
    }

    const idCampanha = botaoEntrar.dataset.idCampanha;

    window.location.href =
        `campanha.html?id=${idCampanha}`;
});

botaoSair.addEventListener("click", (evento) => {
    evento.preventDefault();

    localStorage.removeItem("newworld_token");

    window.location.href = "login.html";
});
