const formularioCadastro = document.getElementById("formulario-cadastro");

formularioCadastro.addEventListener("submit", async (evento) => {
    evento.preventDefault();

    const nomeUsuario = document.getElementById("nome").value;
    const email = document.getElementById("email").value;
    const senha = document.getElementById("senha").value;
    const confirmacaoSenha = document.getElementById("confirmacao-senha").value;

    if (senha !== confirmacaoSenha) {
        alert("As senhas não coincidem.");
        return;
    }

    try {
        const resposta = await fetch("http://localhost:3000/api/cadastro", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                nome_usuario: nomeUsuario,
                email,
                senha: senha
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
