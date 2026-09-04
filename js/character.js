const token = localStorage.getItem("newworld_token");

let currentCharacter = null;

const characterId = new URLSearchParams(window.location.search).get("id");

// ============================================================
// ELEMENTOS DA PÁGINA
// ============================================================

const characterNameElement = document.getElementById("character-name");
const characterClassElement = document.getElementById("character-class");
const characterLevelElement = document.getElementById("character-level");

const strengthElement = document.getElementById("strength");
const dexterityElement = document.getElementById("dexterity");
const constitutionElement = document.getElementById("constitution");
const intelligenceElement = document.getElementById("intelligence");
const wisdomElement = document.getElementById("wisdom");
const charismaElement = document.getElementById("charisma");

const hpElement = document.getElementById("hp");
const maxHpElement = document.getElementById("max-hp");
const armorClassElement = document.getElementById("armor-class");
const speedElement = document.getElementById("speed");

const strengthSaveElement = document.getElementById("strength-save");
const dexteritySaveElement = document.getElementById("dexterity-save");
const constitutionSaveElement = document.getElementById("constitution-save");
const intelligenceSaveElement = document.getElementById("intelligence-save");
const wisdomSaveElement = document.getElementById("wisdom-save");
const charismaSaveElement = document.getElementById("charisma-save");

const editCharacterSection = document.getElementById("edit-character-section");
const editCharacterForm = document.getElementById("edit-character-form");

const backButton = document.getElementById("back-button");
const editCharacterButton = document.getElementById("edit-character-button");

const addWeaponButton = document.getElementById("add-weapon-button");
const addWeaponSection = document.getElementById("add-weapon-section");
const addWeaponForm = document.getElementById("add-weapon-form");
const cancelAddWeaponButton = document.getElementById("cancel-add-weapon");

const editWeaponSection = document.getElementById("edit-weapon-section");
const editWeaponForm = document.getElementById("edit-weapon-form");
const cancelEditWeaponButton = document.getElementById("cancel-edit-weapon");

const addAttackSection = document.getElementById("add-attack-section");
const addAttackForm = document.getElementById("add-attack-form");
const cancelAddAttackButton = document.getElementById("cancel-add-attack");

const editAttackSection = document.getElementById("edit-attack-section");
const editAttackForm = document.getElementById("edit-attack-form");
const cancelEditAttackButton = document.getElementById("cancel-edit-attack");

const weaponsContainer = document.getElementById("weapons-container");

// ============================================================
// AUTENTICAÇÃO / VALIDAÇÃO
// ============================================================

if (!token) {
    window.location.href = "login.html";
}

if (!characterId) {
    window.location.href = "characters.html";
}

// ============================================================
// FUNÇÕES DE CÁLCULO
// ============================================================

function calculateModifier(attributeValue) {
    return Math.floor((Number(attributeValue) - 10) / 2);
}

function calculateSavingThrow(
    attributeValue,
    proficient,
    proficiencyBonusValue
) {
    const modifier = calculateModifier(attributeValue);

    if (proficient) {
        return modifier + Number(proficiencyBonusValue || 0);
    }

    return modifier;
}

function formatBonus(value) {
    const number = Number(value || 0);

    if (number >= 0) {
        return `+${number}`;
    }

    return `${number}`;
}

// ============================================================
// DADOS / ROLAGENS
// ============================================================

function rollDice(count, sides) {
    const rolls = [];
    let total = 0;

    for (let i = 0; i < count; i++) {
        const roll = Math.floor(Math.random() * sides) + 1;

        rolls.push(roll);
        total += roll;
    }

    return {
        rolls,
        total
    };
}

// ============================================================
// ARMAS
// ============================================================

function getWeaponAttributeModifier(attributeRule) {
    if (!currentCharacter) {
        return 0;
    }

    const rule = String(attributeRule || "").toUpperCase();

    switch (rule) {
        case "STRENGTH":
        case "FORÇA":
        case "FORCA":
            return calculateModifier(currentCharacter.strength);

        case "DEXTERITY":
        case "DESTREZA":
            return calculateModifier(currentCharacter.dexterity);

        case "FINESSE":
        case "STRENGTH_OR_DEXTERITY":
        case "FORÇA OU DESTREZA":
        case "FORCA OU DESTREZA":
            return Math.max(
                calculateModifier(currentCharacter.strength),
                calculateModifier(currentCharacter.dexterity)
            );

        case "NONE":
        default:
            return 0;
    }
}

