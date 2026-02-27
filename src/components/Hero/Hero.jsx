import "./Hero.css";

function Hero() {
  return (
    <section className="hero-section hero-container">
      {/* Ticker Section (Trending Now) */}

      <div className="trending-ticker">
        <div className="ticker-content">
          <span className="ticker-label">TRENDING NOW</span>
          <a href="#" className="ticker-news">
            Another Big Apartment Project Slated for Broad Ripple Company
          </a>
        </div>

        <div className="ticker-navigation">
          <button className="ticker-btn">
            <i className="fa-solid fa-chevron-left"></i>
          </button>
          <button className="ticker-btn">
            <i className="fa-solid fa-chevron-right"></i>
          </button>
        </div>
      </div>

      {/* Grid Section (Main News) */}
      <div className="hero-grid">
        {/* Berita Utama (Besar di kiri) */}
        <article className="hero-item main-news">
          <a href="#link-news">
            <div className="image-wrapper">
              <img src="/hero/hero-image-1.jpg" alt="Fashion Women" />
            </div>
            <div className="item-info">
              <span className="category cat-fashion">
                <a href="#link-category">FASHION</a>
              </span>
              <h3>
                WordPress News Magazine Charts The Most Chic and Fashionable
                Women of New York City
              </h3>
              <div className="meta-data">
                <span className="author"> Armin Vans</span>
                <span className="date">- August 7, 2019</span>
              </div>
            </div>
          </a>
        </article>

        {/* Berita Samping (Kanan Atas) */}
        <article className="hero-item side-news-top">
          {" "}
          <a href="#link-news">
            <div className="image-wrapper">
              <img
                src="/hero/hero-image-2.jpg"
                alt="women try use vr glasses"
              />
            </div>
            <div className="item-info">
              <span className="category cag-gadgets">
                <a href="#link-category">GADGETS</a>
              </span>
              <h3>Game Changing Virtual Reality Console Hits the Market</h3>
            </div>
          </a>
        </article>

        {/* Berita Samping (Kanan Bawah - Kiri) */}
        <article
          className="hero-item 
        side-news-buttom 
        side-news-bottom-left"
        >
          <a href="#link-news">
            <div className="image-wrapper">
              <img
                src="/hero/hero-image-3.jpg"
                alt="women try use vr glasses"
              />
            </div>
            <div className="item-info">
              <span className="category cat-travel">
                <a href="#link-category">TRAVEL</a>
              </span>
              <h3>Discover the Most Magical Sunset in Santorini</h3>
            </div>
          </a>
        </article>

        {/* Berita Samping (Kanan Bawah - kanan) */}
        <article className="hero-item  side-news-buttom side-news-buttom-right">
          <a href="#link-news">
            <div className="image-wrapper">
              <img
                src="/hero/hero-image-4.jpg"
                alt="women try use vr glasses"
              />
            </div>
            <div className="item-info">
              <span className="category cat-reviews">
                <a href="#link-category">REVIEWS</a>
              </span>
              <h3>Computer Filters Noise to Make You a Better Listener</h3>
            </div>
          </a>
        </article>
      </div>
    </section>
  );
}

export default Hero;
