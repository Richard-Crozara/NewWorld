const express = require("express");
const cors = require("cors");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const pool = require("./db");

const app = express();
const PORT = 3000;

app.use(cors({
    origin: [
        "https://richard-crozara.github.io",
        "http://127.0.0.1:5500",
        "http://localhost:5500"
    ]
}));

app.use(express.json());

app.get("/", async (req, res) => {
    try {
        const result = await pool.query("SELECT NOW()");

        res.json({
            mensagem: "New World backend conectado ao PostgreSQL!",
            horarioDoBanco: result.rows[0].now
        });
    } catch (error) {
        console.error("Erro ao conectar ao banco:", error);

        res.status(500).json({
            erro: "Não foi possível conectar ao banco de dados."
        });
    }
});

app.post("/api/register", async (req, res) => {
    try {
        const { username, email, password } = req.body;

        if (!username || !email || !password) {
            return res.status(400).json({
                erro: "Preencha todos os campos."
            });
        }

        const normalizedUsername = username.trim();
        const normalizedEmail = email.trim().toLowerCase();

        if (normalizedUsername.length < 3) {
            return res.status(400).json({
                erro: "O nome de usuário deve ter pelo menos 3 caracteres."
            });
        }

        if (password.length < 6) {
            return res.status(400).json({
                erro: "A senha deve ter pelo menos 6 caracteres."
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const result = await pool.query(
            `INSERT INTO users (username, email, password)
             VALUES ($1, $2, $3)
             RETURNING id, username, email, created_at`,
            [normalizedUsername, normalizedEmail, hashedPassword]
        );

        return res.status(201).json({
            mensagem: "Usuário criado com sucesso!",
            user: result.rows[0]
        });
    } catch (error) {
        console.error("Erro ao criar usuário:", error);

        if (error.code === "23505") {
            return res.status(409).json({
                erro: "Este nome de usuário ou e-mail já está em uso."
            });
        }

        return res.status(500).json({
            erro: "Não foi possível criar o usuário."
        });
    }
});

app.post("/api/login", async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                erro: "Preencha e-mail e senha."
            });
        }

        const normalizedEmail = email.trim().toLowerCase();

        const result = await pool.query(
            `SELECT id, username, email, password
             FROM users
             WHERE email = $1`,
            [normalizedEmail]
        );

        if (result.rows.length === 0) {
            return res.status(401).json({
                erro: "E-mail ou senha incorretos."
            });
        }

        const user = result.rows[0];

        const passwordMatches = await bcrypt.compare(
            password,
            user.password
        );

        if (!passwordMatches) {
            return res.status(401).json({
                erro: "E-mail ou senha incorretos."
            });
        }

        const token = jwt.sign(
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
    mensagem: "Login realizado com sucesso!",
    token,
    user: {
        id: user.id,
        username: user.username,
        email: user.email
    }
});

    } catch (error) {
        console.error("Erro ao fazer login:", error);

        return res.status(500).json({
            erro: "Não foi possível realizar o login."
        });
    }
});

app.get("/api/me", (req, res) => {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({
            erro: "Token não fornecido."
        });
    }

    const token = authHeader.split(" ")[1];

    try {
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        return res.status(200).json({
            user: {
                id: decoded.id,
                username: decoded.username
            }
        });

    } catch (error) {
        return res.status(401).json({
            erro: "Token inválido ou expirado."
        });
    }
});

app.post("/api/campaigns", async (req, res) => {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({
            erro: "Token não fornecido."
        });
    }

    const token = authHeader.split(" ")[1];

    try {
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        const { name, description } = req.body;

        if (!name || !name.trim()) {
            return res.status(400).json({
                erro: "O nome da campanha é obrigatório."
            });
        }

        const normalizedName = name.trim();
        const normalizedDescription = description
            ? description.trim()
            : null;

        const inviteCode = Math.random()
            .toString(36)
            .substring(2, 10)
            .toUpperCase();

        const client = await pool.connect();

        try {
            await client.query("BEGIN");

            const campaignResult = await client.query(
                `INSERT INTO campaigns (name, description, invite_code)
                 VALUES ($1, $2, $3)
                 RETURNING id, name, description, invite_code, created_at`,
                [
                    normalizedName,
                    normalizedDescription,
                    inviteCode
                ]
            );

            const campaign = campaignResult.rows[0];

            await client.query(
                `INSERT INTO campaign_members (campaign_id, user_id, role)
                 VALUES ($1, $2, 'MASTER')`,
                [
                    campaign.id,
                    decoded.id
                ]
            );

            await client.query("COMMIT");

            return res.status(201).json({
                mensagem: "Campanha criada com sucesso!",
                campaign
            });

        } catch (error) {
            await client.query("ROLLBACK");
            throw error;

        } finally {
            client.release();
        }

    } catch (error) {
        console.error("Erro ao criar campanha:", error);

        return res.status(500).json({
            erro: "Não foi possível criar a campanha."
        });
    }
});

