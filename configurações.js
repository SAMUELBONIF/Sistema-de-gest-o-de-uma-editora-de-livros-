document.addEventListener("DOMContentLoaded", function () {
    let usuario = localStorage.getItem("usuario");

    if (usuario && usuario !== "null" && usuario !== "undefined" && usuario.trim() !== "") {
        let usuarioAtual = document.getElementById("usuarioAtual");
        if (usuarioAtual) {
            usuarioAtual.innerText = usuario;
        }
    } else {
        alert("⚠️ Você não está logado! Redirecionando para a tela de login...");
        window.location.href = "login.html";
    }

    // Verifica se o usuário está logado para acessar a página
    if (!usuario) {
        alert("⚠️ Você precisa estar logado para acessar esta página!");
        window.location.href = "login.html";
    }
});

// Função de Login
function fazerLogin() {
    let usernameElement = document.getElementById("username");
    let passwordElement = document.getElementById("password");

    if (usernameElement && passwordElement) {
        let username = usernameElement.value.trim();
        let password = passwordElement.value.trim();

        if (username === "admin" && password === "1234") {
            localStorage.setItem("usuario", username);
            alert("✅ Login realizado com sucesso!");
            window.location.href = "gestão.html"; // Redireciona para a página principal
        } else {
            alert("⚠️ Usuário ou senha inválidos!");
        }
    } else {
        alert("⚠️ Campos de login não encontrados no documento!");
    }
}

// Função de Logout (Finalizar Sessão)
function fazerLogout() {
    localStorage.removeItem("usuario");
    alert("🔒 Sessão encerrada com sucesso!");
    window.location.href = "login.html";  // Redireciona para login
}

// Função para salvar as configurações da editora
function salvarConfiguracoes() {
    let nome = document.getElementById("editoraNome").value;
    let endereco = document.getElementById("editoraEndereco").value;
    let contato = document.getElementById("editoraContato").value;
    
    if (nome && endereco && contato) {
        alert(`✅ Configurações salvas com sucesso!\nEditora: ${nome}`);
    } else {
        alert("⚠️ Preencha todos os campos corretamente!");
    }
}

// Função para salvar método de pagamento
function salvarPagamento() {
    let metodo = document.getElementById("metodoPagamento").value;
    alert(`✅ Método de pagamento atualizado para: ${metodo.toUpperCase()}`);
}

// Lista de usuários
let usuarios = [];

// Função para adicionar usuário
function adicionarUsuario() {
    let nome = document.getElementById("usuarioNome").value;
    let passe = document.getElementById("usuarioPasse").value;
    let permissao = document.getElementById("usuarioPermissao").value;

    if (nome && passe) {
        usuarios.push({ nome, passe, permissao });
        atualizarListaUsuarios();
    } else {
        alert("⚠️ Preencha todos os campos corretamente!");
    }
}

// Função para atualizar a lista de usuários
function atualizarListaUsuarios() {
    let lista = document.getElementById("listaUsuarios");
    if (lista) {
        lista.innerHTML = "";
        usuarios.forEach((usuario, index) => {
            let item = `<li>${usuario.nome} (${usuario.permissao.toUpperCase()})
                        <button onclick="removerUsuario(${index})">❌</button></li>`;
            lista.innerHTML += item;
        });
    }
}

// Função para remover usuário
function removerUsuario(index) {
    usuarios.splice(index, 1);
    atualizarListaUsuarios();
}

// Função para exportar dados (simulação)
function exportarDados() {
    alert("📤 Dados exportados com sucesso!");
}

// Função para importar dados (simulação)
let importFileElement = document.getElementById("importFile");
if (importFileElement) {
    importFileElement.addEventListener("change", function() {
        alert("📥 Dados importados com sucesso!");
    });
}