function formatAttackType(type) {
    switch (String(type || "").toUpperCase()) {
        case "MELEE":
            return "Corpo a corpo";

        case "RANGED":
            return "À distância";

        case "THROWN":
            return "Arremesso";

        default:
            return type || "Não definido";
    }
}

function formatAttributeRule(rule) {
    switch (String(rule || "").toUpperCase()) {
        case "STRENGTH":
            return "Força";

        case "DEXTERITY":
            return "Destreza";

        case "FINESSE":
            return "Força ou Destreza";

        case "NONE":
            return "Nenhum";

        default:
            return rule || "Não definido";
    }
}

function formatWeaponDamage(attack) {
    const diceCount = Number(attack.damage_dice_count || 0);
    const diceSides = Number(attack.damage_dice_sides || 0);
    const damageBonus = Number(attack.damage_bonus || 0);

    let result = `${diceCount}d${diceSides}`;

    if (attack.uses_attribute_for_damage) {
        result += " + modificador do atributo";
    }

    if (damageBonus !== 0) {
        result += ` ${damageBonus > 0 ? "+" : "-"} ${Math.abs(damageBonus)}`;
    }

    return result;
}

// ============================================================
// ROLAGEM DE ATAQUE
// ============================================================

function rollWeaponAttack(weapon, attack) {
    if (!currentCharacter) {
        return;
    }

    const d20 = Math.floor(Math.random() * 20) + 1;

    const attributeModifier = getWeaponAttributeModifier(
        attack.attribute_rule
    );

    const proficiencyBonus = attack.is_proficient
        ? Number(currentCharacter.proficiency_bonus || 0)
        : 0;

    const total =
        d20 +
        attributeModifier +
        proficiencyBonus;

    let message = "";

    if (d20 === 20) {
        message = `CRÍTICO!\n\n`;
    } else if (d20 === 1) {
        message = `FALHA CRÍTICA!\n\n`;
    }

    message +=
        `${weapon.weapon_name || weapon.name} — ${attack.name}\n\n` +
        `D20: ${d20}\n` +
        `Modificador do atributo: ${formatBonus(attributeModifier)}\n` +
        `Proficiência: ${formatBonus(proficiencyBonus)}\n\n` +
        `Total: ${total}`;

    alert(message);
}

// ============================================================
// ROLAGEM DE DANO
// ============================================================

function rollWeaponDamage(weapon, attack) {
    if (!currentCharacter) {
        return;
    }

    const diceCount = Number(attack.damage_dice_count || 0);
    const diceSides = Number(attack.damage_dice_sides || 0);
    const damageBonus = Number(attack.damage_bonus || 0);

    if (diceCount <= 0 || diceSides <= 0) {
        alert("Os dados de dano desta arma não são válidos.");
        return;
    }

    const result = rollDice(diceCount, diceSides);

    let attributeModifier = 0;

    if (attack.uses_attribute_for_damage) {
        attributeModifier = getWeaponAttributeModifier(
            attack.attribute_rule
        );
    }

    const total =
        result.total +
        damageBonus +
        attributeModifier;

    let message =
        `${weapon.weapon_name || weapon.name} — ${attack.name}\n\n` +
        `Dados: ${diceCount}d${diceSides}\n` +
        `Rolagens: ${result.rolls.join(", ")}\n` +
        `Total dos dados: ${result.total}\n`;

    if (attack.uses_attribute_for_damage) {
        message +=
            `Modificador do atributo: ${formatBonus(attributeModifier)}\n`;
    }

    if (damageBonus !== 0) {
        message +=
            `Bônus de dano: ${formatBonus(damageBonus)}\n`;
    }

    message += `\nDano total: ${total}`;

    if (attack.damage_type) {
        message += `\nTipo: ${attack.damage_type}`;
    }

    alert(message);
}

