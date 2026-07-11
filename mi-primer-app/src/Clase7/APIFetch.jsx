import { useEffect, useState } from "react";
import Loading from "./Loading";

const APIFetch = () => {
    const [loaded, setLoaded] = useState(false);
    const [btnLoading, setBtnLoading] = useState(false);
    const [posts, setPosts] = useState([]);
    const [title, setTitle] = useState("");
    const [price, setPrice] = useState(0);
    const [result, setResult] = useState("");

    // API Fetch utilizando métodos .then y .catch
    /* useEffect(() => {
        fetch("https://fakestoreapi.com/products")
        .then(response => response.json())
        .then(data => {
            setPosts(data);
            setLoaded(true);
        })
    }, []) */
    
    /* const agregarProducto = () => {
        setBtnLoading(true);
        const product = {title, price};
        fetch('https://fakestoreapi.com/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(product)
        })
        .then(response => {
            if (response.status == 201) {
                setResult("El Producto se subió correctamente!");
            } else if (response.status == 404) {
                setResult("Error! Ingresaste a una URL que no existe!");
            } else {
                setResult("Error! No se pudo cargar el Producto!");
            }
        })
        setBtnLoading(false);
    } */

    // API Fetch utilizando async / await
    useEffect(() => {
        (async () => {
            const response = await fetch("https://fakestoreapi.com/products");
            const data = await response.json();
            setPosts(data);
            setLoaded(true);
        })();
    }, [])

    const agregarProducto = async () => {
        setBtnLoading(true);
        const product = {title, price};
        const response = await fetch('https://fakestoreapi.com/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(product)
        });

        if (response.status == 201) {
            setResult("El Producto se subió correctamente!");
        } else if (response.status == 404) {
            setResult("Error! Ingresaste a una URL que no existe!");
        } else {
            setResult("Error! No se pudo cargar el Producto!");
        }
        
        setBtnLoading(false);
    }

    return (
        <div className="container my-5">
            <div className="row">
                <h1 className="fw-bold">API Fetch</h1>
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

export default APIFetch