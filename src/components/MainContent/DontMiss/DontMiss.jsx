import "./DontMiss.css";

function DontMiss() {
  return (
    <section className="dont-miss">
      <div className="dont-miss__header">
        <h2 className="dont-miss__title">DON'T MISS</h2>
        <nav className="dont-miss__nav">
          <ul className="dont-miss__nav-list">
            <li className="dont-miss__nav-item">
              <a href="#all" className="dont-miss__nav-link">
                All
              </a>
            </li>
            <li className="dont-miss__nav-item">
              <a href="#style-hunter" className="dont-miss__nav-link">
                Style Hunter
              </a>
            </li>
            <li className="dont-miss__nav-item">
              <a href="#vogue" className="dont-miss__nav-link">
                Vogue
              </a>
            </li>
            <li className="dont-miss__nav-item">
              <a href="#health-fitness" className="dont-miss__nav-link">
                Health & Fitness
              </a>
            </li>
            <li className="dont-miss__nav-item">
              <a href="#travel" className="dont-miss__nav-link">
                Travel
              </a>
            </li>
            <li className="dont-miss__nav-item">
              <a href="#gadgets" className="dont-miss__nav-link">
                Gadgets
              </a>
            </li>

            <li className="dont-miss__nav-item">More</li>
          </ul>
        </nav>
      </div>

      <div className="dont-miss__grid-container">
        {/* Berita Utama (Kiri) */}
        <div className="dont-miss__news-feat">
          <article className="dont-miss__article dont-miss__article--large">
            <div className="dont-miss__article-thumb-wrapper">
              <a
                href="#link-news-main"
                className="dont-miss__article-thumb-link"
              >
                <img
                  src="/main/dont-miss/dont-miss-large.jpg"
                  alt="Interiors"
                  className="dont-miss__article-thumb-image"
                />
              </a>
              <span className="dont-miss__article-category">
                <a href="#link-category">Interiors</a>
              </span>
            </div>

            <div className="dont-miss__article-content">
              <h3 className="dont-miss__article-title">
                <a href="#link-new-main">
                  Interior Designer and Maude Interiors by Yvone Designs
                </a>
              </h3>
              <div className="dont-miss__article-meta-data">
                <span className="dont-miss__article-author">
                  <a href="#author">Armin Vans </a>
                </span>
                <span className="dont-miss__article-date-time">
                  - August 7, 2019
                </span>
              </div>
              <p className="dont-miss__article-excerpt">
                We woke reasonably late following the feast and free flowing
                wine the night before. After gathering ourselves and our packs,
                we headed down to the river's edge, where the gentle current
                whispered secrets of the forest.
              </p>
            </div>
          </article>
        </div>

        {/* List Berita (Kanan) */}
        <div className="dont-miss__news-list">
          <article className="dont-miss__article dont-miss__article--small">
            <a href="#link-article" className="dont-miss__article-thumb-link">
              <img
                src="/main/dont-miss/dont-miss-small-1.jpg"
                alt="Cabin"
                className="dont-miss__article-thumb-image"
              />
            </a>
            <div className="dont-miss__article-info">
              <h4 className="dont-miss__article-title">
                <a href="#link-article">
                  Have a look around this bold and colourful 1930s semi in
                  London
                </a>
              </h4>
              <span className="dont-miss__article-date-time">
                August 7, 2019
              </span>
            </div>
          </article>

          <article className="dont-miss__article--small">
            <a href="#link-article" className="dont-miss__article-thumb-link">
              <img
                src="/main/dont-miss/dont-miss-small-2.jpg"
                alt="Cabin"
                className="dont-miss__article-thumb-image"
              />
            </a>

            <div className="dont-miss__article-info">
              <h4 className="dont-miss__article-title">
                <a href="#link-article">
                  Outdoor Kitchen Decorating: Furnish and Accessorize with Flair
                </a>
              </h4>
              <span className="dont-miss__article-date-time">
                August 7, 2019
              </span>
            </div>
          </article>

          <article className="dont-miss__article--small">
            <a href="#link-article" className="dont-miss__article-thumb-link">
              <img
                src="/main/dont-miss/dont-miss-small-3.jpg"
                alt="Cabin"
                className="dont-miss__article-thumb-image"
              />
            </a>

            <div className="dont-miss__article-info">
              <h4 className="dont-miss__article-title">
                <a href="#link-article">
                  Interior Design Tips: Decorating to Celebrate the Great
                  Outdoors
                </a>
              </h4>
              <span className="dont-miss__article-date-time">
                August 7, 2019
              </span>
            </div>
          </article>

          <article className="dont-miss__article--small">
            <a href="#link-article" className="dont-miss__article-thumb-link">
              <img
                src="/main/dont-miss/dont-miss-small-4.jpg"
                alt="Cabin"
                className="dont-miss__article-thumb-image"
              />
            </a>

            <div className="dont-miss__article-info">
              <h4 className="dont-miss__article-title">
                <a href="#link-article">
                  Citroen Could Revive the Third Car for Loeb/Breen Winning
                  Couple
                </a>
              </h4>
              <span className="dont-miss__article-date-time">
                August 7, 2019
              </span>
            </div>
          </article>
        </div>
      </div>

      {/* Pagination */}
      <div className="dont-miss__pagination">
        <button className="dont-miss__pagination-btn" arial-label="Previous">
          <i className="fa-solid fa-chevron-left"></i>
        </button>
        <button className="dont-miss__pagination-btn" arial-label="Next">
          <i className="fa-solid fa-chevron-right"></i>
        </button>
      </div>
    </section>
  );
}

export default DontMiss;
