
import React, { useRef, useLayoutEffect } from "react";
import { ExternalLink } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const PROJECTS = [
  {
    title: "AI-Powered Real-Time Chat Application",
    description:
      "A secure real-time messaging platform with sub-second delivery, persistent chat history, and Groq-powered AI auto-replies, translation, and sentiment analysis.",
    tags: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Socket.io",
      "Groq API",
      "JWT",
      "Tailwind CSS",
    ],
    liveUrl: "https://tww-chatty.netlify.app",
    image: "",
  },

  {
    title: "StackStep — Gamified Developer Training Platform",
    description:
      "A full-stack interview preparation platform with personal dashboards, progress tracking, streaks, and achievement badges to help entry-level developers prepare more effectively.",
    tags: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Tailwind CSS",
      "JWT",
    ],
    liveUrl: "https://tww-stackstep.netlify.app",
    image: "",
  },
];

function HorizontalScroll() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const panels = gsap.utils.toArray(".panel");

      gsap.to(panels, {
        xPercent: -100 * (panels.length - 1),
        ease: "none",

        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: () =>
            "+=" + window.innerWidth * (panels.length - 1),
          pin: true,
          scrub: 1,
          snap: 1 / (panels.length - 1),
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
    id="projects"
      ref={sectionRef}
      className="overflow-hidden"
    >

      <div
        ref={trackRef}
        className="flex"
      >

        {/* Project 1 */}
        <div className="panel w-screen h-screen flex items-center justify-center bg-transparent shrink-0">

          <div className="w-[80%] h-[70%] grid grid-cols-1 md:grid-cols-[40%_60%] gap-6">

            {/* Content */}
            <div className="p-5 flex flex-col justify-center">

              <span className="text-orange-400 text-xs font-bold uppercase tracking-widest mb-4">
                Project 01
              </span>

              <h1 className="text-white text-2xl md:text-4xl font-bold leading-snug mb-6">
                {PROJECTS[0].title}
              </h1>

              <p className="text-neutral-300 leading-7">
                {PROJECTS[0].description}
              </p>

              <div className="flex flex-wrap gap-2 mt-5">

                {PROJECTS[0].tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs text-neutral-300 border border-white/10 bg-white/5 rounded-full px-3 py-1"
                  >
                    {tag}
                  </span>
                ))}

              </div>

              <a
                href={PROJECTS[0].liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 w-fit border border-white px-4 py-2 rounded-full text-white mt-6 hover:bg-orange-500 hover:border-orange-500 transition"
              >
                View Project
                <ExternalLink size={16} />
              </a>

            </div>


            {/* Image */}
            <div className="rounded-3xl border border-white/10 bg-white/5 overflow-hidden flex items-center justify-center">

              {PROJECTS[0].image ? (
                <img
                  src={PROJECTS[0].image}
                  alt={PROJECTS[0].title}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="flex items-center justify-center w-full h-full bg-gradient-to-br from-orange-500/30 via-rose-600/20 to-neutral-900">

                  <h2 className="text-white text-2xl md:text-4xl font-bold text-center px-6">
                    AI Chat Application
                  </h2>

                </div>
              )}

            </div>

          </div>

        </div>


        {/* Project 2 */}
        <div className="panel w-screen h-screen flex items-center justify-center bg-transparent shrink-0">

          <div className="w-[80%] h-[70%] grid grid-cols-1 md:grid-cols-[40%_60%] gap-6">

            {/* Content */}
            <div className="p-5 flex flex-col justify-center">

              <span className="text-orange-400 text-xs font-bold uppercase tracking-widest mb-4">
                Project 02
              </span>

              <h1 className="text-white text-2xl md:text-4xl font-bold leading-snug mb-6">
                {PROJECTS[1].title}
              </h1>

              <p className="text-neutral-300 leading-7">
                {PROJECTS[1].description}
              </p>

              <div className="flex flex-wrap gap-2 mt-5">

                {PROJECTS[1].tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs text-neutral-300 border border-white/10 bg-white/5 rounded-full px-3 py-1"
                  >
                    {tag}
                  </span>
                ))}

              </div>

              <a
                href={PROJECTS[1].liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 w-fit border border-white px-4 py-2 rounded-full text-white mt-6 hover:bg-orange-500 hover:border-orange-500 transition"
              >
                View Project
                <ExternalLink size={16} />
              </a>

            </div>


            {/* Image */}
            <div className="rounded-3xl border border-white/10 bg-white/5 overflow-hidden flex items-center justify-center">

              {PROJECTS[1].image ? (
                <img
                  src={PROJECTS[1].image}
                  alt={PROJECTS[1].title}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="flex items-center justify-center w-full h-full bg-gradient-to-br from-rose-600/25 to-neutral-900">

                  <h2 className="text-white text-2xl md:text-4xl font-bold text-center px-6">
                    StackStep
                  </h2>

                </div>
              )}

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default function ProjectsSection() {
  return (
    <HorizontalScroll />
  );
}
