import "./StayConnected.css";

function StayConnected() {
  return (
    <section className="stay-connected">
      <div className="stay-connected__header">
        <h2 className="stay-connected__title">STAY CONNECTED</h2>
      </div>

      <div className="stay-connected__social-link">
        <a href="#facebook" className="stay-connected__social-item facebook">
          <div className="stay-connected__social-info">
            <img src="/main/stay-connected/facebook.png" alt="facebook" />
            <span>24,856 Fans</span>
          </div>
          <span className="stay-connected__action-text">LIKE</span>
        </a>

        <a href="#x" className="stay-connected__social-item x">
          <div className="stay-connected__social-info">
            <img src="/main/stay-connected/x.png" alt="x" />
            <span>3,913 Followers</span>
          </div>
          <span className="stay-connected__action-text">FOLLOW</span>
        </a>

        <a href="#youtube" className="stay-connected__social-item youtube">
          <div className="stay-connected__social-info">
            <img src="/main/stay-connected/youtube.png" alt="youtube" />
            <span>22,800 Subscribers</span>
          </div>
          <span className="stay-connected__action-text">SUBSCRIBES</span>
        </a>
      </div>
    </section>
  );
}

export default StayConnected;
