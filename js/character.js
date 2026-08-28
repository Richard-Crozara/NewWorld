const token = localStorage.getItem("newworld_token");

let currentCharacter = null;

const characterName =
    document.getElementById("character-name");

const backButton =
    document.getElementById("back-to-characters");

const characterClass =
    document.getElementById("character-class");

const characterLevel =
    document.getElementById("character-level");

const characterBackground =
    document.getElementById("character-background");

const characterExperience =
    document.getElementById("character-experience");


const attributes = {
    strength: {
        value: document.getElementById("strength-value"),
        modifier: document.getElementById("strength-modifier")
    },

    dexterity: {
        value: document.getElementById("dexterity-value"),
        modifier: document.getElementById("dexterity-modifier")
    },

    constitution: {
        value: document.getElementById("constitution-value"),
        modifier: document.getElementById("constitution-modifier")
    },

    intelligence: {
        value: document.getElementById("intelligence-value"),
        modifier: document.getElementById("intelligence-modifier")
    },

    wisdom: {
        value: document.getElementById("wisdom-value"),
        modifier: document.getElementById("wisdom-modifier")
    },

    charisma: {
        value: document.getElementById("charisma-value"),
        modifier: document.getElementById("charisma-modifier")
    }
};

const currentHp =
    document.getElementById("current-hp");

const maxHp =
    document.getElementById("max-hp");

const currentMana =
    document.getElementById("current-mana");

const maxMana =
    document.getElementById("max-mana");

const armorClass =
    document.getElementById("armor-class");

const proficiencyBonus =
    document.getElementById("proficiency-bonus");

const initiativeBonus =
    document.getElementById("initiative-bonus");

const passivePerception =
    document.getElementById("passive-perception");

const editCharacterButton =
    document.getElementById("edit-character-button");

const editCharacterSection =
    document.getElementById("edit-character-section");

const editCharacterForm =
    document.getElementById("edit-character-form");

const cancelEditCharacterButton =
    document.getElementById("cancel-edit-character");


const editCharacterClass =
    document.getElementById("edit-character-class");

const editCharacterLevel =
    document.getElementById("edit-character-level");

const editCharacterBackground =
    document.getElementById("edit-character-background");

const editCharacterExperience =
    document.getElementById("edit-character-experience");


const editStrength =
    document.getElementById("edit-strength");

const editDexterity =
    document.getElementById("edit-dexterity");

const editConstitution =
    document.getElementById("edit-constitution");

const editIntelligence =
    document.getElementById("edit-intelligence");

const editWisdom =
    document.getElementById("edit-wisdom");

const editCharisma =
    document.getElementById("edit-charisma");


const editCurrentHp =
    document.getElementById("edit-current-hp");

const editMaxHp =
    document.getElementById("edit-max-hp");

const editCurrentMana =
    document.getElementById("edit-current-mana");

const editMaxMana =
    document.getElementById("edit-max-mana");

const editArmorClass =
    document.getElementById("edit-armor-class");

const editProficiencyBonus =
    document.getElementById("edit-proficiency-bonus");

const editInitiativeBonus =
    document.getElementById("edit-initiative-bonus");

const editPassivePerception =
    document.getElementById("edit-passive-perception");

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
   CALCULAR MODIFICADOR
   ========================= */

