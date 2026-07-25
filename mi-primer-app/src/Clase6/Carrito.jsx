import { useContext } from "react"
import { CartContext } from "./Context/CartContext"
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { ELIMINAR_PRODUCTO_ACTION, VACIAR_CARRITO_ACTION } from "../Clase9/redux/CartAcions";

const Carrito = () => {
    /* const {carrito, eliminarProducto, vaciarCarrito, cantTotalProductos, sumaTotalProductos} = useContext(CartContext); */
    const dispatch = useDispatch();
    const carrito = useSelector(state => state.carrito);

    const eliminarProducto = (id) => {
        dispatch(ELIMINAR_PRODUCTO_ACTION(id));
    }

    const vaciarCarrito = () => {
        dispatch(VACIAR_CARRITO_ACTION);
    }

    const cantTotalProductos = useSelector(state => state.total);
    const sumaTotalProductos = useSelector(state => state.suma);

    if (cantTotalProductos == 0) {
        return (
            <div className="container my-5">
                <div className="row">
                    <div className="col text-center">
                        <div className="alert alert-warning" role="alert">
                            <h3 className="fw-bold">El Carrito está vacío!</h3>
                            <p className="my-3"><Link to={"/cursos"} className="btn colorFondoAzul text-white fw-bold btn-lg">Ir a Cursos</Link></p>
                        </div>
                    </div>
                </div>
            </div>
        )
    }

    return (
        <div className="container my-5">
            <div className="row">
                <div className="col">
                    <table className="table">
                        <thead>
                            <tr>
                                <th colSpan={8} className="text-end"><button className="btn btn-primary btn-sm" onClick={vaciarCarrito}>Vaciar <i className="bi bi-trash"></i></button></th>    
                            </tr>
                            <tr>
                                <th scope="col">#</th>
                                <th scope="col">Nombre</th>
                                <th scope="col">Nivel</th>
                                <th scope="col">Precio Original</th>
                                <th scope="col">Precio Promocial</th>
                                <th scope="col">Cantidad</th>
                                <th scope="col">Precio x Cantidad</th>
                                <th scope="col">&nbsp;</th>
                            </tr>
                        </thead>
                        <tbody>
                            {
                                carrito.map(item => (
                                    <tr key={item.id}>
                                        <td>{item.id}</td>
                                        <td>{item.nombre}</td>
                                        <td>{item.nivel}</td>
                                        <td><span className="text-decoration-line-through">${item.precio_lista}</span></td>
                                        <td>${item.precio_promo}</td>
                                        <td>x{item.cantidad}</td>
                                        <td>${item.precio_promo * item.cantidad}</td>
                                        <td className="text-end"><button className="btn btn-primary" onClick={() => {eliminarProducto(item.id)}}><i className="bi bi-trash"></i></button></td>
                                    </tr>
                                ))
                            }
                            <tr>
                                <td>&nbsp;</td>
                                <td colSpan={5}><b>Total</b></td>
                                <td><b>${sumaTotalProductos}</b></td>
                                <td>&nbsp;</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}

export default Carrito