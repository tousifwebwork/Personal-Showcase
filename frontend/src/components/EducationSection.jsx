
import React, { useEffect, useRef, useState } from "react";
import {
  GraduationCap,
  Code2,
  Award,
} from "lucide-react";

const EDUCATION = [
  {
    icon: GraduationCap,
    degree: "B.E. in Information Technology",
    school:
      "Shree Rayeshwar Institute of Engineering & Information Technology, Shiroda, Goa",
    period: "2023 – Present",
    description:
      "Currently pursuing a Bachelor of Engineering in Information Technology with a focus on full-stack development, backend systems, databases, and modern web technologies.",
    tags: [
      "Information Technology",
      "MERN Stack",
      "Backend Development",
    ],
  },
  {
    icon: Code2,
    degree: "Higher Secondary in Science",
    school: "M.E.F's Fatima High School",
    period: "2022",
    description:
      "Completed Higher Secondary Education with a focus on Science stream, building foundational knowledge in physics, chemistry, and mathematics.",
    tags: [
      "Science",
      "Physics",
      "Chemistry",
    ],  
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

function EducationItem({ item, index }) {
  const [ref, visible] = useReveal();
  const Icon = item.icon;

  return (
    <div 
      ref={ref}
      className={` relative pl-16 md:pl-20 pb-10 last:pb-0 transition-all duration-700 ${
        visible
          ? "opacity-100 translate-x-0"
          : "opacity-0 -translate-x-6"
      } p-7 md:p-10 `}
      style={{
        transitionDelay: `${index * 120}ms`,
      }}
    >

      {/* Icon */}
      <div className="hover-target absolute left-0 top-0 w-12 h-12 md:w-16 md:h-16 rounded-2xl bg-gradient-to-br from-orange-500 to-rose-600 flex items-center justify-center shadow-lg shadow-orange-500/20">
        <Icon className="w-5 h-5 md:w-7 md:h-7 text-white" />
      </div>

      {/* Content */}
      <div className="hover-target p-6 rounded-2xl bg-neutral-900/40 border border-white/5 hover:border-orange-500/30 space-y-3 transition-colors">

        <div className="flex flex-wrap items-center justify-between gap-2">

          <h4 className="text-xl font-bold text-white">
            {item.degree}
          </h4>

          <span className="text-xs font-black uppercase tracking-widest text-orange-400 bg-orange-500/10 border border-orange-500/20 rounded-full px-3 py-1">
            {item.period}
          </span>

        </div>

        <p className="text-sm font-semibold text-neutral-400">
          {item.school}
        </p>

        <p className="text-sm text-neutral-300 leading-relaxed">
          {item.description}
        </p>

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

export default function EducationSection() {
  return (
    <section id="education" className="max-w-7xl mx-auto px-6 py-20">

      <div className="space-y-10">

        {/* Section Heading */}
        <div>
          <p className="text-orange-400 text-sm font-semibold uppercase tracking-[0.25em] mb-3">
            Education & Experience
          </p>

          <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight">
            My Learning Journey
          </h2>

          <p className="text-neutral-400 mt-3 max-w-2xl">
            Education, internships, and professional learning that have
            shaped my journey as a full-stack and backend developer.
          </p>
        </div>

        {/* Timeline */}
        <div>
          {EDUCATION.map((item, i) => (
            <EducationItem
              key={item.degree}
              item={item}
              index={i}
            />
          ))}
        </div>

      </div>

    </section>
  );
}
