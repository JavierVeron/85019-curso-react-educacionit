const Listas = () => {
    const nombres = ["Javier", "Catalina", "Guido", "Ignacio", "Matías", "Rodrigo", "Roger"];
    const nombres2 = [
        {id:1, nombre:"Javier", imagen:"😀"},
        {id:2, nombre:"Catalina", imagen:"😄"},
        {id:3, nombre:"Guido", imagen:"😁"},
        {id:4, nombre:"Ignacio", imagen:"😆"},
        {id:5, nombre:"Matías", imagen:"🤣"},
        {id:6, nombre:"Rodrigo", imagen:"😂"},
        {id:7, nombre:"Roger", imagen:"🙃"}
    ];

    return (
        <div className="container">
            <div className="row">
                <div className="col">
                    <ul>
                        {
                            nombres.map(item => (<li key={item}>{item}</li>))
                        }
                    </ul>
                </div>
                <div className="col">
                    <ul className="list-group list-group-flush">
                        {
                            nombres2.map(item => (<li key={item.id} className="list-group-item">{item.imagen} {item.nombre}</li>))
                        }
                    </ul>
                </div>
            </div>
        </div>
    )
}

export default Listas