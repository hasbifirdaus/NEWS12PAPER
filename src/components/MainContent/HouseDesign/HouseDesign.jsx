export default function HouseDesign() {
  return (
    <section className="house-design">
      <div className="house-design__header">
        <h2 className="house-design__title">HOUSE DESIGN</h2>
      </div>
      <div className="house-design__grid">
        <article className="house-design__article">
          <div className="house-design__article-thumb-wrapper">
            <a href="#link-news" className="house-design__article-link">
              <img src="" alt="modern-monochrome-home" />
            </a>
            <span className="house-design__article-category">
              <a href="#link-category">Architecture</a>
            </span>
          </div>
          <h3 className="house-design__article-title">
            <a href="#link-article">
              Modern Monochrome Home with Calm and Cosy Terrace and Steps
            </a>
          </h3>
        </article>
        <article className="house-design__article">
          <div className="house-design__article-thumb-wrapper">
            <a href="#link-news" className="house-design__article-link">
              <img src="" alt="scandinavian-boho" />
            </a>
            <span className="house-design__article-category">
              <a href="#link-category">Architecture</a>
            </span>
          </div>
          <h3 className="house-design__article-title">
            <a href="#link-article">
              Scandinavian Boho Three-bed Decorated with Neutral Tones
            </a>
          </h3>
        </article>
        <article className="house-design__article">
          <div className="house-design__article-thumb-wrapper">
            <a href="#link-news" className="house-design__article-link">
              <img src="" alt="house-with-roman-stone" />
            </a>
            <span className="house-design__article-category">
              <a href="#link-category">Architecture</a>
            </span>
          </div>
          <h3 className="house-design__article-title">
            <a href="#link-article">
              Luxurious Four-Bedroom House with Roman Stone Bath House
            </a>
          </h3>
        </article>
      </div>
      {/* Pagination */}
      <div className="house-design__pagination">
        <button className="house-design__pagination-btn" arial-label="Previous">
          <i className="fa-solid fa-chevron-left"></i>
        </button>
        <button className="house-design__pagination-btn" arial-label="Next">
          <i className="fa-solid fa-chevron-right"></i>
        </button>
      </div>
    </section>
  );
}
