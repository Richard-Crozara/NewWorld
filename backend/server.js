const express = require("express");
const cors = require("cors");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const pool = require("./db");

const app = express();
const PORT = 3000;


/* =========================
   MIDDLEWARES
========================= */

app.use(cors({
    origin: [
        "https://richard-crozara.github.io",
        "http://127.0.0.1:5500",
        "http://localhost:5500"
    ]
}));

app.use(express.json());


/* =========================
   FUNÇÃO AUXILIAR
   AUTENTICAÇÃO
========================= */

function getAuthenticatedUser(req) {

    const authHeader = req.headers.authorization;

    if (
        !authHeader ||
        !authHeader.startsWith("Bearer ")
    ) {
        throw new Error("TOKEN_NOT_PROVIDED");
    }

    const token = authHeader.split(" ")[1];

    return jwt.verify(
        token,
        process.env.JWT_SECRET
    );
}


/* =========================
   TESTE DO SERVIDOR
========================= */

app.get("/", async (req, res) => {

    try {

        const result =
            await pool.query(
                "SELECT NOW()"
            );

        return res.json({
            mensagem:
                "New World backend conectado ao PostgreSQL!",

            horarioDoBanco:
                result.rows[0].now
        });

    } catch (error) {

        console.error(
            "Erro ao conectar ao banco:",
            error
        );

        return res.status(500).json({
            erro:
                "Não foi possível conectar ao banco de dados."
        });

    }

});


/* =========================
   REGISTRO
========================= */

app.post("/api/register", async (req, res) => {

    try {

        const {
            username,
            email,
            password
        } = req.body;


        if (
            !username ||
            !email ||
            !password
        ) {
            return res.status(400).json({
                erro:
                    "Preencha todos os campos."
            });
        }


        const normalizedUsername =
            username.trim();

        const normalizedEmail =
            email.trim().toLowerCase();


        if (
            normalizedUsername.length < 3
        ) {
            return res.status(400).json({
                erro:
                    "O nome de usuário deve ter pelo menos 3 caracteres."
            });
        }


        if (
            password.length < 6
        ) {
            return res.status(400).json({
                erro:
                    "A senha deve ter pelo menos 6 caracteres."
            });
        }


        const hashedPassword =
            await bcrypt.hash(
                password,
                10
            );


        const result =
            await pool.query(
                `INSERT INTO users (
                    username,
                    email,
                    password
                )
                VALUES ($1, $2, $3)
                RETURNING
                    id,
                    username,
                    email,
                    created_at`,
                [
                    normalizedUsername,
                    normalizedEmail,
                    hashedPassword
                ]
            );


        return res.status(201).json({

            mensagem:
                "Usuário criado com sucesso!",

            user:
                result.rows[0]

        });

    } catch (error) {

        console.error(
            "Erro ao criar usuário:",
            error
        );


        if (
            error.code === "23505"
        ) {
            return res.status(409).json({
                erro:
                    "Este nome de usuário ou e-mail já está em uso."
            });
        }


        return res.status(500).json({
            erro:
                "Não foi possível criar o usuário."
        });

    }

});


/* =========================
   LOGIN
========================= */

app.post("/api/login", async (req, res) => {

    try {

        const {
            email,
            password
        } = req.body;


        if (
            !email ||
            !password
        ) {
            return res.status(400).json({
                erro:
                    "Preencha e-mail e senha."
            });
        }


        const normalizedEmail =
            email.trim().toLowerCase();


        const result =
            await pool.query(
                `SELECT
                    id,
                    username,
                    email,
                    password
                 FROM users
                 WHERE email = $1`,
                [
                    normalizedEmail
                ]
            );


        if (
            result.rows.length === 0
        ) {
            return res.status(401).json({
                erro:
                    "E-mail ou senha incorretos."
            });
        }


        const user =
            result.rows[0];


        const passwordMatches =
            await bcrypt.compare(
                password,
                user.password
            );


        if (!passwordMatches) {

            return res.status(401).json({
                erro:
                    "E-mail ou senha incorretos."
            });

        }


        const token =
            jwt.sign(
                {
                    id: user.id,
                    username: user.username
                },
                process.env.JWT_SECRET,
                {
                    expiresIn: "7d"
                }
            );


        return res.status(200).json({

            mensagem:
                "Login realizado com sucesso!",

            token,

            user: {
                id: user.id,
                username: user.username,
                email: user.email
            }

        });

    } catch (error) {

        console.error(
            "Erro ao fazer login:",
            error
        );

        return res.status(500).json({
            erro:
                "Não foi possível realizar o login."
        });

    }

});


/* =========================
   USUÁRIO LOGADO
========================= */

app.get("/api/me", (req, res) => {

    try {

        const decoded =
            getAuthenticatedUser(req);


        return res.status(200).json({

            user: {
                id: decoded.id,
                username: decoded.username
            }

        });

    } catch (error) {

        return res.status(401).json({
            erro:
                "Token inválido, expirado ou não fornecido."
        });

    }

});


/* =========================
   CRIAR CAMPANHA
========================= */

