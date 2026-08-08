import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Target } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function AboutSection({ onOpenContact }) {
  const sectionRef = useRef(null);
  const statsRef = useRef(null);
  const strengthsRef = useRef(null);
  const galleryRef = useRef(null);

  const skills = [
    { category: 'General Contracting', items: ['Commercial buildings', 'Industrial facilities', 'Tenant improvements', 'Turnkey delivery'] },
    { category: 'Project Planning', items: ['Estimating', 'Scheduling', 'Subcontractor coordination', 'Budget oversight'] },
    { category: 'Safety & Compliance', items: ['OSHA standards', 'Risk mitigation', 'Daily inspections', 'Site protocols'] },
    { category: 'Client Partnerships', items: ['Design-build support', 'Transparent reporting', 'Quality control', 'Long-term maintenance'] },
  ];

  const stats = [
    { label: 'Years in Construction', value: '30+' },
    { label: 'Projects Delivered', value: '1,200+' },
    { label: 'On-Time Delivery', value: '98%' },
    { label: 'Client Rating', value: '4.9/5' },
  ];

  const galleryImages = [
    'https://picsum.photos/id/1011/900/700',
    'https://picsum.photos/id/1025/900/700',
    'https://picsum.photos/id/1031/900/700',
    'https://picsum.photos/id/1043/900/700',
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(statsRef.current?.children || [], {
        y: 32,
        opacity: 0,
        duration: 0.75,
        stagger: 0.12,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: statsRef.current,
          start: 'top 85%',
        },
      });

      gsap.from(strengthsRef.current?.children || [], {
        y: 36,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: strengthsRef.current,
          start: 'top 85%',
        },
      });

      gsap.from(galleryRef.current?.children || [], {
        y: 28,
        opacity: 0,
        scale: 0.96,
        duration: 0.75,
        stagger: 0.12,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: galleryRef.current,
          start: 'top 85%',
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="about" className="relative overflow-hidden bg-white px-6 py-24 text-black md:px-12 lg:px-20">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute right-0 top-0 h-64 w-64 rounded-full bg-orange-500/10 blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl space-y-10">
        <div className="glass-panel rounded-3xl border border-black/10 bg-white p-8 shadow-xl md:p-14">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="space-y-3 lg:col-span-7">
              <span className="text-xs font-black uppercase tracking-widest text-orange-600">
                About Apex Builders
              </span>
              <h2 className="text-4xl font-extrabold leading-tight tracking-tight text-black md:text-6xl">
                Building Stronger Spaces for Business and Community
              </h2>
            </div>

            <div className="space-y-6 lg:col-span-5">
              <p className="text-lg font-medium leading-relaxed text-neutral-700">
                We are a full-service construction company known for safe job sites, dependable project leadership, and high-quality craftsmanship from foundation to finish.
              </p>
              <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center">
                <span className="text-xs font-medium text-neutral-500">
                  Let’s discuss your next build.
                </span>
                <button
                  onClick={() => onOpenContact?.()}
                  className="hover-target inline-flex items-center gap-2 rounded-full bg-black px-5 py-2.5 text-xs font-bold tracking-wide text-white shadow-lg transition-all hover:-translate-y-0.5 hover:bg-neutral-800"
                >
                  <span>Book a consultation</span>
                  <span>→</span>
                </button>
              </div>
            </div>
          </div>

          <div ref={statsRef} className="grid grid-cols-2 gap-6 border-t border-black/10 pt-8 md:grid-cols-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="hover-target space-y-1 rounded-2xl border border-black/10 bg-neutral-50 p-6 text-center transition-all hover:border-orange-500/40 hover:bg-white"
              >
                <div className="bg-linear-to-r from-orange-500 to-rose-500 bg-clip-text text-4xl font-black text-transparent md:text-5xl">
                  {stat.value}
                </div>
                <div className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          <div className="space-y-6 pt-8">
            <h3 className="flex items-center gap-3 text-2xl font-bold tracking-tight text-black">
              <Target className="h-6 w-6 text-orange-600" />
              <span>Core Strengths</span>
            </h3>

            <div ref={strengthsRef} className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
              {skills.map((group) => (
                <div
                  key={group.category}
                  className="space-y-4 rounded-2xl border border-black/10 bg-white p-6 transition-colors hover:border-orange-500/30 hover:shadow-md"
                >
                  <h4 className="border-b border-black/10 pb-2 text-sm font-bold uppercase tracking-wider text-orange-600">
                    {group.category}
                  </h4>
                  <ul className="space-y-2">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="hover-target flex items-center gap-2 text-xs font-medium text-neutral-600 hover:text-black"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-6 pt-10">
            <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
              <div>
                <h3 className="text-2xl font-bold tracking-tight text-black md:text-3xl">
                  Project Gallery
                </h3>
                <p className="mt-2 max-w-2xl text-sm leading-7 text-neutral-600">
                  A visual snapshot of the places, structure, and finishes that shape our work.
                </p>
              </div>
              <span className="text-xs font-bold uppercase tracking-[0.24em] text-neutral-500">
                Selected visuals
              </span>
            </div>

            <div ref={galleryRef} className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
              {galleryImages.map((src, index) => (
                <figure
                  key={src}
                  className="group overflow-hidden rounded-3xl border border-black/10 bg-white shadow-md"
                >
                  <div className="relative aspect-4/3 overflow-hidden">
                    <img
                      src={src}
                      alt={`Construction gallery ${index + 1}`}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-black/18 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                  </div>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}