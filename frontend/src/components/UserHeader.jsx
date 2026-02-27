import { Link } from "react-router-dom";
import { useState } from "react";

function UserHeader({ user }) {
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
                Dashboard
              </Link>
            </li>
            <li>
              <Link to="/search" onClick={() => setIsActive(false)}>
                Search
              </Link>
            </li>
            <li>
              <Link to="/watchlist" onClick={() => setIsActive(false)}>
                Watchlist
              </Link>
            </li>
            <li>
              <div className="nav-dropdown">
                <span className="btn">
                  <i className='bx bxs-user'></i> {user?.name || 'User'}
                </span>
                <div className="nav-dropdown-content">
                  <Link to="/profile">
                    <i className='bx bxs-user-detail'></i> Profile
                  </Link>
                  <Link to="/logout">
                    <i className='bx bx-log-out'></i> Logout
                  </Link>
                </div>
              </div>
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

export default UserHeader;
