import Imagenes from "./Clase1/Imagenes"
import Imagenes2 from "./Clase1/Imagenes2"
import SubTitulo from "./Clase1/SubTitulo"
import Titulo from "./Clase1/Titulo"

function App() {
  return (
    <div className="container">
      <div className="row">
        <div className="col">
          <Titulo />
          <SubTitulo />
          <p className="fw-lighter">Domina la librería JavaScript más demandada en la industria para el desarrollo front end y construye un proyecto con las mejores prácticas del mercado laboral.</p>
          <SubTitulo />
          <Imagenes />
          <Imagenes2 />
        </div>
      </div>
    </div>
  )
}

export default App