// ============================================================
// CARREGAR PERSONAGEM
// ============================================================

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

        if (!response.ok) {
            throw new Error("Não foi possível carregar o personagem.");
        }

        const data = await response.json();

        currentCharacter = data.character || data;

        characterNameElement.textContent =
            currentCharacter.name || "Sem nome";

        if (characterClassElement) {
            characterClassElement.textContent =
                currentCharacter.class || "Não definida";
        }

        if (characterLevelElement) {
            characterLevelElement.textContent =
                currentCharacter.level ?? 1;
        }

        if (strengthElement) {
            strengthElement.textContent =
                currentCharacter.strength ?? 10;
        }

        if (dexterityElement) {
            dexterityElement.textContent =
                currentCharacter.dexterity ?? 10;
        }

        if (constitutionElement) {
            constitutionElement.textContent =
                currentCharacter.constitution ?? 10;
        }

        if (intelligenceElement) {
            intelligenceElement.textContent =
                currentCharacter.intelligence ?? 10;
        }

        if (wisdomElement) {
            wisdomElement.textContent =
                currentCharacter.wisdom ?? 10;
        }

        if (charismaElement) {
            charismaElement.textContent =
                currentCharacter.charisma ?? 10;
        }

        if (hpElement) {
            hpElement.textContent =
                currentCharacter.hp ?? 0;
        }

        if (maxHpElement) {
            maxHpElement.textContent =
                currentCharacter.max_hp ?? 0;
        }

        if (armorClassElement) {
            armorClassElement.textContent =
                currentCharacter.armor_class ?? 0;
        }

        if (speedElement) {
            speedElement.textContent =
                currentCharacter.speed ?? 0;
        }

        updateSavingThrows();

    } catch (error) {
        console.error("Erro ao carregar personagem:", error);

        alert(
            error.message ||
            "Erro ao carregar os dados do personagem."
        );
    }
}

// ============================================================
// TESTES DE RESISTÊNCIA
// ============================================================

function updateSavingThrows() {
    if (!currentCharacter) {
        return;
    }

    const proficiencyBonus =
        Number(currentCharacter.proficiency_bonus || 0);

    const savingThrows = [
        {
            element: strengthSaveElement,
            attribute: currentCharacter.strength,
            proficient: currentCharacter.strength_save_proficient
        },
        {
            element: dexteritySaveElement,
            attribute: currentCharacter.dexterity,
            proficient: currentCharacter.dexterity_save_proficient
        },
        {
            element: constitutionSaveElement,
            attribute: currentCharacter.constitution,
            proficient: currentCharacter.constitution_save_proficient
        },
        {
            element: intelligenceSaveElement,
            attribute: currentCharacter.intelligence,
            proficient: currentCharacter.intelligence_save_proficient
        },
        {
            element: wisdomSaveElement,
            attribute: currentCharacter.wisdom,
            proficient: currentCharacter.wisdom_save_proficient
        },
        {
            element: charismaSaveElement,
            attribute: currentCharacter.charisma,
            proficient: currentCharacter.charisma_save_proficient
        }
    ];

    savingThrows.forEach(save => {
        if (!save.element) {
            return;
        }

        const value = calculateSavingThrow(
            save.attribute,
            save.proficient,
            proficiencyBonus
        );

        save.element.textContent = formatBonus(value);
    });
}

// ============================================================
// EDITAR PERSONAGEM
// ============================================================

