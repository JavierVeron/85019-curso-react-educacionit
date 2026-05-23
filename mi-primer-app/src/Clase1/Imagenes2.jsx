import cajaHamburguesas from "../assets/caja-hamburguesas.jpg"

const Imagenes2 = () => {
    let imagen3 = "https://tienda.promofiesta.com.ar/images/producto-lista/qnApgeeCkThGovdPFgojqWTBnz0Xo48uel7bq8pV.png"

    return (
        <div className="container">
            <div className="row">
                <div className="col">
                    <img src={"images/maxi-hamburguesas.jpg"} alt="Imagen #1" className="shadow p-3 mb-5 bg-body-tertiary rounded" />
                </div>
                <div className="col">
                    <img src={cajaHamburguesas} alt="Imagen #2" className="shadow p-3 mb-5 bg-body-tertiary rounded" />
                </div>
                <div className="col">
                    <img src={imagen3} alt="Imagen #3" className="shadow p-3 mb-5 bg-body-tertiary rounded" />
                </div>
                <div className="col">
                    <img src={"https://tienda.promofiesta.com.ar/images/producto-lista/Q4URSMW8aATHpf1Jy0Jj6zE8XpFb7MTZPbNlymn3.jpg"} alt="Imagen #4" className="shadow p-3 mb-5 bg-body-tertiary rounded" />
                </div>
            </div>
        </div>
    )
}

export default Imagenes2