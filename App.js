// App.js

import React from 'react';
import './App.css';

const Navbar = () => {
    return (
        <header>
            <nav className="navbar">
                <img src="/Proy_Web/img/logo.JPG" alt="Logo" className="logo" width="100" />
                <ul className="nav-links">
                    <li><a href="index.html">Inicio</a></li>
                    <li><a href="/Proy_Web/html/cs.html">Cursos</a></li>
                    <li><a href="/Proy_Web/html/nt.html">Nosotros</a></li>
                    <li><a href="/Proy_Web/html/ct.html">Contacto</a></li>
                    <li><a href="/Proy_Web/html/ac.html">Acceder</a></li>
                    <li><a href="/Proy_Web/html/ex.html">Examen de Colocación</a></li>
                </ul>
            </nav>
        </header>
    );
};

const CourseItem = ({ imgSrc, title, tooltip }) => {
    return (
        <div className="course-item">
            <img src={imgSrc} alt={title} />
            <p>
                <span className="tooltip" data-tooltip={tooltip}>{title}</span>
            </p>
        </div>
    );
};

const Courses = () => {
    return (
        <section className="courses">
            <CourseItem 
                imgSrc="/Proy_Web/img/f.jpg" 
                title="Intensivo" 
                tooltip="El mejor plan para lograr tus objetivos."
            />
            <CourseItem 
                imgSrc="/Proy_Web/img/e.jpg" 
                title="Sabatino" 
                tooltip="Plan más popular entre los estudiantes, asiste solo 2 días a la semana." 
            />
            <CourseItem 
                imgSrc="/Proy_Web/img/h.jpg" 
                title="A tu manera" 
                tooltip="Plan adaptativo, tú decides cuándo comenzar a estudiar. Crea tu propio horario." 
            />
        </section>
    );
};

//footer
const Footer = () => {
    return (
        <footer>
            <p>&copy; Escuela Mexicana Inglés para todos</p>
        </footer>
    );
};

const App = () => {
    return (
        <div id="root">
            <Navbar />
            <div className="slider">
                <div className="slide-track">
                    <[_{{{CITATION{{{_1{](https://github.com/la9una/web/tree/ba1073ae044ebb7b538a3b13f0f9598f7c410bb6/docs%2Fbootstrap%2Falignci.md)[_{{{CITATION{{{_2{](https://github.com/CLONATORE/markdowns/tree/82cfb03683ceb807a7091de48045e6a7485acd72/webpack.md)[_{{{CITATION{{{_3{](https://github.com/mohamedali654321/kware-front-locale/tree/9f506b41d8f19c25f886d50985db4772ee13e698/src%2FHome%2FPage%2FClients%2FClients.js)[_{{{CITATION{{{_4{](https://github.com/LungeloNene/dut_research/tree/56df0c0db1e6fa2dbea1bca29b194371d1833acc/wp-content%2Fthemes%2Funderstrap-child%2Fheader.php)[_{{{CITATION{{{_5{](https://github.com/wasiqkxan/digimarv/tree/902e00756ac537ce431ae06d4da441d913d101e9/digitalmarvels.au%20-%20original%20backup%2Fapplication%2Fviews%2Fincludes%2Flogosection.php)