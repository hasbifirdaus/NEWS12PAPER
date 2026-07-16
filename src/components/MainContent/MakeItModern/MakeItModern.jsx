function MakeItModern() {
  return (
    <section className="make-it-modern">
      <h2 className="make-it-modern__title-header">MAKE IT MODERN</h2>
      <div className="make-it-modern__grid-container">
        <article className="make-it-modern__article">
          <div className="make-it-modern__thumb-wrapper">
            <a
              href="#link-article"
              className="make-it-modern__article-thumb-link"
            >
              <img
                src=""
                alt="kitchen-with-granite"
                className="make-it-modern__article-thumb-image"
              />
            </a>
            <span className="make-it-modern__article-category">
              <a href="#link-category">Make it Modern</a>
            </span>
          </div>
          <h3 className="make-it-modern__article-title">
            Urban Kitchen with Granite Tops, Exposed Bulb Lights and Island
          </h3>
        </article>
        <article className="make-it-modern__article">
          <div className="make-it-modern__thumb-wrapper">
            <a
              href="#link-article"
              className="make-it-modern__article-thumb-link"
            >
              <img
                src=""
                alt="bathroom-with-metro-rock"
                className="make-it-modern__article-thumb-image"
              />
            </a>
            <span className="make-it-modern__article-category">
              <a href="#link-category">Make it Modern</a>
            </span>
          </div>
          <h3 className="make-it-modern__article-title">
            <a href="#link-article">
              Modern Bathroom with Metro Rocks, Large Plant and Neutral Tiles
            </a>
          </h3>
        </article>
        <article className="make-it-modern__article">
          <div className="make-it-modern__thumb-wrapper">
            <a
              href="#link-article"
              className="make-it-modern__article-thumb-link"
            >
              <img
                src=""
                alt="hallway-with-chess-table"
                className="make-it-modern__article-thumb-image"
              />
            </a>
            <span className="make-it-modern__article-category">
              <a href="#link-category">Make it Modern</a>
            </span>
          </div>
          <h3 className="make-it-modern__article-title">
            <a href="#link-article">
              Luxe Hallway with Chess Table Flooring and Large Rounded Windows
            </a>
          </h3>
        </article>
        <article className="make-it-modern__article">
          <div className="make-it-modern__thumb-wrapper">
            <a
              href="#link-article"
              className="make-it-modern__article-thumb-link"
            >
              <img
                src=""
                alt="hereford-lighthouse"
                className="make-it-modern__article-thumb-image"
              />
            </a>
            <span className="make-it-modern__article-category">
              <a href="#link-category">Make it Modern</a>
            </span>
          </div>
          <h3 className="make-it-modern__article-title">
            <a href="#link-article">
              Man Agrees to Complete $50,000 Hereford Lighthouse Paint Job
            </a>
          </h3>
        </article>
      </div>

      {/* Pagination */}
      <div className="make-it-modern__pagination">
        <button
          className="make-it-modern__pagination-btn"
          aria-label="Previous"
        >
          <i className="fa-solid fa-chevron-left"></i>
        </button>
        <button className="make-it-modern__pagination-btn" aria-label="Next">
          <i className="fa-solid fa-chevron-right"></i>
        </button>
      </div>
    </section>
  );
}

export default MakeItModern;
