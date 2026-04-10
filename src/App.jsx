import "./App.css";
import logo from "./assets/marshal.jpeg";
import SplashCursor from "./components/Splashcursor";
import GradientText from "./components/titelegradient";
import doctor from "./assets/DOCTOR.webm";
const OrbitAnimation = () => {
  return (  
  <div className="wrapper">
    <div className="hero">
      <SplashCursor />
      <div className="intro-content">
        <GradientText
          colors={["#ff00f7","#ffffff","#8b5cf6"]}
          animationSpeed={3}
          showBorder={false}
          yoyo={true}
          className="tittle"
        >
          Tecnvirons
        </GradientText>
        <p className="mission">AI-enabled, smart, and empathetically responsive CRM CUM ERP Humanoid Software System available 24/7 to Enterprise Owner’s assistance.</p>
      </div>
      
      <div className="logo">
        <img src={logo} alt="logo" />
      </div>
      <div className="circle c1"></div>
      <div className="circle c2"></div>
      <div className="circle c3"></div>
      {/* SVG Lines */}
      <svg className="lines" viewBox="0 0 400 400">
        {/* LEFT */}
        <line x1="149" y1="75" x2="99" y2="75" className="line l1"/>
      
        {/* BOTTOM */}
        <line x1="200" y1="129" x2="200" y2="179" className="line l2"/>
      
        {/* RIGHT */}
        <line x1="251" y1="75" x2="301" y2="75" className="line l3"/>
      </svg>
      <div className="cards">
        <div className="card card1">
          <svg className="border1">
            <rect x="1" y="1" width="188" height="78" rx="10" ry="10"/>
          </svg>
          <div>
            <h1 class="font-bold text-center ">CRM MARSHAL</h1>
            <p>(Humaniod Receptionist)</p>
          </div>
        </div>
        <div className="card card2 ">
          <svg className="border1">
            <rect x="1" y="1" width="188" height="78" rx="10" ry="10"/>
          </svg>
          <div>
            <h1 class="font-bold text-center ">HEALTH MARSHAL</h1>
            <p>(AI Healthcare Assistant)</p>
          </div>
        </div>
        <div className="card card3">
          <svg className="border1">
            <rect x="1" y="1" width="188" height="78" rx="10" ry="10"/>
          </svg>
          <div>
            <h1 class="font-bold text-center ">ERP MARSHAL</h1>
            <p>(Automated Operations)</p>
          </div>
        </div>
      </div>
      <h1 className="know-more">Know More</h1>
    </div>
      

  </div>
 );
};

export default OrbitAnimation;
