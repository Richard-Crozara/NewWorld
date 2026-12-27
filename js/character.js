const token = localStorage.getItem("newworld_token");

let currentCharacter = null;

const characterId =
    new URLSearchParams(window.location.search).get("id");

// ============================================================
// ELEMENTOS DA PÁGINA
// ============================================================

const characterNameElement =
    document.getElementById("character-name");

const characterClassElement =
    document.getElementById("character-class");

const characterLevelElement =
    document.getElementById("character-level");

const characterBackgroundElement =
    document.getElementById("character-background");

const characterExperienceElement =
    document.getElementById("character-experience");

const strengthValueElement =
    document.getElementById("strength-value");

const dexterityValueElement =
    document.getElementById("dexterity-value");

const constitutionValueElement =
    document.getElementById("constitution-value");

const intelligenceValueElement =
    document.getElementById("intelligence-value");

const wisdomValueElement =
    document.getElementById("wisdom-value");

const charismaValueElement =
    document.getElementById("charisma-value");

const strengthModifierElement =
    document.getElementById("strength-modifier");

const dexterityModifierElement =
    document.getElementById("dexterity-modifier");

const constitutionModifierElement =
    document.getElementById("constitution-modifier");

const intelligenceModifierElement =
    document.getElementById("intelligence-modifier");

const wisdomModifierElement =
    document.getElementById("wisdom-modifier");

const charismaModifierElement =
    document.getElementById("charisma-modifier");

const strengthSaveElement =
    document.getElementById("strength-saving-throw");

const dexteritySaveElement =
    document.getElementById("dexterity-saving-throw");

const constitutionSaveElement =
    document.getElementById("constitution-saving-throw");

const intelligenceSaveElement =
    document.getElementById("intelligence-saving-throw");

const wisdomSaveElement =
    document.getElementById("wisdom-saving-throw");

const charismaSaveElement =
    document.getElementById("charisma-saving-throw");

const currentHpElement =
    document.getElementById("current-hp");

const maxHpElement =
    document.getElementById("max-hp");

const currentManaElement =
    document.getElementById("current-mana");

const maxManaElement =
    document.getElementById("max-mana");

const armorClassElement =
    document.getElementById("armor-class");

const proficiencyBonusElement =
    document.getElementById("proficiency-bonus");

const initiativeBonusElement =
    document.getElementById("initiative-bonus");

const passivePerceptionElement =
    document.getElementById("passive-perception");

const editCharacterSection =
    document.getElementById("edit-character-section");

const editCharacterForm =
    document.getElementById("edit-character-form");

const cancelEditCharacterButton =
    document.getElementById("cancel-edit-character");

const backButton =
    document.getElementById("back-to-characters");

const editCharacterButton =
    document.getElementById("edit-character-button");


// ============================================================
// ELEMENTOS DAS ARMAS
// ============================================================

const addWeaponButton =
    document.getElementById("add-weapon-button");

const addWeaponSection =
    document.getElementById("add-weapon-section");

const addWeaponForm =
    document.getElementById("add-weapon-form");

const cancelAddWeaponButton =
    document.getElementById("cancel-add-weapon");

const editWeaponSection =
    document.getElementById("edit-weapon-section");

const editWeaponForm =
    document.getElementById("edit-weapon-form");

const cancelEditWeaponButton =
    document.getElementById("cancel-edit-weapon");

const addAttackSection =
    document.getElementById("add-attack-section");

const addAttackForm =
    document.getElementById("add-attack-form");

const cancelAddAttackButton =
    document.getElementById("cancel-add-attack");

const editAttackSection =
    document.getElementById("edit-attack-section");

const editAttackForm =
    document.getElementById("edit-attack-form");

const cancelEditAttackButton =
    document.getElementById("cancel-edit-attack");

const weaponsContainer =
    document.getElementById("weapons-container");


// ============================================================
// AUTENTICAÇÃO / VALIDAÇÃO
// ============================================================

if (!token) {
    window.location.href = "login.html";
}

if (!characterId) {
    window.location.href = "personagens.html";
}


// ============================================================
// FUNÇÕES DE CÁLCULO
// ============================================================

function calculateModifier(attributeValue) {

    return Math.floor(
        (Number(attributeValue) - 10) / 2
    );

}


function calculateSavingThrow(
    attributeValue,
    proficient,
    proficiencyBonusValue
) {

    const modifier =
        calculateModifier(attributeValue);

    if (proficient) {

        return (
            modifier +
            Number(proficiencyBonusValue || 0)
        );

    }

    return modifier;

}


function formatBonus(value) {

    const number =
        Number(value || 0);

    if (number >= 0) {
        return `+${number}`;
    }

    return `${number}`;

}


// ============================================================
// ROLAGEM DE DADOS
// ============================================================

function rollDice(sides) {

    return Math.floor(
        Math.random() * sides
    ) + 1;

}

// ============================================================
// ROLAGEM DE SALVAGUARDAS
// ============================================================

function rollSavingThrow(attributeName) {
    if (!currentCharacter) {
        return;
    }

    const attributeValue =
        Number(currentCharacter[attributeName] || 0);

    const proficient =
        currentCharacter[
            `${attributeName}_proficient`
        ] === true;

    const proficiencyBonus =
        Number(
            currentCharacter.proficiency_bonus || 0
        );

    const modifier =
        calculateModifier(attributeValue);

    const bonus =
        proficient
            ? modifier + proficiencyBonus
            : modifier;

    const d20 =
        Math.floor(Math.random() * 20) + 1;

    const total =
        d20 + bonus;

    const attributeNames = {
        strength: "Força",
        dexterity: "Destreza",
        constitution: "Constituição",
        intelligence: "Inteligência",
        wisdom: "Sabedoria",
        charisma: "Carisma"
    };

    let message =
        `${attributeNames[attributeName] || attributeName}\n\n`;

    if (d20 === 20) {
        message += "CRÍTICO!\n\n";
    } else if (d20 === 1) {
        message += "FALHA CRÍTICA!\n\n";
    }

    message +=
        `D20: ${d20}\n` +
        `Bônus da salvaguarda: ${formatBonus(bonus)}\n`;

    if (proficient) {
        message +=
            `Proficiência: ${formatBonus(proficiencyBonus)}\n`;
    }

    message +=
        `\nTOTAL: ${total}`;

    alert(message);
}


