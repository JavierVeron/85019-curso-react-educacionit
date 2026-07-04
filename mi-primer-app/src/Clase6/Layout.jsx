// Opción #1 => Accedo a la prop "children" como un objeto
/* const Layout = (prop) => {
    return (
        <div className="container my-5">
            <div className="row">
                <div className="col">
                    <h1 className="fw-bold">Layout</h1>
                    <h2>{prop.curso}</h2>
                    {prop.children}
                </div>
            </div>
        </div>
    )
} */

import BaseLayout from "./BaseLayout"

// Opción #2 => Desestructura directamente las prop en los parámetros
const Layout = ({curso, children}) => {
    return (
        <div className="container my-5">
            <div className="row">
                <div className="col">
                    <h1 className="fw-bold">Layout</h1>
                    <BaseLayout curso={curso}>
                        {children}
                    </BaseLayout>
                </div>
            </div>
        </div>
    )
}

export default Layout