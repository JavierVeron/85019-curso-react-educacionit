import { useState } from "react";
import { createStore } from "redux"

// 1- Crear el Reducer (una función que controla las acciones disparada y modifica el estado interno)
function counter(state = 0, action) {
    switch(action.type) {
        case "INCREMENTAR":
            return state + 1;
        case "DECREMENTAR":
            return state - 1;
        default:
            return state;
    }
}

// 2- Crear el Store y asociar el reducer
const store = createStore(counter);

const Contador = () => {
    /* const [counter, setCounter] = useState(0);

    const incrementarContador = () => {
        setCounter(counter + 1)
    }

    const decrementarContador = () => {
        setCounter(counter - 1)
    } */

    // 0- Definimos un estado para almacenar el valor del state del Redux
    const [counterRedux, setCounterRedux] = useState(0); 

    const incrementarContador = () => {
        store.dispatch({type:"INCREMENTAR"});
        console.log("Incremento del State (Redux)");
    }

    const decrementarContador = () => {
        store.dispatch({type:"DECREMENTAR"});
        console.log("Decremento del State (Redux)");
    }

    store.subscribe(() => {
        setCounterRedux(store.getState());
    })

    return (
        <div className="container my-5">
            <div className="row">
                <div className="col-md-6">
                    <h1 className="fw-bold">Contador (Redux)</h1>
                    <div className="btn-group" role="group" aria-label="Basic example">
                        <button type="button" className="btn btn-primary" onClick={decrementarContador}>-</button>
                        <button type="button" className="btn btn-primary">{counterRedux}</button>
                        <button type="button" className="btn btn-primary" onClick={incrementarContador}>+</button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Contador