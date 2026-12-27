const token = localStorage.getItem("newworld_token");

const botaoSair =
    document.getElementById("botao-sair");

const gradePersonagens =
    document.getElementById("grade-personagens");

const botaoAbrirCriacaoPersonagem =
    document.getElementById("abrir-criacao-personagem");

const modalCriarPersonagem =
    document.getElementById("modal-criar-personagem");

const botaoFecharCriacaoPersonagem =
    document.getElementById("fechar-criacao-personagem");

const formularioCriarPersonagem =
    document.getElementById("formulario-criar-personagem");

const campoNomePersonagem =
    document.getElementById("nome-personagem");


/* =========================
   AUTENTICAÇÃO
   ========================= */

if (!token) {
    window.location.href = "login.html";
} else {
    carregarPersonagens();
}


/* =========================
   BUSCAR PERSONAGENS
   ========================= */

async function carregarPersonagens() {
    try {
        const resposta = await fetch(
            "http://localhost:3000/api/personagens",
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
                "Não foi possível carregar os personagens."
            );

            return;
        }

        exibirPersonagens(dados.personagens);

    } catch (erro) {
        console.error(
            "Erro ao carregar personagens:",
            erro
        );

        alert("Não foi possível conectar ao servidor.");
    }
}


/* =========================
   MOSTRAR PERSONAGENS
   ========================= */

function exibirPersonagens(personagens) {
    const personagensExistentes =
        gradePersonagens.querySelectorAll(".cartao-personagem");

    personagensExistentes.forEach((personagem) => {
        personagem.remove();
    });

    const botaoCriarPersonagem =
        document.getElementById("abrir-criacao-personagem");

    personagens.forEach((personagem) => {
        const cartaoPersonagem =
            document.createElement("article");

        cartaoPersonagem.classList.add("cartao-listagem");
        cartaoPersonagem.classList.add("cartao-personagem");

        cartaoPersonagem.innerHTML = `
            <div class="cabecalho-cartao">

                <span class="rotulo-cartao">
                    PERSONAGEM
                </span>

            </div>

            <h2></h2>

            <p>
                Personagem em criação.
            </p>

            <div class="rodape-cartao">

                <span>
                    New World
                </span>

                <button
                    type="button"
                    class="botao-acessar-personagem"
                >
                    ABRIR
                </button>

            </div>
        `;

        cartaoPersonagem.querySelector("h2").textContent =
            personagem.nome;

        cartaoPersonagem
            .querySelector(".botao-acessar-personagem")
            .dataset.idPersonagem = personagem.id;

        gradePersonagens.insertBefore(
            cartaoPersonagem,
            botaoCriarPersonagem
        );
    });
}


/* =========================
   CRIAR PERSONAGEM
   ========================= */

formularioCriarPersonagem.addEventListener(
    "submit",
    async (evento) => {
        evento.preventDefault();

        const nome =
            campoNomePersonagem.value.trim();

        try {
            const resposta = await fetch(
                "http://localhost:3000/api/personagens",
                {
                    method: "POST",

                    headers: {
                        "Content-Type":
                            "application/json",

                        Authorization:
                            `Bearer ${token}`
                    },

                    body: JSON.stringify({
                        nome: nome
                    })
                }
            );

            const dados = await resposta.json();

            if (!resposta.ok) {
                alert(
                    dados.erro ||
                    "Não foi possível criar o personagem."
                );

                return;
            }

            alert("Personagem criado com sucesso!");

            formularioCriarPersonagem.reset();

            modalCriarPersonagem.hidden = true;

            carregarPersonagens();

        } catch (erro) {
            console.error(
                "Erro ao criar personagem:",
                erro
            );

            alert("Não foi possível conectar ao servidor.");
        }
    }
);


/* =========================
   MODAL
   ========================= */

botaoAbrirCriacaoPersonagem.addEventListener(
    "click",
    () => {
        modalCriarPersonagem.hidden = false;
    }
);

botaoFecharCriacaoPersonagem.addEventListener(
    "click",
    () => {
        modalCriarPersonagem.hidden = true;
    }
);


/* =========================
   ABRIR PERSONAGEM
   ========================= */

gradePersonagens.addEventListener(
    "click",
    (evento) => {
        const botaoAcessarPersonagem =
            evento.target.closest(
                ".botao-acessar-personagem"
            );

        if (!botaoAcessarPersonagem) {
            return;
        }

        const idPersonagem =
            botaoAcessarPersonagem.dataset.idPersonagem;

        window.location.href =
            `personagem.html?id=${idPersonagem}`;
    }
);


/* =========================
   LOGOUT
   ========================= */

botaoSair.addEventListener(
    "click",
    (evento) => {
        evento.preventDefault();

        localStorage.removeItem(
            "newworld_token"
        );

        window.location.href = "login.html";
    }
);
