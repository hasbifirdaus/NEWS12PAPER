import "./Navbar.css";

function Navbar() {
  return (
    <header className="main-header">
      {/* Top Bar (bagian hitam) */}
      <div className="top-bar">
        <div className="top-bar-box navbar-container">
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
              <i className="fab fa-x-twitter"></i>
            </a>
            <a href="#">
              <i className="fab fa-youtube"></i>
            </a>
          </div>
        </div>
      </div>

      {/* Logo Section */}
      <div className="logo-section">
        <div className="navbar-container">
          <div className="logo">
            <img src="/logo-news12paper.png" alt="logo" />
          </div>
        </div>
      </div>

      {/* Main Menu */}
      <nav className="main-nav">
        <div className="main-nav-box navbar-container">
          <ul className="nav-links">
            <li className="active">
              <a href="#">NEWS</a>
            </li>
            <li>
              <a href="#">
                FASHION <i className="fas fa-chevron-down"></i>
              </a>
            </li>
            <li>
              <a href="#">
                GADGETS <i className="fas fa-chevron-down"></i>
              </a>
            </li>
            <li>
              <a href="#">LIFESTYLE</a>
            </li>
            <li>
              <a href="#">VIDEO</a>
            </li>
            <li>
              <a href="#">
                FEATURES <i className="fas fa-chevron-down"></i>
              </a>
            </li>
          </ul>
          <div className="search-icon">
            <i className="fas fa-search"></i>
          </div>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