app.get("/api/campaigns", async (req, res) => {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({
            erro: "Token não fornecido."
        });
    }

    const token = authHeader.split(" ")[1];

    try {
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        const result = await pool.query(
            `SELECT
                campaigns.id,
                campaigns.name,
                campaigns.description,
                campaigns.invite_code,
                campaigns.created_at,
                campaign_members.role
             FROM campaigns
             INNER JOIN campaign_members
                ON campaigns.id = campaign_members.campaign_id
             WHERE campaign_members.user_id = $1
             ORDER BY campaigns.created_at DESC`,
            [decoded.id]
        );

        return res.status(200).json({
            campaigns: result.rows
        });

    } catch (error) {
        console.error("Erro ao buscar campanhas:", error);

        return res.status(500).json({
            erro: "Não foi possível buscar as campanhas."
        });
    }
});

app.get("/api/campaigns/:id", async (req, res) => {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({
            erro: "Token não fornecido."
        });
    }

    const token = authHeader.split(" ")[1];

    try {
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        const campaignId = parseInt(req.params.id);

        if (!Number.isInteger(campaignId) || campaignId <= 0) {
            return res.status(400).json({
                erro: "ID da campanha inválido."
            });
        }

        const result = await pool.query(
            `SELECT
                campaigns.id,
                campaigns.name,
                campaigns.description,
                campaigns.invite_code,
                campaigns.created_at,
                campaign_members.role
             FROM campaigns
             INNER JOIN campaign_members
                ON campaigns.id = campaign_members.campaign_id
             WHERE campaigns.id = $1
             AND campaign_members.user_id = $2`,
            [
                campaignId,
                decoded.id
            ]
        );

        if (result.rows.length === 0) {
            return res.status(403).json({
                erro: "Você não possui acesso a esta campanha."
            });
        }

        return res.status(200).json({
            campaign: result.rows[0]
        });

    } catch (error) {
        console.error("Erro ao acessar campanha:", error);

        return res.status(500).json({
            erro: "Não foi possível acessar a campanha."
        });
    }
});

app.post("/api/campaigns/join", async (req, res) => {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({
            erro: "Token não fornecido."
        });
    }

    const token = authHeader.split(" ")[1];

    try {
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        const { inviteCode } = req.body;

        if (!inviteCode || !inviteCode.trim()) {
            return res.status(400).json({
                erro: "Digite um código de convite."
            });
        }

        const normalizedInviteCode =
            inviteCode.trim().toUpperCase();

        const campaignResult = await pool.query(
            `SELECT id, name
             FROM campaigns
             WHERE invite_code = $1`,
            [normalizedInviteCode]
        );

        if (campaignResult.rows.length === 0) {
            return res.status(404).json({
                erro: "Código de convite inválido."
            });
        }

        const campaign = campaignResult.rows[0];

        const existingMember = await pool.query(
            `SELECT campaign_id
             FROM campaign_members
             WHERE campaign_id = $1
             AND user_id = $2`,
            [campaign.id, decoded.id]
        );

        if (existingMember.rows.length > 0) {
            return res.status(409).json({
                erro: "Você já participa desta campanha."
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
            mensagem: "Você entrou na campanha com sucesso!",
            campaign: {
                id: campaign.id,
                name: campaign.name
            }
        });

    } catch (error) {
        console.error("Erro ao entrar na campanha:", error);

        return res.status(500).json({
            erro: "Não foi possível entrar na campanha."
        });
    }
});

/* =========================
   PERSONAGENS
   ========================= */

app.get("/api/characters", async (req, res) => {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({
            erro: "Token não fornecido."
        });
    }

    const token = authHeader.split(" ")[1];

    try {
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        const result = await pool.query(
            `SELECT
                id,
                name,
                created_at,
                updated_at
             FROM characters
             WHERE user_id = $1
             ORDER BY created_at DESC`,
            [decoded.id]
        );

        return res.status(200).json({
            characters: result.rows
        });

    } catch (error) {
        console.error("Erro ao buscar personagens:", error);

        return res.status(500).json({
            erro: "Não foi possível buscar os personagens."
        });
    }
});

