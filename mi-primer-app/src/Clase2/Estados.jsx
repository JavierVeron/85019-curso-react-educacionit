import { useState } from "react";

const Estados = () => {
    // Declarar una variable de JS
    let numero = 10;
    console.log(numero); // 10
    numero = 20;
    console.log(numero); // 20

    // Declarar un estado (state)
    const [numero2, setNumero2] = useState(10);

    const modificarNumero = () => {
        numero = 30;
        console.log(numero); // 30
    }

    const modificarNumero2 = () => {
        //setNumero2(20);
        //numero2++ // Esto no funciona
        //setNumero2(numero2++); // Esto no funciona
        setNumero2(numero2 + 1); // es el equivalente a incrementar en las variables numero2++;
    }
    
    return (
        <div>
            <h1>Estados</h1>
            <p>Número #1 (variable): {numero}</p>
            <p><button className="btn btn-primary" onClick={modificarNumero}>Modificar #1</button></p>
            <p>Número #2 (estado): {numero2}</p>
            <p><button className="btn btn-primary" onClick={modificarNumero2}>Modificar #2</button></p>
        </div>
    )
}

export default Estados