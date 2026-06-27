import { Link } from "react-router-dom"

const NavBar = () => {
    return (
        <div className="container mb-5">
            <div className="row">
                <div className="col">
                    <ul className="nav justify-content-center">
                        <li className="nav-item">
                            <Link className="nav-link text-dark active" to={"/"}>Inicio</Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link text-dark" to={"/cursos"}>Cursos</Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link text-dark" to={"/empleos"}>Empleos</Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link text-dark" to={"/corporate"}>Corporate Training</Link>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    )
}

export default NavBar