import DontMiss from "./DontMiss/DontMiss";
import "./MainFeature.css";
import StayConnected from "./StayConnected/StayConnected";
import MakeItModern from "./MakeItModern/MakeItModern";

function MainFeature() {
  return (
    <section className="main-feature__container">
      {/* Sisi Layout Kiri */}
      <div className="main-feature__content-left">
        {/* DONT MISS */}
        <DontMiss />
        {/* LIFESTYLE NEWS*/}
        {/* HOUSE DESIGN */}
      </div>

      {/* Sisi Layout Kanan (sidebar) */}
      <aside className="main-feature__side-right">
        {/* STAY CONNECTED */}
        <StayConnected />
        {/* MAKE IT MODERN */}
        <MakeItModern />
      </aside>
    </section>
  );
}

export default MainFeature;
