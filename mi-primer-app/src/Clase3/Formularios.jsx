import { useState } from "react"

const Formularios = () => {
    const [email, setEmail] = useState("");
    const [contrasena, setContrasena] = useState("");
    const [emailError, setEmailError] = useState("");
    const [contrasenaError, setContrasenaError] = useState("");
    const form1 = document.getElementById("form1");

    // Opción #1 => Button tipo "button" y Evento "onClick"
    /* const validarFormulario = () => {
        if (email == "") {
            setEmailError("Debes completar el Campo Email!");
            return false;
        } else {
            setEmailError("");
        }

        if (contrasena == "") {
            setContrasenaError("Debes completar el Campo Contraseña!");
            return false;
        } else {
            setContrasenaError("");
        }

        console.log("Envío del Form!");
        form1.submit(); // Envío del Form
    } */

    // Opción #2 => Button tipo "submit" y Evento "onClick"
    const validarFormulario = (e) => {        
        e.preventDefault(); // Detengo el envío del Formulario

        if (email == "") {
            setEmailError("Debes completar el Campo Email!");
            return false;
        } else {
            setEmailError("");
        }

        if (contrasena == "") {
            setContrasenaError("Debes completar el Campo Contraseña!");
            return false;
        } else {
            setContrasenaError("");
        }

        console.log("Envío del Form!");
        form1.submit(); // Envío del Form
    }

    // Opción #3 => Usamos la misma función "validarFormulario" pero quitamos el Evento "onClick" del botón y agregamos el Evento "onSubmit" en el Form

    return (
        <div className="container my-5">
            <div className="row">
                <div className="col-md-4 offset-md-4">
                    <form id="form1" onSubmit={validarFormulario}>
                        <h1 className="fw-bold">Formulario</h1>
                        <div className="mb-3">
                            <label className="form-label">Email</label>
                            <input type="text" className="form-control" value={email} onChange={(e) => setEmail(e.target.value)} />
                            <div className="form-text text-danger">{emailError}</div>
                        </div>
                        <div className="mb-3">
                            <label className="form-label">Contraseña</label>
                            <input type="password" className="form-control" value={contrasena} onChange={(e) => setContrasena(e.target.value)} />
                            <div className="form-text text-danger">{contrasenaError}</div>
                        </div>
                        <button type="submit" className="btn btn-primary">Enviar</button>
                    </form>
                </div>
            </div>
        </div>        
    )
}

export default Formularios