function openEditCharacter() {
    if (!currentCharacter || !editCharacterSection) {
        return;
    }

    const fields = {
        "edit-name": currentCharacter.name,
        "edit-class": currentCharacter.class,
        "edit-level": currentCharacter.level,
        "edit-strength": currentCharacter.strength,
        "edit-dexterity": currentCharacter.dexterity,
        "edit-constitution": currentCharacter.constitution,
        "edit-intelligence": currentCharacter.intelligence,
        "edit-wisdom": currentCharacter.wisdom,
        "edit-charisma": currentCharacter.charisma,
        "edit-hp": currentCharacter.hp,
        "edit-max-hp": currentCharacter.max_hp,
        "edit-armor-class": currentCharacter.armor_class,
        "edit-speed": currentCharacter.speed,
        "edit-proficiency-bonus": currentCharacter.proficiency_bonus
    };

    Object.entries(fields).forEach(([id, value]) => {
        const element = document.getElementById(id);

        if (element) {
            element.value = value ?? "";
        }
    });

    const proficiencyFields = {
        "edit-strength-save-proficient":
            currentCharacter.strength_save_proficient,

        "edit-dexterity-save-proficient":
            currentCharacter.dexterity_save_proficient,

        "edit-constitution-save-proficient":
            currentCharacter.constitution_save_proficient,

        "edit-intelligence-save-proficient":
            currentCharacter.intelligence_save_proficient,

        "edit-wisdom-save-proficient":
            currentCharacter.wisdom_save_proficient,

        "edit-charisma-save-proficient":
            currentCharacter.charisma_save_proficient
    };

    Object.entries(proficiencyFields).forEach(([id, value]) => {
        const element = document.getElementById(id);

        if (element) {
            element.checked = Boolean(value);
        }
    });

    editCharacterSection.style.display = "block";

    editCharacterSection.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}

// ============================================================
// FORMULÁRIO DE EDIÇÃO DO PERSONAGEM
// ============================================================

