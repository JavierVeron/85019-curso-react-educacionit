import Imagenes from "./Clase1/Imagenes"
import Imagenes2 from "./Clase1/Imagenes2"
import Titulo from "./Clase1/Titulo"
import CiclosDeVida from "./Clase2/CiclosDeVida"
import Estados from "./Clase2/Estados"
import Eventos from "./Clase2/Eventos"
import Listas from "./Clase2/Listas"
import SubTitulo2 from "./Clase2/SubTitulo2"
import TextoA from "./Clase2/TextoA"

function App() {
  return (
    <div className="container my-5">
      <div className="row">
        <div className="col">
          <Titulo />
          <CiclosDeVida />
        </div>
      </div>
    </div>
  )
}

export default App
