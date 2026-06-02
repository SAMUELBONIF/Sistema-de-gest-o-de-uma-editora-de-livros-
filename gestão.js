
/* Simulação de atualização de dados
document.getElementById("livros").innerText = "150";
document.getElementById("pedidos").innerText = "42";
document.getElementById("faturamento").innerText = "KZ 20.000";
document.getElementById("Autores").innerText = "10"; */

// Criando gráfico de vendas//
const ctx = document.getElementById('graficoLinha').getContext('2d');

const graficoLinha = new Chart(ctx, {
  type: 'line', // Define o tipo de gráfico como linha
  data: {
      labels: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun'], // Meses
      datasets: [{
          label: 'Vendas Mensais',
          data: [500, 700, 1200, 1500, 1800, 2000], // Dados de vendas
          borderColor: '#1d92dc', // Cor da linha
          borderWidth: 2,
          fill: false, // Sem preenchimento abaixo da linha
          pointBackgroundColor: '#146ba1', // Cor dos pontos
          tension: 0.3 // Suaviza a linha
      }]
  },
  options: {
      responsive: true,
      plugins: {
          legend: {
              display: true, // Exibe legenda
              position: 'top'
          }
      },
      scales: {
          x: {
              title: {
                  display: true,
                  text: 'Mês'
              }
          },
          y: {
              title: {
                  display: true,
                  text: 'Vendas (KZ)'
              },
              beginAtZero: true
          }
      }
  }
});

