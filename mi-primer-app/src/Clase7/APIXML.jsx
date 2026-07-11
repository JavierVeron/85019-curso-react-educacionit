import { useEffect, useState } from "react";
import Loading from "./Loading";

const APIXML = () => {
    const [loaded, setLoaded] = useState(false);
    const [btnLoading, setBtnLoading] = useState(false);
    const [posts, setPosts] = useState([]);
    const [title, setTitle] = useState("");
    const [price, setPrice] = useState(0);
    const [result, setResult] = useState("");

    useEffect(() => {
        const xhr = new XMLHttpRequest();
        xhr.responseType = "json";
        xhr.open("GET", "https://fakestoreapi.com/products");
        xhr.send();
        xhr.addEventListener("load", () => {
            setPosts(xhr.response);
            setLoaded(true);
        })
    }, [])

    const agregarProducto = () => {
        setBtnLoading(true);
        const data = new FormData();
        data.append("title", title);
        data.append("price", price);
        const xhr = new XMLHttpRequest();
        xhr.responseType = "json";
        xhr.open("POST", "https://fakestoreapi.com/products");
        xhr.send(data);
        xhr.addEventListener("load", () => {
            if (xhr.status == 201) {
                setResult("El Producto se subió correctamente!")
            } else {
                setResult("Error! No se pudo cargar el Producto!")
            }
            setBtnLoading(false);
        })
    }

    /* if (!loaded) {
        return (
            <Loading />
        )
    } */

    return (
        <div className="container my-5">
            <div className="row">
                <h1 className="fw-bold">API XMLHttpRequest</h1>
                <div className="col-md-8">
                    {
                        loaded ? <ul>
                        {
                            posts.map(item => (
                                <li key={item.id}>#{item.id} - <b>{item.title}</b> - ${item.price}</li>
                            ))
                        }
                    </ul> : <Loading />}
                </div>
                <div className="col-md-4">
                    <form>
                        <div className="mb-3">
                            <label className="form-label">Título</label>
                            <input type="text" className="form-control" value={title} onInput={(e) => {setTitle(e.target.value)}} required />
                        </div>
                        <div className="mb-3">
                            <label className="form-label">Precio</label>
                            <input type="number" className="form-control" value={price} onInput={(e) => {setPrice(e.target.value)}} required />
                        </div>
                        {btnLoading ? <button className="btn btn-primary" type="button" disabled>
                            <span className="spinner-border spinner-border-sm mx-2" aria-hidden="true"></span>
                            <span role="status">Cargando...</span>
                            </button> : <button type="button" className="btn btn-primary" onClick={agregarProducto}>Enviar</button>}
                    </form>
                    {result && <div className="alert alert-secondary my-3" role="alert">{result}</div>}
                </div>
            </div>
        </div>
    )
}

export default APIXML