app.post("/api/campaigns/join", async (req, res) => {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({
            erro: "Token não fornecido."
        });
    }

    const token = authHeader.split(" ")[1];

    try {
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        const { inviteCode } = req.body;

        if (!inviteCode || !inviteCode.trim()) {
            return res.status(400).json({
                erro: "O código de convite é obrigatório."
            });
        }

        const normalizedInviteCode =
            inviteCode.trim().toUpperCase();

        const campaignResult = await pool.query(
            `SELECT id, name
             FROM campaigns
             WHERE invite_code = $1`,
            [normalizedInviteCode]
        );

        if (campaignResult.rows.length === 0) {
            return res.status(404).json({
                erro: "Código de convite inválido."
            });
        }

        const campaign = campaignResult.rows[0];

        const memberResult = await pool.query(
            `SELECT id
             FROM campaign_members
             WHERE campaign_id = $1
             AND user_id = $2`,
            [
                campaign.id,
                decoded.id
            ]
        );

        if (memberResult.rows.length > 0) {
            return res.status(409).json({
                erro: "Você já participa desta campanha."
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
                `Você entrou na campanha "${campaign.name}" com sucesso!`
        });

    } catch (error) {
        console.error(
            "Erro ao entrar na campanha:",
            error
        );

        return res.status(500).json({
            erro: "Não foi possível entrar na campanha."
        });
    }
});


