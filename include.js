// Função para carregar HTML externo e inserir no elemento desejado
function carregarElemento(id, arquivo) {
    fetch(arquivo)
        .then(response => {
            if (!response.ok) {
                throw new Error(`Erro ao carregar ${arquivo}: ${response.statusText}`);
            }
            return response.text();
        })
        .then(data => {
            document.getElementById(id).innerHTML = data;
        })
        .catch(error => console.error(error));
}

// Carregar menu e rodapé automaticamente
document.addEventListener("DOMContentLoaded", function () {
    carregarElemento("menu-container", "menu.html");
    carregarElemento("footer-container", "footer.html");
});
