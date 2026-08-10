
import React, { useEffect, useRef, useState } from "react";
import { Briefcase, Building2 } from "lucide-react";

const EXPERIENCE = [
  {
    role: "Junior Frontend Developer Intern",
    company: "YuvaIntern — in association with NSDC",
    period: "June — July 2026",
    current: false,
    points: [
      "Developed responsive web interfaces using HTML, CSS, JavaScript, and React.js, focusing on clean UI and user experience.",
      "Built reusable UI components, fixed frontend issues, and improved website performance and user experience.",
    ],
    tags: ["React.js", "JavaScript", "Responsive UI"],
  },
  {
    role: "Cyber Security Job Simulation ",
    company: "Deloitte Australia",
    period: "July 2026",
    current: false,
    points: [
      "Completed a job simulation involving reading web activities logs.",
      "Supported a client in a cyber-security breach",
      "Answered questions to identify suspicious user activity",
    ],
    tags: ["Logs Reading", "Cloud Computing", "Scripting"],
  },
];

function useReveal() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;

    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);

    return () => observer.disconnect();
  }, []);

  return [ref, visible];
}

function ExperienceItem({ item, index }) {
  const [ref, visible] = useReveal();

  return (
    <div  id="experience"
      ref={ref}
      className={`relative pl-16 md:pl-20 pb-10 last:pb-0 transition-all duration-700 ${
        visible
          ? "opacity-100 translate-x-0"
          : "opacity-0 -translate-x-6"
      } p-7 md:p-10`}
      style={{
        transitionDelay: `${index * 120}ms`,
      }}
    >

      {/* Icon */}
      <div className="hover-target absolute left-0 top-0 w-12 h-12 md:w-16 md:h-16 rounded-2xl bg-neutral-900/60 border border-white/10 flex items-center justify-center">
        <Briefcase className="w-5 h-5 md:w-6 md:h-6 text-orange-400" />
      </div>

      {/* Experience Card */}
      <div className="hover-target p-6 rounded-2xl bg-neutral-900/40 border border-white/5 hover:border-orange-500/30 space-y-4 transition-colors">

        <div className="flex flex-wrap items-start justify-between gap-3">

          <div>

            <h4 className="text-xl font-bold text-white">
              {item.role}
            </h4>

            <p className="text-sm font-semibold text-neutral-400 flex items-center gap-1.5 mt-1">
              <Building2 className="w-3.5 h-3.5" />
              {item.company}
            </p>

          </div>

          <span className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-widest rounded-full px-3 py-1 border text-neutral-400 bg-white/[0.03] border-white/10">
            {item.period}
          </span>

        </div>


        {/* Responsibilities */}
        <ul className="space-y-2">

          {item.points.map((point, i) => (
            <li
              key={i}
              className="text-sm text-neutral-300 leading-relaxed flex gap-2"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-orange-500 mt-1.5 shrink-0" />
              {point}
            </li>
          ))}

        </ul>


        {/* Technologies */}
        <div className="flex flex-wrap gap-2 pt-1">

          {item.tags.map((tag) => (
            <span
              key={tag}
              className="text-[11px] font-semibold text-neutral-300 bg-white/[0.03] border border-white/10 rounded-full px-3 py-1"
            >
              {tag}
            </span>
          ))}

        </div>

      </div>
    </div>
  );
}

export default function ExperienceSection() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-20" id="experience">

      <div className="space-y-10">

        {/* Section Heading */}
        <div>

          <p className="text-orange-400 text-sm font-semibold uppercase tracking-[0.25em] mb-3">
            Internship Experience
          </p>

          <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight">
            Professional Experience
          </h2>

          <p className="text-neutral-400 mt-3 max-w-2xl">
            Hands-on experience building responsive interfaces,
            reusable components, and improving frontend user experiences.
          </p>

        </div>


        {/* Experience */}
        <div>

          {EXPERIENCE.map((item, i) => (
            <ExperienceItem
              key={item.role}
              item={item}
              index={i}
            />
          ))}

        </div>

      </div>

    </section>
  );
}