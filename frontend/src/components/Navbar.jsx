import { Link } from "react-router-dom";
import { useState } from "react";

function Navbar() {
    const [isActive, setIsActive] = useState(false);

    const toggleMenu = () => {
        setIsActive(!isActive);
    };

    return (
        <div className="nav-wrapper">
            <div className="container">
                <div className="nav">
                    <Link className="logo" to="/">
                        WatchList
                    </Link>
                    
                    <ul className={`nav-menu ${isActive ? 'active' : ''}`}>
                        <li>
                            <Link to="/" onClick={() => setIsActive(false)}>
                                Home
                            </Link>
                        </li>
                        <li>
                            <Link to="/search" onClick={() => setIsActive(false)}>
                                <span>Search</span>
                            </Link>
                        </li>
                        <li>
                            <Link to="/login" onClick={() => setIsActive(false)}>
                                Login
                            </Link>
                        </li>
                        <li>
                            <Link to="/signup" className="btn" onClick={() => setIsActive(false)}>
                                <span>Signup</span>
                            </Link>
                        </li>
                    </ul>

                    <div className={`hamburger-menu ${isActive ? 'active' : ''}`} onClick={toggleMenu}>
                        <div className="hamburger"></div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Navbar;