app.post("/api/campaigns", async (req, res) => {

    let client;

    try {

        const decoded =
            getAuthenticatedUser(req);


        const {
            name,
            description
        } = req.body;


        if (
            !name ||
            !name.trim()
        ) {
            return res.status(400).json({
                erro:
                    "O nome da campanha é obrigatório."
            });
        }


        const normalizedName =
            name.trim();

        const normalizedDescription =
            description
                ? description.trim()
                : null;


        const inviteCode =
            Math.random()
                .toString(36)
                .substring(2, 10)
                .toUpperCase();


        client =
            await pool.connect();


        await client.query("BEGIN");


        const campaignResult =
            await client.query(
                `INSERT INTO campaigns (
                    name,
                    description,
                    invite_code
                )
                VALUES ($1, $2, $3)
                RETURNING
                    id,
                    name,
                    description,
                    invite_code,
                    created_at`,
                [
                    normalizedName,
                    normalizedDescription,
                    inviteCode
                ]
            );


        const campaign =
            campaignResult.rows[0];


        await client.query(
            `INSERT INTO campaign_members (
                campaign_id,
                user_id,
                role
            )
            VALUES ($1, $2, 'MASTER')`,
            [
                campaign.id,
                decoded.id
            ]
        );


        await client.query("COMMIT");


        return res.status(201).json({

            mensagem:
                "Campanha criada com sucesso!",

            campaign

        });

    } catch (error) {

        if (client) {
            await client.query("ROLLBACK");
        }


        console.error(
            "Erro ao criar campanha:",
            error
        );


        return res.status(500).json({
            erro:
                "Não foi possível criar a campanha."
        });

    } finally {

        if (client) {
            client.release();
        }

    }

});


/* =========================
   LISTAR CAMPANHAS
========================= */

app.get("/api/campaigns", async (req, res) => {

    try {

        const decoded =
            getAuthenticatedUser(req);


        const result =
            await pool.query(
                `SELECT
                    campaigns.id,
                    campaigns.name,
                    campaigns.description,
                    campaigns.invite_code,
                    campaigns.created_at,
                    campaign_members.role

                 FROM campaigns

                 INNER JOIN campaign_members
                    ON campaigns.id =
                    campaign_members.campaign_id

                 WHERE campaign_members.user_id = $1

                 ORDER BY campaigns.created_at DESC`,
                [
                    decoded.id
                ]
            );


        return res.status(200).json({

            campaigns:
                result.rows

        });

    } catch (error) {

        console.error(
            "Erro ao buscar campanhas:",
            error
        );


        return res.status(500).json({
            erro:
                "Não foi possível buscar as campanhas."
        });

    }

});


/* =========================
   BUSCAR CAMPANHA
========================= */

app.get("/api/campaigns/:id", async (req, res) => {

    try {

        const decoded =
            getAuthenticatedUser(req);


        const campaignId =
            parseInt(req.params.id);


        if (
            !Number.isInteger(campaignId) ||
            campaignId <= 0
        ) {
            return res.status(400).json({
                erro:
                    "ID da campanha inválido."
            });
        }


        const result =
            await pool.query(
                `SELECT
                    campaigns.id,
                    campaigns.name,
                    campaigns.description,
                    campaigns.invite_code,
                    campaigns.created_at,
                    campaign_members.role

                 FROM campaigns

                 INNER JOIN campaign_members
                    ON campaigns.id =
                    campaign_members.campaign_id

                 WHERE campaigns.id = $1

                 AND campaign_members.user_id = $2`,
                [
                    campaignId,
                    decoded.id
                ]
            );


        if (
            result.rows.length === 0
        ) {
            return res.status(403).json({
                erro:
                    "Você não possui acesso a esta campanha."
            });
        }


        return res.status(200).json({

            campaign:
                result.rows[0]

        });

    } catch (error) {

        console.error(
            "Erro ao acessar campanha:",
            error
        );


        return res.status(500).json({
            erro:
                "Não foi possível acessar a campanha."
        });

    }

});


/* =========================
   ENTRAR NA CAMPANHA
========================= */

app.post("/api/campaigns/join", async (req, res) => {

    try {

        const decoded =
            getAuthenticatedUser(req);


        const {
            inviteCode
        } = req.body;


        if (
            !inviteCode ||
            !inviteCode.trim()
        ) {
            return res.status(400).json({
                erro:
                    "Digite um código de convite."
            });
        }


        const normalizedInviteCode =
            inviteCode
                .trim()
                .toUpperCase();


        const campaignResult =
            await pool.query(
                `SELECT
                    id,
                    name
                 FROM campaigns
                 WHERE invite_code = $1`,
                [
                    normalizedInviteCode
                ]
            );


        if (
            campaignResult.rows.length === 0
        ) {
            return res.status(404).json({
                erro:
                    "Código de convite inválido."
            });
        }


        const campaign =
            campaignResult.rows[0];


        const existingMember =
            await pool.query(
                `SELECT id
                 FROM campaign_members
                 WHERE campaign_id = $1
                 AND user_id = $2`,
                [
                    campaign.id,
                    decoded.id
                ]
            );


        if (
            existingMember.rows.length > 0
        ) {
            return res.status(409).json({
                erro:
                    "Você já participa desta campanha."
            });
        }


        await pool.query(
            `INSERT INTO campaign_members (
                campaign_id,
                user_id,
                role
            )
            VALUES ($1, $2, 'PLAYER')`,
            [
                campaign.id,
                decoded.id
            ]
        );


        return res.status(200).json({

            mensagem:
                "Você entrou na campanha com sucesso!",

            campaign: {
                id: campaign.id,
                name: campaign.name
            }

        });

    } catch (error) {

        console.error(
            "Erro ao entrar na campanha:",
            error
        );


        return res.status(500).json({
            erro:
                "Não foi possível entrar na campanha."
        });

    }

});


