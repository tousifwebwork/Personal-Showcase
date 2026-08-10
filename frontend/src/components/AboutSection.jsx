
import React from "react";
import {
  Code2,
  Cloud,
  Server,
  GitBranch,
  Target,
  ArrowRight,
} from "lucide-react";

export default function AboutSection({ onOpenContact }) {

  const skills = [
    {
      category: "MERN Development",
      items: [
        "MongoDB",
        "Express.js",
        "React.js",
        "Node.js",
      ],
    },
    {
      category: "Backend Development",
      items: [
        "REST APIs",
        "Authentication",
        "Database Design",
        "API Integration",
      ],
    },
    {
      category: "Cloud & DevOps",
      items: [
        "AWS",
        "Docker",
        "CI/CD",
        "Cloud Deployment",
      ],
    },
    {
      category: "Development Practices",
      items: [
        "Git & GitHub",
        "Responsive Design",
        "Clean Code",
        "Problem Solving",
      ],
    },
  ];

  const stats = [
    {
      label: "Years Learning & Building",
      value: "2+",
    },
    {
      label: "Projects Built",
      value: "15+",
    },
    {
      label: "Core Technologies",
      value: "10+",
    },
    {
      label: "Full Stack Focus",
      value: "100%",
    },
  ];

  return (
    <section id="about" className=" max-w-7xl mx-auto  p-7 md:p-10">

      {/* About Intro */}
      <div className="space-y-8">

        <div>
          <p className="text-orange-400 text-sm font-semibold uppercase tracking-[0.25em] mb-4">
            About Me
          </p>

          <h2 className="text-4xl md:text-6xl font-black text-white tracking-tight">
            Building Modern
            <br />
            <span className="bg-gradient-to-r from-orange-400 to-rose-500 bg-clip-text text-transparent">
              Digital Experiences
            </span>
          </h2>
        </div>

        <p className="text-lg md:text-xl leading-8 text-neutral-400 max-w-3xl">
          I am a Full Stack Developer focused on building modern web
          applications using the MERN stack and cloud technologies. I enjoy
          turning ideas into scalable, responsive, and production-ready
          applications.
        </p>

        <p className="text-neutral-400 leading-8 max-w-3xl">
          My development journey focuses on React, Node.js, Express,
          MongoDB, cloud deployment, Docker, Git, and DevOps practices.
          I continuously learn new technologies and improve my ability
          to build reliable applications from frontend to deployment.
        </p>

        <button
          onClick={onOpenContact}
          className="inline-flex items-center gap-3 rounded-xl bg-orange-500 px-6 py-3 font-semibold text-white transition hover:bg-orange-600"
        >
          Let's Work Together
          <ArrowRight size={18} />
        </button>


        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-8 border-t border-white/10">

          {stats.map((stat) => (
            <div
              key={stat.label}
              className="hover-target p-6 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-white/15 text-center space-y-1 transition-all"
            >

              <div className="text-4xl md:text-5xl font-black bg-gradient-to-r from-orange-400 to-rose-500 bg-clip-text text-transparent">
                {stat.value}
              </div>

              <div className="text-xs font-semibold text-neutral-400 uppercase tracking-wider">
                {stat.label}
              </div>

            </div>
          ))}

        </div>


        {/* Core Skills */}
        <div className="space-y-6 pt-6">

          <h3 className="text-2xl font-bold text-white tracking-tight flex items-center gap-3">

            <Target className="w-6 h-6 text-orange-500" />

            <span>Core Skills</span>

          </h3>


          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

            {skills.map((group) => (

              <div
                key={group.category}
                className="p-6 rounded-2xl bg-neutral-900/40 border border-white/5 space-y-4 hover:border-orange-500/30 transition-colors"
              >

                <h4 className="text-sm font-bold text-orange-400 uppercase tracking-wider border-b border-white/10 pb-2">
                  {group.category}
                </h4>


                <ul className="space-y-2">

                  {group.items.map((item) => (

                    <li
                      key={item}
                      className="hover-target text-xs font-medium text-neutral-300 flex items-center gap-2 hover:text-white"
                    >

                      <span className="w-1.5 h-1.5 rounded-full bg-orange-500" />

                      {item}

                    </li>

                  ))}

                </ul>

              </div>

            ))}

          </div>

        </div>

      </div>

    </section>
  );
}
