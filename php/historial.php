<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Historial Académico</title>
  <link rel="stylesheet" href="/Proy_Web/css/us.css">
</head>
<body>
  <div class="dashboard">
    <!-- Barra lateral -->
    <div class="sidebar">
      <div class="profile-icon"></div>
      <p>Nombre:</p>
      <p>Matrícula:</p>
      <p>Nivel de inglés:</p>
      <p>Correo:</p>
      <button
        class="info-button"
        onclick="window.location.href='/Proy_Web/html/infp.html'"
      >
        Información personal
      </button>
    </div>

    <!-- Contenido principal -->
    <div class="main-content">
      <button
        class="exit-button"
        onclick="window.location.href='/Proy_Web/html/ac.html'"
      >
        EXIT
      </button>
            <button
         class="back-button"
         onclick="window.location.href='/Proy_Web/html/us.html'">Regresar</button>
      <div class="notification">
        Aquí está tu historial académico:
      </div>
      <!-- Muestra el historial académico -->
      <div>
        <?php
          // Conexión a la base de datos
          $conn = new mysqli("localhost", "root", "", "nombre_base_datos");

          // Verifica conexión
          if ($conn->connect_error) {
              die("Conexión fallida: " . $conn->connect_error);
          }

          // Consulta para obtener el historial académico
          $sql = "SELECT materia, calificacion FROM historial WHERE matricula = '12345'";
          $result = $conn->query($sql);

          if ($result->num_rows > 0) {
              echo "<ul>";
              while ($row = $result->fetch_assoc()) {
                  echo "<li>" . $row["materia"] . ": " . $row["calificacion"] . "</li>";
              }
              echo "</ul>";
          } else {
              echo "No se encontró el historial académico.";
          }

          $conn->close();
        ?>
      </div>
    </div>

    <!-- Footer -->
    <footer>© Escuela Mexicana Canadiense de Inglés</footer>
  </div>
</body>
</html>