/* =========================
   PARTICIPANTES
========================= */

app.get(
    "/api/campaigns/:id/members",
    async (req, res) => {

        try {

            const decoded =
                getAuthenticatedUser(req);


            const campaignId =
                parseInt(req.params.id);


            if (
                !Number.isInteger(campaignId) ||
                campaignId <= 0
            ) {
                return res.status(400).json({
                    erro:
                        "ID da campanha inválido."
                });
            }


            const accessResult =
                await pool.query(
                    `SELECT id
                     FROM campaign_members
                     WHERE campaign_id = $1
                     AND user_id = $2`,
                    [
                        campaignId,
                        decoded.id
                    ]
                );


            if (
                accessResult.rows.length === 0
            ) {
                return res.status(403).json({
                    erro:
                        "Você não possui acesso a esta campanha."
                });
            }


            const membersResult =
                await pool.query(
                    `SELECT
                        users.id,
                        users.username,
                        campaign_members.role

                     FROM campaign_members

                     INNER JOIN users
                        ON users.id =
                        campaign_members.user_id

                     WHERE campaign_members.campaign_id = $1

                     ORDER BY
                        CASE campaign_members.role
                            WHEN 'MASTER' THEN 1
                            ELSE 2
                        END,

                        users.username ASC`,
                    [
                        campaignId
                    ]
                );


            return res.status(200).json({

                members:
                    membersResult.rows

            });

        } catch (error) {

            console.error(
                "Erro ao buscar participantes:",
                error
            );


            return res.status(500).json({
                erro:
                    "Não foi possível buscar os participantes."
            });

        }

    }
);


/* =========================
   LISTAR PERSONAGENS
========================= */

app.get("/api/characters", async (req, res) => {

    try {

        const decoded =
            getAuthenticatedUser(req);


        const result =
            await pool.query(
                `SELECT
                    id,
                    name,
                    created_at,
                    updated_at

                 FROM characters

                 WHERE user_id = $1

                 ORDER BY created_at DESC`,
                [
                    decoded.id
                ]
            );


        return res.status(200).json({

            characters:
                result.rows

        });

    } catch (error) {

        console.error(
            "Erro ao buscar personagens:",
            error
        );


        return res.status(500).json({
            erro:
                "Não foi possível buscar os personagens."
        });

    }

});


/* =========================
   CRIAR PERSONAGEM
========================= */

app.post("/api/characters", async (req, res) => {

    let client;

    try {

        const decoded =
            getAuthenticatedUser(req);


        const {
            name
        } = req.body;


        if (
            !name ||
            !name.trim()
        ) {
            return res.status(400).json({
                erro:
                    "O nome do personagem é obrigatório."
            });
        }


        const normalizedName =
            name.trim();


        client =
            await pool.connect();


        await client.query("BEGIN");


        const characterResult =
            await client.query(
                `INSERT INTO characters (
                    user_id,
                    name
                )
                VALUES ($1, $2)

                RETURNING
                    id,
                    user_id,
                    name,
                    character_class,
                    background,
                    level,
                    experience,
                    description,
                    image_url,
                    created_at,
                    updated_at`,
                [
                    decoded.id,
                    normalizedName
                ]
            );


        const character =
            characterResult.rows[0];


        await client.query(
            `INSERT INTO character_attributes (
                character_id
            )
            VALUES ($1)`,
            [
                character.id
            ]
        );


        await client.query(
            `INSERT INTO character_resources (
                character_id
            )
            VALUES ($1)`,
            [
                character.id
            ]
        );


        await client.query(
            `INSERT INTO character_saving_throws (
                character_id
            )
            VALUES ($1)`,
            [
                character.id
            ]
        );


        await client.query("COMMIT");


        return res.status(201).json({

            mensagem:
                "Personagem criado com sucesso!",

            character

        });

    } catch (error) {

        if (client) {
            await client.query("ROLLBACK");
        }


        console.error(
            "Erro ao criar personagem:",
            error
        );


        return res.status(500).json({
            erro:
                "Não foi possível criar o personagem."
        });

    } finally {

        if (client) {
            client.release();
        }

    }

});


/* =========================
   BUSCAR PERSONAGEM
========================= */

