<?php
include "configure.php"; // Importa a conexão com o banco

$sql = "SELECT * FROM livros";
$result = $conn->query($sql);

if ($result->num_rows > 0) {
    echo "<h2>Lista de Livros</h2>";
    echo "<table border='1'>";
    echo "<tr><th>ID</th><th>Título</th><th>Autor</th><th>Preço (KZ)</th><th>Gênero</th><th>Data</th><th>Quantidade</th></tr>";

    while ($row = $result->fetch_assoc()) {
        echo "<tr>
                <td>{$row['id']}</td>
                <td>{$row['titulo']}</td>
                <td>{$row['autor']}</td>
                <td>KZ {$row['preco']}</td>
                <td>{$row['genero']}</td>
                <td>{$row['data_publicacao']}</td>
                <td>{$row['quantidade']}</td>
              </tr>";
    }
    echo "</table>";
} else {
    echo "Nenhum livro cadastrado.";
}

$conn->close();
?>
