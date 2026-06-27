import { Link } from "react-router-dom"

const Error404 = () => {
    return (
        <div className="container my-5">
            <div className="row">
                <div className="col-md-4 offset-md-2">
                    <img src="https://static.educacionit.com/educacionit/assets/error-404-vector.svg" alt="Dev" className="img-fluid" />
                </div>
                <div className="col-md-4">
                    <h1 className="colorAzul fw-bold">Error 404!</h1>
                    <p>La página que estás intentando acceder no se encuentra en el servidor.</p>
                    <p>Podes seguir navegando desde el inicio.</p>
                    <p><Link to={"/"} className="btn text-white colorFondoAzul fw-bold">Volver</Link></p>
                </div>
            </div>
        </div>
    )
}

export default Error404