app.get("/api/campaigns/:id/members", async (req, res) => {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({
            erro: "Token não fornecido."
        });
    }

    const token = authHeader.split(" ")[1];

    try {
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        const campaignId = parseInt(req.params.id);

        if (
            !Number.isInteger(campaignId) ||
            campaignId <= 0
        ) {
            return res.status(400).json({
                erro: "ID da campanha inválido."
            });
        }

        const accessResult = await pool.query(
            `SELECT id
             FROM campaign_members
             WHERE campaign_id = $1
             AND user_id = $2`,
            [
                campaignId,
                decoded.id
            ]
        );

        if (accessResult.rows.length === 0) {
            return res.status(403).json({
                erro:
                    "Você não possui acesso a esta campanha."
            });
        }

        const membersResult = await pool.query(
            `SELECT
                users.id,
                users.username,
                campaign_members.role
             FROM campaign_members
             INNER JOIN users
                ON users.id = campaign_members.user_id
             WHERE campaign_members.campaign_id = $1
             ORDER BY
                CASE campaign_members.role
                    WHEN 'MASTER' THEN 1
                    ELSE 2
                END,
                users.username ASC`,
            [campaignId]
        );

        return res.status(200).json({
            members: membersResult.rows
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
});

app.post("/api/characters", async (req, res) => {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({
            erro: "Token não fornecido."
        });
    }

    const token = authHeader.split(" ")[1];

    let client;

    try {
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        const { name } = req.body;

        if (!name || !name.trim()) {
            return res.status(400).json({
                erro: "O nome do personagem é obrigatório."
            });
        }

        const normalizedName = name.trim();

        client = await pool.connect();

        await client.query("BEGIN");

        const characterResult = await client.query(
            `INSERT INTO characters (user_id, name)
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
            [character.id]
        );


        await client.query(
            `INSERT INTO character_resources (
                character_id
            )
            VALUES ($1)`,
            [character.id]
        );


        await client.query(
            `INSERT INTO character_saving_throws (
                character_id
            )
            VALUES ($1)`,
            [character.id]
        );

        await client.query("COMMIT");

        return res.status(201).json({
            mensagem: "Personagem criado com sucesso!",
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
            erro: "Não foi possível criar o personagem."
        });

    } finally {
        if (client) {
            client.release();
        }
    }
});


app.get("/api/characters/:id", async (req, res) => {
    const authHeader = req.headers.authorization;

    if (
        !authHeader ||
        !authHeader.startsWith("Bearer ")
    ) {
        return res.status(401).json({
            erro: "Token não fornecido."
        });
    }

    const token = authHeader.split(" ")[1];

    try {
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        const characterId = parseInt(
            req.params.id
        );

        if (
            !Number.isInteger(characterId) ||
            characterId <= 0
        ) {
            return res.status(400).json({
                erro: "ID do personagem inválido."
            });
        }

        const result = await pool.query(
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

        if (result.rows.length === 0) {
            return res.status(404).json({
                erro: "Personagem não encontrado."
            });
        }

        return res.status(200).json({
            character: result.rows[0]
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

app.put("/api/characters/:id", async (req, res) => {

    const authHeader = req.headers.authorization;

    if (
        !authHeader ||
        !authHeader.startsWith("Bearer ")
    ) {
        return res.status(401).json({
            erro: "Token não fornecido."
        });
    }

    const token = authHeader.split(" ")[1];

    let client;

    try {

        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        const characterId = parseInt(
            req.params.id
        );

        if (
            !Number.isInteger(characterId) ||
            characterId <= 0
        ) {
            return res.status(400).json({
                erro: "ID do personagem inválido."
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


        /* =========================
           INICIAR TRANSAÇÃO
        ========================= */

        client = await pool.connect();

        await client.query("BEGIN");


        /* =========================
           VERIFICAR PERSONAGEM
        ========================= */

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


        /* =========================
           ATUALIZAR INFORMAÇÕES
           BÁSICAS
        ========================= */

        await client.query(
            `UPDATE characters
             SET

                character_class = $1,
                level = $2,
                background = $3,
                experience = $4,

                updated_at =
                    CURRENT_TIMESTAMP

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


        /* =========================
           ATUALIZAR ATRIBUTOS
        ========================= */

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


        /* =========================
           ATUALIZAR SALVAGUARDAS
        ========================= */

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


        /* =========================
           ATUALIZAR RECURSOS
        ========================= */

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


        /* =========================
           FINALIZAR TRANSAÇÃO
        ========================= */

        await client.query("COMMIT");


        return res.status(200).json({

            mensagem:
                "Personagem atualizado com sucesso!"

        });


    } catch (error) {

        if (client) {

            await client.query(
                "ROLLBACK"
            );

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

app.post("/api/characters/:id/weapons", async (req, res) => {

        const authHeader =
            req.headers.authorization;

        if (
            !authHeader ||
            !authHeader.startsWith("Bearer ")
        ) {
            return res.status(401).json({
                erro: "Token não fornecido."
            });
        }

        const token =
            authHeader.split(" ")[1];

        try {

            const decoded =
                jwt.verify(
                    token,
                    process.env.JWT_SECRET
                );

            const characterId =
                parseInt(req.params.id);

            if (
                !Number.isInteger(characterId) ||
                characterId <= 0
            ) {
                return res.status(400).json({
                    erro: "ID do personagem inválido."
                });
            }


            /* =========================
               VERIFICAR PERSONAGEM
               ========================= */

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
                    erro: "Personagem não encontrado."
                });
            }


            /* =========================
               DADOS DA ARMA
               ========================= */

            const {
                name,
                attack_bonus,
                damage_dice,
                damage_bonus,
                damage_type,
                modifier_attribute
            } = req.body;


            if (
                !name ||
                !name.trim()
            ) {
                return res.status(400).json({
                    erro: "O nome da arma é obrigatório."
                });
            }


            if (!damage_dice) {
                return res.status(400).json({
                    erro: "O dado de dano é obrigatório."
                });
            }


            /* =========================
               CRIAR ARMA
               ========================= */

            const result =
                await pool.query(
                    `INSERT INTO character_weapons (
                        character_id,
                        name,
                        attack_bonus,
                        damage_dice,
                        damage_bonus,
                        damage_type,
                        modifier_attribute
                    )
                    VALUES (
                        $1, $2, $3, $4, $5, $6, $7
                    )
                    RETURNING *`,
                    [
                        characterId,
                        name.trim(),
                        Number(attack_bonus) || 0,
                        damage_dice.trim(),
                        Number(damage_bonus) || 0,
                        damage_type?.trim() || null,
                        modifier_attribute?.trim() || null
                    ]
                );


            return res.status(201).json({
                mensagem:
                    "Arma adicionada com sucesso!",

                weapon:
                    result.rows[0]
            });

        } catch (error) {

            console.error(
                "Erro ao adicionar arma:",
                error
            );

            return res.status(500).json({
                erro:
                    "Não foi possível adicionar a arma."
            });

        }

    }
);

app.get("/api/characters/:id/weapons", async (req, res) => {

        const authHeader =
            req.headers.authorization;

        if (
            !authHeader ||
            !authHeader.startsWith("Bearer ")
        ) {
            return res.status(401).json({
                erro: "Token não fornecido."
            });
        }

        const token =
            authHeader.split(" ")[1];

        try {

            const decoded =
                jwt.verify(
                    token,
                    process.env.JWT_SECRET
                );

            const characterId =
                parseInt(req.params.id);

            if (
                !Number.isInteger(characterId) ||
                characterId <= 0
            ) {
                return res.status(400).json({
                    erro: "ID do personagem inválido."
                });
            }


            /* =========================
               VERIFICAR PERSONAGEM
               ========================= */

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
                    erro: "Personagem não encontrado."
                });
            }


            /* =========================
               BUSCAR ARMAS
               ========================= */

            const result =
                await pool.query(
                    `SELECT
                        id,
                        character_id,
                        name,
                        attack_bonus,
                        damage_dice,
                        damage_bonus,
                        damage_type,
                        modifier_attribute,
                        created_at
                     FROM character_weapons
                     WHERE character_id = $1
                     ORDER BY id ASC`,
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

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});