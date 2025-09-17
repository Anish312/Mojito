import React, { useEffect } from "react";
import "./Navbar.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function Navbar() {
  useEffect(() => {
    gsap.fromTo(
      ".navbar",
      {
        width: "100%",
        height: "70px",
        borderRadius: "0px",
        top: "0px",
        margin: "0 auto",
        background: "black",
      },
      {
        width: "90%",
        height: "50px",
        borderRadius: "50px",
        top: "20px", // starts a bit lower
        background: "rgba(138, 138, 138, 0.4)",
        backdropFilter: "blur(10px)",
        duration: 1,
        ease: "power2.inOut",
        scrollTrigger: {
          trigger: "body",
          start: "top top+=50", // after 100px scroll
          scrub: true,
        },
      }
    );

    // // Move navbar to middle of screen when scrolling down further
    // gsap.to(".navbar", {
    //   top: "50%", // vertically center
    //   y: "-50%", // adjust perfectly centered
    //   scrollTrigger: {
    //     trigger: "body",
    //     start: "top+=200 top", // after 200px scroll
    //     end: "bottom top",
    //     scrub: true,
    //   },
    // });
  }, []);

  return (
    <nav className="navbar">
      <div className="nav-logo">MyLogo</div>
      <ul className="nav-links">
        <li><a href="#home">Home</a></li>
        <li><a href="#about">About</a></li>
        <li><a href="#services">Services</a></li>
        <li><a href="#contact" className="btn">Contact</a></li>
      </ul>
    </nav>
  );
}

export default Navbar;