// ============================================================
// BOTÕES DE SALVAGUARDA
// ============================================================

document
    .querySelectorAll(".saving-throw-button")
    .forEach(button => {

        button.addEventListener("click", () => {

            const attributeName =
                button.dataset.attribute;

            if (!attributeName) {
                return;
            }

            rollSavingThrow(attributeName);
        });

    });

// ============================================================
// ATRIBUTO DA ARMA
// ============================================================

function getWeaponAttributeModifier(
    attributeRule,
    character
) {

    if (!attributeRule) {
        return 0;
    }

    const rule =
        String(attributeRule).toUpperCase();

    if (
        rule === "STRENGTH" ||
        rule === "FORÇA"
    ) {

        return calculateModifier(
            character.strength
        );

    }

    if (
        rule === "DEXTERITY" ||
        rule === "DESTREZA"
    ) {

        return calculateModifier(
            character.dexterity
        );

    }

    if (rule === "FINESSE") {

        const strengthModifier =
            calculateModifier(
                character.strength
            );

        const dexterityModifier =
            calculateModifier(
                character.dexterity
            );

        return Math.max(
            strengthModifier,
            dexterityModifier
        );

    }

    return 0;

}


// ============================================================
// ROLAGEM DE ATAQUE
// ============================================================

function rollWeaponAttack(
    weapon,
    attack
) {

    if (!currentCharacter) {
        return;
    }

    const d20 =
        rollDice(20);

    const attributeModifier =
        getWeaponAttributeModifier(
            attack.attribute_rule,
            currentCharacter
        );

    const proficiency =
        attack.is_proficient
            ? Number(
                currentCharacter.proficiency_bonus || 0
            )
            : 0;

    const total =
        d20 +
        attributeModifier +
        proficiency;

    alert(
        `${attack.attack_name}\n\n` +
        `D20: ${d20}\n` +
        `Modificador: ${formatBonus(
            attributeModifier
        )}\n` +
        `Proficiência: ${formatBonus(
            proficiency
        )}\n\n` +
        `Total: ${formatBonus(total)}`
    );

}


// ============================================================
// ROLAGEM DE DANO
// ============================================================

function rollWeaponDamage(
    weapon,
    attack
) {

    if (!currentCharacter) {
        return;
    }

    const diceCount =
        Number(
            attack.damage_dice_count || 1
        );

    const diceSides =
        Number(
            attack.damage_dice_sides || 1
        );

    let diceTotal = 0;

    for (
        let i = 0;
        i < diceCount;
        i++
    ) {

        diceTotal +=
            rollDice(diceSides);

    }

    const damageBonus =
        Number(
            attack.damage_bonus || 0
        );

    let attributeModifier = 0;

    if (
        attack.uses_attribute_for_damage
    ) {

        attributeModifier =
            getWeaponAttributeModifier(
                attack.attribute_rule,
                currentCharacter
            );

    }

    const total =
        diceTotal +
        damageBonus +
        attributeModifier;

    const damageType =
        attack.damage_type
            ? ` ${attack.damage_type}`
            : "";

    alert(
        `${attack.attack_name}\n\n` +
        `Dados: ${diceCount}d${diceSides}\n` +
        `Resultado dos dados: ${diceTotal}\n` +
        `Bônus: ${formatBonus(
            damageBonus
        )}\n` +
        `Atributo: ${formatBonus(
            attributeModifier
        )}\n\n` +
        `Dano${damageType}: ${total}`
    );

}


// ============================================================
// CARREGAR PERSONAGEM
// ============================================================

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

            throw new Error(
                data.erro ||
                data.mensagem ||
                data.message ||
                "Erro ao carregar personagem."
            );

        }

        currentCharacter =
            data.character || data;


        // --------------------------------------------------------
        // INFORMAÇÕES BÁSICAS
        // --------------------------------------------------------

        if (characterNameElement) {

            characterNameElement.textContent =
                currentCharacter.name || "—";

        }

        if (characterClassElement) {

            characterClassElement.textContent =
                currentCharacter.character_class || "—";

        }

        if (characterLevelElement) {

            characterLevelElement.textContent =
                currentCharacter.level ?? 1;

        }

        if (characterBackgroundElement) {

            characterBackgroundElement.textContent =
                currentCharacter.background || "—";

        }

        if (characterExperienceElement) {

            characterExperienceElement.textContent =
                currentCharacter.experience ?? 0;

        }


        // --------------------------------------------------------
        // ATRIBUTOS
        // --------------------------------------------------------

        const attributes = {

            strength: {
                value: strengthValueElement,
                modifier: strengthModifierElement
            },

            dexterity: {
                value: dexterityValueElement,
                modifier: dexterityModifierElement
            },

            constitution: {
                value: constitutionValueElement,
                modifier: constitutionModifierElement
            },

            intelligence: {
                value: intelligenceValueElement,
                modifier: intelligenceModifierElement
            },

            wisdom: {
                value: wisdomValueElement,
                modifier: wisdomModifierElement
            },

            charisma: {
                value: charismaValueElement,
                modifier: charismaModifierElement
            }

        };


        Object.entries(attributes)
            .forEach(
                ([attribute, elements]) => {

                    const value =
                        Number(
                            currentCharacter[attribute] ?? 10
                        );

                    const modifier =
                        calculateModifier(value);

                    if (elements.value) {

                        elements.value.textContent =
                            value;

                    }

                    if (elements.modifier) {

                        elements.modifier.textContent =
                            formatBonus(modifier);

                    }

                }
            );


        // --------------------------------------------------------
        // RECURSOS
        // --------------------------------------------------------

        if (currentHpElement) {

            currentHpElement.textContent =
                currentCharacter.current_hp ?? 0;

        }

        if (maxHpElement) {

            maxHpElement.textContent =
                currentCharacter.max_hp ?? 0;

        }

        if (currentManaElement) {

            currentManaElement.textContent =
                currentCharacter.current_mana ?? 0;

        }

        if (maxManaElement) {

            maxManaElement.textContent =
                currentCharacter.max_mana ?? 0;

        }

        if (armorClassElement) {

            armorClassElement.textContent =
                currentCharacter.armor_class ?? 0;

        }

        if (proficiencyBonusElement) {

            proficiencyBonusElement.textContent =
                formatBonus(
                    currentCharacter.proficiency_bonus
                );

        }

        if (initiativeBonusElement) {

            initiativeBonusElement.textContent =
                formatBonus(
                    currentCharacter.initiative_bonus
                );

        }

        if (passivePerceptionElement) {

            passivePerceptionElement.textContent =
                currentCharacter.passive_perception ?? 0;

        }


        // --------------------------------------------------------
        // SALVAGUARDAS
        // --------------------------------------------------------

        updateSavingThrows();

    } catch (error) {

        console.error(
            "Erro ao carregar personagem:",
            error
        );

        alert(error.message);

    }

}


