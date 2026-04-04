<?php
// Inicio de la sesión
session_start();

// Conexión a la base de datos
$servername = "localhost"; // Cambia esto según tu configuración
$username = "root"; // Usuario de tu base de datos
$password = ""; // Contraseña de tu base de datos
$dbname = "escuela_ingles"; // Nombre de la base de datos

$conn = new mysqli($servername, $username, $password, $dbname);

// Verificar la conexión
if ($conn->connect_error) {
    die("Conexión fallida: " . $conn->connect_error);
}

// Obtener el ID del usuario desde la sesión
$userId = $_SESSION['user_id']; // Suponiendo que el ID del usuario está guardado en la sesión

// Consulta a la base de datos
$sql = "SELECT nombre, matricula, nivel_ingles, correo, status, plan, curso, pagos, descuento FROM usuarios WHERE id = ?";
$stmt = $conn->prepare($sql);
$stmt->bind_param("i", $userId);
$stmt->execute();
$result = $stmt->get_result();

// Verificar si hay resultados
if ($result->num_rows > 0) {
    $row = $result->fetch_assoc();
} else {
    echo "No se encontró información para este usuario.";
    exit;
}

// Cerrar conexión
$stmt->close();
$conn->close();
?>

<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Información Personal</title>
  <link rel="stylesheet" href="/Proy_Web/css/us.css">
</head>
<body>
  <div class="dashboard">
    <!-- Barra lateral -->
    <div class="sidebar">
      <div class="profile-icon"></div>
      <p>Nombre: <?php echo htmlspecialchars($row['nombre']); ?></p>
      <p>Matrícula: <?php echo htmlspecialchars($row['matricula']); ?></p>
      <p>Nivel de inglés: <?php echo htmlspecialchars($row['nivel_ingles']); ?></p>
      <p>Correo: <?php echo htmlspecialchars($row['correo']); ?></p>
      <button
        class="info-button"
        onclick="window.location.href='infp.html'"
      >
        Información personal
      </button>
    </div>

    <!-- Contenido principal -->
    <div class="main-content">
      <button
        class="exit-button"
        onclick="window.location.href='ac.html'"
      >
        EXIT
      </button>
      <div class="notification">
        Aquí puedes consultar tu información personal.
        <br>Status: <?php echo htmlspecialchars($row['status']); ?>
        <br>Plan: <?php echo htmlspecialchars($row['plan']); ?>
        <br>Curso: <?php echo htmlspecialchars($row['curso']); ?>
        <br>Pagos: <?php echo htmlspecialchars($row['pagos']); ?>
        <br>Descuento: <?php echo htmlspecialchars($row['descuento']); ?>
      </div>
    </div>

    <!-- Footer -->
    <footer>© Escuela Mexicana Canadiense de Inglés</footer>
  </div>
</body>
</html>
