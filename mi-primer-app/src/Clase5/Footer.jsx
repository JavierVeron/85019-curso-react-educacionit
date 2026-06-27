import { Link } from "react-router-dom"

const Footer = () => {
    return (
        <div className="container-fluid py-5" style={{backgroundColor:"#15163d"}}>
            <div className="row">
                <div className="col text-center">
                    <Link to={"/"}>
                        <img src="https://static.educacionit.com/educacionit/assets/imagotype-it-fill-v2-white.svg" alt="Educación IT" />
                    </Link>
                </div>
            </div>
        </div>
    )
}

export default Footer