// ============================================================
// ATUALIZAR SALVAGUARDAS
// ============================================================

function updateSavingThrows() {

    if (!currentCharacter) {
        return;
    }

    const proficiencyBonus =
        Number(
            currentCharacter.proficiency_bonus || 0
        );


    const savingThrows = {

        strength: {
            element: strengthSaveElement,
            proficient:
                currentCharacter.strength_proficient
        },

        dexterity: {
            element: dexteritySaveElement,
            proficient:
                currentCharacter.dexterity_proficient
        },

        constitution: {
            element: constitutionSaveElement,
            proficient:
                currentCharacter.constitution_proficient
        },

        intelligence: {
            element: intelligenceSaveElement,
            proficient:
                currentCharacter.intelligence_proficient
        },

        wisdom: {
            element: wisdomSaveElement,
            proficient:
                currentCharacter.wisdom_proficient
        },

        charisma: {
            element: charismaSaveElement,
            proficient:
                currentCharacter.charisma_proficient
        }

    };


    Object.entries(savingThrows)
        .forEach(
            ([attribute, data]) => {

                if (!data.element) {
                    return;
                }

                const modifier =
                    calculateSavingThrow(
                        currentCharacter[attribute],
                        data.proficient,
                        proficiencyBonus
                    );

                data.element.textContent =
                    formatBonus(modifier);

            }
        );

}


// ============================================================
// EDITAR PERSONAGEM
// ============================================================

function openEditCharacter() {

    if (
        !editCharacterSection ||
        !currentCharacter
    ) {

        return;

    }


    const setValue =
        (id, value) => {

            const element =
                document.getElementById(id);

            if (element) {

                element.value =
                    value ?? "";

            }

        };


    const setChecked =
        (id, value) => {

            const element =
                document.getElementById(id);

            if (element) {

                element.checked =
                    Boolean(value);

            }

        };


    // --------------------------------------------------------
    // INFORMAÇÕES BÁSICAS
    // --------------------------------------------------------

    setValue(
        "edit-character-class",
        currentCharacter.character_class
    );

    setValue(
        "edit-character-level",
        currentCharacter.level
    );

    setValue(
        "edit-character-background",
        currentCharacter.background
    );

    setValue(
        "edit-character-experience",
        currentCharacter.experience
    );


    // --------------------------------------------------------
    // ATRIBUTOS
    // --------------------------------------------------------

    setValue(
        "edit-strength",
        currentCharacter.strength
    );

    setValue(
        "edit-dexterity",
        currentCharacter.dexterity
    );

    setValue(
        "edit-constitution",
        currentCharacter.constitution
    );

    setValue(
        "edit-intelligence",
        currentCharacter.intelligence
    );

    setValue(
        "edit-wisdom",
        currentCharacter.wisdom
    );

    setValue(
        "edit-charisma",
        currentCharacter.charisma
    );


    // --------------------------------------------------------
    // PROFICIÊNCIAS
    // --------------------------------------------------------

    setChecked(
        "edit-strength-proficient",
        currentCharacter.strength_proficient
    );

    setChecked(
        "edit-dexterity-proficient",
        currentCharacter.dexterity_proficient
    );

    setChecked(
        "edit-constitution-proficient",
        currentCharacter.constitution_proficient
    );

    setChecked(
        "edit-intelligence-proficient",
        currentCharacter.intelligence_proficient
    );

    setChecked(
        "edit-wisdom-proficient",
        currentCharacter.wisdom_proficient
    );

    setChecked(
        "edit-charisma-proficient",
        currentCharacter.charisma_proficient
    );


    // --------------------------------------------------------
    // RECURSOS
    // --------------------------------------------------------

    setValue(
        "edit-current-hp",
        currentCharacter.current_hp
    );

    setValue(
        "edit-max-hp",
        currentCharacter.max_hp
    );

    setValue(
        "edit-current-mana",
        currentCharacter.current_mana
    );

    setValue(
        "edit-max-mana",
        currentCharacter.max_mana
    );

    setValue(
        "edit-armor-class",
        currentCharacter.armor_class
    );

    setValue(
        "edit-proficiency-bonus",
        currentCharacter.proficiency_bonus
    );

    setValue(
        "edit-initiative-bonus",
        currentCharacter.initiative_bonus
    );

    setValue(
        "edit-passive-perception",
        currentCharacter.passive_perception
    );


    editCharacterSection.style.display =
        "block";

    editCharacterSection.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

}


