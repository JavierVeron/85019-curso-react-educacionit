import { Link, useSearchParams } from "react-router-dom"
import Card from "./Card"
import cursosJSON from "./cursos.json"
import { useEffect, useState } from "react";

const Cursos = () => {
    const [cursos, setCursos] = useState(cursosJSON);
    const [searchParams, setSearchParams] = useSearchParams();
    const nivel = searchParams.get("nivel");

    useEffect(() => {
        if (nivel) {
            setCursos(cursosJSON.filter(item => item.nivel == nivel));
        } else {
            setCursos(cursosJSON);
        }
    }, [nivel])
    
    return (
        <div className="container my-5">
            <div className="row mb-3">
                <div className="col">
                    <h1 className="colorAzul fw-bold">Cursos</h1>
                    <p>Filtrar por Nivel:</p>
                    <p>
                        <Link to={"/cursos"} className="btn btn-outline-primary mx-1 rounded-5">todos</Link>
                        <Link to={"/cursos?nivel=principiante"} className="btn btn-outline-primary mx1 rounded-5">principiante</Link>
                        <Link to={"/cursos?nivel=intermedio"} className="btn btn-outline-primary mx-1 rounded-5">intermedio</Link>
                        <Link to={"/cursos?nivel=avanzado"} className="btn btn-outline-primary mx-1 rounded-5">avanzado</Link>
                    </p>
                </div>
            </div>
            <div className="row">
                {
                    cursos.map(item => (
                        <Card key={item.id} curso={item} />
                    ))
                }
            </div>
        </div>
    )
}

export default Cursos