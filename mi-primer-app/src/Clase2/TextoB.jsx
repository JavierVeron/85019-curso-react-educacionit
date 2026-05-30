// Opción #1 - Rendering Condicional con bloques de IF
/* const TextoB = ({message}) => {
    if (!message) {
        return (
            <div className="alert alert-dark" role="alert">No hay contenido para mostrar!</div>
        )
    }

    return (
        <div className="alert alert-primary" role="alert">{message}</div>
    )
} */

// Opción #2 - Utilizando operador ternario (condición) ? a : b
const TextoB = ({message}) => {
    return (
        <div className={`alert ${message ? "alert-success" : "alert-danger"}`} role="alert">{message ? message : "No hay contenido para mostrar!"}</div>
    )
}

export default TextoB