// ============================================================
// CANCELAR EDIÇÃO DO PERSONAGEM
// ============================================================

function closeEditCharacter() {

    if (editCharacterSection) {

        editCharacterSection.style.display =
            "none";

    }

}


if (editCharacterButton) {

    editCharacterButton.addEventListener(
        "click",
        openEditCharacter
    );

}


if (cancelEditCharacterButton) {

    cancelEditCharacterButton.addEventListener(
        "click",
        closeEditCharacter
    );

}


// ============================================================
// SALVAR EDIÇÃO DO PERSONAGEM
// ============================================================

if (editCharacterForm) {

    editCharacterForm.addEventListener(
        "submit",
        async event => {

            event.preventDefault();


            const getValue =
                id => {

                    const element =
                        document.getElementById(id);

                    return element
                        ? element.value
                        : "";

                };


            const getChecked =
                id => {

                    const element =
                        document.getElementById(id);

                    return element
                        ? element.checked
                        : false;

                };


            // ----------------------------------------------------
            // CORPO EXATAMENTE COMPATÍVEL COM O PUT DO BACKEND
            // ----------------------------------------------------

            const body = {

                character_class:
                    getValue(
                        "edit-character-class"
                    ),

                level:
                    Number(
                        getValue(
                            "edit-character-level"
                        )
                    ),

                background:
                    getValue(
                        "edit-character-background"
                    ),

                experience:
                    Number(
                        getValue(
                            "edit-character-experience"
                        )
                    ),


                strength:
                    Number(
                        getValue(
                            "edit-strength"
                        )
                    ),

                dexterity:
                    Number(
                        getValue(
                            "edit-dexterity"
                        )
                    ),

                constitution:
                    Number(
                        getValue(
                            "edit-constitution"
                        )
                    ),

                intelligence:
                    Number(
                        getValue(
                            "edit-intelligence"
                        )
                    ),

                wisdom:
                    Number(
                        getValue(
                            "edit-wisdom"
                        )
                    ),

                charisma:
                    Number(
                        getValue(
                            "edit-charisma"
                        )
                    ),


                strength_proficient:
                    getChecked(
                        "edit-strength-proficient"
                    ),

                dexterity_proficient:
                    getChecked(
                        "edit-dexterity-proficient"
                    ),

                constitution_proficient:
                    getChecked(
                        "edit-constitution-proficient"
                    ),

                intelligence_proficient:
                    getChecked(
                        "edit-intelligence-proficient"
                    ),

                wisdom_proficient:
                    getChecked(
                        "edit-wisdom-proficient"
                    ),

                charisma_proficient:
                    getChecked(
                        "edit-charisma-proficient"
                    ),


                current_hp:
                    Number(
                        getValue(
                            "edit-current-hp"
                        )
                    ),

                max_hp:
                    Number(
                        getValue(
                            "edit-max-hp"
                        )
                    ),

                current_mana:
                    Number(
                        getValue(
                            "edit-current-mana"
                        )
                    ),

                max_mana:
                    Number(
                        getValue(
                            "edit-max-mana"
                        )
                    ),

                armor_class:
                    Number(
                        getValue(
                            "edit-armor-class"
                        )
                    ),

                proficiency_bonus:
                    Number(
                        getValue(
                            "edit-proficiency-bonus"
                        )
                    ),

                initiative_bonus:
                    Number(
                        getValue(
                            "edit-initiative-bonus"
                        )
                    ),

                passive_perception:
                    Number(
                        getValue(
                            "edit-passive-perception"
                        )
                    )

            };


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

                            body:
                                JSON.stringify(body)

                        }
                    );


                const data =
                    await response.json();


                if (!response.ok) {

                    throw new Error(
                        data.erro ||
                        data.mensagem ||
                        data.message ||
                        "Erro ao atualizar personagem."
                    );

                }


                alert(
                    "Personagem atualizado com sucesso!"
                );


                closeEditCharacter();


                await loadCharacter();

            } catch (error) {

                console.error(
                    "Erro ao atualizar personagem:",
                    error
                );

                alert(error.message);

            }

        }
    );

}


// ============================================================
// ADICIONAR ARMA
// ============================================================

function openAddWeapon() {

    if (!addWeaponSection) {
        return;
    }

    closeWeaponForms();

    addWeaponSection.style.display =
        "block";

    addWeaponSection.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

}


function closeAddWeapon() {

    if (addWeaponSection) {

        addWeaponSection.style.display =
            "none";

    }

    if (addWeaponForm) {

        addWeaponForm.reset();

    }

}


if (addWeaponButton) {

    addWeaponButton.addEventListener(
        "click",
        openAddWeapon
    );

}


if (cancelAddWeaponButton) {

    cancelAddWeaponButton.addEventListener(
        "click",
        closeAddWeapon
    );

}


