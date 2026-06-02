<?php
$host = "localhost"; // Servidor MySQL no XAMPP
$user = "root"; // Usuário padrão do MySQL no XAMPP
$password = ""; // Sem senha no XAMPP (deixe vazio)
$dbname = "sistema_livros"; // Nome do banco de dados

// Criar conexão com o MySQL
$conn = new mysqli($host, $user, $password, $dbname);

// Verificar conexão
if ($conn->connect_error) {
    die("Erro na conexão: " . $conn->connect_error);
} else {
    echo "✅ Conexão bem-sucedida!";
}
?>
