import { useContext } from "react"
import { CartContext } from "./Context/CartContext"
import { Link } from "react-router-dom";

const Carrito = () => {
    const {carrito, eliminarProducto, vaciarCarrito, cantTotalProductos, sumaTotalProductos} = useContext(CartContext);

    if (cantTotalProductos() == 0) {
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
                                <th colSpan={6} className="text-end"><button className="btn btn-primary btn-sm" onClick={vaciarCarrito}>Vaciar <i className="bi bi-trash"></i></button></th>    
                            </tr>
                            <tr>
                                <th scope="col">#</th>
                                <th scope="col">Nombre</th>
                                <th scope="col">Nivel</th>
                                <th scope="col">Precio Original</th>
                                <th scope="col">Precio Promocial</th>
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
                                        <td className="text-end"><button className="btn btn-primary" onClick={() => {eliminarProducto(item.id)}}><i className="bi bi-trash"></i></button></td>
                                    </tr>
                                ))
                            }
                            <tr>
                                <td>&nbsp;</td>
                                <td colSpan={3}><b>Total</b></td>
                                <td><b>${sumaTotalProductos()}</b></td>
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