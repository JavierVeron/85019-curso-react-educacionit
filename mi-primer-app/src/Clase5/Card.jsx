import { Link } from "react-router-dom"

const Card = ({curso}) => {    
    return (
        <div className="col-md-4">
                <Link to={"/curso/" + curso.id} className="text-decoration-none">
                <div className="card border border-primary border-3">
                    <div className="card-body">
                        <h5 className="card-title fw-bold">{curso.nombre}</h5>
                        <p className="card-text">{curso.descripcion}</p>
                        <hr />
                        <p className="fw-bold"><span className="text-decoration-line-through">${curso.precio_lista}</span> $<span>{curso.precio_promo}</span></p>
                        <p>Duración: <b>{curso.duracion}</b></p>
                        <hr />
                        <div className="row">
                            <div className="col">
                                <span>Nivel: <b>{curso.nivel}</b></span>
                            </div>
                            <div className="col text-end">
                                <span className="mx-2"><i className="bi bi-mortarboard-fill"></i> <b>{curso.graduados}</b></span>
                                <span><i className="bi bi-star-fill"></i><b>{curso.rate}</b></span>
                            </div>
                        </div>
                    </div>
                </div>
            </Link>
        </div>
    )
}

export default Card