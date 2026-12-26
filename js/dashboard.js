const token = localStorage.getItem("newworld_token");

const usuarioLogado = document.getElementById("logged-user");
const botaoSair = document.getElementById("logout-button");
const gradeCampanhas = document.querySelector(".campaign-grid");

const botaoAbrirCriacaoCampanha =
    document.getElementById("open-create-campaign");

const modalCriarCampanha =
    document.getElementById("create-campaign-modal");

const botaoFecharCriacaoCampanha =
    document.getElementById("close-create-campaign");

const formularioCriarCampanha =
    document.getElementById("create-campaign-form");

const campoNomeCampanha =
    document.getElementById("campaign-name");

const campoDescricaoCampanha =
    document.getElementById("campaign-description");

const botaoAbrirEntradaCampanha =
    document.getElementById("open-join-campaign");

const modalEntrarCampanha =
    document.getElementById("join-campaign-modal");

const botaoFecharEntradaCampanha =
    document.getElementById("close-join-campaign");

const formularioEntrarCampanha =
    document.getElementById("join-campaign-form");

const campoCodigoConvite =
    document.getElementById("invite-code");

formularioCriarCampanha.addEventListener("submit", async (evento) => {
    evento.preventDefault();

    const nome = campoNomeCampanha.value.trim();
    const descricao = campoDescricaoCampanha.value.trim();

    try {
        const resposta = await fetch(
            "http://localhost:3000/api/campaigns",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify({
                    name: nome,
                    description: descricao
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
        const resposta = await fetch("http://localhost:3000/api/me", {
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
            `Conectado como: ${dados.user.username}`;

    } catch (erro) {
        console.error("Erro ao verificar autenticação:", erro);

        localStorage.removeItem("newworld_token");
        window.location.href = "login.html";
    }
}

async function carregarCampanhas() {
    try {
        const resposta = await fetch(
            "http://localhost:3000/api/campaigns",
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

        exibirCampanhas(dados.campaigns);

    } catch (erro) {
        console.error("Erro ao carregar campanhas:", erro);
    }
}

function exibirCampanhas(campanhas) {
    const campanhasExistentes =
        gradeCampanhas.querySelectorAll(".campaign-card");

    campanhasExistentes.forEach((campanha) => {
        campanha.remove();
    });

    campanhas.forEach((campanha) => {
        const cartaoCampanha = document.createElement("article");

        cartaoCampanha.classList.add("campaign-card");

        cartaoCampanha.innerHTML = `
            <div class="campaign-card-top">

                <span class="campaign-status">
                    ATIVA
                </span>

                <span class="campaign-members">
                    ${campanha.role === "MASTER"
                        ? "Mestre"
                        : "Jogador"}
                </span>

            </div>

            <h2></h2>

            <p></p>

            <div class="campaign-footer">

                <span>
                    ${campanha.role === "MASTER"
                        ? "Você é o mestre"
                        : "Você é jogador"}
                </span>

                <button
                    type="button"
                    class="enter-campaign-button"
                >
                    ENTRAR
                </button>

            </div>
        `;

        cartaoCampanha.querySelector("h2").textContent =
            campanha.name;

        cartaoCampanha.querySelector("p").textContent =
            campanha.description || "Sem descrição.";

        cartaoCampanha.querySelector(".enter-campaign-button")
            .dataset.campaignId = campanha.id;

        const botaoCriarCampanha =
            gradeCampanhas.querySelector(".create-campaign");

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
            "http://localhost:3000/api/campaigns/join",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify({
                    inviteCode: codigoConvite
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
        ".enter-campaign-button"
    );

    if (!botaoEntrar) {
        return;
    }

    const idCampanha = botaoEntrar.dataset.campaignId;

    window.location.href =
        `campaign.html?id=${idCampanha}`;
});

botaoSair.addEventListener("click", (evento) => {
    evento.preventDefault();

    localStorage.removeItem("newworld_token");

    window.location.href = "login.html";
});
