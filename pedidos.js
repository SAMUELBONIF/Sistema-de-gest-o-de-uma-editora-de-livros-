// Lista de pedidos 
let pedidos = [];

// Função para gerar um ID único
function gerarID(tipo) {
    const timestamp = Date.now(); // Tempo atual em milissegundos
    const random = Math.floor(Math.random() * 1000); // Número aleatório entre 0 e 999
    return `${tipo}-${timestamp}-${random}`;
}

// Função para adicionar ou atualizar um pedido
function salvarPedido() {
    let cliente = document.getElementById("cliente").value;
    let livro = document.getElementById("livro").value;
    let quantidade = document.getElementById("quantidade").value;
    let status = document.getElementById("status").value;
    let tipo = document.getElementById("tipo").value;
    let editIndex = document.getElementById("editIndex").value;
    let precoUnitario = document.getElementById("precoUnitario").value;
    let total = precoUnitario * quantidade;

    if (cliente && livro && quantidade > 0) {
        let pedido = {
            id: gerarID(""), // Gerando um ID único
            cliente,
            livro,
            quantidade,
            precoUnitario,
            total,
            status,
            tipo
        };

        if (editIndex === "") {
            pedidos.push(pedido);
        } else {
            pedido.id = pedidos[editIndex].id; // Mantendo o ID ao editar
            pedidos[editIndex] = pedido;
            document.getElementById("editIndex").value = "";
            document.getElementById("salvarBtn").innerText = "Adicionar Pedido";
            document.getElementById("formTitle").innerText = "Adicionar Pedido";
        }

        atualizarTabela();
        limparCampos();
    } else {
        alert("⚠️ Preencha todos os campos corretamente!");
    }
}

// Função para remover um pedido
function removerPedido(index) {
    pedidos.splice(index, 1);
    atualizarTabela();
}

// Função para editar um pedido
function editarPedido(index) {
    let pedido = pedidos[index];

    document.getElementById("cliente").value = pedido.cliente;
    document.getElementById("livro").value = pedido.livro;
    document.getElementById("quantidade").value = pedido.quantidade;
    document.getElementById("status").value = pedido.status;
    document.getElementById("tipo").value = pedido.tipo;
    document.getElementById("precoUnitario").value = pedido.precoUnitario;
    document.getElementById("editIndex").value = index;

    document.getElementById("salvarBtn").innerText = "Atualizar Pedido";
    document.getElementById("formTitle").innerText = "Editar Pedido";
}

// Função para emitir fatura em PDF
function emitirFatura(index) {
    const { jsPDF } = window.jspdf;
    let pedido = pedidos[index];

    if (!pedido) {
        alert("Erro ao emitir fatura. Pedido não encontrado.");
        return;
    }

    let doc = new jsPDF();

    doc.setFont("helvetica", "bold");
    doc.setFontSize(18);
    doc.text("📄 Fatura de Pedido", 20, 20);

    doc.setFontSize(12);
    doc.setFont("helvetica", "normal");
    doc.text(`Pedido ID: ${pedido.id}`, 20, 30); // Exibir o ID do pedido
    doc.text(`Data do Pedido: ${new Date().toLocaleDateString()}`, 20, 40);

    doc.text("📌 Informações do Cliente:", 20, 60);
    doc.text(`👤 Nome: ${pedido.cliente}`, 20, 70);

    doc.text("📦 Detalhes do Pedido:", 20, 90);
    doc.text(`📖 Livro: ${pedido.livro}`, 20, 100);
    doc.text(`📊 Quantidade: ${pedido.quantidade}`, 20, 110);
    doc.text(`📦 Tipo: ${pedido.tipo}`, 20, 120);

    doc.text(`💰 Preço Unitário: KZ ${pedido.precoUnitario}`, 20, 130);
    doc.text(`💰 Total: KZ ${pedido.total.toFixed(2)}`, 20, 140);

    doc.text("📜 Status do Pedido:", 20, 160);
    doc.text(`🟢 ${pedido.status}`, 20, 170);

    doc.text("Obrigado por comprar conosco! 📚", 20, 200);

    doc.save(`Fatura_${pedido.cliente}.pdf`);
    alert("✅ Fatura gerada com sucesso!");
}

// Função para atualizar a tabela de pedidos
function atualizarTabela() {
    let tabela = document.getElementById("tabelaPedidos");
    tabela.innerHTML = "";

    pedidos.forEach((pedido, index) => {
        let row = `
            <tr>
                
                <td>${pedido.cliente}</td>
                <td>${pedido.livro}</td>
                <td>${pedido.quantidade}</td>
                <td>${pedido.tipo}</td>
                <td>KZ ${pedido.precoUnitario}</td>
                <td>KZ ${pedido.total}</td>
                <td>${pedido.status}</td>
                <td>${pedido.id}</td>
              <td>


              <p>ola</p>
                    <button onclick="editarPedido(${index})">✏️ Editar</button>
                    <button onclick="removerPedido(${index})">❌ Remover</button>
                    <button onclick="emitirFatura(${index})">📄 Emitir Fatura</button>
                </td> 
            
                </tr>
        `;
        tabela.innerHTML += row;
    });
}

// Função para limpar campos do formulário
function limparCampos() {
    document.getElementById("cliente").value = "";
    document.getElementById("livro").value = "";
    document.getElementById("quantidade").value = "";
    document.getElementById("precoUnitario").value = "";
}

// Função para gerar relatório PDF de pedidos
function gerarRelatorioPedidos() {
    if (pedidos.length === 0) {
        alert("⚠️ Nenhum pedido cadastrado para gerar o relatório.");
        return;
    }

    const { jsPDF } = window.jspdf;
    let doc = new jsPDF();

    // Cabeçalho do documento
    doc.text("📄 Relatório de Pedidos", 20, 20);
    doc.text(`Data de Geração: ${new Date().toLocaleDateString()}`, 20, 30);

    // Definição das colunas
    let colunas = ["ID", "Cliente", "Livro", "Quantidade", "Tipo", "Preço Unitário", "Total", "Status"];
    let linhas = [];

    // Preenchendo as linhas com os dados dos pedidos
    pedidos.forEach((pedido) => {
        linhas.push([
            pedido.id,
            pedido.cliente,
            pedido.livro,
            pedido.quantidade,
            pedido.tipo,
            `KZ ${pedido.precoUnitario}`,
            `KZ ${pedido.total}`,
            pedido.status
        ]);
    });

    // Criar a tabela no PDF
    doc.autoTable({
        head: [colunas],
        body: linhas,
        startY: 50,
        theme: 'striped',
        margin: { top: 40 },
    });

    // Salvar o arquivo PDF
    doc.save("Relatorio_Pedidos.pdf");
    alert("✅ Relatório de Pedidos gerado com sucesso!");
}
