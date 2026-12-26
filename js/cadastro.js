const formularioCadastro = document.getElementById("register-form");

formularioCadastro.addEventListener("submit", async (evento) => {
    evento.preventDefault();

    const nomeUsuario = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const senha = document.getElementById("password").value;
    const confirmacaoSenha = document.getElementById("password-confirm").value;

    if (senha !== confirmacaoSenha) {
        alert("As senhas não coincidem.");
        return;
    }

    try {
        const resposta = await fetch("http://localhost:3000/api/register", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                username: nomeUsuario,
                email,
                password: senha
            })
        });

        const dados = await resposta.json();

        if (!resposta.ok) {
            alert(dados.erro || "Não foi possível criar a conta.");
            return;
        }

        alert("Conta criada com sucesso!");

        window.location.href = "login.html";

    } catch (erro) {
        console.error("Erro ao registrar:", erro);

        alert("Não foi possível conectar ao servidor.");
    }
});