if (addWeaponForm) {

    addWeaponForm.addEventListener(
        "submit",
        async event => {

            event.preventDefault();


            const getValue =
                id => {

                    const element =
                        document.getElementById(id);

                    return element
                        ? element.value
                        : "";

                };


            const getChecked =
                id => {

                    const element =
                        document.getElementById(id);

                    return element
                        ? element.checked
                        : false;

                };


            const body = {

                name:
                    getValue(
                        "weapon-name"
                    ),

                description:
                    getValue(
                        "weapon-description"
                    ),

                attack_name:
                    getValue(
                        "weapon-attack-name"
                    ),

                attack_type:
                    getValue(
                        "weapon-attack-type"
                    ),

                attribute_rule:
                    getValue(
                        "weapon-attribute-rule"
                    ),

                damage_dice_count:
                    Number(
                        getValue(
                            "weapon-dice-count"
                        )
                    ),

                damage_dice_sides:
                    Number(
                        getValue(
                            "weapon-dice-sides"
                        )
                    ),

                damage_bonus:
                    Number(
                        getValue(
                            "weapon-damage-bonus"
                        ) || 0
                    ),

                damage_type:
                    getValue(
                        "weapon-damage-type"
                    ),

                range_value:
                    getValue(
                        "weapon-range"
                    )
                        ? Number(
                            getValue(
                                "weapon-range"
                            )
                        )
                        : null,

                is_proficient:
                    getChecked(
                        "weapon-is-proficient"
                    ),

                uses_attribute_for_damage:
                    getChecked(
                        "weapon-uses-attribute-for-damage"
                    ),

                attack_description:
                    getValue(
                        "weapon-attack-description"
                    )

            };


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

                            body:
                                JSON.stringify(body)

                        }
                    );


                const data =
                    await response.json();


                if (!response.ok) {

                    throw new Error(
                        data.erro ||
                        data.mensagem ||
                        data.message ||
                        "Erro ao adicionar arma."
                    );

                }


                alert(
                    "Arma adicionada com sucesso!"
                );


                closeAddWeapon();

                await loadWeapons();

            } catch (error) {

                console.error(
                    "Erro ao adicionar arma:",
                    error
                );

                alert(error.message);

            }

        }
    );

}


// ============================================================
// EDITAR ARMA
// ============================================================

function openEditWeapon(weapon) {

    if (!editWeaponSection) {
        return;
    }

    closeWeaponForms();


    const setValue =
        (id, value) => {

            const element =
                document.getElementById(id);

            if (element) {

                element.value =
                    value ?? "";

            }

        };


    setValue(
        "edit-weapon-id",
        weapon.weapon_id
    );

    setValue(
        "edit-weapon-name",
        weapon.weapon_name
    );

    setValue(
        "edit-weapon-description",
        weapon.weapon_description
    );


    editWeaponSection.style.display =
        "block";

    editWeaponSection.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

}


function closeEditWeapon() {

    if (editWeaponSection) {

        editWeaponSection.style.display =
            "none";

    }

    if (editWeaponForm) {

        editWeaponForm.reset();

    }

}


if (cancelEditWeaponButton) {

    cancelEditWeaponButton.addEventListener(
        "click",
        closeEditWeapon
    );

}


if (editWeaponForm) {

    editWeaponForm.addEventListener(
        "submit",
        async event => {

            event.preventDefault();


            const getValue =
                id => {

                    const element =
                        document.getElementById(id);

                    return element
                        ? element.value
                        : "";

                };


            const weaponId =
                getValue(
                    "edit-weapon-id"
                );


            if (!weaponId) {

                alert(
                    "Não foi possível identificar a arma."
                );

                return;

            }


            const body = {

                name:
                    getValue(
                        "edit-weapon-name"
                    ),

                description:
                    getValue(
                        "edit-weapon-description"
                    )

            };


            try {

                const response =
                    await fetch(
                        `http://localhost:3000/api/characters/${characterId}/weapons/${weaponId}`,
                        {
                            method: "PUT",

                            headers: {

                                "Content-Type":
                                    "application/json",

                                Authorization:
                                    `Bearer ${token}`

                            },

                            body:
                                JSON.stringify(body)

                        }
                    );


                const data =
                    await response.json();


                if (!response.ok) {

                    throw new Error(
                        data.erro ||
                        data.mensagem ||
                        data.message ||
                        "Erro ao editar arma."
                    );

                }


                alert(
                    "Arma atualizada com sucesso!"
                );


                closeEditWeapon();

                await loadWeapons();

            } catch (error) {

                console.error(
                    "Erro ao editar arma:",
                    error
                );

                alert(error.message);

            }

        }
    );

}


// ============================================================
// EXCLUIR ARMA
// ============================================================

async function deleteWeapon(weapon) {

    const confirmed =
        confirm(
            `Deseja realmente excluir a arma "${weapon.weapon_name}"?`
        );


    if (!confirmed) {
        return;
    }


    try {

        const response =
            await fetch(
                `http://localhost:3000/api/characters/${characterId}/weapons/${weapon.weapon_id}`,
                {
                    method: "DELETE",

                    headers: {

                        Authorization:
                            `Bearer ${token}`

                    }

                }
            );


        const data =
            await response.json();


        if (!response.ok) {

            throw new Error(
                data.erro ||
                data.mensagem ||
                data.message ||
                "Erro ao excluir arma."
            );

        }


        alert(
            "Arma excluída com sucesso!"
        );


        await loadWeapons();

    } catch (error) {

        console.error(
            "Erro ao excluir arma:",
            error
        );

        alert(error.message);

    }

}


// ============================================================
// ADICIONAR ATAQUE
// ============================================================

function openAddAttack(weapon) {

    if (!addAttackSection) {
        return;
    }

    closeWeaponForms();


    const weaponIdElement =
        document.getElementById(
            "add-attack-weapon-id"
        );


    if (weaponIdElement) {

        weaponIdElement.value =
            weapon.weapon_id;

    }


    addAttackSection.style.display =
        "block";

    addAttackSection.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

}


function closeAddAttack() {

    if (addAttackSection) {

        addAttackSection.style.display =
            "none";

    }

    if (addAttackForm) {

        addAttackForm.reset();

    }

}


if (cancelAddAttackButton) {

    cancelAddAttackButton.addEventListener(
        "click",
        closeAddAttack
    );

}


