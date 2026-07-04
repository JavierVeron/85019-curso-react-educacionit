import useAPI from "./useAPI"

const BaseLayout = ({curso, children}) => {
    const productos = useAPI("https://fakestoreapi.com/products");

    return (
        <div className="container my-5">
            <div className="row">
                <div className="col text-white bg-secondary p-3">
                    <h2 className="fw-bold">Base Layout</h2>
                    <h3>{curso}</h3>
                    {children}
                    <ul>
                        {
                            productos.map(item => (
                                <li key={item.id}>{item.title} <b>${item.price}</b></li>
                            ))
                        }
                    </ul>
                </div>
            </div>
        </div>
    )
}

export default BaseLayout