app.get("/api/characters/:id", async (req, res) => {

    try {

        const decoded =
            getAuthenticatedUser(req);


        const characterId =
            parseInt(req.params.id);


        if (
            !Number.isInteger(characterId) ||
            characterId <= 0
        ) {
            return res.status(400).json({
                erro:
                    "ID do personagem inválido."
            });
        }


        const result =
            await pool.query(
                `SELECT

                    c.id,
                    c.user_id,
                    c.name,

                    c.character_class,
                    c.background,
                    c.level,
                    c.experience,
                    c.description,
                    c.image_url,

                    ca.strength,
                    ca.dexterity,
                    ca.constitution,
                    ca.intelligence,
                    ca.wisdom,
                    ca.charisma,

                    cr.current_hp,
                    cr.max_hp,

                    cr.current_mana,
                    cr.max_mana,

                    cr.armor_class,
                    cr.proficiency_bonus,
                    cr.initiative_bonus,
                    cr.passive_perception,

                    COALESCE(
                        cs.strength_proficient,
                        false
                    ) AS strength_proficient,

                    COALESCE(
                        cs.dexterity_proficient,
                        false
                    ) AS dexterity_proficient,

                    COALESCE(
                        cs.constitution_proficient,
                        false
                    ) AS constitution_proficient,

                    COALESCE(
                        cs.intelligence_proficient,
                        false
                    ) AS intelligence_proficient,

                    COALESCE(
                        cs.wisdom_proficient,
                        false
                    ) AS wisdom_proficient,

                    COALESCE(
                        cs.charisma_proficient,
                        false
                    ) AS charisma_proficient,

                    c.created_at,
                    c.updated_at

                 FROM characters c

                 LEFT JOIN character_attributes ca
                    ON ca.character_id = c.id

                 LEFT JOIN character_resources cr
                    ON cr.character_id = c.id

                 LEFT JOIN character_saving_throws cs
                    ON cs.character_id = c.id

                 WHERE c.id = $1
                 AND c.user_id = $2`,
                [
                    characterId,
                    decoded.id
                ]
            );


        if (
            result.rows.length === 0
        ) {
            return res.status(404).json({
                erro:
                    "Personagem não encontrado."
            });
        }


        return res.status(200).json({

            character:
                result.rows[0]

        });

    } catch (error) {

        console.error(
            "Erro ao buscar personagem:",
            error
        );


        return res.status(500).json({
            erro:
                "Não foi possível buscar o personagem."
        });

    }

});


/* =========================
   ATUALIZAR PERSONAGEM
========================= */

app.put("/api/characters/:id", async (req, res) => {

    let client;

    try {

        const decoded =
            getAuthenticatedUser(req);


        const characterId =
            parseInt(req.params.id);


        if (
            !Number.isInteger(characterId) ||
            characterId <= 0
        ) {
            return res.status(400).json({
                erro:
                    "ID do personagem inválido."
            });
        }


        const {

            character_class,
            level,
            background,
            experience,

            strength,
            dexterity,
            constitution,
            intelligence,
            wisdom,
            charisma,

            strength_proficient,
            dexterity_proficient,
            constitution_proficient,
            intelligence_proficient,
            wisdom_proficient,
            charisma_proficient,

            current_hp,
            max_hp,

            current_mana,
            max_mana,

            armor_class,
            proficiency_bonus,
            initiative_bonus,
            passive_perception

        } = req.body;


        client =
            await pool.connect();


        await client.query("BEGIN");


        const characterResult =
            await client.query(
                `SELECT id
                 FROM characters
                 WHERE id = $1
                 AND user_id = $2`,
                [
                    characterId,
                    decoded.id
                ]
            );


        if (
            characterResult.rows.length === 0
        ) {

            await client.query("ROLLBACK");

            return res.status(404).json({
                erro:
                    "Personagem não encontrado."
            });

        }


        await client.query(
            `UPDATE characters

             SET
                character_class = $1,
                level = $2,
                background = $3,
                experience = $4,
                updated_at = CURRENT_TIMESTAMP

             WHERE id = $5
             AND user_id = $6`,
            [
                character_class,
                level,
                background,
                experience,

                characterId,
                decoded.id
            ]
        );


        await client.query(
            `UPDATE character_attributes

             SET
                strength = $1,
                dexterity = $2,
                constitution = $3,
                intelligence = $4,
                wisdom = $5,
                charisma = $6

             WHERE character_id = $7`,
            [
                strength,
                dexterity,
                constitution,
                intelligence,
                wisdom,
                charisma,

                characterId
            ]
        );


        await client.query(
            `UPDATE character_saving_throws

             SET
                strength_proficient = $1,
                dexterity_proficient = $2,
                constitution_proficient = $3,
                intelligence_proficient = $4,
                wisdom_proficient = $5,
                charisma_proficient = $6

             WHERE character_id = $7`,
            [
                strength_proficient,
                dexterity_proficient,
                constitution_proficient,
                intelligence_proficient,
                wisdom_proficient,
                charisma_proficient,

                characterId
            ]
        );


        await client.query(
            `UPDATE character_resources

             SET
                current_hp = $1,
                max_hp = $2,

                current_mana = $3,
                max_mana = $4,

                armor_class = $5,
                proficiency_bonus = $6,
                initiative_bonus = $7,
                passive_perception = $8

             WHERE character_id = $9`,
            [
                current_hp,
                max_hp,

                current_mana,
                max_mana,

                armor_class,
                proficiency_bonus,
                initiative_bonus,
                passive_perception,

                characterId
            ]
        );


        await client.query("COMMIT");


        return res.status(200).json({

            mensagem:
                "Personagem atualizado com sucesso!"

        });

    } catch (error) {

        if (client) {
            await client.query("ROLLBACK");
        }


        console.error(
            "Erro ao atualizar personagem:",
            error
        );


        return res.status(500).json({
            erro:
                "Não foi possível atualizar o personagem."
        });

    } finally {

        if (client) {
            client.release();
        }

    }

});


