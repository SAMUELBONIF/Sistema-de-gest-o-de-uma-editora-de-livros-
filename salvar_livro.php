<?php
include "configure.php"; // Importa a conexão com o banco

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $titulo = $_POST["titulo"];
    $autor = $_POST["autor"];
    $preco = $_POST["preco"];
    $genero = $_POST["genero"];
    $data = $_POST["data"];
    $quantidade = $_POST["quantidade"];

    $sql = "INSERT INTO livros (titulo, autor, preco, genero, data_publicacao, quantidade) 
            VALUES ('$titulo', '$autor', '$preco', '$genero', '$data', '$quantidade')";

    if ($conn->query($sql) === TRUE) {
        echo "✅ Livro salvo com sucesso!";
    } else {
        echo "Erro ao salvar: " . $conn->error;
    }
    $conn->close();
}
?>



