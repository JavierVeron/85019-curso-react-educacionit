import { useState } from "react"
import CurrencyField from "./CurrencyField"

const Calculator = () => {
    const [valor, setValor] = useState(0);
    const [divisa, setDivisa] = useState("ARS");
    const CAMBIO = 1400;

    const handleUSDChange = (val) => {
        setDivisa("USD");
        setValor(val);
    }

    const handleARSChange = (val) => {
        setDivisa("ARS");
        setValor(val);
    }

    const usdValor = Math.round(divisa == "ARS" ? valor / CAMBIO : valor);
    const arsValor = Math.round(divisa == "USD" ? valor * CAMBIO : valor);

    return (
        <div className="container my-5">
            <div className="row">
                <div className="col">
                    <form>
                        <h1 className="fw-bold">Calculator</h1>
                        <CurrencyField divisa={"Dólares"} valor={usdValor} onchange={handleUSDChange} />
                        <CurrencyField divisa={"Pesos"} valor={arsValor} onchange={handleARSChange} />
                    </form>
                </div>
            </div>
        </div>            
    )
}

export default Calculator