const token = localStorage.getItem("newworld_token");

const characterName =
    document.getElementById("character-name");

const backButton =
    document.getElementById("back-to-characters");


/* =========================
   AUTENTICAÇÃO
   ========================= */

if (!token) {
    window.location.href = "login.html";
}


/* =========================
   PEGAR ID DA URL
   ========================= */

const urlParams =
    new URLSearchParams(window.location.search);

const characterId =
    urlParams.get("id");


if (!characterId) {
    alert("Personagem não encontrado.");

    window.location.href = "characters.html";
}


/* =========================
   BUSCAR PERSONAGEM
   ========================= */

async function loadCharacter() {
    try {
        const response = await fetch(
            `http://localhost:3000/api/characters/${characterId}`,
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        const data =
            await response.json();

        if (!response.ok) {
            alert(
                data.erro ||
                "Não foi possível carregar o personagem."
            );

            window.location.href =
                "characters.html";

            return;
        }

        characterName.textContent =
            data.character.name;

    } catch (error) {
        console.error(
            "Erro ao carregar personagem:",
            error
        );

        alert(
            "Não foi possível conectar ao servidor."
        );
    }
}


loadCharacter();


/* =========================
   VOLTAR
   ========================= */

backButton.addEventListener(
    "click",
    () => {
        window.location.href =
            "characters.html";
    }
);