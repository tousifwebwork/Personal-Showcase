import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Briefcase, Building2, ArrowUpRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const EXPERIENCE = [
  {
    role: 'Director of Operations',
    company: 'Apex Builders Co.',
    period: '2020 — Present',
    current: true,
    points: [
      'Oversee multi-site commercial construction programs ranging from $5M to $25M in value.',
      'Coordinate field teams, subcontractors, and municipal inspections to keep projects moving safely and efficiently.',
    ],
    tags: ['Leadership', 'Commercial Builds', 'Site Coordination'],
  },
  {
    role: 'Senior Project Manager',
    company: 'Northbridge Construction',
    period: '2014 — 2020',
    current: false,
    points: [
      'Delivered retail, healthcare, and civic renovation projects with strong cost control and schedule discipline.',
      'Introduced tighter procurement planning that reduced delays and improved client communication.',
    ],
    tags: ['Project Delivery', 'Budget Control', 'Client Relations'],
  },
  {
    role: 'Field Supervisor',
    company: 'Harbor Civil Group',
    period: '2008 — 2014',
    current: false,
    points: [
      'Managed daily site operations, crew supervision, and quality checks for infrastructure and structural work.',
      'Built a reputation for maintaining safe, organized job sites under demanding timelines.',
    ],
    tags: ['Field Operations', 'Safety', 'Quality Assurance'],
  },
];

export default function ExperienceSection() {
  const sectionRef = useRef(null);
  const cardsRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(cardsRef.current?.children || [], {
        y: 34,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: cardsRef.current,
          start: 'top 85%',
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="experience" className="bg-white px-6 py-24 text-black md:px-12 lg:px-20">
      <div className="mx-auto max-w-7xl space-y-10">
        <div className="glass-panel rounded-3xl border border-black/10 bg-white p-8 shadow-xl md:p-14">
          <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="space-y-3">
              <span className="text-xs font-black uppercase tracking-widest text-orange-600">
                Our Experience
              </span>
              <h2 className="max-w-3xl text-4xl font-extrabold leading-tight tracking-tight text-black md:text-6xl">
                Proven Results Across Complex Builds
              </h2>
            </div>

            <div className="rounded-full border border-black/10 bg-neutral-50 px-5 py-3 text-sm font-semibold text-neutral-700">
              15+ years of delivery discipline
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {[
              { label: 'Commercial Programs', value: '$25M' },
              { label: 'Active Coordination', value: 'Multi-site' },
              { label: 'Safety Commitment', value: 'Zero compromise' },
            ].map((item) => (
              <div key={item.label} className="rounded-2xl border border-black/10 bg-neutral-50 p-6">
                <p className="text-xs font-bold uppercase tracking-[0.24em] text-neutral-500">
                  {item.label}
                </p>
                <p className="mt-3 text-2xl font-extrabold text-black">{item.value}</p>
              </div>
            ))}
          </div>

          <div ref={cardsRef} className="mt-10 space-y-6">
            {EXPERIENCE.map((item, index) => (
              <div
                key={item.role}
                className="relative overflow-hidden rounded-3xl border border-black/10 bg-white p-6 shadow-sm md:p-8"
              >
                <div className="grid gap-6 lg:grid-cols-[1.3fr_0.7fr] lg:items-start">
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-orange-500/10 px-3 py-1 text-[11px] font-black uppercase tracking-widest text-orange-600">
                          <Briefcase className="h-3.5 w-3.5" />
                          {item.period}
                        </div>
                        <h3 className="text-2xl font-bold text-black">{item.role}</h3>
                        <p className="mt-1 flex items-center gap-1.5 text-sm font-semibold text-neutral-600">
                          <Building2 className="h-3.5 w-3.5" />
                          {item.company}
                        </p>
                      </div>

                      {item.current && (
                        <span className="inline-flex items-center gap-2 rounded-full border border-orange-500/20 bg-orange-500/10 px-3 py-1 text-xs font-bold uppercase tracking-widest text-orange-700">
                          Current Role
                          <span className="h-2 w-2 rounded-full bg-orange-500" />
                        </span>
                      )}
                    </div>

                    <ul className="space-y-3">
                      {item.points.map((point) => (
                        <li key={point} className="flex gap-3 text-sm leading-7 text-neutral-700">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-orange-500" />
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-2xl border border-black/10 bg-neutral-50 p-5">
                    <div className="mb-4 flex items-center justify-between">
                      <p className="text-xs font-bold uppercase tracking-[0.24em] text-neutral-500">
                        Focus Areas
                      </p>
                      <ArrowUpRight className="h-4 w-4 text-neutral-500" />
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-black/10 bg-white px-3 py-1 text-[11px] font-semibold text-neutral-700"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {index < EXPERIENCE.length - 1 && <div className="mt-6 h-px w-full bg-black/10" />}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
