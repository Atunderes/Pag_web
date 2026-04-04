<?php
// Configurar encabezado para que la respuesta sea de texto plano
header('Content-Type: text/html; charset=utf-8');

// Respuestas correctas del cuestionario
$answers = [
    'q1' => 'b',
    'q2' => 'a',
    'q3' => 'c',
    'q4' => 'c',
    'q5' => 'b',
    'q6' => 'a',
    'q7' => 'c',
    'q8' => 'a',
    'q9' => 'c',
    'q10' => 'b',
    'q11' => 'b',
    'q12' => 'c',
    'q13' => 'b',
    'q14' => 'a',
    'q15' => 'b', 
];

// Recibir las respuestas del usuario y sanitizarlas
$userAnswers = filter_input_array(INPUT_POST, FILTER_SANITIZE_STRING);

// Validar si se recibieron respuestas
if (!$userAnswers) {
    echo "<p>Por favor, responde las preguntas.</p>";
    echo '<a href="/Proy_Web/html/ex.html"><button>Regresar</button></a>';
    exit;
}

$correctCount = 0;

// Verificar respuestas correctas
foreach ($answers as $question => $correctAnswer) {
    if (isset($userAnswers[$question]) && $userAnswers[$question] === $correctAnswer) {
        $correctCount++;
    }
}

// Calcular nivel de inglés basado en las respuestas correctas
if ($correctCount >= 8) {
    $level = "Avanzado";
} elseif ($correctCount >= 5) {
    $level = "Intermedio";
} else {
    $level = "Básico";
}

// Responder con el nivel calculado
echo "<p>Tu nivel de inglés es: <strong>$level</strong></p>";
echo '<a href="/Proy_Web/html/ex.html"><button>Regresar</button></a>';
?>
