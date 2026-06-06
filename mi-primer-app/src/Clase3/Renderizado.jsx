import SinBarraNavegacion from "./SinBarraNavegacion";

const Renderizado = ({navBar = true, company}) => {
    let mostrar = false;

    /* if (!navBar) {
        return (
            <div className="container my-5">
                <div className="row">
                    <div className="col-md-12">
                        <h1 className="fw-bold text-danger">Sin Barra de Navegación!</h1>
                    </div>
                </div>
            </div>
        )
    } */

    if (!navBar) {
        return (
            <SinBarraNavegacion />
        )
    }

    return (
        <div className="container my-5">
            <div className="row">
                <div className="col-md-12">
                    <nav className="navbar navbar-expand-lg bg-body-tertiary">
                        <div className="container-fluid">
                            <a className="navbar-brand" href="#">Educación IT</a>
                            <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
                                <span className="navbar-toggler-icon"></span>
                            </button>
                            <div className="collapse navbar-collapse" id="navbarNav">
                                <ul className="navbar-nav">
                                    <li className="nav-item">
                                        <a className="nav-link active" aria-current="page" href="#">Inicio</a>
                                    </li>
                                    {company && <li className="nav-item">
                                        <a className="nav-link" href="#">La Empresa</a>
                                    </li>}
                                    <li className="nav-item">
                                        <a className={`nav-link ${mostrar ? "" : "text-danger"}`} href="#">{mostrar ? "Servicios" : "Sin Servicios"}</a>
                                    </li>
                                    <li className="nav-item">
                                        <a className="nav-link" href="#">Contacto</a>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </nav>
                </div>
            </div>
        </div>
    )
}

export default Renderizado