if (addAttackForm) {

    addAttackForm.addEventListener(
        "submit",
        async event => {

            event.preventDefault();


            const getValue =
                id => {

                    const element =
                        document.getElementById(id);

                    return element
                        ? element.value
                        : "";

                };


            const getChecked =
                id => {

                    const element =
                        document.getElementById(id);

                    return element
                        ? element.checked
                        : false;

                };


            const weaponId =
                getValue(
                    "add-attack-weapon-id"
                );


            if (!weaponId) {

                alert(
                    "Não foi possível identificar a arma."
                );

                return;

            }


            const body = {

                name:
                    getValue(
                        "add-attack-name"
                    ),

                attack_type:
                    getValue(
                        "add-attack-type"
                    ),

                attribute_rule:
                    getValue(
                        "add-attack-attribute-rule"
                    ),

                damage_dice_count:
                    Number(
                        getValue(
                            "add-attack-dice-count"
                        )
                    ),

                damage_dice_sides:
                    Number(
                        getValue(
                            "add-attack-dice-sides"
                        )
                    ),

                damage_bonus:
                    Number(
                        getValue(
                            "add-attack-damage-bonus"
                        ) || 0
                    ),

                damage_type:
                    getValue(
                        "add-attack-damage-type"
                    ),

                range_value:
                    getValue(
                        "add-attack-range"
                    )
                        ? Number(
                            getValue(
                                "add-attack-range"
                            )
                        )
                        : null,

                is_proficient:
                    getChecked(
                        "add-attack-is-proficient"
                    ),

                uses_attribute_for_damage:
                    getChecked(
                        "add-attack-uses-attribute-for-damage"
                    ),

                description:
                    getValue(
                        "add-attack-description"
                    )

            };


            try {

                const response =
                    await fetch(
                        `http://localhost:3000/api/weapons/${weaponId}/attacks`,
                        {
                            method: "POST",

                            headers: {

                                "Content-Type":
                                    "application/json",

                                Authorization:
                                    `Bearer ${token}`

                            },

                            body:
                                JSON.stringify(body)

                        }
                    );


                const data =
                    await response.json();


                if (!response.ok) {

                    throw new Error(
                        data.erro ||
                        data.mensagem ||
                        data.message ||
                        "Erro ao adicionar ataque."
                    );

                }


                alert(
                    "Ataque adicionado com sucesso!"
                );


                closeAddAttack();

                await loadWeapons();

            } catch (error) {

                console.error(
                    "Erro ao adicionar ataque:",
                    error
                );

                alert(error.message);

            }

        }
    );

}


// ============================================================
// EDITAR ATAQUE
// ============================================================

function openEditAttack(
    weapon,
    attack
) {

    if (!editAttackSection) {
        return;
    }

    closeWeaponForms();


    const setValue =
        (id, value) => {

            const element =
                document.getElementById(id);

            if (element) {

                element.value =
                    value ?? "";

            }

        };


    const setChecked =
        (id, value) => {

            const element =
                document.getElementById(id);

            if (element) {

                element.checked =
                    Boolean(value);

            }

        };


    setValue(
        "edit-attack-weapon-id",
        weapon.weapon_id
    );

    setValue(
        "edit-attack-id",
        attack.attack_id ||
        attack.id
    );

    setValue(
        "edit-attack-name",
        attack.attack_name ||
        attack.name
    );

    setValue(
        "edit-attack-type",
        attack.attack_type
    );

    setValue(
        "edit-attack-attribute-rule",
        attack.attribute_rule
    );

    setValue(
        "edit-attack-dice-count",
        attack.damage_dice_count
    );

    setValue(
        "edit-attack-dice-sides",
        attack.damage_dice_sides
    );

    setValue(
        "edit-attack-damage-bonus",
        attack.damage_bonus ?? 0
    );

    setValue(
        "edit-attack-damage-type",
        attack.damage_type
    );

    setValue(
        "edit-attack-range",
        attack.range_value ?? ""
    );

    setChecked(
        "edit-attack-is-proficient",
        attack.is_proficient
    );

    setChecked(
        "edit-attack-uses-attribute-for-damage",
        attack.uses_attribute_for_damage
    );

    setValue(
        "edit-attack-description",
        attack.attack_description ||
        attack.description ||
        ""
    );


    editAttackSection.style.display =
        "block";

    editAttackSection.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

}


function closeEditAttack() {

    if (editAttackSection) {

        editAttackSection.style.display =
            "none";

    }

    if (editAttackForm) {

        editAttackForm.reset();

    }

}


if (cancelEditAttackButton) {

    cancelEditAttackButton.addEventListener(
        "click",
        closeEditAttack
    );

}


if (editAttackForm) {

    editAttackForm.addEventListener(
        "submit",
        async event => {

            event.preventDefault();


            const getValue =
                id => {

                    const element =
                        document.getElementById(id);

                    return element
                        ? element.value
                        : "";

                };


            const getChecked =
                id => {

                    const element =
                        document.getElementById(id);

                    return element
                        ? element.checked
                        : false;

                };


            const weaponId =
                getValue(
                    "edit-attack-weapon-id"
                );

            const attackId =
                getValue(
                    "edit-attack-id"
                );


            if (
                !weaponId ||
                !attackId
            ) {

                alert(
                    "Não foi possível identificar o ataque."
                );

                return;

            }


            const body = {

                name:
                    getValue(
                        "edit-attack-name"
                    ),

                attack_type:
                    getValue(
                        "edit-attack-type"
                    ),

                attribute_rule:
                    getValue(
                        "edit-attack-attribute-rule"
                    ),

                damage_dice_count:
                    Number(
                        getValue(
                            "edit-attack-dice-count"
                        )
                    ),

                damage_dice_sides:
                    Number(
                        getValue(
                            "edit-attack-dice-sides"
                        )
                    ),

                damage_bonus:
                    Number(
                        getValue(
                            "edit-attack-damage-bonus"
                        ) || 0
                    ),

                damage_type:
                    getValue(
                        "edit-attack-damage-type"
                    ),

                range_value:
                    getValue(
                        "edit-attack-range"
                    )
                        ? Number(
                            getValue(
                                "edit-attack-range"
                            )
                        )
                        : null,

                is_proficient:
                    getChecked(
                        "edit-attack-is-proficient"
                    ),

                uses_attribute_for_damage:
                    getChecked(
                        "edit-attack-uses-attribute-for-damage"
                    ),

                description:
                    getValue(
                        "edit-attack-description"
                    )

            };


            try {

                const response =
                    await fetch(
                        `http://localhost:3000/api/weapons/${weaponId}/attacks/${attackId}`,
                        {
                            method: "PUT",

                            headers: {

                                "Content-Type":
                                    "application/json",

                                Authorization:
                                    `Bearer ${token}`

                            },

                            body:
                                JSON.stringify(body)

                        }
                    );


                const data =
                    await response.json();


                if (!response.ok) {

                    throw new Error(
                        data.erro ||
                        data.mensagem ||
                        data.message ||
                        "Erro ao editar ataque."
                    );

                }


                alert(
                    "Ataque atualizado com sucesso!"
                );


                closeEditAttack();

                await loadWeapons();

            } catch (error) {

                console.error(
                    "Erro ao editar ataque:",
                    error
                );

                alert(error.message);

            }

        }
    );

}


