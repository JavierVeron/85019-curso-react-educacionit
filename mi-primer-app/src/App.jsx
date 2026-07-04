import Footer from "./Clase5/Footer"
import Header from "./Clase5/Header"
import NavBar from "./Clase5/NavBar"
import { BrowserRouter, Routes, Route } from "react-router-dom"
import Principal from "./Clase5/Principal"
import Cursos from "./Clase5/Cursos"
import Empleos from "./Clase5/Empleos"
import Corporate from "./Clase5/Corporate"
import Error404 from "./Clase5/Error404"
import Curso from "./Clase5/Curso"
import Layout from "./Clase6/Layout"
import ThemeContextProvider from "./Clase6/Context/ThemeContext"
import CartContextProvider from "./Clase6/Context/CartContext"
import Carrito from "./Clase6/Carrito"

function App() {
  return (
    <>
      <CartContextProvider>
        <ThemeContextProvider>
          <Header />  
          <NavBar />
          <Routes>
            <Route path="/" element={<Principal />} />
            <Route path="/cursos" element={<Cursos />} />
            <Route path="/cursos/:id" element={<Cursos />} />
            <Route path="/empleos" element={<Empleos acceso={true} />} />
            <Route path="/corporate" element={<Corporate acceso={false} />} />
            <Route path="/curso/:id" element={<Curso />} />
            <Route path="/carrito" element={<Carrito />} />
            <Route path="*" element={<Error404 />} />
          </Routes>
          <Layout curso={"Curso de React JS"}>
            <p>Domina la librería JavaScript más demandada en la industria para el desarrollo front end y construye un proyecto con las mejores prácticas del mercado laboral.</p>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Officiis, deleniti soluta aperiam perspiciatis aliquid adipisci accusantium quaerat debitis. Saepe pariatur delectus nulla velit aperiam! Nulla nisi corrupti perspiciatis quos blanditiis.</p>
            <Error404 />
          </Layout>
          <Footer />
        </ThemeContextProvider>
      </CartContextProvider>
    </>
  )
}

export default App
