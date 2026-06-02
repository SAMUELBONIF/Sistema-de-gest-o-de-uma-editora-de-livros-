let totalReceitas = 0;
let totalDespesas = 0;

// Atualiza o lucro líquido
function atualizarLucro() {
    let lucro = totalReceitas - totalDespesas;
    document.getElementById("lucro-liquido").innerText = `KZ ${lucro.toFixed(2)}`;
}

// Adiciona uma nova receita
function adicionarReceita() {
    let valor = parseFloat(prompt("Digite o valor da receita:"));
    if (!isNaN(valor) && valor > 0) {
        totalReceitas += valor;
        document.getElementById("total-receitas").innerText = `KZ ${totalReceitas.toFixed(2)}`;
        adicionarTransacao(new Date().toLocaleDateString(), "Nova Receita", "Receita", valor);
        atualizarLucro();
    } else {
        alert("⚠️ Valor inválido!");
    }
}

// Adiciona uma nova despesa
function adicionarDespesa() {
    let valor = parseFloat(prompt("Digite o valor da despesa:"));
    if (!isNaN(valor) && valor > 0) {
        totalDespesas += valor;
        document.getElementById("total-despesas").innerText = `KZ ${totalDespesas.toFixed(2)}`;
        adicionarTransacao(new Date().toLocaleDateString(), "Nova Despesa", "Despesa", valor);
        atualizarLucro();
    } else {
        alert("⚠️ Valor inválido!");
    }
}

// Adiciona uma transação na tabela
function adicionarTransacao(data, descricao, tipo, valor) {
    let tabela = document.getElementById("tabela-transacoes");
    let novaLinha = tabela.insertRow();
    
    let colunaData = novaLinha.insertCell(0);
    let colunaDescricao = novaLinha.insertCell(1);
    let colunaTipo = novaLinha.insertCell(2);
    let colunaValor = novaLinha.insertCell(3);
    
    colunaData.innerText = data;
    colunaDescricao.innerText = descricao;
    colunaTipo.innerText = tipo;
    colunaValor.innerText = `KZ ${valor.toFixed(2)}`;
    
    colunaTipo.classList.add(tipo === "Receita" ? "receita" : "despesa");
    colunaValor.classList.add(tipo === "Receita" ? "receita" : "despesa");
}

// Exibe um prompt para emitir uma fatura
function emitirFaturaPrompt() {
    let nomeCliente = prompt("Digite o nome do cliente:");
    let valor = parseFloat(prompt("Digite o valor da fatura:"));
    if (nomeCliente && !isNaN(valor) && valor > 0) {
        alert(`✅ Fatura emitida para ${nomeCliente} no valor de KZ ${valor.toFixed(2)}`);
    } else {
        alert("⚠️ Informações inválidas!");
    }
}

// Exibe um relatório financeiro no alerta
function gerarRelatorioPrompt() {
    let relatorio = `📊 Relatório Financeiro:\n\nReceitas: KZ ${totalReceitas.toFixed(2)}\nDespesas: KZ ${totalDespesas.toFixed(2)}\nLucro: KZ ${(totalReceitas - totalDespesas).toFixed(2)}`;
    alert(relatorio);
}

/* NOVA FUNÇÃO PARA PDF */

// Abrir Modal
function abrirModal(id) {
    document.getElementById(id).style.display = "block";
}

// Fechar Modal
function fecharModal(id) {
    document.getElementById(id).style.display = "none";
}

// Função corrigida para emitir fatura com modal
function emitirFatura() {
    abrirModal("modalFatura");
}

// Função corrigida para gerar relatório com modal
function gerarRelatorio() {
    abrirModal("modalRelatorio");
}

// Importação do jsPDF
const { jsPDF } = window.jspdf;

// Gerar PDF da Fatura
function gerarFaturaPDF() {
    let cliente = document.getElementById("clienteNome").value;
    let item = document.getElementById("itemNome").value;
    let quantidade = parseInt(document.getElementById("itemQuantidade").value);
    let valor = parseFloat(document.getElementById("faturaValor").value);

    if (cliente && item && quantidade > 0 && valor > 0) {
        let doc = new jsPDF();
        doc.text("📜 Fatura - Software de Gestão", 20, 20);
        doc.text(`Cliente: ${cliente}`, 20, 40);
        doc.text(`Item: ${item}`, 20, 50);
        doc.text(`Quantidade: ${quantidade}`, 20, 60);
        doc.text(`Valor Total: KZ ${valor.toFixed(2)}`, 20, 70);
        doc.save(`Fatura_${cliente}.pdf`);
        
        fecharModal("modalFatura");
        alert("✅ Fatura gerada com sucesso!");
    } else {
        alert("⚠️ Preencha todos os campos corretamente!");
    }
}

// Gerar PDF do Relatório Financeiro
function gerarRelatorioPDF() {
    let doc = new jsPDF();
    let lucro = totalReceitas - totalDespesas;
    
    doc.text("📊 Relatório Financeiro - Software de Gestão", 20, 20);
    doc.text(`Receitas: KZ ${totalReceitas.toFixed(2)}`, 20, 40);
    doc.text(`Despesas: KZ ${totalDespesas.toFixed(2)}`, 20, 50);
    doc.text(`Lucro: KZ ${lucro.toFixed(2)}`, 20, 60);
    doc.save("Relatorio_Financeiro.pdf");

    fecharModal("modalRelatorio");
    alert("📄 Relatório gerado com sucesso!");
}
