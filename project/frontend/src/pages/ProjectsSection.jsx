import React, { useEffect, useRef, useState } from 'react';
import { ExternalLink, ArrowUpRight } from 'lucide-react';
import { useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const PROJECTS = [
  {
    title: 'Riverfront Office Complex',
    description: 'A 12-story mixed-use development completed with phased delivery and strict schedule control.',
    tags: ['Commercial', 'Steel Frame', 'Phased Delivery'],
    featured: true,
    gradient: 'from-orange-500/30 via-rose-600/20 to-neutral-900',
  },
  {
    title: 'Harbor Logistics Hub',
    description: 'A large-scale warehouse and distribution center designed for rapid operational readiness.',
    tags: ['Industrial', 'Warehousing', 'Fast-Track'],
    featured: false,
    gradient: 'from-rose-600/25 to-neutral-900',
  },
  {
    title: 'Westfield Retail Renovation',
    description: 'Full interior modernization and tenant fit-out completed with minimal business disruption.',
    tags: ['Retail', 'Renovation', 'Fit-Out'],
    featured: false,
    gradient: 'from-orange-400/25 to-neutral-900',
  },
  {
    title: 'Airport Terminal Upgrade',
    description: 'Critical capacity improvements delivered through careful coordination and overnight work planning.',
    tags: ['Infrastructure', 'Public Sector', 'Complex Sequencing'],
    featured: false,
    gradient: 'from-orange-500/25 to-neutral-900',
  },
  {
    title: 'Metro Transit Station',
    description: 'A civic infrastructure project focused on durability, accessibility, and public safety.',
    tags: ['Public Works', 'Civic', 'Safety'],
    featured: false,
    gradient: 'from-rose-500/25 to-neutral-900',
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
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return [ref, visible];
}

function ProjectCard({ project, index }) {
  const [ref, visible] = useReveal();

  return (
    <div
      ref={ref}
      className={`hover-target group relative rounded-2xl border border-white/5 hover:border-orange-500/30 overflow-hidden transition-all duration-500 ${
        project.featured ? 'md:col-span-2 md:row-span-2' : ''
      } ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
      style={{ transitionDelay: `${index * 90}ms` }}
    >
      <div className={`relative h-48 md:h-full min-h-[12rem] bg-gradient-to-br ${project.gradient} flex items-end p-6`}>
        <div className="absolute inset-0 bg-neutral-950/20 group-hover:bg-neutral-950/0 transition-colors duration-500" />

        {project.featured && (
          <span className="absolute top-5 left-6 text-[10px] font-black uppercase tracking-widest text-white bg-white/10 border border-white/20 backdrop-blur-sm rounded-full px-3 py-1">
            Featured Project
          </span>
        )}

        <div className="absolute top-5 right-6 flex gap-2 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
          <a
            href="#"
            className="w-9 h-9 rounded-full bg-neutral-950/60 border border-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-orange-500 transition-colors"
          >
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>

        <div className="relative z-10 space-y-2">
          <h4 className="text-xl md:text-2xl font-bold text-white flex items-center gap-2">
            {project.title}
            <ArrowUpRight className="w-4 h-4 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
          </h4>
          <p className="text-sm text-neutral-200 font-medium max-w-md">{project.description}</p>
          <div className="flex flex-wrap gap-2 pt-1">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="text-[11px] font-semibold text-white bg-white/10 border border-white/10 rounded-full px-3 py-1"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function HorizontalScroll() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const panels = gsap.utils.toArray('.panel');

      gsap.to(panels, {
        xPercent: -100 * (panels.length - 1),
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: () => '+=' + window.innerWidth * (panels.length - 1),
          pin: true,
          scrub: 1,
          snap: 1 / (panels.length - 1),
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative h-screen overflow-hidden bg-transparent">
      <div ref={trackRef} className="flex h-full w-[400vw]">
        <div className="panel w-screen h-screen flex items-center justify-center bg-transparent">
          <h1 className="text-6xl font-bold text-white">Riverfront Complex</h1>
        </div>

        <div className="panel w-screen h-screen flex items-center justify-center bg-transparent">
          <h1 className="text-6xl font-bold text-white">Harbor Logistics Hub</h1>
        </div>

        <div className="panel w-screen h-screen flex items-center justify-center bg-transparent">
          <h1 className="text-6xl font-bold text-white">Westfield Renovation</h1>
        </div>

        <div className="panel w-screen h-screen flex items-center justify-center bg-transparent">
          <h1 className="text-6xl font-bold text-white">Airport Upgrade</h1>
        </div>
      </div>
    </section>
  );
}

export default function ProjectsSection() {
  return (
    <section id="projects" className="space-y-10">
      <div className="glass-panel rounded-3xl p-8 md:p-14 shadow-2xl">
        <div className="flex flex-wrap items-end justify-between gap-6 mb-10">
          <div className="space-y-3">
            <span className="text-xs font-black uppercase tracking-widest text-orange-500">
              Selected Projects
            </span>
            <h2 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white leading-tight">
              Projects Built for Performance
            </h2>
          </div>
          <button className="hover-target inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/[0.03] border border-white/10 text-white font-bold text-xs tracking-wide hover:bg-white/[0.08] hover:border-white/20 transition-all">
            View Our Portfolio
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[12rem] md:auto-rows-[10rem]">
          {PROJECTS.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </div>

        <div>
          <HorizontalScroll />
        </div>
      </div>
    </section>
  );
}
