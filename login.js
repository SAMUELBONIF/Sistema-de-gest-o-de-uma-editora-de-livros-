document.addEventListener("DOMContentLoaded", function () {
    let usuario = localStorage.getItem("usuario");

    if (usuario && usuario !== "null" && usuario !== "undefined" && usuario.trim() !== "") {
        // Verifica se os elementos existem antes de acessá-los
        let contaSection = document.getElementById("contaSection");
        let userNome = document.getElementById("userNome");

        if (contaSection && userNome) {
            contaSection.classList.remove("hidden");
            userNome.innerText = usuario;
        }
    } else {
        let loginSection = document.getElementById("loginSection");
        if (loginSection) {
            loginSection.classList.remove("hidden");
        }
    }
});

// Função de Login
function fazerLogin() {
    let usernameElement = document.getElementById("username");
    let passwordElement = document.getElementById("password");

    if (!usernameElement || !passwordElement) {
        alert("⚠️ Campos de login não encontrados no documento!");
        return;
    }

    let username = usernameElement.value.trim();
    let password = passwordElement.value.trim();

    if (username === "admin" && password === "1234") {
        localStorage.setItem("usuario", username);
        alert("✅ Login realizado com sucesso!");
        window.location.href = "gestão.html"; // Defina a página correta
    } else {
        alert("⚠️ Usuário ou senha inválidos!");
    }
}

// Função de Logout
function fazerLogout() {
    localStorage.removeItem("usuario");
    alert("🔒 Sessão encerrada com sucesso!");
    window.location.href = "login.html";  // Redireciona para login
}
