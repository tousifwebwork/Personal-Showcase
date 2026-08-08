
import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);
 
const BACK_IMAGE = "https://picsum.photos/id/1015/1600/1200";

const FRONT_LAYERS = [
  { id: 1, scale: 1, src: "https://picsum.photos/id/1016/1200/1200" },
  { id: 2, scale: 0.85, src: "https://picsum.photos/id/1018/1200/1200" },
  { id: 3, scale: 0.6, src: "https://picsum.photos/id/1020/1200/1200" },
  { id: 4, scale: 0.45, src: "https://picsum.photos/id/1024/1200/1200" },
  { id: 5, scale: 0.3, src: "https://picsum.photos/id/1035/1200/1200" },
  { id: 6, scale: 0.15, src: "https://picsum.photos/id/1043/1200/1200" },
];

const SMALL_IMAGES = [
  { src: "https://picsum.photos/id/1050/300/300", cls: "top-[15vw] left-[-3vw]" },
  { src: "https://picsum.photos/id/1051/300/300", cls: "top-[7vw] left-[20vw]" },
  {
    src: "https://picsum.photos/id/1052/300/300",
    cls: "top-[10vw] left-[26.5vw] max-md:top-[30vw] max-md:left-[30vw]",
  },
  {
    src: "https://picsum.photos/id/1053/300/300",
    cls: "top-[18vw] right-[18vw] max-md:right-[15vw] max-md:top-[30vw]",
  },
  {
    src: "https://picsum.photos/id/1054/300/300",
    cls: "top-[8vw] right-[10vw] max-md:top-[10vw] max-md:right-[5vw]",
  },
  { src: "https://picsum.photos/id/1055/300/300", cls: "bottom-[5vw] left-[10vw] max-md:left-[5vw]" },
  {
    src: "https://picsum.photos/id/1056/300/300",
    cls: "bottom-[8vw] left-[22.5vw] max-md:left-[10vw] max-md:bottom-[27.5vw]",
  },
  {
    src: "https://picsum.photos/id/1057/300/300",
    cls: "bottom-[3vw] left-[45vw] max-md:bottom-[10vw] max-md:left-[35vw]",
  },
  { src: "https://picsum.photos/id/1058/300/300", cls: "bottom-[5vw] right-[15vw]" },
  {
    src: "https://picsum.photos/id/1059/300/300",
    cls: "bottom-[9vw] right-[7vw] max-md:right-[3vw] max-md:bottom-[22vw]",
  },
];
 

