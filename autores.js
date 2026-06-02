// Lista de autores
let autores = [];




// Função para gerar um ID único
function gerarID(tipo) {
    const timestamp = Date.now(); // Tempo atual em milissegundos
    const random = Math.floor(Math.random() * 1000); // Número aleatório entre 0 e 999
    return `${tipo}-${timestamp}-${random}`;
}


// Função para adicionar ou atualizar um autor
function salvarAutor() {
    let nome = document.getElementById("nome").value;
    let email = document.getElementById("email").value;
    let telefone = document.getElementById("telefone").value;
    let endereco = document.getElementById("endereco").value;
    let editIndex = document.getElementById("editIndex").value;

    if (nome && email && telefone && endereco) {
        let autor = { 
            
            id: gerarID(""), // Gerando um ID único
            nome, 
            email, 
            telefone, 
            endereco };

        if (editIndex === "") {
            // Adicionar novo autor
            autores.push(autor);
        } else {
            // Atualizar autor existente
            autor.id = autores[editIndex].id; // Mantendo o ID ao editar
            autores[editIndex] = autor;
            document.getElementById("editIndex").value = "";
            document.getElementById("salvarBtn").innerText = "Adicionar Autor";
            document.getElementById("formTitle").innerText = "Adicionar Autor";
        }

        atualizarTabela();
        limparCampos();
    } else {
        alert("⚠️ Preencha todos os campos corretamente!");
    }
}

// Função para remover um autor
function removerAutor(index) {
    autores.splice(index, 1);
    atualizarTabela();
}

// Função para editar um autor
function editarAutor(index) {
    let autor = autores[index];

    document.getElementById("nome").value = autor.nome;
    document.getElementById("email").value = autor.email;
    document.getElementById("telefone").value = autor.telefone;
    document.getElementById("endereco").value = autor.endereco;
    document.getElementById("editIndex").value = index;

    document.getElementById("salvarBtn").innerText = "Atualizar Autor";
    document.getElementById("formTitle").innerText = "Editar Autor";
}

// Função para atualizar a tabela
function atualizarTabela() {
    let tabela = document.getElementById("tabelaAutores");
    tabela.innerHTML = "";

    autores.forEach((autor, index) => {
        let row = `
            <tr>
                <td>${autor.nome}</td>
                <td>${autor.email}</td>
                <td>${autor.telefone}</td>
                <td>${autor.endereco}</td>
                <td>${autor.id}</td>
                <td>
                    <button onclick="editarAutor(${index})">✏️ Editar</button>
                    <button onclick="removerAutor(${index})">❌ Remover</button>
                    <button onclick="emitirFicha(${index})">📄 Emitir Ficha</button>
                </td>
            </tr>
        `;
        tabela.innerHTML += row;
    });
}

// Função para limpar campos do formulário
function limparCampos() {
    document.getElementById("nome").value = "";
    document.getElementById("email").value = "";
    document.getElementById("telefone").value = "";
    document.getElementById("endereco").value = "";
}

// Função para gerar relatório PDF
function gerarRelatorioAutores() {
    if (autores.length === 0) {
        alert("⚠️ Nenhum autor cadastrado para gerar o relatório.");
        return;
    }

    // Criar um documento PDF
    const { jsPDF } = window.jspdf;
    let doc = new jsPDF();

    doc.text("📄 Relatório de Autores", 20, 20);
    doc.text(`Data: ${new Date().toLocaleDateString()}`, 20, 30);

 // Definição das colunas
 let colunas = ["Nome", "Email", "Telefone", "Endereco"];
 let linhas = [];

 // Preenchendo as linhas com os dados do estoque
 autores.forEach((autor) => {
     linhas.push([autor.id , autor.nome, autor.email ,  autor.telefone, autor.endereco]);
 });

 // Criar a tabela no PDF
 doc.autoTable({
     head: [colunas],
     body: linhas,
     startY: 50,
     theme: 'striped', // Estilização visual (striped = linhas alternadas)
     margin: { top: 40 },
 });



    // Salvar o PDF
    doc.save("Relatorio_Autores.pdf");
    alert("✅ Relatório gerado com sucesso!");
}




function pesquisarAutor() {
    let input = document.getElementById("pesquisa").value.toLowerCase();
    let linhas = document.querySelectorAll("#tabelaAutores tr"); // Seleciona todas as linhas da tabela

    linhas.forEach(linha => {
        let autor = linha.cells[1]?.textContent.toLowerCase() || "";

        if (autor.includes(input)) {
            linha.style.display = ""; // Exibe a linha se houver correspondência
        } else {
            linha.style.display = "none"; // Oculta a linha se não corresponder
        }
    });
}




// Função para emitir fatura em PDF
function emitirFicha(index) {
    const { jsPDF } = window.jspdf;
    let autor = autores[index];

    if (!autor) {
        alert("Erro ao emitir ficha. Autor não encontrado.");
        return;
    }

    let doc = new jsPDF();

    doc.setFont("helvetica", "bold");
    doc.setFontSize(18);
    doc.text("📄 Ficha de autor ", 20, 20);

    doc.setFontSize(12);
    doc.setFont("helvetica", "normal");
    doc.text(`Ficha ID: ${autor.id}`, 20, 30); // Exibir o ID do pedido
    doc.text(`Data da Ficha: ${new Date().toLocaleDateString()}`, 20, 40);

    doc.text("📌 Informações do Autor:", 20, 60);
    doc.text(`👤 Nome: ${autor.nome}`, 20, 70);
    doc.text(`📖 Email: ${autor.email}`, 20, 100);
    doc.text(`📊 Telefone: ${autor.telefone}`, 20, 110);
    doc.text(`📦 Endereço: ${autor.endereco}`, 20, 120);
    

    doc.save(`Ficha_${autor.nome}.pdf`);
    alert("✅ Ficha gerada com sucesso!");
}