/* =========================================================
   ARMAS
========================================================= */


/* =========================
   CRIAR ARMA
========================= */

app.post(
    "/api/characters/:id/weapons",
    async (req, res) => {

        let client;

        try {

            const decoded =
                getAuthenticatedUser(req);


            const characterId =
                parseInt(req.params.id);


            if (
                !Number.isInteger(characterId) ||
                characterId <= 0
            ) {
                return res.status(400).json({
                    erro:
                        "ID do personagem inválido."
                });
            }


            const {
                name,
                description,

                attack_name,
                attack_type,
                attribute_rule,

                damage_dice_count,
                damage_dice_sides,

                damage_type,
                damage_bonus,

                is_proficient,

                attack_description,
                range_value,

                uses_attribute_for_damage

            } = req.body;


            if (
                !name ||
                !name.trim()
            ) {
                return res.status(400).json({
                    erro:
                        "O nome da arma é obrigatório."
                });
            }


            const diceCount =
                Number(damage_dice_count);

            const diceSides =
                Number(damage_dice_sides);


            if (
                !Number.isInteger(diceCount) ||
                diceCount <= 0
            ) {
                return res.status(400).json({
                    erro:
                        "Quantidade de dados inválida."
                });
            }


            if (
                !Number.isInteger(diceSides) ||
                diceSides <= 0
            ) {
                return res.status(400).json({
                    erro:
                        "Tipo de dado inválido."
                });
            }


            client =
                await pool.connect();

            await client.query("BEGIN");


            const characterResult =
                await client.query(
                    `SELECT id
                     FROM characters
                     WHERE id = $1
                     AND user_id = $2`,
                    [
                        characterId,
                        decoded.id
                    ]
                );


            if (
                characterResult.rows.length === 0
            ) {

                await client.query("ROLLBACK");

                return res.status(404).json({
                    erro:
                        "Personagem não encontrado."
                });

            }


            /* CORREÇÃO:
               character_weapons
               É A TABELA REAL DO SEU BANCO
            */

            const weaponResult =
                await client.query(
                    `INSERT INTO character_weapons (
                        character_id,
                        name,
                        description
                    )
                    VALUES ($1, $2, $3)
                    RETURNING *`,
                    [
                        characterId,
                        name.trim(),
                        description?.trim() || null
                    ]
                );


            const weapon =
                weaponResult.rows[0];


            const attackResult =
                await client.query(
                    `INSERT INTO weapon_attacks (
                        weapon_id,
                        name,
                        attack_type,
                        attribute_rule,
                        damage_dice_count,
                        damage_dice_sides,
                        damage_type,
                        is_proficient,
                        description,
                        range_value,
                        damage_bonus,
                        uses_attribute_for_damage
                    )
                    VALUES (
                        $1, $2, $3, $4,
                        $5, $6, $7, $8,
                        $9, $10, $11, $12
                    )
                    RETURNING *`,
                    [
                        weapon.id,

                        attack_name?.trim() ||
                            "Ataque",

                        attack_type?.trim() ||
                            null,

                        attribute_rule?.trim() ||
                            null,

                        diceCount,

                        diceSides,

                        damage_type?.trim() ||
                            null,

                        Boolean(is_proficient),

                        attack_description?.trim() ||
                            null,

                        Number(range_value) || 0,

                        Number(damage_bonus) || 0,

                        Boolean(
                            uses_attribute_for_damage
                        )
                    ]
                );


            await client.query("COMMIT");


            return res.status(201).json({

                mensagem:
                    "Arma adicionada com sucesso!",

                weapon,

                attack:
                    attackResult.rows[0]

            });

        } catch (error) {

            if (client) {
                await client.query("ROLLBACK");
            }


            console.error(
                "Erro ao adicionar arma:",
                error
            );


            return res.status(500).json({
                erro:
                    "Não foi possível adicionar a arma."
            });

        } finally {

            if (client) {
                client.release();
            }

        }

    }
);


/* =========================
   BUSCAR ARMAS
========================= */

