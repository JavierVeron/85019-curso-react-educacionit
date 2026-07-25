import { useParams } from "react-router-dom"
import cursosJSON from "./cursos.json"
import { useDispatch } from "react-redux";
import { AGREGAR_PRODUCTO_ACTION } from "../Clase9/redux/CartAcions";
/* import { useContext } from "react"; */
/* import { CartContext } from "../Clase6/Context/CartContext"; */

const Curso = () => {
    const {id} = useParams();
    const curso = cursosJSON.find(item => item.id == id);
    /* const {agregarProducto} = useContext(CartContext); */
    const dispatch = useDispatch();

    const agregarProducto = (id) => {        
        dispatch(AGREGAR_PRODUCTO_ACTION(id));
    }

    return (
        <>
            <div className="container-fluid text-white colorFondoAzul py-5">
                <div className="container">
                    <div className="row">
                        <div className="col-md-9">
                            <p>
                                <span className="px-4 py-2 rounded-2" style={{backgroundColor:"#bdeb08"}}>Cursos online en vivo</span>
                                <span className="px-4 py-2 rounded-2 mx-3" style={{backgroundColor:"#35ed25"}}><i className="bi bi-mortarboard-fill"></i> <b>{curso.graduados} graduados</b></span>
                                <span className="py-2" style={{color:"#bdeb08"}}><i className="bi bi-star-fill"></i><i className="bi bi-star-half"></i> <b>{curso.rate}</b></span>
                            </p>
                            <h1 className="fw-bold">{curso.nombre}</h1>
                            <p>{curso.descripcion}</p>
                            <p>
                                <button className="btn btn-light">Ver Fechas</button>
                                <span className="mx-3"><i className="bi bi-people-fill"></i> Promedio de 20 personas por curso</span>
                                <span><i className="bi bi-award-fill"></i> Certificación</span>
                            </p>
                        </div>
                        <div className="col-md-3 d-flex align-items-end">
                            <div>
                                <p><span className="text-white fw-bold rounded-2 px-2 py-1 me-3" style={{backgroundColor:"#35ed25"}}>40% OFF</span><span className="text-decoration-line-through">${curso.precio_lista}</span><br /><span className="fs-2 fw-bold">${curso.precio_promo}</span></p>
                                <p><button className="btn btn-light btn-lg fw-bold" onClick={() => {agregarProducto(curso.id)}}>Comprar</button></p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="container my-5">
                <div className="row">
                    <div className="col-md-9 d-flex align-items-center">
                        <div>
                            <h2 className="fw-bold">Certifica tus conocimientos</h2>
                            <p>El certificado tiene el respaldo de más de 9.000 empresas que confían en nosotros para reclutar talentos.</p>
                            <ul>
                                <li>Todas las clases quedan grabadas.</li>
                                <li>Al ver las clases grabadas, automáticamente se te asigna el presente.</li>
                                <li>Recibirás el certificado asistiendo a las clases en vivo o viéndolas grabadas.</li>
                            </ul>
                        </div>
                    </div>
                    <div className="col-md-3">
                        <img src="https://static.educacionit.com/educacionit/assets/certificate-examples/certificate-approval-boilerplate.svg" alt="Certificado" className="img-fluid" />
                    </div>
                    <div className="row">
                        <div className="col text-center">
                            <button className="btn colorFondoAzul text-white fw-bold px-5 py-2" onClick={() => {agregarProducto(curso.id)}}>Comprar Curso</button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Curso