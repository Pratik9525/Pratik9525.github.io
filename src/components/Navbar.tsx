import { useEffect } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import HoverLinks from "./HoverLinks";
import { gsap } from "gsap";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import "./styles/Navbar.css";
import { setSmoother } from "./utils/scrollController";

gsap.registerPlugin(ScrollSmoother, ScrollTrigger);

const Navbar = () => {
  useEffect(() => {
    if (window.innerWidth <= 1024) {
      document.body.style.overflowY = "auto";
      return;
    }

    const smoother = ScrollSmoother.create({
      wrapper: "#smooth-wrapper",
      content: "#smooth-content",
      smooth: 1.7,
      speed: 1.7,
      effects: true,
      autoResize: true,
      ignoreMobileResize: true,
    });

    setSmoother(smoother);

    smoother.scrollTop(0);
    smoother.paused(false);

    const links = document.querySelectorAll(".header ul a");
    const linkHandlers = new Map<Element, (event: Event) => void>();
    links.forEach((elem) => {
      const element = elem as HTMLAnchorElement;
      const handleClick = (event: Event) => {
        event.preventDefault();
        const link = event.currentTarget as HTMLAnchorElement;
        const section = link.getAttribute("data-href");
        smoother.scrollTo(section, true, "top top");
      };
      linkHandlers.set(element, handleClick);
      element.addEventListener("click", handleClick);
    });

    const handleResize = () => {
      ScrollSmoother.refresh(true);
    };
    window.addEventListener("resize", handleResize);

    return () => {
      linkHandlers.forEach((handler, element) => {
        element.removeEventListener("click", handler);
      });
      window.removeEventListener("resize", handleResize);
      smoother.kill();
    };
  }, []);
  return (
    <>
      <div className="header">
        <a href="/#" className="navbar-title" data-cursor="disable">
          PA
        </a>
        <a
          href="mailto:pratikadsare70@gmail.com"
          className="navbar-connect"
          data-cursor="disable"
        >
          pratikadsare70@gmail.com
        </a>
        <ul>
          <li>
            <a data-href="#about" href="#about">
              <HoverLinks text="ABOUT" />
            </a>
          </li>
          <li>
            <a data-href="#work" href="#work">
              <HoverLinks text="WORK" />
            </a>
          </li>
          <li>
            <a data-href="#contact" href="#contact">
              <HoverLinks text="CONTACT" />
            </a>
          </li>
        </ul>
      </div>

      <div className="landing-circle1"></div>
      <div className="landing-circle2"></div>
      <div className="nav-fade"></div>
    </>
  );
};

export default Navbar;
