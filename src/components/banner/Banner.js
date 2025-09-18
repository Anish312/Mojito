import React, { useEffect, useRef } from "react";
import "./Banner.css";
import leftLeaf from "../../images/hero-left-leaf.png";
import rightLeaf from "../../images/hero-right-leaf.png";
import { ScrollTrigger, SplitText } from "gsap/all";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import video from "../../videos/output.mp4";
import { useMediaQuery } from "react-responsive";

gsap.registerPlugin(SplitText, ScrollTrigger);

function Banner() {
  const videoRef = useRef(null);
  const isMobile = useMediaQuery({ maxWidth: 768 });

  useGSAP(() => {
    const heroH1Split = new SplitText(".hero-h1", { type: "chars, words" });
    const paragraphSplit = new SplitText(".subtitle", { type: "lines" });
    const heroTextSplit = new SplitText(".hero-text", { type: "lines" });

    heroH1Split.chars.forEach((element) => {
      element.classList.add("hero-h1-char");
    });

    gsap.from(paragraphSplit.lines, {
      y: 100,
      duration: 1.8,
      ease: "expo.out",
      stagger: 0.05,
      delay: 1,
    });

    gsap.from(heroTextSplit.lines, {
      y: 100,
      duration: 1.8,
      ease: "expo.out",
      stagger: 0.05,
      delay: 1,
    });

    gsap.from(".hero-h1-char", {
      y: 100,
      duration: 1.8,
      ease: "expo.out",
      stagger: 0.05,
    });

    gsap
      .timeline({
        scrollTrigger: {
          trigger: ".hero",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      })
      .to(".hero-leaf-left", { y: -100 }, 0)
      .to(".hero-leaf-right", { y: 100 }, 0);

    const startValue = isMobile ? "top 50%" : "center 60%";
    const endValue = isMobile ? "120% top" : "bottom top";

    const videoEl = videoRef.current;
    if (!videoEl) return;

    videoEl.onloadedmetadata = () => {
      gsap.timeline({
        scrollTrigger: {
          trigger: ".hero-video",
          start: startValue,
          end: endValue,
          scrub: true,
          pin: true,
          pinSpacing: false,
          onEnter: () => videoEl.play(),
          onEnterBack: () => videoEl.play(),
          onLeave: () => videoEl.pause(),
          onLeaveBack: () => videoEl.pause(),
        },
      }).to(videoEl, {
        currentTime: videoEl.duration,
        ease: "none",
      });
    };
  });

  return (
    <div className="banner">
      <section className="hero">
        <h1 className="hero-h1">MOJITO</h1>
        <img className="hero-leaf-left" src={leftLeaf} alt="Banner Image" />
        <img className="hero-leaf-right" src={rightLeaf} alt="Banner Image" />

        <div className="hero-body">
          <div className="hero-content">
            <div className="hero-text">
              <p>
                Sip The Sprite
                <br /> of Summer
              </p>
            </div>
            <div className="view-cocktail">
              <p className="subtitle">
                Lorem Ipsum is simply dummy text of the printing and typesetting
                industry. Lorem Ipsum has been the industry's standard dummy
                text ever since the 1500s, when an
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="hero-video">
        <video ref={videoRef} playsInline preload="auto" muted>
          <source src={video} type="video/mp4" />
        </video>
      </div>
    </div>
  );
}

export default Banner;
