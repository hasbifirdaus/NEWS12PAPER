import "./Navbar.css";

function Navbar() {
  return (
    <header className="top-bar">
      <div className="container">
        <div className="top-bar-first">
          {/* Weather & date */}
          <div className="top-bar-left">
            <div className="weather">
              <span className="temp">32°C</span>
              <span className="city">Tangerang</span>
            </div>
            <span className="date">Wednesday, February 18, 2026</span>
          </div>

          {/* Navigation & socials */}
          <div className="top-bar-right">
            <ul className="top-menu">
              <li>
                <a href="#">Sign in / Join</a>
              </li>
              <li>
                <a href="#">Blog</a>
              </li>
              <li>
                <a href="#">Forum</a>
              </li>
              <li>
                <a href="#">Buy Now!</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="social-icons">
          <a href="#">
            <i className="fab fa-facebook"></i>
          </a>
          <a href="#">
            <i className="fab fa-x-twiter"></i>
          </a>
          <a href="#">
            <i className="fab fa-youtube"></i>
          </a>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
