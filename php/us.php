<?php
header('Content-Type: application/json');

// Simula la respuesta de un estudiante
$studentData = [
    'nombre' => 'Juan Pérez',
    'matricula' => '123456',
    'correo' => 'juan.perez@example.com',
    'nivelIngles' => 'B2',
    'horario' => [
        'Lunes' => '9:00 - 11:00',
        'Miércoles' => '11:00 - 13:00',
    ],
    'historial' => [
        'Inglés Básico' => 'Aprobado',
        'Inglés Intermedio' => 'Aprobado',
        'Inglés Avanzado' => 'En Progreso',
    ]
];

echo json_encode($studentData);
?>
