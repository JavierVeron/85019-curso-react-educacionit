import TextoB from "./TextoB"

const TextoA = ({mensaje, mensaje2}) => {
    return (
        <div>
            <TextoB message={mensaje.toUpperCase()} />
            <p>{mensaje2}</p> 
        </div>
    )
}

export default TextoA