app.get(
    "/api/characters/:id/weapons",
    async (req, res) => {

        try {

            const decoded =
                getAuthenticatedUser(req);


            const characterId =
                parseInt(req.params.id);


            if (
                !Number.isInteger(characterId) ||
                characterId <= 0
            ) {
                return res.status(400).json({
                    erro:
                        "ID do personagem inválido."
                });
            }


            const characterResult =
                await pool.query(
                    `SELECT id
                     FROM characters
                     WHERE id = $1
                     AND user_id = $2`,
                    [
                        characterId,
                        decoded.id
                    ]
                );


            if (
                characterResult.rows.length === 0
            ) {
                return res.status(404).json({
                    erro:
                        "Personagem não encontrado."
                });
            }


            /* CORREÇÃO:
               FROM character_weapons
               e não FROM weapons
            */

            const result =
                await pool.query(
                    `SELECT
                        cw.id AS weapon_id,
                        cw.name AS weapon_name,
                        cw.description AS weapon_description,

                        wa.id AS attack_id,
                        wa.name AS attack_name,
                        wa.attack_type,
                        wa.attribute_rule,
                        wa.damage_dice_count,
                        wa.damage_dice_sides,
                        wa.damage_type,
                        wa.is_proficient,
                        wa.description AS attack_description,
                        wa.range_value,
                        wa.damage_bonus,
                        wa.uses_attribute_for_damage

                     FROM character_weapons cw

                     LEFT JOIN weapon_attacks wa
                        ON wa.weapon_id = cw.id

                     WHERE cw.character_id = $1

                     ORDER BY
                        cw.id ASC,
                        wa.id ASC`,
                    [
                        characterId
                    ]
                );


            return res.status(200).json({

                weapons:
                    result.rows

            });

        } catch (error) {

            console.error(
                "Erro ao buscar armas:",
                error
            );


            return res.status(500).json({
                erro:
                    "Não foi possível buscar as armas."
            });

        }

    }
);


/* =========================
   ADICIONAR ATAQUE
========================= */

app.post(
    "/api/weapons/:weaponId/attacks",
    async (req, res) => {

        try {

            const decoded =
                getAuthenticatedUser(req);


            const weaponId =
                parseInt(req.params.weaponId);


            if (
                !Number.isInteger(weaponId) ||
                weaponId <= 0
            ) {
                return res.status(400).json({
                    erro:
                        "ID da arma inválido."
                });
            }


            /* =========================
               VERIFICAR ARMA
               E PROPRIETÁRIO
            ========================= */

            const weaponResult =
                await pool.query(
                    `SELECT cw.id

                     FROM character_weapons cw

                     INNER JOIN characters c
                        ON c.id = cw.character_id

                     WHERE cw.id = $1
                     AND c.user_id = $2`,
                    [
                        weaponId,
                        decoded.id
                    ]
                );


            if (
                weaponResult.rows.length === 0
            ) {
                return res.status(404).json({
                    erro:
                        "Arma não encontrada."
                });
            }


            const {
                name,
                attack_type,
                attribute_rule,

                damage_dice_count,
                damage_dice_sides,

                damage_type,
                damage_bonus,

                is_proficient,

                description,
                range_value,

                uses_attribute_for_damage

            } = req.body;


            if (
                !name ||
                !name.trim()
            ) {
                return res.status(400).json({
                    erro:
                        "O nome do ataque é obrigatório."
                });
            }


            const diceCount =
                Number(damage_dice_count);

            const diceSides =
                Number(damage_dice_sides);


            if (
                !Number.isInteger(diceCount) ||
                diceCount <= 0
            ) {
                return res.status(400).json({
                    erro:
                        "Quantidade de dados inválida."
                });
            }


            if (
                !Number.isInteger(diceSides) ||
                diceSides <= 0
            ) {
                return res.status(400).json({
                    erro:
                        "Tipo de dado inválido."
                });
            }


            const result =
                await pool.query(
                    `INSERT INTO weapon_attacks (
                        weapon_id,
                        name,
                        attack_type,
                        attribute_rule,
                        damage_dice_count,
                        damage_dice_sides,
                        damage_type,
                        is_proficient,
                        description,
                        range_value,
                        damage_bonus,
                        uses_attribute_for_damage
                    )
                    VALUES (
                        $1, $2, $3, $4,
                        $5, $6, $7, $8,
                        $9, $10, $11, $12
                    )
                    RETURNING *`,
                    [
                        weaponId,

                        name.trim(),

                        attack_type?.trim() ||
                            null,

                        attribute_rule?.trim() ||
                            null,

                        diceCount,

                        diceSides,

                        damage_type?.trim() ||
                            null,

                        Boolean(is_proficient),

                        description?.trim() ||
                            null,

                        Number(range_value) || 0,

                        Number(damage_bonus) || 0,

                        Boolean(
                            uses_attribute_for_damage
                        )
                    ]
                );


            return res.status(201).json({

                mensagem:
                    "Ataque adicionado com sucesso!",

                attack:
                    result.rows[0]

            });

        } catch (error) {

            console.error(
                "Erro ao adicionar ataque:",
                error
            );


            return res.status(500).json({
                erro:
                    "Não foi possível adicionar o ataque."
            });

        }

    }
);


/* =========================
   BUSCAR ATAQUES DA ARMA
========================= */

