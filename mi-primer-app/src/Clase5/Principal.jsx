const Principal = () => {
    return (
        <div className="container my-5">
            <div className="row my-3">
                <div className="col">
                    <h2 className="fw-bold">Metodología que funciona</h2>
                    <p>Aprende con una metodología práctica que te prepara para el mundo laboral real.</p>
                    <ul>
                        <li>Enfrenta desafíos reales desde el primer día.</li>
                        <li>Desarrolla habilidades que las empresas valoran.</li>
                        <li>Construye un portfolio con proyectos profesionales.</li>
                    </ul>
                </div>
                <div className="col text-center">
                    <video width="320" autoPlay={true} muted={true} loop={true} playsInline={true} className="w-full h-full object-scale-down xs:w-auto bg-gray-300"> Your browser does not support the video tag. <source src="https://static.educacionit.com/educacionit/assets/base-working-methodology.webm" type="video/webm" /></video>
                </div>
            </div>
            <div className="row my-3">
                <div className="col text-center">
                    <img src="https://static.educacionit.com/educacionit/assets/learning-guarantee-vector.svg" alt="Desarrollador" className="img-fluid" />
                </div>
                <div className="col">
                    <h2 className="fw-bold">Aprendizaje asegurado</h2>
                    <p>Aprende con la  tranquilidad  de poder repetir el curso sin costo.</p>
                    <ul>
                        <li>Revive las clases o recupera las clases perdidas.</li>
                        <li>Repite el curso para reforzar conceptos.</li>
                        <li>Aprende con diferentes docentes y enfoques.</li>
                    </ul>
                </div>
            </div>
        </div>
    )
}

export default Principal