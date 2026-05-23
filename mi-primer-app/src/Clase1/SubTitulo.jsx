import React from "react"
import CursoJS from "./CursoJS";
import CursoReactJS from "./CursoReactJS";

const SubTitulo = () => {
    let titulo = "Curso de ";

    return (
        <React.Fragment>
            <h3 style={{color:"white", backgroundColor:"blue", padding:"20px"}}>{titulo.toUpperCase()} <CursoReactJS /></h3>
        </React.Fragment>
    )
}

export default SubTitulo