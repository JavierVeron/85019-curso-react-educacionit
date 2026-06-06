const CurrencyField = ({divisa, valor, onchange}) => {
    return (
        <div className="mb-3">
            <label className="form-label fw-bold">{divisa}</label>
            <input type="number" className="form-control" value={valor} onChange={(e) => {onchange(e.target.value)}} />
        </div>
    )
}

export default CurrencyField