// Lista de estoque
let estoque = [];

// Função para gerar um ID único
function gerarID(tipo) {
    const timestamp = Date.now(); // Tempo atual em milissegundos
    const random = Math.floor(Math.random() * 1000); // Número aleatório entre 0 e 999
    return `${tipo}-${timestamp}-${random}`;
}


// Função para adicionar ou atualizar um livro 
function salvarLivro() {
    let titulo = document.getElementById("titulo").value.trim();
    let autor = document.getElementById("autor").value.trim();
    let quantidade = parseInt(document.getElementById("quantidade").value);
    let genero = document.getElementById("genero").value.trim();
    let preco = parseFloat(document.getElementById("preco").value);
    let data = document.getElementById("data").value;
    let editIndex = document.getElementById("editIndex").value;

    // Verificar se todos os campos estão preenchidos corretamente
    if (titulo && autor && !isNaN(quantidade) && genero && !isNaN(preco) && data) {
        let livro = { 
            id: gerarID(""), // Gerando um ID único
             titulo, 
             autor,
             quantidade, 
             genero, 
             preco, 
             data };

        if (editIndex === "") {
            // Adicionar novo livro ao array
            estoque.push(livro);
        } else {
            // Atualizar livro existente
            livro.id = estoque[editIndex].id; // Mantendo o ID ao editar
            estoque[editIndex] = livro;
            document.getElementById("editIndex").value = "";
            document.getElementById("salvarBtn").innerText = "Adicionar ao Estoque";
            document.getElementById("formTitle").innerText = "Adicionar Livro";
        }

        atualizarTabela(); // Atualiza a exibição da tabela
        limparCampos(); // Limpa os campos do formulário
    } else {
        alert("⚠️ Preencha todos os campos corretamente!");
    }
}




// Função para remover um livro
function removerLivro(index) {
    estoque.splice(index, 1);
    atualizarTabela();
}

// Função para editar um livro
function editarLivro(index) {
    let livro = estoque[index];

    document.getElementById("titulo").value = livro.titulo;
    document.getElementById("autor").value = livro.autor;
    document.getElementById("quantidade").value = livro.quantidade;
    document.getElementById("genero").value = livro.genero;
    document.getElementById("preco").value = livro.preco;
    document.getElementById("data").value = livro.data;
    document.getElementById("editIndex").value = index;

    document.getElementById("salvarBtn").innerText = "Atualizar Livro";
    document.getElementById("formTitle").innerText = "Editar Livro";
}

// Função para atualizar a tabela
function atualizarTabela() {
    let tabela = document.getElementById("tabelaEstoque");
    tabela.innerHTML = "";

    estoque.forEach((livro, index) => {
        let row = `
            <tr>
                <td>${livro.titulo}</td>
                <td>${livro.autor}</td>
                <td>${livro.quantidade}</td>
                <td>${livro.preco}</td>
                <td>${livro.genero}</td>
                <td>${livro.data}</td>
                <td>${livro.id}</td>
                
                
                
              <td>
                    <button onclick="editarLivro(${index})">✏️ Editar</button>
                    <button onclick="removerLivro(${index})">❌ Remover</button>
                     <button onclick="emitirFicha(${index})">📄 Emitir Ficha</button>
                </td>
            </tr>
        `;
        tabela.innerHTML += row;
    });
}

// Função para limpar campos do formulário
function limparCampos() {
    document.getElementById("titulo").value = "";
    document.getElementById("autor").value = "";
    document.getElementById("quantidade").value = "";
    document.getElementById("genero").value = "";
    document.getElementById("preco").value = "";
    document.getElementById("data").value = "";
}


// Função para gerar relatório PDF de livros no estoque
function gerarRelatorioLivros() {
    if (estoque.length === 0) {
        alert("⚠️ Nenhum livro cadastrado para gerar o relatório.");
        return;
    }

    const { jsPDF } = window.jspdf;
    let doc = new jsPDF();

    // Cabeçalho do documento
    doc.text(" Relatório de Estoque", 20, 20);
    doc.text(`Data de Geração: ${new Date().toLocaleDateString()}`, 20, 30);

    // Definição das colunas
    let colunas = ["Id" , "Titulo", "Autor", "Preço (KZ)", "Gênero", "Data", "Quantidade"];
    let linhas = [];

    // Preenchendo as linhas com os dados do estoque
    estoque.forEach((livro) => {
        linhas.push([livro.id, livro.titulo, livro.autor, `KZ ${livro.preco}`, livro.genero, livro.data, livro.quantidade]);
    });

    // Criar a tabela no PDF
    doc.autoTable({
        head: [colunas],
        body: linhas,
        startY: 50,
        theme: 'striped', // Estilização visual (striped = linhas alternadas)
        margin: { top: 40 },
    });

    // Salvar o arquivo PDF
    doc.save("Relatorio_Estoque.pdf");
    alert("✅ Relatório de Estoque gerado com sucesso!");
}

// Adicionar evento ao botão
document.getElementById("btnRelatorio").addEventListener("click", gerarRelatorioLivros);


//função para pesquisar livros 

function pesquisarLivro() {
    let input = document.getElementById("pesquisa").value.toLowerCase();
    let linhas = document.querySelectorAll("#tabelaEstoque tr"); // Seleciona todas as linhas da tabela

    linhas.forEach(linha => {
        let titulo = linha.cells[0]?.textContent.toLowerCase() || "";
        let autor = linha.cells[1]?.textContent.toLowerCase() || "";

        if (titulo.includes(input) || autor.includes(input)) {
            linha.style.display = ""; // Exibe a linha se houver correspondência
        } else {
            linha.style.display = "none"; // Oculta a linha se não corresponder
        }
    });
}





// Função para emitir fatura em PDF
function emitirFicha(index) {
    const { jsPDF } = window.jspdf;
    let livro = estoque[index];

    if (!estoque) {
        alert("Erro ao emitir ficha. Autor não encontrado.");
        return;
    }

    let doc = new jsPDF();

    doc.setFont("helvetica", "bold");
    doc.setFontSize(18);
    doc.text("📄 Ficha de Livro ", 20, 20);

    doc.setFontSize(12);
    doc.setFont("helvetica", "normal");
    doc.text(`Ficha ID: ${livro.id}`, 20, 30); // Exibir o ID do pedido
    doc.text(`Data da Ficha: ${new Date().toLocaleDateString()}`, 20, 40);

    doc.text("📌 Informações do Livro:", 20, 60);
    doc.text(`👤 Titulo: ${livro.titulo}`, 20, 70);
    doc.text(`📖 Autor: ${livro.autor}`, 20, 100);
    doc.text(`📊 Quantidade: ${livro.quantidade}`, 20, 110);
    doc.text(`📦 Preço: ${livro.preco}`, 20, 120);
    doc.text(`📦 Gênero: ${livro.genero}`, 20, 120);
    doc.text(`📦 Data de publicação : ${livro.data}`, 20, 120);
    

    doc.save(`Ficha_${livro.titulo}.pdf`);
    alert("✅ Ficha gerada com sucesso!");
}
