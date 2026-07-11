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
import APIXML from "./Clase7/APIXML"
import APIFetch from "./Clase7/APIFetch"
import APIAxios from "./Clase7/APIAxios"

function App() {
  return (
    <>
      <CartContextProvider>
        <ThemeContextProvider>
          <Header />  
          <NavBar />
          <Routes>
            <Route path="/" element={<APIAxios />} />
            <Route path="/cursos" element={<Cursos />} />
            <Route path="/cursos/:id" element={<Cursos />} />
            <Route path="/empleos" element={<Empleos acceso={true} />} />
            <Route path="/corporate" element={<Corporate acceso={false} />} />
            <Route path="/curso/:id" element={<Curso />} />
            <Route path="/carrito" element={<Carrito />} />
            <Route path="*" element={<Error404 />} />
          </Routes>
          <Footer />
        </ThemeContextProvider>
      </CartContextProvider>
    </>
  )
}

export default App
