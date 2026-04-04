import React, { useEffect } from "react";
import ReactDOM from "react-dom";
import "./ex.css";

const Section = ({ image, title, paragraphs }) => {
  return (
    <div className="nt-container">
      <img src={image} alt={title} className="nt-background" />
      <div className="text-overlay animated">
        <h2>{title}</h2>
        {paragraphs.map((text, index) => (
          <p key={index}>{text}</p>
        ))}
      </div>
    </div>
  );
};
 
// Navbar componente
const Navbar = () => (
  <nav className="navbar">
    <img src="/Proy_Web/img/logo.JPG" alt="Logo" className="logo" />
    <ul className="nav-links">
      <li><a href="/Proy_Web/index.html">Inicio</a></li>
      <li><a href="/Proy_Web/html/cs.html">Cursos</a></li>
      <li><a href="/Proy_Web/html/nt.html">Nosotros</a></li>
      <li><a href="/Proy_Web/html/ct.html">Contacto</a></li>
      <li><a href="/Proy_Web/html/ac.html">Acceder</a></li>
      <li><a href="/Proy_Web/html/ex.html">Examen de Colocación</a></li>
    </ul>
  </nav>
);

// Footer componente
const Footer = () => (
  <footer>
    <p>&copy; Escuela Mexicana Inglés para Todos</p>
  </footer>
);

// examen colocación
const Ex = () => {
  useEffect(() => {
    const observer = new IntersectionObserver((entries, observer) => {
      entries.for[_{{{CITATION{{{_1{](https://github.com/la9una/web/tree/ba1073ae044ebb7b538a3b13f0f9598f7c410bb6/docs%2Fbootstrap%2Falignci.md)[_{{{CITATION{{{_2{](https://github.com/CLONATORE/markdowns/tree/82cfb03683ceb807a7091de48045e6a7485acd72/webpack.md)[_{{{CITATION{{{_3{](https://github.com/hebergon/hebergon.github.io/tree/c0b61e1c75075c43dd46aa0afba51ab3d3a9f73c/nosotros.php)[_{{{CITATION{{{_4{](https://github.com/angelmen/mendezsolutionsrd/tree/ca6241e0cbd260abbd1acb41d02bcd83ec4d8032/nosotros.php)

ReactDOM.render(<ex/>, document.getElementById("root"));