// ============================================================
// EXCLUIR ATAQUE
// ============================================================

async function deleteAttack(
    weapon,
    attack
) {

    const attackId =
        attack.attack_id ||
        attack.id;


    const confirmed =
        confirm(
            `Deseja realmente excluir o ataque "${attack.attack_name || attack.name}"?`
        );


    if (!confirmed) {
        return;
    }


    try {

        const response =
            await fetch(
                `http://localhost:3000/api/weapons/${weapon.weapon_id}/attacks/${attackId}`,
                {
                    method: "DELETE",

                    headers: {

                        Authorization:
                            `Bearer ${token}`

                    }

                }
            );


        const data =
            await response.json();


        if (!response.ok) {

            throw new Error(
                data.erro ||
                data.mensagem ||
                data.message ||
                "Erro ao excluir ataque."
            );

        }


        alert(
            "Ataque excluído com sucesso!"
        );


        await loadWeapons();

    } catch (error) {

        console.error(
            "Erro ao excluir ataque:",
            error
        );

        alert(error.message);

    }

}


// ============================================================
// CRIAR ELEMENTO DE ATAQUE
// ============================================================

function createAttackElement(
    weapon,
    attack
) {

    const attackElement =
        document.createElement("div");

    attackElement.className =
        "weapon-attack";


    const attackTypeLabels = {

        MELEE: "Corpo a corpo",

        RANGED: "À distância",

        THROWN: "Arremesso"

    };


    const attributeLabels = {

        STRENGTH: "Força",

        DEXTERITY: "Destreza",

        FINESSE: "Acuidade",

        NONE: "Nenhum"

    };


    attackElement.innerHTML = `

        <div class="weapon-attack-header">

            <h4>
                ${escapeHtml(
                    attack.attack_name ||
                    attack.name ||
                    "Ataque"
                )}
            </h4>

        </div>


        <div class="weapon-attack-info">

            <p>
                <strong>Tipo:</strong>
                ${escapeHtml(
                    attackTypeLabels[
                        attack.attack_type
                    ] ||
                    attack.attack_type ||
                    "—"
                )}
            </p>


            <p>
                <strong>Atributo:</strong>
                ${escapeHtml(
                    attributeLabels[
                        attack.attribute_rule
                    ] ||
                    attack.attribute_rule ||
                    "—"
                )}
            </p>


            <p>
                <strong>Dano:</strong>
                ${attack.damage_dice_count || 1}d${attack.damage_dice_sides || 1}
                ${formatBonus(
                    attack.damage_bonus || 0
                )}
                ${
                    attack.damage_type
                        ? ` ${escapeHtml(
                            attack.damage_type
                        )}`
                        : ""
                }
            </p>


            <p>
                <strong>Alcance:</strong>
                ${
                    attack.range_value !== null &&
                    attack.range_value !== undefined
                        ? `${attack.range_value}`
                        : "—"
                }
            </p>


            <p>
                <strong>Proficiência:</strong>
                ${
                    attack.is_proficient
                        ? "Sim"
                        : "Não"
                }
            </p>


            ${
                attack.attack_description
                    ? `
                        <p>
                            <strong>Descrição:</strong>
                            ${escapeHtml(
                                attack.attack_description
                            )}
                        </p>
                    `
                    : ""
            }

        </div>


        <div class="weapon-attack-actions">

            <button
                type="button"
                class="roll-attack-button"
            >
                Rolar ataque
            </button>


            <button
                type="button"
                class="roll-damage-button"
            >
                Rolar dano
            </button>


            <button
                type="button"
                class="edit-attack-button"
            >
                Editar ataque
            </button>


            <button
                type="button"
                class="delete-attack-button"
            >
                Excluir ataque
            </button>

        </div>

    `;


    attackElement
        .querySelector(
            ".roll-attack-button"
        )
        .addEventListener(
            "click",
            () => {

                rollWeaponAttack(
                    weapon,
                    attack
                );

            }
        );


    attackElement
        .querySelector(
            ".roll-damage-button"
        )
        .addEventListener(
            "click",
            () => {

                rollWeaponDamage(
                    weapon,
                    attack
                );

            }
        );


    attackElement
        .querySelector(
            ".edit-attack-button"
        )
        .addEventListener(
            "click",
            () => {

                openEditAttack(
                    weapon,
                    attack
                );

            }
        );


    attackElement
        .querySelector(
            ".delete-attack-button"
        )
        .addEventListener(
            "click",
            () => {

                deleteAttack(
                    weapon,
                    attack
                );

            }
        );


    return attackElement;

}