app.get(
    "/api/weapons/:weaponId/attacks",
    async (req, res) => {

        try {

            const decoded =
                getAuthenticatedUser(req);


            const weaponId =
                parseInt(req.params.weaponId);


            if (
                !Number.isInteger(weaponId) ||
                weaponId <= 0
            ) {
                return res.status(400).json({
                    erro:
                        "ID da arma inválido."
                });
            }


            const weaponResult =
                await pool.query(
                    `SELECT cw.id

                     FROM character_weapons cw

                     INNER JOIN characters c
                        ON c.id = cw.character_id

                     WHERE cw.id = $1
                     AND c.user_id = $2`,
                    [
                        weaponId,
                        decoded.id
                    ]
                );


            if (
                weaponResult.rows.length === 0
            ) {
                return res.status(404).json({
                    erro:
                        "Arma não encontrada."
                });
            }


            const result =
                await pool.query(
                    `SELECT
                        id,
                        weapon_id,
                        name,
                        attack_type,
                        attribute_rule,
                        damage_dice_count,
                        damage_dice_sides,
                        damage_type,
                        is_proficient,
                        description,
                        range_value,
                        damage_bonus,
                        uses_attribute_for_damage

                     FROM weapon_attacks

                     WHERE weapon_id = $1

                     ORDER BY id ASC`,
                    [
                        weaponId
                    ]
                );


            return res.status(200).json({

                attacks:
                    result.rows

            });

        } catch (error) {

            console.error(
                "Erro ao buscar ataques:",
                error
            );


            return res.status(500).json({
                erro:
                    "Não foi possível buscar os ataques."
            });

        }

    }
);


/* =========================
   EDITAR ARMA
========================= */

app.put(
    "/api/characters/:id/weapons/:weaponId",
    async (req, res) => {

        try {

            const decoded =
                getAuthenticatedUser(req);


            const characterId =
                parseInt(req.params.id);

            const weaponId =
                parseInt(req.params.weaponId);


            if (
                !Number.isInteger(characterId) ||
                characterId <= 0
            ) {
                return res.status(400).json({
                    erro:
                        "ID do personagem inválido."
                });
            }


            if (
                !Number.isInteger(weaponId) ||
                weaponId <= 0
            ) {
                return res.status(400).json({
                    erro:
                        "ID da arma inválido."
                });
            }


            const {
                name,
                description
            } = req.body;


            if (
                !name ||
                !name.trim()
            ) {
                return res.status(400).json({
                    erro:
                        "O nome da arma é obrigatório."
                });
            }


            const characterResult =
                await pool.query(
                    `SELECT id
                     FROM characters
                     WHERE id = $1
                     AND user_id = $2`,
                    [
                        characterId,
                        decoded.id
                    ]
                );


            if (
                characterResult.rows.length === 0
            ) {
                return res.status(404).json({
                    erro:
                        "Personagem não encontrado."
                });
            }


            const result =
                await pool.query(
                    `UPDATE character_weapons

                     SET
                        name = $1,
                        description = $2

                     WHERE id = $3
                     AND character_id = $4

                     RETURNING *`,
                    [
                        name.trim(),

                        description?.trim() ||
                            null,

                        weaponId,

                        characterId
                    ]
                );


            if (
                result.rows.length === 0
            ) {
                return res.status(404).json({
                    erro:
                        "Arma não encontrada."
                });
            }


            return res.status(200).json({

                mensagem:
                    "Arma atualizada com sucesso!",

                weapon:
                    result.rows[0]

            });

        } catch (error) {

            console.error(
                "Erro ao atualizar arma:",
                error
            );


            return res.status(500).json({
                erro:
                    "Não foi possível atualizar a arma."
            });

        }

    }
);


/* =========================
   EXCLUIR ARMA
========================= */

app.delete(
    "/api/characters/:id/weapons/:weaponId",
    async (req, res) => {

        let client;

        try {

            const decoded =
                getAuthenticatedUser(req);


            const characterId =
                parseInt(req.params.id);

            const weaponId =
                parseInt(req.params.weaponId);


            if (
                !Number.isInteger(characterId) ||
                characterId <= 0
            ) {
                return res.status(400).json({
                    erro:
                        "ID do personagem inválido."
                });
            }


            if (
                !Number.isInteger(weaponId) ||
                weaponId <= 0
            ) {
                return res.status(400).json({
                    erro:
                        "ID da arma inválido."
                });
            }


            client =
                await pool.connect();

            await client.query("BEGIN");


            const weaponResult =
                await client.query(
                    `SELECT cw.id

                     FROM character_weapons cw

                     INNER JOIN characters c
                        ON c.id = cw.character_id

                     WHERE cw.id = $1
                     AND cw.character_id = $2
                     AND c.user_id = $3`,
                    [
                        weaponId,
                        characterId,
                        decoded.id
                    ]
                );


            if (
                weaponResult.rows.length === 0
            ) {

                await client.query("ROLLBACK");

                return res.status(404).json({
                    erro:
                        "Arma não encontrada."
                });

            }


            /* Remove primeiro os ataques */

            await client.query(
                `DELETE FROM weapon_attacks
                 WHERE weapon_id = $1`,
                [
                    weaponId
                ]
            );


            /* Depois remove a arma */

            await client.query(
                `DELETE FROM character_weapons
                 WHERE id = $1
                 AND character_id = $2`,
                [
                    weaponId,
                    characterId
                ]
            );


            await client.query("COMMIT");


            return res.status(200).json({

                mensagem:
                    "Arma removida com sucesso!"

            });

        } catch (error) {

            if (client) {
                await client.query("ROLLBACK");
            }


            console.error(
                "Erro ao remover arma:",
                error
            );


            return res.status(500).json({
                erro:
                    "Não foi possível remover a arma."
            });

        } finally {

            if (client) {
                client.release();
            }

        }

    }
);


