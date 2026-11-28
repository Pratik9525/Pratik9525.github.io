import {
  lazy,
  PropsWithChildren,
  Suspense,
  useEffect,
  useRef,
  useState,
} from "react";
import About from "./About";
import Career from "./Career";
import Certifications from "./Certifications";
import Contact from "./Contact";
import Cursor from "./Cursor";
import Landing from "./Landing";
import Navbar from "./Navbar";
import SocialIcons from "./SocialIcons";
import TechStackMobile from "./TechStackMobile";
import WhatIDo from "./WhatIDo";
import Work from "./Work";
import setSplitText from "./utils/splitText";

const TechStack = lazy(() => import("./TechStack"));

const DeferredTechStack = () => {
  const triggerRef = useRef<HTMLDivElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    const trigger = triggerRef.current;
    if (!trigger) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "700px 0px" }
    );
    observer.observe(trigger);
    return () => observer.disconnect();
  }, []);

  if (!shouldLoad) {
    return (
      <div className="techstack techstack-placeholder" ref={triggerRef}>
        <h2>My Tech Stack</h2>
      </div>
    );
  }

  return (
    <Suspense fallback={<div className="techstack" />}>
      <TechStack />
    </Suspense>
  );
};

const MainContainer = ({ children }: PropsWithChildren) => {
  const hasStarted = useRef(false);
  const [isDesktopView, setIsDesktopView] = useState<boolean>(
    () => window.innerWidth > 1024
  );

  useEffect(() => {
    let resizeFrame = 0;
    const resizeHandler = () => {
      cancelAnimationFrame(resizeFrame);
      resizeFrame = requestAnimationFrame(() => {
        setIsDesktopView(window.innerWidth > 1024);
        if (document.fonts.status === "loaded") {
          setSplitText();
        }
      });
    };
    resizeHandler();
    if (!hasStarted.current) {
      hasStarted.current = true;
      Promise.all([import("./utils/initialFX"), document.fonts.ready]).then(
        ([{ initialFX }]) => {
          requestAnimationFrame(() => {
            setSplitText();
            initialFX();
          });
        }
      );
    }
    window.addEventListener("resize", resizeHandler);
    return () => {
      cancelAnimationFrame(resizeFrame);
      window.removeEventListener("resize", resizeHandler);
    };
  }, []);

  return (
    <div className="container-main">
      <Cursor />
      <Navbar />
      <SocialIcons />
      {isDesktopView && children}
      <div id="smooth-wrapper">
        <div id="smooth-content">
          <div className="container-main">
            <Landing>{!isDesktopView && children}</Landing>
            <About />
            <WhatIDo />
            <Career />
            <Certifications />
            <Work />
            {isDesktopView ? (
              <DeferredTechStack />
            ) : (
              <TechStackMobile />
            )}
            <Contact />
          </div>
        </div>
      </div>
    </div>
  );
};

export default MainContainer;
