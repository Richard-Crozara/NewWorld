const token = localStorage.getItem("newworld_token");

let currentCharacter = null;


/* =========================
ELEMENTOS PRINCIPAIS
========================= */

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


/* =========================
ATRIBUTOS
========================= */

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


/* =========================
RECURSOS
========================= */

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


/* =========================
SALVAGUARDAS
========================= */

const savingThrows = {

    strength:
        document.getElementById(
            "strength-saving-throw"
        ),

    dexterity:
        document.getElementById(
            "dexterity-saving-throw"
        ),

    constitution:
        document.getElementById(
            "constitution-saving-throw"
        ),

    intelligence:
        document.getElementById(
            "intelligence-saving-throw"
        ),

    wisdom:
        document.getElementById(
            "wisdom-saving-throw"
        ),

    charisma:
        document.getElementById(
            "charisma-saving-throw"
        )

};


/* =========================
BOTÕES DE EDIÇÃO
========================= */

const editCharacterButton =
    document.getElementById(
        "edit-character-button"
    );

const editCharacterSection =
    document.getElementById(
        "edit-character-section"
    );

const editCharacterForm =
    document.getElementById(
        "edit-character-form"
    );

const cancelEditCharacterButton =
    document.getElementById(
        "cancel-edit-character"
    );


/* =========================
CAMPOS DE INFORMAÇÕES BÁSICAS
========================= */

const editCharacterClass =
    document.getElementById(
        "edit-character-class"
    );

const editCharacterLevel =
    document.getElementById(
        "edit-character-level"
    );

const editCharacterBackground =
    document.getElementById(
        "edit-character-background"
    );

const editCharacterExperience =
    document.getElementById(
        "edit-character-experience"
    );


/* =========================
CAMPOS DE ATRIBUTOS
========================= */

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


/* =========================
CAMPOS DE RECURSOS
========================= */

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
PROFICIÊNCIA EM SALVAGUARDAS
========================= */

const editStrengthProficient =
    document.getElementById(
        "edit-strength-proficient"
    );

const editDexterityProficient =
    document.getElementById(
        "edit-dexterity-proficient"
    );

const editConstitutionProficient =
    document.getElementById(
        "edit-constitution-proficient"
    );

const editIntelligenceProficient =
    document.getElementById(
        "edit-intelligence-proficient"
    );

const editWisdomProficient =
    document.getElementById(
        "edit-wisdom-proficient"
    );

const editCharismaProficient =
    document.getElementById(
        "edit-charisma-proficient"
    );


/* =========================
ARMAS
========================= */

const addWeaponButton =
    document.getElementById(
        "add-weapon-button"
    );

const addWeaponSection =
    document.getElementById(
        "add-weapon-section"
    );

const addWeaponForm =
    document.getElementById(
        "add-weapon-form"
    );

const cancelAddWeaponButton =
    document.getElementById(
        "cancel-add-weapon"
    );


/* =========================
AUTENTICAÇÃO
========================= */

if (!token) {

    window.location.href =
        "login.html";

}


/* =========================
PEGAR ID DA URL
========================= */

const urlParams =
    new URLSearchParams(
        window.location.search
    );

const characterId =
    urlParams.get("id");


