import { PropsWithChildren } from "react";
import "./styles/Landing.css";

const Landing = ({ children }: PropsWithChildren) => {
  return (
    <>
      <div className="landing-section" id="landingDiv">
        <div className="landing-container">
          <div className="landing-intro">
            <h2>Hello! I'm</h2>
            <h1>
              Pratik
              <br />
              <span>Adsare</span>
            </h1>
          </div>
          <div className="landing-info">
            <p className="landing-role">Software Engineer</p>
            <p className="landing-specialty">(DevOps)</p>
          </div>
        </div>
        {children}
      </div>
    </>
  );
};

export default Landing;
