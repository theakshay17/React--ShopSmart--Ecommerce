import { Link } from "react-router-dom";

function FootBar(){
    return(
        <div className="footBarContainer">
            <div className="footbar">
                <Link to="/home"><i class='bx bx-home-alt-2'></i></Link>
                <Link to="/profile"><i class='bx bx-user'></i></Link>
                <Link to="/favourites"><i class='bx bx-heart'></i></Link>
                <Link to="/cart"><i class='bx bx-cart'></i></Link>
            </div>
        </div>
    );
}

export default FootBar;