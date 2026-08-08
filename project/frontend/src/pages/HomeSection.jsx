import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Building2, Ruler, ShieldCheck, Wrench, ArrowRight } from 'lucide-react';
import { useTypewriter, Cursor } from 'react-simple-typewriter';

gsap.registerPlugin(ScrollTrigger);

export default function HomeSection({ onOpenContact }) {
  const sectionRef = useRef(null);
  const introRef = useRef(null);
  const cardsRef = useRef(null);
  const tagsRef = useRef(null);
  

  const [text] = useTypewriter({
    words: ['Commercial', 'Safe Delivery', 'Turnkey', 'Quality Build'],
    loop: {},
  });

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(introRef.current, {
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
        },
      });

      gsap.from(cardsRef.current?.children || [], {
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: cardsRef.current,
          start: 'top 80%',
        },
      });

      gsap.from(tagsRef.current?.children || [], {
        y: 18,
        opacity: 0,
        scale: 0.96,
        duration: 0.6,
        stagger: 0.08,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: tagsRef.current,
          start: 'top 85%',
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="home" className="relative overflow-hidden bg-white px-6 py-28 text-black md:px-12 md:py-32 lg:px-20">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute left-[-10%] top-[-8%] h-72 w-72 rounded-full bg-orange-500/10 blur-3xl" />
        <div className="absolute right-[-8%] top-[12%] h-80 w-80 rounded-full bg-rose-500/10 blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl space-y-16">
        <div ref={introRef} className="grid items-end gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16">
          <div className="space-y-7">
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-orange-600">
              Apex Builders Co.
            </p>

            <h1 className="max-w-4xl text-5xl font-extrabold leading-[0.95] text-black md:text-7xl">
              Building
              <br />
              <span className="inline-block text-orange-600">
                {text}
                <Cursor cursorColor="#ea580c" />
              </span>
            </h1>

            <p className="max-w-2xl text-lg leading-8 text-neutral-700">
              We are a trusted construction partner delivering commercial developments, renovations,
              and infrastructure projects with precision, safety, and long-term value.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <button
                onClick={() => onOpenContact?.()}
                className="inline-flex items-center gap-3 rounded-full bg-black px-6 py-3 font-semibold text-white transition hover:bg-neutral-800"
              >
                Start Your Project
                <ArrowRight size={18} />
              </button>

              <a
                href="#about"
                className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-5 py-3 font-semibold text-neutral-800 transition hover:border-black/20 hover:bg-neutral-50"
              >
                View About
              </a>
            </div>
          </div>

          <div className="glass-panel rounded-4xl border border-black/10 bg-white p-8 shadow-xl md:p-10">
            <div className="space-y-5">
              <span className="text-sm font-semibold uppercase tracking-[0.24em] text-orange-600">
                Why Clients Choose Us
              </span>

              <h2 className="text-3xl font-bold leading-tight text-black md:text-4xl">
                Built on Experience,
                <br />
                Delivered with Integrity
              </h2>

              <p className="text-base leading-8 text-neutral-700">
                Our team combines skilled trades, proactive planning, and disciplined execution to
                deliver projects that are on time, on budget, and built to last.
              </p>
            </div>
          </div>
        </div> 
      </div>
    </section>
  );
}