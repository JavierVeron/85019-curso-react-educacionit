import { Link } from "react-router-dom"

const Header = () => {
    return (
        <div className="container py-5">
            <div className="row">
                <div className="col text-center">
                    <Link to={"/"}>
                        <img src="https://static.educacionit.com/educacionit/assets/imagotype-it-fill-v2-color.svg" alt="Educación IT" />
                    </Link>
                </div>
            </div>
        </div>
    )
}

export default Header