function calculateModifier(attributeValue) {
    return Math.floor(
        (attributeValue - 10) / 2
    );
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

            const character =
                data.character;

            currentCharacter =
                character;


        /* =========================
           NOME
           ========================= */

        characterName.textContent =
            character.name;


        /* =========================
           INFORMAÇÕES BÁSICAS
           ========================= */

        characterClass.textContent =
            character.character_class || "—";

        characterLevel.textContent =
            character.level;

        characterBackground.textContent =
            character.background || "—";

        characterExperience.textContent =
            character.experience.toLocaleString(
                "pt-BR"
            );


        /* =========================
           ATRIBUTOS
           ========================= */

        Object.keys(attributes).forEach(
            (attributeName) => {
                const attributeValue =
                    character[attributeName];

                const modifier =
                    calculateModifier(attributeValue);

                attributes[
                    attributeName
                ].value.textContent =
                    attributeValue;

                attributes[
                    attributeName
                ].modifier.textContent =
                    modifier >= 0
                        ? `+${modifier}`
                        : modifier;
            }
        );

                /* =========================
           RECURSOS
           ========================= */

        currentHp.textContent =
            character.current_hp;

        maxHp.textContent =
            character.max_hp;

        currentMana.textContent =
            character.current_mana;

        maxMana.textContent =
            character.max_mana;

        armorClass.textContent =
            character.armor_class;

        proficiencyBonus.textContent =
            character.proficiency_bonus >= 0
                ? `+${character.proficiency_bonus}`
                : character.proficiency_bonus;

        initiativeBonus.textContent =
            character.initiative_bonus >= 0
                ? `+${character.initiative_bonus}`
                : character.initiative_bonus;

        passivePerception.textContent =
            character.passive_perception;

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

function openEditCharacter() {

    if (!currentCharacter) {
        return;
    }


    editCharacterClass.value =
        currentCharacter.character_class || "";

    editCharacterLevel.value =
        currentCharacter.level;

    editCharacterBackground.value =
        currentCharacter.background || "";

    editCharacterExperience.value =
        currentCharacter.experience;


    editStrength.value =
        currentCharacter.strength;

    editDexterity.value =
        currentCharacter.dexterity;

    editConstitution.value =
        currentCharacter.constitution;

    editIntelligence.value =
        currentCharacter.intelligence;

    editWisdom.value =
        currentCharacter.wisdom;

    editCharisma.value =
        currentCharacter.charisma;


    editCurrentHp.value =
        currentCharacter.current_hp;

    editMaxHp.value =
        currentCharacter.max_hp;

    editCurrentMana.value =
        currentCharacter.current_mana;

    editMaxMana.value =
        currentCharacter.max_mana;

    editArmorClass.value =
        currentCharacter.armor_class;

    editProficiencyBonus.value =
        currentCharacter.proficiency_bonus;

    editInitiativeBonus.value =
        currentCharacter.initiative_bonus;

    editPassivePerception.value =
        currentCharacter.passive_perception;


    editCharacterSection.hidden =
        false;

    editCharacterSection.scrollIntoView({
        behavior: "smooth"
    });
}

editCharacterButton.addEventListener(
    "click",
    openEditCharacter
);


cancelEditCharacterButton.addEventListener(
    "click",
    () => {
        editCharacterSection.hidden =
            true;
    }
);

/* =========================
   SALVAR PERSONAGEM
   ========================= */

editCharacterForm.addEventListener(
    "submit",
    async (event) => {
        event.preventDefault();

        try {
            const response = await fetch(
                `http://localhost:3000/api/characters/${characterId}`,
                {
                    method: "PUT",

                    headers: {
                        "Content-Type":
                            "application/json",

                        Authorization:
                            `Bearer ${token}`
                    },

                    body: JSON.stringify({

                        character_class:
                            editCharacterClass.value.trim(),

                        level:
                            Number(editCharacterLevel.value),

                        background:
                            editCharacterBackground.value.trim(),

                        experience:
                            Number(editCharacterExperience.value),


                        strength:
                            Number(editStrength.value),

                        dexterity:
                            Number(editDexterity.value),

                        constitution:
                            Number(editConstitution.value),

                        intelligence:
                            Number(editIntelligence.value),

                        wisdom:
                            Number(editWisdom.value),

                        charisma:
                            Number(editCharisma.value),


                        current_hp:
                            Number(editCurrentHp.value),

                        max_hp:
                            Number(editMaxHp.value),

                        current_mana:
                            Number(editCurrentMana.value),

                        max_mana:
                            Number(editMaxMana.value),


                        armor_class:
                            Number(editArmorClass.value),

                        proficiency_bonus:
                            Number(
                                editProficiencyBonus.value
                            ),

                        initiative_bonus:
                            Number(
                                editInitiativeBonus.value
                            ),

                        passive_perception:
                            Number(
                                editPassivePerception.value
                            )

                    })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                alert(
                    data.erro ||
                    "Não foi possível atualizar o personagem."
                );

                return;
            }

            alert("Personagem atualizado com sucesso!");

            editCharacterSection.hidden = true;

            loadCharacter();

        } catch (error) {
            console.error(
                "Erro ao atualizar personagem:",
                error
            );

            alert(
                "Não foi possível conectar ao servidor."
            );
        }
    }
);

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