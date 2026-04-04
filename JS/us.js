const Us = () => {
    return (
      <div className="dashboard">

        <div className="sidebar">
          <div className="profile-icon"></div>
          <p>Nombre:</p>
          <p>Matrícula:</p>
          <p>Nivel de inglés:</p>
          <p>Correo:</p>
          <button
            className="info-button"
            onClick={() => (window.location.href = "/Proy_Web/html/infp.html")}
          >
            Información personal
          </button>
        </div>
  
        <div className="main-content">
          <div className="header-container">
            <h1>Welcome</h1> 
            <button
              className="schedule-button"
              onClick={() => (window.location.href = "/Proy_Web/html/ac.html")}
            >
              Cerrar sesión
            </button>
          </div>
          <div className="notification">
            Recuerda que ya casi es tiempo de reinscribirte, haz tu pago para no quedarte sin lugar.
          </div>
          <div className="buttons">
            <button
              className="schedule-button"
              onClick={() => (window.location.href = "/Proy_Web/php/horario.php")}
            >
              Horario
            </button>
            <button
              className="plan-button"
              onClick={() => (window.location.href = "/Proy_Web/php/historial.php")}
            >
              Plan
            </button>
          </div>
        </div>
  
        <footer>© Inglés para todos</footer>
      </div>
    );
};

ReactDOM.render(<Us />, document.getElementById("root"));
