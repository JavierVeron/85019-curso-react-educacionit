import { useContext } from "react"
import { Link } from "react-router-dom"
import { ThemeContext } from "../Clase6/Context/ThemeContext"
/* import { CartContext } from "../Clase6/Context/CartContext"; */
import { useSelector } from "react-redux";

const NavBar = () => {
    const {modoDark, toggleModoDark} = useContext(ThemeContext);
    /* const {cantTotalProductos} = useContext(CartContext); */
    const cantTotalProductos = useSelector(state => state.total);

    return (
        <div className={`container py-3 mb-5 ${modoDark ? "bg-secondary" : ""}`}>
            <div className="row">
                <div className="col-md-6 offset-md-3">
                    <ul className="nav justify-content-center">
                        <li className="nav-item">
                            <Link className={`nav-link fw-bold ${modoDark ? "text-white" : "text-dark"}`} to={"/"}>Inicio</Link>
                        </li>
                        <li className="nav-item">
                            <Link className={`nav-link fw-bold ${modoDark ? "text-white" : "text-dark"}`} to={"/cursos"}>Cursos</Link>
                        </li>
                        <li className="nav-item">
                            <Link className={`nav-link fw-bold ${modoDark ? "text-white" : "text-dark"}`} to={"/empleos"}>Empleos</Link>
                        </li>
                        <li className="nav-item">
                            <Link className={`nav-link fw-bold ${modoDark ? "text-white" : "text-dark"}`} to={"/corporate"}>Corporate Training</Link>
                        </li>
                    </ul>
                </div>
                <div className="col-md-3 d-flex justify-content-end align-items-center">
                    <div className="form-check form-switch">
                        <input className="form-check-input" type="checkbox" role="switch" checked={modoDark ? true : false} onChange={toggleModoDark} />
                        <label className="form-check-label" htmlFor="switchCheckDefault">Modo Oscuro</label>
                    </div>
                    <Link to={"/carrito"} className="btn btn-light text-dark ms-3 position-relative">
                        <i className="bi bi-cart"></i>
                          <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">{cantTotalProductos}</span>
                    </Link>
                </div>
            </div>
        </div>
    )
}

export default NavBar