import { useEffect, useState } from "react"

const CiclosDeVida = () => {
    const [contador1, setContador1] = useState(0);
    const [contador2, setContador2] = useState(0);

    const incrementarContador1 = () => {
        setContador1(contador1 + 1)
    }

    const incrementarContador2 = () => {
        setContador2(contador2 + 1)
    }

    console.log("1- Montaje del Componente");

    // Opción #1 - Sin dependencias => Solo se ejecuta 1 sola vez (al montar el componente)
    useEffect(() => {
        console.log("2- Actualización del Componente");
        if (contador1 == 0 || contador2 == 0) {
            consumirAPI();
        }
    }, [])

    // Opción #2 - Pasando las dependencias (props y estados). Solo se va a ejecutar cuando haya un cambios de estas.
    /* useEffect(() => {
        if (contador1 > 0) {
            console.log("2- Modificaste el Contador #1");
        }
    }, [contador1])

    useEffect(() => {
        if (contador2 > 0) {
            console.log("2- Modificaste el Contador #2");
        }
    }, [contador2])

    useEffect(() => {
        if (contador1 > 0 || contador2 > 0) {
            console.log("2- Modificaste uno de los Contadores!");
        }
    }, [contador1, contador2]) */

    // Opción #3 - Sin dependencias. Se ejecuta en cualquier cambio de estado y prop (no hace falta pasar el segundo parámetro)
    /* useEffect(() => {
        if (contador1 > 0 || contador2 > 0) {
            console.log("2- Modificaste uno de los Contadores!");
            // consumirAPI(); // Mala práctica. Solo se debería llamar 1 sola vez
        }        
    }) */

    const consumirAPI = () => {
        fetch("https://fakestoreapi.com/products")
        .then(response => response.json())
        .then(data => {
            console.log(data);
        })
    }

    return (
        <div>
            <h1>Ciclos de Vida</h1>
            <p>Contador #1: {contador1}</p>
            <p><button className="btn btn-primary" onClick={incrementarContador1}>Modificar #1</button></p>
            <p>Contador #2: {contador2}</p>
            <p><button className="btn btn-primary" onClick={incrementarContador2}>Modificar #2</button></p>
        </div>
    )
}

export default CiclosDeVida