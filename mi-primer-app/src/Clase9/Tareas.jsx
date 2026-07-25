import { StrictMode, useState } from "react";
import { createStore } from "redux"

const arrayTareas = [
    {id:1, nombre:"Desayunar", completado:true, categoria:"ocio"},
    {id:2, nombre:"Estudiar", completado:true, categoria:"obligaciones"},
    {id:3, nombre:"Ir al GYM", completado:true, categoria:"ocio"},
    {id:4, nombre:"Almorzar", completado:false, categoria:"ocio"},
    {id:5, nombre:"Dormir siesta", completado:false, categoria:"ocio"},
    {id:6, nombre:"Mirar Netflix", completado:false, categoria:"ocio"},
    {id:7, nombre:"Trabajar en Casa", completado:false, categoria:"obligaciones"},
    {id:8, nombre:"Cenar", completado:false, categoria:"ocio"}
]

const tasksReducer = (state = arrayTareas, action) => {
    let tasks;

    switch(action.type) {
        case "SHOW_ALL":
            return arrayTareas
        case "SHOW_COMPLETE":
            tasks = arrayTareas.filter(item => item.completado);
            return [...tasks];
        case "SHOW_NO_COMPLETE":
            tasks = arrayTareas.filter(item => item.completado == false);
            return [...tasks];
        case "FILTER_TASK":
            tasks = arrayTareas.filter(item => item.categoria == action.payload);
            return [...tasks];
        default:
            return state;
    }
}

const store = createStore(tasksReducer);

const Tareas = () => {
    const [tareas, setTareas] = useState(store.getState());

    const mostrarTareasTodas = () => {
        store.dispatch({type:"SHOW_ALL"});
    }

    const mostrarTareasCompletadas = () => {
        store.dispatch({type:"SHOW_COMPLETE"});
    }

    const mostrarTareasNoCompletadas = () => {
        store.dispatch({type:"SHOW_NO_COMPLETE"});
    }

    const mostrarTareasOcio = () => {
        store.dispatch({type:"FILTER_TASK", payload:"ocio"});
    }

    store.subscribe(() => {
        setTareas(store.getState());
    })

    return (
        <div className="container my-5">
            <div className="row">
                <div className="col-md-6">
                    <h1 className="fw-bold">Tareas (Redux)</h1>
                    <div className="btn-group" role="group" aria-label="Basic example">
                        <button type="button" className="btn btn-primary" onClick={mostrarTareasTodas}>Todas</button>
                        <button type="button" className="btn btn-primary" onClick={mostrarTareasCompletadas}>Completadas</button>
                        <button type="button" className="btn btn-primary" onClick={mostrarTareasNoCompletadas}>No Completadas</button>
                        <button type="button" className="btn btn-primary" onClick={mostrarTareasOcio}>Ocio</button>
                    </div>
                    <ul className="list-group my-3">
                        {
                            tareas.map(item => (
                                <li key={item.id} className="list-group-item"><span className={`${item.completado ? "text-decoration-line-through" : ""}`}>{item.nombre}</span></li>
                            ))
                        }
                    </ul>
                </div>
            </div>
        </div>
    )
}

export default Tareas