import { createContext, useState } from "react";
import cursosJSON from "../../Clase5/cursos.json"

export const CartContext = createContext();

const CartContextProvider = ({children}) => {
    const [carrito, setCarrito] = useState([]);

    const estaEnElCarrito = (id) => {
        return carrito.some(item => item.id == id);
    }

    const agregarProducto = (id) => {
        const curso = cursosJSON.find(item => item.id == id);

        if (!estaEnElCarrito(id)) {
            setCarrito([...carrito, curso]);
            console.info("Se agregó el Producto #" + id + " al Carrito!");
        } else {
            console.warn("Ya existe el Producto #" + id + " en el Carrito!");
        }
    }

    const eliminarProducto = (id) => {
        if (estaEnElCarrito(id)) {
            const carritoActualizado = carrito.filter(item => item.id != id);
            setCarrito(carritoActualizado);
            console.info("Se eliminó el Producto #" + id + " del Carrito!");
        } else {
            console.warn("No existe el Producto #" + id + " en el Carrito!");
        }
    }

    const vaciarCarrito = () => {
        setCarrito([]);
        console.warn("Se vació el Carrito!");
    }

    const cantTotalProductos = () => {
        return carrito.length;
    }

    const sumaTotalProductos = () => {
        return carrito.reduce((total, item) => total + item.precio_promo, 0);
    }

    return <CartContext.Provider value={{carrito, agregarProducto, eliminarProducto, vaciarCarrito, cantTotalProductos, sumaTotalProductos}}>
        {children}
    </CartContext.Provider>
}

export default CartContextProvider