// ============================================================
// CARREGAR ARMAS
// ============================================================

async function loadWeapons() {

    if (!weaponsContainer) {
        return;
    }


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

            throw new Error(
                data.erro ||
                data.mensagem ||
                data.message ||
                "Erro ao carregar armas."
            );

        }


        const rows =
            data.weapons || [];


        weaponsContainer.innerHTML =
            "";


        if (rows.length === 0) {

            weaponsContainer.innerHTML = `

                <p class="empty-weapons-message">
                    Nenhuma arma cadastrada.
                </p>

            `;

            return;

        }


        // --------------------------------------------------------
        // AGRUPA AS LINHAS PELO weapon_id
        // --------------------------------------------------------

        const weaponsMap =
            new Map();


        rows.forEach(row => {

            if (
                !weaponsMap.has(
                    row.weapon_id
                )
            ) {

                weaponsMap.set(
                    row.weapon_id,
                    {

                        weapon_id:
                            row.weapon_id,

                        weapon_name:
                            row.weapon_name,

                        weapon_description:
                            row.weapon_description,

                        attacks: []

                    }
                );

            }


            if (
                row.attack_id !== null
            ) {

                weaponsMap
                    .get(row.weapon_id)
                    .attacks
                    .push({

                        attack_id:
                            row.attack_id,

                        attack_name:
                            row.attack_name,

                        attack_type:
                            row.attack_type,

                        attribute_rule:
                            row.attribute_rule,

                        damage_dice_count:
                            row.damage_dice_count,

                        damage_dice_sides:
                            row.damage_dice_sides,

                        damage_type:
                            row.damage_type,

                        is_proficient:
                            row.is_proficient,

                        attack_description:
                            row.attack_description,

                        range_value:
                            row.range_value,

                        damage_bonus:
                            row.damage_bonus,

                        uses_attribute_for_damage:
                            row.uses_attribute_for_damage

                    });

            }

        });


        // --------------------------------------------------------
        // CRIA AS ARMAS
        // --------------------------------------------------------

        weaponsMap.forEach(
            weapon => {

                const weaponElement =
                    document.createElement(
                        "div"
                    );


                weaponElement.className =
                    "weapon-card";


                weaponElement.innerHTML = `

                    <div class="weapon-header">

                        <div>

                            <h3>
                                ${escapeHtml(
                                    weapon.weapon_name
                                )}
                            </h3>


                            ${
                                weapon.weapon_description
                                    ? `
                                        <p>
                                            ${escapeHtml(
                                                weapon.weapon_description
                                            )}
                                        </p>
                                    `
                                    : ""
                            }

                        </div>


                        <div class="weapon-actions">

                            <button
                                type="button"
                                class="edit-weapon-button"
                            >
                                Editar arma
                            </button>


                            <button
                                type="button"
                                class="add-attack-button"
                            >
                                Adicionar ataque
                            </button>


                            <button
                                type="button"
                                class="delete-weapon-button"
                            >
                                Excluir arma
                            </button>

                        </div>

                    </div>


                    <div class="weapon-attacks-container"></div>

                `;


                const attacksContainer =
                    weaponElement.querySelector(
                        ".weapon-attacks-container"
                    );


                if (
                    weapon.attacks.length === 0
                ) {

                    attacksContainer.innerHTML = `

                        <p>
                            Nenhum ataque cadastrado para esta arma.
                        </p>

                    `;

                } else {

                    weapon.attacks.forEach(
                        attack => {

                            attacksContainer.appendChild(
                                createAttackElement(
                                    weapon,
                                    attack
                                )
                            );

                        }
                    );

                }


                weaponElement
                    .querySelector(
                        ".edit-weapon-button"
                    )
                    .addEventListener(
                        "click",
                        () => {

                            openEditWeapon(
                                weapon
                            );

                        }
                    );


                weaponElement
                    .querySelector(
                        ".add-attack-button"
                    )
                    .addEventListener(
                        "click",
                        () => {

                            openAddAttack(
                                weapon
                            );

                        }
                    );


                weaponElement
                    .querySelector(
                        ".delete-weapon-button"
                    )
                    .addEventListener(
                        "click",
                        () => {

                            deleteWeapon(
                                weapon
                            );

                        }
                    );


                weaponsContainer.appendChild(
                    weaponElement
                );

            }
        );

    } catch (error) {

        console.error(
            "Erro ao carregar armas:",
            error
        );


        weaponsContainer.innerHTML = `

            <p>
                Não foi possível carregar as armas.
            </p>

        `;

    }

}


// ============================================================
// CONTROLE DOS FORMULÁRIOS DE ARMAS
// ============================================================

function closeWeaponForms() {

    if (addWeaponSection) {

        addWeaponSection.style.display =
            "none";

    }

    if (editWeaponSection) {

        editWeaponSection.style.display =
            "none";

    }

    if (addAttackSection) {

        addAttackSection.style.display =
            "none";

    }

    if (editAttackSection) {

        editAttackSection.style.display =
            "none";

    }

}


// ============================================================
// BOTÕES GERAIS
// ============================================================

if (backButton) {

    backButton.addEventListener(
        "click",
        () => {

            window.location.href =
                "personagens.html";

        }
    );

}


// ============================================================
// ESCAPE HTML
// ============================================================

function escapeHtml(value) {

    if (
        value === null ||
        value === undefined
    ) {

        return "";

    }


    return String(value)
        .replace(
            /&/g,
            "&amp;"
        )
        .replace(
            /</g,
            "&lt;"
        )
        .replace(
            />/g,
            "&gt;"
        )
        .replace(
            /"/g,
            "&quot;"
        )
        .replace(
            /'/g,
            "&#039;"
        );

}


// ============================================================
// INICIALIZAÇÃO
// ============================================================

loadCharacter();

loadWeapons();