if (editCharacterForm) {
    editCharacterForm.addEventListener("submit", async event => {
        event.preventDefault();

        const getValue = id => {
            const element = document.getElementById(id);
            return element ? element.value : "";
        };

        const getChecked = id => {
            const element = document.getElementById(id);
            return element ? element.checked : false;
        };

        const body = {
            name: getValue("edit-name"),
            class: getValue("edit-class"),
            level: Number(getValue("edit-level")),
            strength: Number(getValue("edit-strength")),
            dexterity: Number(getValue("edit-dexterity")),
            constitution: Number(getValue("edit-constitution")),
            intelligence: Number(getValue("edit-intelligence")),
            wisdom: Number(getValue("edit-wisdom")),
            charisma: Number(getValue("edit-charisma")),
            hp: Number(getValue("edit-hp")),
            max_hp: Number(getValue("edit-max-hp")),
            armor_class: Number(getValue("edit-armor-class")),
            speed: Number(getValue("edit-speed")),
            proficiency_bonus: Number(
                getValue("edit-proficiency-bonus")
            ),

            strength_save_proficient: getChecked(
                "edit-strength-save-proficient"
            ),

            dexterity_save_proficient: getChecked(
                "edit-dexterity-save-proficient"
            ),

            constitution_save_proficient: getChecked(
                "edit-constitution-save-proficient"
            ),

            intelligence_save_proficient: getChecked(
                "edit-intelligence-save-proficient"
            ),

            wisdom_save_proficient: getChecked(
                "edit-wisdom-save-proficient"
            ),

            charisma_save_proficient: getChecked(
                "edit-charisma-save-proficient"
            )
        };

        try {
            const response = await fetch(
                `http://localhost:3000/api/characters/${characterId}`,
                {
                    method: "PUT",

                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`
                    },

                    body: JSON.stringify(body)
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.mensagem ||
                    data.message ||
                    "Erro ao atualizar personagem."
                );
            }

            alert("Personagem atualizado com sucesso!");

            editCharacterSection.style.display = "none";

            await loadCharacter();

        } catch (error) {
            console.error(
                "Erro ao atualizar personagem:",
                error
            );

            alert(error.message);
        }
    });
}

// ============================================================
// ADICIONAR ARMA
// ============================================================

function openAddWeapon() {
    if (!addWeaponSection) {
        return;
    }

    closeWeaponForms();

    addWeaponSection.style.display = "block";

    addWeaponSection.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}

function closeAddWeapon() {
    if (addWeaponSection) {
        addWeaponSection.style.display = "none";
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

            const getValue = id => {
                const element = document.getElementById(id);
                return element ? element.value : "";
            };

            const getChecked = id => {
                const element = document.getElementById(id);
                return element ? element.checked : false;
            };

            const body = {
                name: getValue("weapon-name"),
                description: getValue("weapon-description"),

                attack_name:
                    getValue("weapon-attack-name"),

                attack_type:
                    getValue("weapon-attack-type"),

                attribute_rule:
                    getValue("weapon-attribute-rule"),

                damage_dice_count:
                    Number(getValue("weapon-dice-count")),

                damage_dice_sides:
                    Number(getValue("weapon-dice-sides")),

                damage_bonus:
                    Number(
                        getValue("weapon-damage-bonus") || 0
                    ),

                damage_type:
                    getValue("weapon-damage-type"),

                range_value:
                    getValue("weapon-range")
                        ? Number(getValue("weapon-range"))
                        : null,

                is_proficient:
                    getChecked("weapon-is-proficient"),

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
                const response = await fetch(
                    `http://localhost:3000/api/characters/${characterId}/weapons`,
                    {
                        method: "POST",

                        headers: {
                            "Content-Type": "application/json",
                            Authorization: `Bearer ${token}`
                        },

                        body: JSON.stringify(body)
                    }
                );

                const data = await response.json();

                if (!response.ok) {
                    throw new Error(
                        data.mensagem ||
                        data.message ||
                        "Erro ao adicionar arma."
                    );
                }

                alert("Arma adicionada com sucesso!");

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

    const weaponIdElement =
        document.getElementById("edit-weapon-id");

    const nameElement =
        document.getElementById("edit-weapon-name");

    const descriptionElement =
        document.getElementById("edit-weapon-description");

    if (weaponIdElement) {
        weaponIdElement.value = weapon.weapon_id;
    }

    if (nameElement) {
        nameElement.value =
            weapon.weapon_name || "";
    }

    if (descriptionElement) {
        descriptionElement.value =
            weapon.weapon_description || "";
    }

    editWeaponSection.style.display = "block";

    editWeaponSection.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}

function closeEditWeapon() {
    if (editWeaponSection) {
        editWeaponSection.style.display = "none";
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

            const weaponId =
                document.getElementById(
                    "edit-weapon-id"
                )?.value;

            const name =
                document.getElementById(
                    "edit-weapon-name"
                )?.value;

            const description =
                document.getElementById(
                    "edit-weapon-description"
                )?.value;

            if (!weaponId) {
                alert("ID da arma não encontrado.");
                return;
            }

            try {
                const response = await fetch(
                    `http://localhost:3000/api/characters/${characterId}/weapons/${weaponId}`,
                    {
                        method: "PUT",

                        headers: {
                            "Content-Type": "application/json",
                            Authorization: `Bearer ${token}`
                        },

                        body: JSON.stringify({
                            name,
                            description
                        })
                    }
                );

                const data = await response.json();

                if (!response.ok) {
                    throw new Error(
                        data.mensagem ||
                        data.message ||
                        "Erro ao editar arma."
                    );
                }

                alert("Arma atualizada com sucesso!");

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
    const confirmed = confirm(
        `Tem certeza que deseja excluir a arma "${weapon.weapon_name}"?\n\n` +
        `Todos os ataques dessa arma também serão excluídos.`
    );

    if (!confirmed) {
        return;
    }

    try {
        const response = await fetch(
            `http://localhost:3000/api/characters/${characterId}/weapons/${weapon.weapon_id}`,
            {
                method: "DELETE",

                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(
                data.mensagem ||
                data.message ||
                "Erro ao excluir arma."
            );
        }

        alert("Arma excluída com sucesso!");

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
        weaponIdElement.value = weapon.weapon_id;
    }

    addAttackSection.style.display = "block";

    addAttackSection.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}

function closeAddAttack() {
    if (addAttackSection) {
        addAttackSection.style.display = "none";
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

            const getValue = id => {
                const element = document.getElementById(id);
                return element ? element.value : "";
            };

            const getChecked = id => {
                const element = document.getElementById(id);
                return element ? element.checked : false;
            };

            const weaponId =
                getValue("add-attack-weapon-id");

            if (!weaponId) {
                alert("Arma não identificada.");
                return;
            }

            const body = {
                name:
                    getValue("add-attack-name"),

                attack_type:
                    getValue("add-attack-type"),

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
                const response = await fetch(
                    `http://localhost:3000/api/weapons/${weaponId}/attacks`,
                    {
                        method: "POST",

                        headers: {
                            "Content-Type": "application/json",
                            Authorization: `Bearer ${token}`
                        },

                        body: JSON.stringify(body)
                    }
                );

                const data = await response.json();

                if (!response.ok) {
                    throw new Error(
                        data.mensagem ||
                        data.message ||
                        "Erro ao adicionar ataque."
                    );
                }

                alert("Ataque adicionado com sucesso!");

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

function openEditAttack(weapon, attack) {
    if (!editAttackSection) {
        return;
    }

    closeWeaponForms();

    const setValue = (id, value) => {
        const element = document.getElementById(id);

        if (element) {
            element.value = value ?? "";
        }
    };

    const setChecked = (id, value) => {
        const element = document.getElementById(id);

        if (element) {
            element.checked = Boolean(value);
        }
    };

    setValue(
        "edit-attack-weapon-id",
        weapon.weapon_id
    );

    setValue(
        "edit-attack-id",
        attack.attack_id || attack.id
    );

    setValue(
        "edit-attack-name",
        attack.attack_name || attack.name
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

    editAttackSection.style.display = "block";

    editAttackSection.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}

function closeEditAttack() {
    if (editAttackSection) {
        editAttackSection.style.display = "none";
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

            const getValue = id => {
                const element = document.getElementById(id);
                return element ? element.value : "";
            };

            const getChecked = id => {
                const element = document.getElementById(id);
                return element ? element.checked : false;
            };

            const weaponId =
                getValue("edit-attack-weapon-id");

            const attackId =
                getValue("edit-attack-id");

            if (!weaponId || !attackId) {
                alert(
                    "Não foi possível identificar o ataque."
                );

                return;
            }

            const body = {
                name:
                    getValue("edit-attack-name"),

                attack_type:
                    getValue("edit-attack-type"),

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
                const response = await fetch(
                    `http://localhost:3000/api/weapons/${weaponId}/attacks/${attackId}`,
                    {
                        method: "PUT",

                        headers: {
                            "Content-Type": "application/json",
                            Authorization: `Bearer ${token}`
                        },

                        body: JSON.stringify(body)
                    }
                );

                const data = await response.json();

                if (!response.ok) {
                    throw new Error(
                        data.mensagem ||
                        data.message ||
                        "Erro ao editar ataque."
                    );
                }

                alert("Ataque atualizado com sucesso!");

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

async function deleteAttack(weapon, attack) {
    const attackId =
        attack.attack_id || attack.id;

    const attackName =
        attack.attack_name ||
        attack.name ||
        "este ataque";

    const confirmed = confirm(
        `Tem certeza que deseja excluir o ataque "${attackName}"?`
    );

    if (!confirmed) {
        return;
    }

    try {
        const response = await fetch(
            `http://localhost:3000/api/weapons/${weapon.weapon_id}/attacks/${attackId}`,
            {
                method: "DELETE",

                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(
                data.mensagem ||
                data.message ||
                "Erro ao excluir ataque."
            );
        }

        alert("Ataque excluído com sucesso!");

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
// FORMATAÇÃO DE ATAQUE
// ============================================================

function createAttackElement(weapon, attack) {
    const attackElement =
        document.createElement("div");

    attackElement.className = "weapon-attack";

    const attackName =
        attack.attack_name ||
        attack.name ||
        "Ataque";

    const attackType =
        formatAttackType(
            attack.attack_type
        );

    const attributeRule =
        formatAttributeRule(
            attack.attribute_rule
        );

    const damage =
        formatWeaponDamage(attack);

    const proficiency =
        attack.is_proficient
            ? "Sim"
            : "Não";

    let rangeText = "";

    if (
        attack.range_value !== null &&
        attack.range_value !== undefined &&
        attack.range_value !== ""
    ) {
        rangeText =
            `<div><strong>Alcance:</strong> ${attack.range_value}</div>`;
    }

    attackElement.innerHTML = `
        <div class="weapon-attack-header">
            <h4>${escapeHtml(attackName)}</h4>
        </div>

        <div class="weapon-attack-info">
            <div>
                <strong>Tipo:</strong>
                ${escapeHtml(attackType)}
            </div>

            <div>
                <strong>Atributo:</strong>
                ${escapeHtml(attributeRule)}
            </div>

            <div>
                <strong>Dano:</strong>
                ${escapeHtml(damage)}
            </div>

            <div>
                <strong>Proficiência:</strong>
                ${proficiency}
            </div>

            ${
                attack.damage_type
                    ? `
                        <div>
                            <strong>Tipo de dano:</strong>
                            ${escapeHtml(
                                attack.damage_type
                            )}
                        </div>
                    `
                    : ""
            }

            ${rangeText}
        </div>

        ${
            attack.attack_description
                ? `
                    <div class="weapon-attack-description">
                        <strong>Descrição:</strong>
                        <p>${escapeHtml(
                            attack.attack_description
                        )}</p>
                    </div>
                `
                : ""
        }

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
        .querySelector(".roll-attack-button")
        .addEventListener("click", () => {
            rollWeaponAttack(weapon, attack);
        });

    attackElement
        .querySelector(".roll-damage-button")
        .addEventListener("click", () => {
            rollWeaponDamage(weapon, attack);
        });

    attackElement
        .querySelector(".edit-attack-button")
        .addEventListener("click", () => {
            openEditAttack(weapon, attack);
        });

    attackElement
        .querySelector(".delete-attack-button")
        .addEventListener("click", () => {
            deleteAttack(weapon, attack);
        });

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
        const response = await fetch(
            `http://localhost:3000/api/characters/${characterId}/weapons`,
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(
                data.mensagem ||
                data.message ||
                "Erro ao carregar armas."
            );
        }

        const rows = data.weapons || [];

        weaponsContainer.innerHTML = "";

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

        const weaponsMap = new Map();

        rows.forEach(row => {
            if (!weaponsMap.has(row.weapon_id)) {
                weaponsMap.set(
                    row.weapon_id,
                    {
                        weapon_id: row.weapon_id,
                        weapon_name: row.weapon_name,
                        weapon_description:
                            row.weapon_description,
                        attacks: []
                    }
                );
            }

            // Como o GET usa LEFT JOIN, pode existir uma arma
            // sem ataque.
            if (row.attack_id !== null) {
                weaponsMap
                    .get(row.weapon_id)
                    .attacks
                    .push({
                        attack_id: row.attack_id,
                        attack_name: row.attack_name,
                        attack_type: row.attack_type,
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

        weaponsMap.forEach(weapon => {
            const weaponElement =
                document.createElement("div");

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

            if (weapon.attacks.length === 0) {
                attacksContainer.innerHTML = `
                    <p>
                        Nenhum ataque cadastrado para esta arma.
                    </p>
                `;
            } else {
                weapon.attacks.forEach(attack => {
                    attacksContainer.appendChild(
                        createAttackElement(
                            weapon,
                            attack
                        )
                    );
                });
            }

            weaponElement
                .querySelector(
                    ".edit-weapon-button"
                )
                .addEventListener("click", () => {
                    openEditWeapon(weapon);
                });

            weaponElement
                .querySelector(
                    ".add-attack-button"
                )
                .addEventListener("click", () => {
                    openAddAttack(weapon);
                });

            weaponElement
                .querySelector(
                    ".delete-weapon-button"
                )
                .addEventListener("click", () => {
                    deleteWeapon(weapon);
                });

            weaponsContainer.appendChild(
                weaponElement
            );
        });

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
        addWeaponSection.style.display = "none";
    }

    if (editWeaponSection) {
        editWeaponSection.style.display = "none";
    }

    if (addAttackSection) {
        addAttackSection.style.display = "none";
    }

    if (editAttackSection) {
        editAttackSection.style.display = "none";
    }
}

// ============================================================
// BOTÕES GERAIS
// ============================================================

if (backButton) {
    backButton.addEventListener("click", () => {
        window.location.href = "characters.html";
    });
}

if (editCharacterButton) {
    editCharacterButton.addEventListener(
        "click",
        openEditCharacter
    );
}

// ============================================================
// ESCAPE HTML
// ============================================================

function escapeHtml(value) {
    if (value === null || value === undefined) {
        return "";
    }

    return String(value)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}

// ============================================================
// INICIALIZAÇÃO
// ============================================================

loadCharacter();
loadWeapons();