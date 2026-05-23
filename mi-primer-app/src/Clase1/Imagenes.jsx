import cajaHamburguesas from "../assets/caja-hamburguesas.jpg"

const Imagenes = () => {
    let imagen3 = "https://tienda.promofiesta.com.ar/images/producto-lista/qnApgeeCkThGovdPFgojqWTBnz0Xo48uel7bq8pV.png"
    const estilos = {
        border:"1px solid grey",
        margin:"10px"
    }

    return (
        <div>
            <p>
                <img src={"images/maxi-hamburguesas.jpg"} alt="Imagen #1" style={estilos} />
                <img src={cajaHamburguesas} alt="Imagen #2" style={estilos} />
                <img src={imagen3} alt="Imagen #3" style={estilos} />
                <img src={"https://tienda.promofiesta.com.ar/images/producto-lista/Q4URSMW8aATHpf1Jy0Jj6zE8XpFb7MTZPbNlymn3.jpg"} alt="Imagen #4" style={estilos} />
            </p>
        </div>
    )
}

export default Imagenes