export default function Landing({ children }) {
  const [isLoading, setIsLoading] = useState(true);

  const sectionRef = useRef(null);
  const frontRefs = useRef([]);
  const smallRefs = useRef([]);

  frontRefs.current = [];
  smallRefs.current = [];

  const addFrontRef = (el) => {
    if (el && !frontRefs.current.includes(el)) frontRefs.current.push(el);
  };
  const addSmallRef = (el) => {
    if (el && !smallRefs.current.includes(el)) smallRefs.current.push(el);
  };

  useEffect(() => {
    let smoother;
    let tl;
    let st;
    let cancelled = false;

    const allImgs = document.querySelectorAll(".gsap-wrapper img");
    const promises = Array.from(allImgs).map((img) => {
      if (img.complete) return Promise.resolve();
      return new Promise((res) => {
        img.addEventListener("load", res, { once: true });
        img.addEventListener("error", res, { once: true });
      });
    });

    Promise.all(promises).then(() => {
      if (cancelled) return;

      gsap.set(smallRefs.current, {
        transformStyle: "preserve-3d",
        backfaceVisibility: "hidden",
        force3D: true,
      });

      tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
          pin: true,
          onUpdate: (self) => {
            const eased = gsap.parseEase("power1.inOut")(self.progress);
            sectionRef.current.style.setProperty("--progress", eased);
          },
        },
      });

      tl.to(smallRefs.current, {
        z: "100vh",
        duration: 1,
        ease: "power1.inOut",
        stagger: { amount: 0.2, from: "center" },
      });

      tl.to(
        frontRefs.current,
        {
          scale: 1,
          duration: 1,
          ease: "power1.inOut",
          delay: 0.1,
        },
        0.6
      );

      tl.to(
        frontRefs.current,
        {
          duration: 1,
          filter: "blur(0px)",
          ease: "power1.inOut",
          delay: 0.4,
          stagger: { amount: 0.2, from: "end" },
        },
        0.6
      );

      st = tl.scrollTrigger;
      setIsLoading(false);
    });

    return () => {
      cancelled = true;
      if (tl) tl.kill();
      if (st) st.kill();
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <div className="gsap-wrapper relative overflow-x-hidden bg-white text-black font-sans antialiased [font-size:12px]">
      
      <style>{`
        .split-left {
          transform: translate3d(calc(var(--progress) * (-66vw + 100%) - 0.5vw), 0, 0);
        }
        .split-right {
          transform: translate3d(calc(var(--progress) * (66vw - 100%)), 0, 0);
        }
        @media (max-width: 768px) {
          .split-left {
            transform: translate3d(calc(var(--progress) * (-100vw + 100%) - 0.5vw), 0, 0);
          }
          .split-right {
            transform: translate3d(calc(var(--progress) * (100vw - 100%)), 0, 0);
          }
        }
        .media-scale {
          transform: scale(var(--progress));
        }
        .front-mask {
          -webkit-mask-image: radial-gradient(circle, #000 55%, transparent 100%);
          mask-image: radial-gradient(circle, #000 55%, transparent 100%);
          -webkit-mask-position: 50% 50%;
          mask-position: 50% 50%;
          -webkit-mask-size: cover;
          mask-size: cover;
        }
        @keyframes loaderAnim {
          0% { transform: scaleX(0); transform-origin: 0% 50%; }
          50% { transform: scaleX(1); transform-origin: 0% 50%; }
          50.1% { transform: scaleX(1); transform-origin: 100% 50%; }
          100% { transform: scaleX(0); transform-origin: 100% 50%; }
        }
        .loader-bar {
          animation: loaderAnim 1.5s ease-in-out infinite alternate forwards;
        }
      `}</style>
      {isLoading && (
        <>
          <div className="fixed inset-0 z-[10000] bg-white" />
          <div className="fixed top-1/2 left-1/2 z-[10000] h-px w-[100px] -ml-[50px] bg-black loader-bar" />
        </>
      )} 

      <section
        ref={sectionRef}
        className="section relative flex h-screen w-full items-center justify-center overflow-hidden bg-white text-black"
        style={{ "--progress": 0 }}
      >
        <div className="absolute inset-0 bg-white/60 backdrop-blur-[2px]" />
        <div className="media-scale absolute left-0 top-0 z-[-1] h-full w-full">
          <div className="absolute left-0 top-0 h-full w-full">
            <img
              src={BACK_IMAGE}
              alt=""
              className="absolute h-full w-full object-cover object-center opacity-95"
            />
          </div>

          {FRONT_LAYERS.map((layer) => (
            <div
              key={layer.id}
              ref={addFrontRef}
              className="absolute left-0 top-0 h-full w-full"
              style={{
                transform: `scale(${layer.scale})`,
                filter: "blur(2px)",
              }}
            >
              <img
                src={layer.src}
                alt=""
                className="front-mask absolute h-full w-full object-cover object-center"
              />
            </div>
          ))}
        </div>

        <div className="absolute left-0 top-0 h-screen w-screen" style={{ perspective: "100vh" }}>
          {SMALL_IMAGES.map((img, i) => (
            <img
              key={i}
              ref={addSmallRef}
              src={img.src}
              alt=""
              className={`absolute w-[10vw] max-md:w-[20vw] ${img.cls}`}
            />
          ))}
        </div>

        <h1 className="relative z-10 flex -translate-y-[15%] text-[3vw] font-semibold tracking-tight max-md:text-[9vw]">
          <span className="split-left inline-block">Floating</span>
          <span className="split-right inline-block">&nbsp;Depth</span>
        </h1>
      </section>

      <div className="relative z-10">
        {children}
      </div>

    </div>
  );
}