/* =========================
   EDITAR ATAQUE
========================= */

app.put(
    "/api/weapons/:weaponId/attacks/:attackId",
    async (req, res) => {

        try {

            const decoded =
                getAuthenticatedUser(req);


            const weaponId =
                parseInt(req.params.weaponId);

            const attackId =
                parseInt(req.params.attackId);


            if (
                !Number.isInteger(weaponId) ||
                weaponId <= 0
            ) {
                return res.status(400).json({
                    erro:
                        "ID da arma inválido."
                });
            }


            if (
                !Number.isInteger(attackId) ||
                attackId <= 0
            ) {
                return res.status(400).json({
                    erro:
                        "ID do ataque inválido."
                });
            }


            const {
                name,
                attack_type,
                attribute_rule,
                damage_dice_count,
                damage_dice_sides,
                damage_type,
                is_proficient,
                description,
                range_value,
                damage_bonus,
                uses_attribute_for_damage
            } = req.body;


            if (
                !name ||
                !name.trim()
            ) {
                return res.status(400).json({
                    erro:
                        "O nome do ataque é obrigatório."
                });
            }


            const result =
                await pool.query(
                    `UPDATE weapon_attacks wa

                     SET
                        name = $1,
                        attack_type = $2,
                        attribute_rule = $3,
                        damage_dice_count = $4,
                        damage_dice_sides = $5,
                        damage_type = $6,
                        is_proficient = $7,
                        description = $8,
                        range_value = $9,
                        damage_bonus = $10,
                        uses_attribute_for_damage = $11

                     FROM character_weapons cw
                     INNER JOIN characters c
                        ON c.id = cw.character_id

                     WHERE wa.id = $12
                     AND wa.weapon_id = cw.id
                     AND cw.id = $13
                     AND c.user_id = $14

                     RETURNING wa.*`,
                    [
                        name.trim(),

                        attack_type?.trim() ||
                            null,

                        attribute_rule?.trim() ||
                            null,

                        Number(damage_dice_count),

                        Number(damage_dice_sides),

                        damage_type?.trim() ||
                            null,

                        Boolean(is_proficient),

                        description?.trim() ||
                            null,

                        Number(range_value) || 0,

                        Number(damage_bonus) || 0,

                        Boolean(
                            uses_attribute_for_damage
                        ),

                        attackId,
                        weaponId,
                        decoded.id
                    ]
                );


            if (
                result.rows.length === 0
            ) {
                return res.status(404).json({
                    erro:
                        "Ataque não encontrado."
                });
            }


            return res.status(200).json({

                mensagem:
                    "Ataque atualizado com sucesso!",

                attack:
                    result.rows[0]

            });

        } catch (error) {

            console.error(
                "Erro ao atualizar ataque:",
                error
            );


            return res.status(500).json({
                erro:
                    "Não foi possível atualizar o ataque."
            });

        }

    }
);


/* =========================
   EXCLUIR ATAQUE
========================= */

app.delete(
    "/api/weapons/:weaponId/attacks/:attackId",
    async (req, res) => {

        try {

            const decoded =
                getAuthenticatedUser(req);


            const weaponId =
                parseInt(req.params.weaponId);

            const attackId =
                parseInt(req.params.attackId);


            const result =
                await pool.query(
                    `DELETE FROM weapon_attacks wa

                     USING character_weapons cw,
                           characters c

                     WHERE wa.id = $1
                     AND wa.weapon_id = $2

                     AND cw.id = wa.weapon_id
                     AND c.id = cw.character_id
                     AND c.user_id = $3

                     RETURNING wa.*`,
                    [
                        attackId,
                        weaponId,
                        decoded.id
                    ]
                );


            if (
                result.rows.length === 0
            ) {
                return res.status(404).json({
                    erro:
                        "Ataque não encontrado."
                });
            }


            return res.status(200).json({

                mensagem:
                    "Ataque removido com sucesso!"

            });

        } catch (error) {

            console.error(
                "Erro ao remover ataque:",
                error
            );


            return res.status(500).json({
                erro:
                    "Não foi possível remover o ataque."
            });

        }

    }
);


/* =========================
   INICIAR SERVIDOR
========================= */

app.listen(PORT, () => {

    console.log(
        `Servidor rodando em http://localhost:${PORT}`
    );

});