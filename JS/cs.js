import React from "react";
import ReactDOM from "react-dom";
import "./cs.css";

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

// Componente de un curso
const CourseItem = ({ title, imgSrc }) => (
    <div className="curso-item">
        <img src={imgSrc} alt={title} />
        <p>{title}</p>
    </div>
);

// Sección de cursos
const CourseSection = ({ id, title, courses }) => (
    <section id={id}>
        <h2>{title}</h2>
        <div className="curso">
            {courses.map((course, index) => (
                <CourseItem key={index} title={course.title} imgSrc={course.imgSrc} />
            ))}
        </div>
    </section>
);

// Footer
const Footer = () => (
    <footer>
        <p>&copy; Escuela Mexicana Canadiense de Inglés</p>
    </footer>
);

// Página principal
const CursosPage = () => {
    const courseSections = [
        {
            id: "negocios",
            title: "Negocios",
            courses: [{ title: "Negocios", imgSrc: "/Proy_Web/img/b.jpg" }],
        },
        {
            id: "escolar",
            title: "Escolar",
            courses: [{ title: "Escolar", imgSrc: "/Proy_Web/img/a.jpg" }],
        },
        {
            id: "general",
            title: "General",
            courses: [{ title: "General", imgSrc: "/Proy_Web/img/d.jpg" }],
        },
    ];

    return (
        <div>
            <Navbar />
            <main>
                <h1>Cursos Disponibles</h1>
                <ul>
                    {courseSections.map((section) => (
                        <li key={section.id}>
                            <a href={`#${section.id}`}>{section.title}</a>
                        </li>
                    ))}
                </ul>
                {courseSections.map((section) => (
                    <CourseSection
                        key={section.id}
                        id={section.id}
                        title={section.title}
                        courses={section.courses}
                    />
                ))}
            </main>
            <Footer />
        </div>
    );
};

ReactDOM.render(<CursosPage />, document.getElementById("root"));
