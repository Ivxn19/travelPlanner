import { Link } from "react-router-dom";

function Header() {
    return (
        <header>
            <h1>Travel Planner</h1>

            <nav>
                <Link to="/">Home</Link>
                <Link to="/about-us">About Us</Link>
                <Link to="/flights">Flights</Link>
                <Link to="/hotels">Hotels</Link>
            </nav>
        </header>
    );
}

export default Header;