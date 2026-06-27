import { useEffect } from "react";
import { useNavigate } from "react-router-dom"

const Corporate = ({acceso}) => {
    const navigate = useNavigate();

    useEffect(() => {
        if (!acceso) {
            navigate("/", {replace:true})
        }
    })

    return (
        <div className="container py-5">
            <div className="row">
                <div className="col text-center">
                    <h1 className="colorAzul fw-bold">Corporate Training</h1>
                    <h3>+1000 búsquedas laborales activas!</h3>
                    <p><button className="btn text-white colorFondoAzul fw-bold">Ingresar</button></p>
                </div>
            </div>
        </div>
    )
}

export default Corporate