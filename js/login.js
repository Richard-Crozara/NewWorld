const formularioLogin = document.getElementById("formulario-login");

formularioLogin.addEventListener("submit", async (evento) => {
    evento.preventDefault();

    const email = document.getElementById("email").value;
    const senha = document.getElementById("senha").value;

    try {
        const resposta = await fetch("http://localhost:3000/api/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                email,
                password: senha
            })
        });

        const dados = await resposta.json();

        if (!resposta.ok) {
            alert(dados.erro || "Não foi possível realizar o login.");
            return;
        }

        localStorage.setItem("newworld_token", dados.token);

        alert("Login realizado com sucesso!");

        window.location.href = "dashboard.html";

    } catch (erro) {
        console.error("Erro ao fazer login:", erro);

        alert("Não foi possível conectar ao servidor.");
    }
});
