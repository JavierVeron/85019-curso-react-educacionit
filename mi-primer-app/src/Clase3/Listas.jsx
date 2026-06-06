import listaDePrecios2 from "./listaDePrecios.json"

const Listas = () => {
    const productos = ["Té", "Café", "Mate", "Capuccino", "Café Mocka", "Matecocido", "Café"];
    const listaDePrecios = [
        {
            id: 1,
            nombre: "Salted Caramel Latte",
            descripcion: "Almíbar de caramelo salado, leche de coco y espresso. Solo con leche de coco",
            precio: 9000
        },
        {
            id: 2,
            nombre: "Tiramissyou",
            descripcion: "Base de queso mascarpone con crema, doble shot de café con leche y dos vainillas caseras para acompañar la taza. Solo con leche de vaca",
            precio: 9200
        },
        {
            id: 3,
            nombre: "Chocolate Patagónico",
            descripcion: "Base de chocolate amargo y chocolate blanco con una reducción de frambuesas y leche. Sobre la taza, una lámina de chocolate con almendras. Opcional Oatly!",
            precio: 8500
        },
        {
            id: 4,
            nombre: "Key Lime Cappuccino",
            descripcion: "Base de leche condensada con lima, canela y clavo, un shot de café y leche, acompañado de una galletita casera de limón. Opcional Oatly!",
            precio: 8500
        },
        {
            id: 5,
            nombre: "Iced Strawberry Matcha Latte",
            descripcion: "Base de puré de frutillas frescas y azúcar, leche de avena Oatly! y nuestro matcha ceremonial",
            precio: 9200
        }
    ];

    return (
        <div className="container my-5">
            <div className="row">
                <div className="col">
                    <h1 className="fw-bold">Listas</h1>
                    <ul>
                        {
                            productos.map((item, id) => (
                                <li key={id}>{item}</li>
                            ))
                        }
                    </ul>
                    <hr />
                    <ul className="list-group">
                        {
                            listaDePrecios.map(producto => (
                                <li key={producto.id} className={`list-group-item ${producto.id==3 ? "active fw-bold":""}`}>
                                    <b>{producto.nombre}</b><br />
                                    <span>{producto.descripcion}</span><br />
                                    <span><b>${producto.precio}</b></span>
                                </li>
                            ))
                        }
                    </ul>
                    <hr />
                    <h3 className="display-5">SPECIALS</h3>
                    <hr />
                    <table>
                        <tbody>
                            {
                                listaDePrecios2.map(producto => (
                                    <tr key={producto.id}>
                                        <td className="p-3">
                                            <b>{producto.nombre}</b><br /><span>{producto.descripcion}</span>
                                        </td>
                                        <td className="p-3">
                                            <span><b>${producto.precio}</b></span>
                                        </td>
                                    </tr>
                                ))
                            }
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}

export default Listas