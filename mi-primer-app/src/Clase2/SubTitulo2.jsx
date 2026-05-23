import React from "react"
import CursoJS from "../Clase1/CursoJS";
import CursoReactJS from "../Clase1/CursoReactJS";

// Props como Objetos
/* const SubTitulo2 = (props) => {
    //let nivel = "junior"
    let titulo = "Curso de ";
    console.log(props);

    return (
        <>
            <h3 className={"text-white bg-primary p-3"}>{titulo} {props.nivel == "senior" ? <CursoReactJS /> : <CursoJS />} ({props.anio})</h3>
        </>
    )
} */

// Desestructurando las propiedades del Objeto
const SubTitulo2 = ({nivel, anio}) => {
    //let nivel = "junior"
    let titulo = "Curso de ";

    return (
        <>
            <h3 className={"text-white bg-primary p-3"}>{titulo} {nivel == "senior" ? <CursoReactJS /> : <CursoJS />} ({anio})</h3>
        </>
    )
}

export default SubTitulo2