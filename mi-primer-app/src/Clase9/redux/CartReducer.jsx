import cursosJSON from "../../Clase5/cursos.json"
import { AGREGAR_PRODUCTO, ELIMINAR_PRODUCTO, VACIAR_CARRITO } from "./CartTypes";

const cart = {carrito:[], total:0, suma:0};

const CartReducer = (state = cart, action) => {
    let carrito = state.carrito;
    let curso;

    switch(action.type) {
        case AGREGAR_PRODUCTO:
            curso = carrito.find(item => item.id == action.payload);

            if (curso) {
                curso.cantidad++;                
            } else {
                const curso = cursosJSON.find(item => item.id == action.payload);
                curso.cantidad = 1;
                carrito = [...state.carrito, curso];
            }

            state.total = carrito.reduce((total, item) => total + item.cantidad, 0);
            state.suma = carrito.reduce((total, item) => total + item.precio_promo * item.cantidad, 0);
            console.info("Se agregó el Producto #" + action.payload + " al Carrito!");

            return {...state, carrito:carrito};
        case ELIMINAR_PRODUCTO:
            const carritoActualizado = state.carrito.filter(item => item.id != action.payload);
            state.total = carritoActualizado.reduce((total, item) => total + item.cantidad, 0);
            state.suma = carritoActualizado.reduce((total, item) => total + item.precio_promo * item.cantidad, 0);
            console.info("Se eliminó el Producto #" + action.payload + " del Carrito!");

            return {...state, carrito:carritoActualizado}
        
        case VACIAR_CARRITO:
            console.warn("Se vació el Carrito!");

            return {carrito:[], total:0, suma:0};
        default:
            return state;
    }
}

export default CartReducer