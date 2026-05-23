import Imagenes from "./Clase1/Imagenes"
import Imagenes2 from "./Clase1/Imagenes2"
import Titulo from "./Clase1/Titulo"
import Listas from "./Clase2/Listas"
import SubTitulo2 from "./Clase2/SubTitulo2"

function App() {
  return (
    <div className="container">
      <div className="row">
        <div className="col">
          <Titulo />
          <SubTitulo2 nivel={"senior"} anio={2027} lugar={"Buenos Aires"} />
          <p className="fw-lighter">Domina la librería JavaScript más demandada en la industria para el desarrollo front end y construye un proyecto con las mejores prácticas del mercado laboral.</p>
          <Listas />
        </div>
      </div>
    </div>
  )
}

export default App
