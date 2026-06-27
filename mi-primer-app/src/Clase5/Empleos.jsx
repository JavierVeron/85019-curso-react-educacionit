import { Navigate } from "react-router-dom"

const Empleos = ({acceso}) => {
    if (!acceso) {
        return (
            <Navigate to={"/"} />
        )
    }

    return (
        <div className="container py-5">
            <div className="row">
                <div className="col text-center">
                    <h1 className="colorAzul fw-bold">Empleos IT</h1>
                    <h3>+1000 búsquedas laborales activas!</h3>
                    <p><button className="btn text-white colorFondoAzul fw-bold">Ingresar</button></p>
                </div>
            </div>
        </div>
    )
}

export default Empleos