if (!characterId) {

    alert(
        "Personagem não encontrado."
    );

    window.location.href =
        "characters.html";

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
CALCULAR SALVAGUARDA
========================= */

function calculateSavingThrow(
    attributeValue,
    proficient,
    proficiencyBonusValue
) {

    const modifier =
        calculateModifier(
            attributeValue
        );


    if (proficient) {

        return (
            modifier +
            proficiencyBonusValue
        );

    }


    return modifier;

}


/* =========================
BUSCAR PERSONAGEM
========================= */

async function loadCharacter() {

    try {

        const response =
            await fetch(
                `http://localhost:3000/api/characters/${characterId}`,
                {
                    headers: {
                        Authorization:
                            `Bearer ${token}`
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
            Number(
                character.experience || 0
            ).toLocaleString(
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
                    calculateModifier(
                        attributeValue
                    );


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
        SALVAGUARDAS
        ========================= */

        Object.keys(savingThrows).forEach(
            (attributeName) => {

                const proficient =
                    character[
                        `${attributeName}_proficient`
                    ] === true;


                const savingThrowValue =
                    calculateSavingThrow(
                        character[
                            attributeName
                        ],

                        proficient,

                        character.proficiency_bonus
                    );


                savingThrows[
                    attributeName
                ].textContent =
                    savingThrowValue >= 0
                        ? `+${savingThrowValue}`
                        : savingThrowValue;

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


/* =========================
ABRIR EDIÇÃO
========================= */

function openEditCharacter() {

    if (!currentCharacter) {

        return;

    }


    /* =========================
    INFORMAÇÕES BÁSICAS
    ========================= */

    editCharacterClass.value =
        currentCharacter.character_class || "";

    editCharacterLevel.value =
        currentCharacter.level;

    editCharacterBackground.value =
        currentCharacter.background || "";

    editCharacterExperience.value =
        currentCharacter.experience;


    /* =========================
    ATRIBUTOS
    ========================= */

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


    /* =========================
    RECURSOS
    ========================= */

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


    /* =========================
    PROFICIÊNCIA EM SALVAGUARDAS
    ========================= */

    editStrengthProficient.checked =
        currentCharacter.strength_proficient === true;

    editDexterityProficient.checked =
        currentCharacter.dexterity_proficient === true;

    editConstitutionProficient.checked =
        currentCharacter.constitution_proficient === true;

    editIntelligenceProficient.checked =
        currentCharacter.intelligence_proficient === true;

    editWisdomProficient.checked =
        currentCharacter.wisdom_proficient === true;

    editCharismaProficient.checked =
        currentCharacter.charisma_proficient === true;


    /* =========================
    MOSTRAR EDIÇÃO
    ========================= */

    editCharacterSection.hidden =
        false;


    editCharacterSection.scrollIntoView({
        behavior: "smooth"
    });

}


/* =========================
BOTÃO EDITAR
========================= */

editCharacterButton.addEventListener(
    "click",
    openEditCharacter
);


/* =========================
CANCELAR EDIÇÃO
========================= */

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

            const response =
                await fetch(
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


                            /* INFORMAÇÕES BÁSICAS */

                            character_class:
                                editCharacterClass
                                    .value
                                    .trim(),

                            level:
                                Number(
                                    editCharacterLevel
                                        .value
                                ),

                            background:
                                editCharacterBackground
                                    .value
                                    .trim(),

                            experience:
                                Number(
                                    editCharacterExperience
                                        .value
                                ),


                            /* ATRIBUTOS */

                            strength:
                                Number(
                                    editStrength.value
                                ),

                            dexterity:
                                Number(
                                    editDexterity.value
                                ),

                            constitution:
                                Number(
                                    editConstitution.value
                                ),

                            intelligence:
                                Number(
                                    editIntelligence.value
                                ),

                            wisdom:
                                Number(
                                    editWisdom.value
                                ),

                            charisma:
                                Number(
                                    editCharisma.value
                                ),


                            /* RECURSOS */

                            current_hp:
                                Number(
                                    editCurrentHp.value
                                ),

                            max_hp:
                                Number(
                                    editMaxHp.value
                                ),

                            current_mana:
                                Number(
                                    editCurrentMana.value
                                ),

                            max_mana:
                                Number(
                                    editMaxMana.value
                                ),

                            armor_class:
                                Number(
                                    editArmorClass.value
                                ),

                            proficiency_bonus:
                                Number(
                                    editProficiencyBonus
                                        .value
                                ),

                            initiative_bonus:
                                Number(
                                    editInitiativeBonus
                                        .value
                                ),

                            passive_perception:
                                Number(
                                    editPassivePerception
                                        .value
                                ),


                            /* PROFICIÊNCIA EM SALVAGUARDAS */

                            strength_proficient:
                                editStrengthProficient
                                    .checked,

                            dexterity_proficient:
                                editDexterityProficient
                                    .checked,

                            constitution_proficient:
                                editConstitutionProficient
                                    .checked,

                            intelligence_proficient:
                                editIntelligenceProficient
                                    .checked,

                            wisdom_proficient:
                                editWisdomProficient
                                    .checked,

                            charisma_proficient:
                                editCharismaProficient
                                    .checked

                        })

                    }
                );


            const data =
                await response.json();


            if (!response.ok) {

                alert(
                    data.erro ||
                    "Não foi possível atualizar o personagem."
                );

                return;

            }


            alert(
                "Personagem atualizado com sucesso!"
            );


            editCharacterSection.hidden =
                true;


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
BOTÕES DE ROLAR SALVAGUARDAS
========================= */

document.querySelectorAll(
    ".saving-throw-button"
).forEach(
    (button) => {


        button.addEventListener(
            "click",
            () => {

                if (!currentCharacter) {

                    return;

                }


                const attributeName =
                    button.dataset.attribute;


                const proficient =
                    currentCharacter[
                        `${attributeName}_proficient`
                    ] === true;


                const savingThrowBonus =
                    calculateSavingThrow(
                        currentCharacter[
                            attributeName
                        ],

                        proficient,

                        currentCharacter
                            .proficiency_bonus
                    );


                const diceRoll =
                    Math.floor(
                        Math.random() * 20
                    ) + 1;


                const total =
                    diceRoll +
                    savingThrowBonus;


                alert(
                    `🎲 ${attributeName.toUpperCase()}\n\n` +
                    `D20: ${diceRoll}\n` +
                    `Bônus: ${
                        savingThrowBonus >= 0
                            ? "+"
                            : ""
                    }${savingThrowBonus}\n\n` +
                    `TOTAL: ${total}`
                );

            }
        );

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


/* =========================
ABRIR FORMULÁRIO DA ARMA
========================= */

addWeaponButton.addEventListener(
    "click",
    () => {

        addWeaponSection.hidden =
            false;


        addWeaponSection.scrollIntoView({
            behavior: "smooth"
        });

    }
);


/* =========================
CANCELAR ADIÇÃO DE ARMA
========================= */

cancelAddWeaponButton.addEventListener(
    "click",
    () => {

        addWeaponSection.hidden =
            true;

        addWeaponForm.reset();

    }
);


/* =========================
SALVAR ARMA
========================= */

addWeaponForm.addEventListener(
    "submit",

    async (event) => {

        event.preventDefault();


        try {

            const response =
                await fetch(
                    `http://localhost:3000/api/characters/${characterId}/weapons`,
                    {
                        method: "POST",

                        headers: {

                            "Content-Type":
                                "application/json",

                            Authorization:
                                `Bearer ${token}`

                        },


                        body: JSON.stringify({

                            name:
                                document
                                    .getElementById(
                                        "weapon-name"
                                    )
                                    .value
                                    .trim(),

                            attack_name:
                                "Ataque",

                            attack_type:
                                document
                                    .getElementById(
                                        "weapon-attack-type"
                                    )
                                    .value,

                            attribute_rule:
                                document
                                    .getElementById(
                                        "weapon-attribute-rule"
                                    )
                                    .value,

                            damage_dice_count:
                                Number(
                                    document
                                        .getElementById(
                                            "weapon-dice-count"
                                        )
                                        .value
                                ),

                            damage_dice_sides:
                                Number(
                                    document
                                        .getElementById(
                                            "weapon-dice-sides"
                                        )
                                        .value
                                ),

                            damage_type:
                                document
                                    .getElementById(
                                        "weapon-damage-type"
                                    )
                                    .value
                                    .trim(),

                            is_proficient:
                                document
                                    .getElementById(
                                        "weapon-is-proficient"
                                    )
                                    .checked,

                            description:
                                document
                                    .getElementById(
                                        "weapon-description"
                                    )
                                    .value
                                    .trim(),

                            attack_description:
                                null,

                            range_value:
                                Number(
                                    document
                                        .getElementById(
                                            "weapon-range"
                                        )
                                        .value
                                )

                        })

                    }
                );


            const data =
                await response.json();


            if (!response.ok) {

                alert(
                    data.erro ||
                    "Não foi possível adicionar a arma."
                );

                return;

            }


            alert(
                "Arma adicionada com sucesso!"
            );


            addWeaponForm.reset();

            addWeaponSection.hidden =
                true;


            loadWeapons();


        } catch (error) {

            console.error(
                "Erro ao adicionar arma:",
                error
            );

            alert(
                "Não foi possível conectar ao servidor."
            );

        }

    }
);


/* =========================
CARREGAR ARMAS
========================= */

async function loadWeapons() {

    const weaponsContainer =
        document.getElementById(
            "weapons-container"
        );


    try {

        const response =
            await fetch(
                `http://localhost:3000/api/characters/${characterId}/weapons`,
                {
                    headers: {

                        Authorization:
                            `Bearer ${token}`

                    }
                }
            );


        const data =
            await response.json();


        if (!response.ok) {

            console.error(
                data.erro ||
                "Erro ao carregar armas."
            );

            return;

        }


        weaponsContainer.innerHTML =
            "";


        if (
            !data.weapons ||
            data.weapons.length === 0
        ) {

            weaponsContainer.innerHTML = `
                <p class="empty-weapons">
                    Nenhuma arma cadastrada.
                </p>
            `;

            return;

        }


        data.weapons.forEach(
            (weapon) => {

                const weaponCard =
                    document.createElement(
                        "article"
                    );


                weaponCard.className =
                    "weapon-card";


                weaponCard.innerHTML = `

                    <h3>
                        ${weapon.weapon_name}
                    </h3>

                    <p>
                        <strong>Ataque:</strong>
                        ${weapon.attack_type}
                    </p>

                    <p>
                        <strong>Atributo:</strong>
                        ${weapon.attribute_rule}
                    </p>

                    <p>
                        <strong>Dano:</strong>
                        ${weapon.damage_dice_count}d${weapon.damage_dice_sides}
                        ${weapon.damage_type || ""}
                    </p>

                    <p>
                        <strong>Proficiência:</strong>
                        ${
                            weapon.is_proficient
                                ? "Sim"
                                : "Não"
                        }
                    </p>

                `;


                weaponsContainer.appendChild(
                    weaponCard
                );

            }
        );


    } catch (error) {

        console.error(
            "Erro ao carregar armas:",
            error
        );

    }

}


/* =========================
CARREGAR DADOS INICIAIS
========================= */

loadCharacter();

loadWeapons();