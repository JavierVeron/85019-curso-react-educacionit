import React, { useState } from "react"

const Eventos = () => {
    //const [contador, setContador] = React.useState(0); // opción A
    const [contador, setContador] = useState(0); // opción B (recomendado)
    const maxCantProductos = 10;
    const [texto, setTexto] = useState("");
    const [pais, setPais] = useState("");

    const incrementarContador = () => {
        if (contador < maxCantProductos) {
            setContador(contador + 1)
        }
    }

    const decrementarContador = () => {
        if (contador > 0) {
            setContador(contador - 1)
        }
    }

    const cambiarTexto = (e) => {
        let textoIngresado = e.target.value;
        
        if (textoIngresado.length <= 140) {
            setTexto(textoIngresado);
        }
    }

    const entrarBoton = () => {
        console.log("Entraste al Botón!");
    }

    const salirBoton = () => {
        console.log("Saliste del Botón!");
    }

    const seleccionarPais = (e) => {
        setPais(e.target.value);
    }

    return (
        <div>
            <h1>Eventos</h1>
            <p>Contador (Eventos onClick):</p>
            <div className="btn-group mb-3" role="group">
                <button type="button" className="btn btn-primary" onClick={decrementarContador}>-</button>
                <button type="button" className="btn btn-primary">{contador}</button>
                <button type="button" className="btn btn-primary" onClick={incrementarContador} onMouseOver={entrarBoton} onMouseLeave={salirBoton}>+</button>
            </div>
            <p>Cuadro de Texto (Eventos onKeyDown)</p>
            <input type="text" className="form-control" value={texto} placeholder="Ingrese un texto" onInput={cambiarTexto} />
            <p className="mb-3">Cantidad de caracteres: {texto.length}</p>
            <p>Lista de Deslplegable (Eventos onChange)</p>
            <select onChange={seleccionarPais}>
                <option value="Argentina">Argentina</option>
                <option value="Uruguay">Uruguay</option>
                <option value="Chile">Chile</option>
                <option value="Brasil">Brasil</option>
            </select>
            <p>País seleccionado: <b>{pais}</b></p>
        </div>
    )
}

export default Eventos