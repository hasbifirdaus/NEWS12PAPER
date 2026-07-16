function LifestyleNews() {
  return (
    <section className="lifestyle-news">
      <div className="lifestyle-news__header">
        <h2 className="lifestyle-news__title">LIFESTYLE NEWS</h2>
        <nav className="lifestyle-news__nav">
          <ul className="lifestyle-news__nav-list">
            <li className="lifestyle-news__nav-item">
              <a href="#all">All</a>
            </li>
            <li className="lifestyle-news__nav-item">
              <a href="#travel">Travel</a>
            </li>
            <li className="lifestyle-news__nav-item">
              <a href="#recipes">Recipes</a>
            </li>
            <li className="lifestyle-news__nav-item">
              <a href="#health-and-fitness">Health & Fitness</a>
            </li>
            <li className="lifestyle-news__nav-item">
              <a href="#music">Music</a>
            </li>
          </ul>
        </nav>
      </div>

      <div className="lifestyle-news__grid">
        {/* berita kiri */}
        <div className="lifestyle-news__content-left">
          {/* large news (atas) */}
          <article className="lifestyle-news__article--large">
            <div className="lifestyle-news__article-thumb-wrapper">
              <a
                href="#lifestyle-news-article"
                className="lifestyle-news__
                  article-thumb-link"
              >
                <img
                  src=""
                  alt="house-with-pool"
                  className="lifestyle-news__article-thumb-image"
                />
              </a>
              <span className="lifestyle-news__article-category">
                <a href="#architecture">Architecture</a>
              </span>
            </div>

            <div className="lifestyle-news__article-content">
              <h3 className="lifestyle-news__article-title">
                <a href="#lifestyle-news-article">
                  Now Is the Time to Think About Your Small-Business Success
                </a>
              </h3>
              <div className="lifestyle-news__article-meta-data">
                <span className="lifestyle-news__article-author">
                  <a href="#lifestyle-news-author">Armin Vans</a>
                </span>
                <span className="lifestyle-news__article-date-time">
                  - june 19, 2019
                </span>
              </div>
            </div>
            <p className="lifestyle-news__article-excerpt">
              We woke reasonably late following the feast and free flowing wine
              the night before. After gathering ourselves and our packs, we
              headed down to the river's edge, where the gentle current
              whispered secrets of the forest.
            </p>
          </article>

          {/* berita bawah */}
          <div className="lifestyle-news__article-list">
            <article className="lifestyle-news__article--small">
              <a
                href="#link-article"
                className="lifestyle-news__article-thumb-link"
              >
                <img
                  src=""
                  alt="bridge"
                  className="lifestyle-news__article-thumb-image"
                />
              </a>
              <div className="lifestyle-news__article-info">
                <h4 className="lifestyle-news-article-title">
                  <a href="#link-article">
                    Best Things You Can Do on a Solo Mountain Climb
                  </a>
                </h4>
                <span className="lifestyle-news__article-date-time">
                  August 7, 2019
                </span>
              </div>
            </article>
            <article className="lifestyle-news__article--small">
              <a
                href="#link-article"
                className="lifestyle-news__article-thumb-link"
              >
                <img
                  src=""
                  alt="beutiful-decorate-home-nature"
                  className="lifestyle-news__article-thumb-image"
                />
              </a>
              <div className="lifestyle-news__article-info">
                <h4 className="lifestyle-news-article-title">
                  <a href="#link-article">
                    How To Use Basic Design Principles To Decorate Your Home
                  </a>
                </h4>
                <span className="lifestyle-news__article-date-time">
                  August 7, 2019
                </span>
              </div>
            </article>
          </div>
        </div>

        {/* berita kanan */}

        <div className="lifestyle-news__content-right">
          {/* large news (atas) */}
          <article className="lifestyle-news__article--large">
            <div className="lifestyle-news__article-thumb-wrapper">
              <a
                href="#lifestyle-news-article"
                className="lifestyle-news__
                  article-thumb-link"
              >
                <img
                  src=""
                  alt="disc-joke"
                  className="lifestyle-news__article-thumb-image"
                />
              </a>
              <span className="lifestyle-news__article-category">
                <a href="#architecture">Architecture</a>
              </span>
            </div>

            <div className="lifestyle-news__article-content">
              <h3 className="lifestyle-news__article-title">
                <a href="#lifestyle-news-article">
                  Radio Air Time Marketing: A New Strategy for the Economy
                </a>
              </h3>
              <div className="lifestyle-news__article-meta-data">
                <span className="lifestyle-news__article-author">
                  <a href="#lifestyle-news-author">Armin Vans</a>
                </span>
                <span className="lifestyle-news__article-date-time">
                  - june 19, 2019
                </span>
              </div>
            </div>
            <p className="lifestyle-news__article-excerpt">
              We woke reasonably late following the feast and free flowing wine
              the night before. After gathering ourselves and our packs, we
              headed down to the river's edge, where the gentle current
              whispered secrets of the forest.
            </p>
          </article>

          {/* berita bawah */}
          <div className="lifestyle-news__article-list">
            <article className="lifestyle-news__article--small">
              <a
                href="#link-article"
                className="lifestyle-news__article-thumb-link"
              >
                <img
                  src=""
                  alt="decorating-with-houseplants"
                  className="lifestyle-news__article-thumb-image"
                />
              </a>
              <div className="lifestyle-news__article-info">
                <h4 className="lifestyle-news-article-title">
                  <a href="#link-article">
                    Creative Decorating with Houseplants, from Floor to Ceiling
                  </a>
                </h4>
                <span className="lifestyle-news__article-date-time">
                  August 7, 2019
                </span>
              </div>
            </article>
            <article className="lifestyle-news__article--small">
              <a
                href="#link-article"
                className="lifestyle-news__article-thumb-link"
              >
                <img
                  src=""
                  alt="poeple-run"
                  className="lifestyle-news__article-thumb-image"
                />
              </a>
              <div className="lifestyle-news__article-info">
                <h4 className="lifestyle-news-article-title">
                  <a href="#link-article">
                    How to Burn Calories with Pleasant Activities
                  </a>
                </h4>
                <span className="lifestyle-news__article-date-time">
                  August 7, 2019
                </span>
              </div>
            </article>
          </div>
        </div>
      </div>

      {/* Pagination */}
      <div className="lifestyle-news__pagination">
        <button
          className="lifestyle-news__pagination-btn"
          aria-label="Previous"
        >
          <i className="fa-solid fa-chevron-left"></i>
        </button>
        <button className="lifestyle-news__pagination-btn" aria-label="Next">
          <i className="fa-solid fa-chevron-right"></i>
        </button>
      </div>
    </section>
  );
}
