import React from "react";
import {
  Building2,
  Ruler,
  ShieldCheck,
  Wrench,
  ArrowRight,
} from "lucide-react";
import { useTypewriter, Cursor } from "react-simple-typewriter";

export default function HomeSection({ onOpenContact }) {
  const skills = [
  {
    num: "#01",
    title: "MERN Development",
    icon: 'Code2',
    desc: "Building scalable and responsive web applications using MongoDB, Express, React, and Node.js.",
  },
  {
    num: "#02",
    title: "Cloud & Deployment",
    icon: 'Cloud',
    desc: "Deploying and managing applications with cloud platforms, Docker, CI/CD, and production workflows.",
  },
  {
    num: "#03",
    title: "Backend & APIs",
    icon: 'Server',
    desc: "Designing secure REST APIs, authentication systems, databases, and reliable backend services.",
  },
  {
    num: "#04",
    title: "DevOps & Automation",
    icon: 'Workflow',
    desc: "Automating builds and deployments with Git, GitHub, Docker, CI/CD pipelines, and cloud infrastructure.",
  },
];


  const technologies = [
  "MongoDB",
  "Express.js",
  "React.js",
  "Node.js",
  "Docker",
  "AWS",
];

const [text] = useTypewriter({
  words: [
    "MERN Developer",
    "Cloud Developer",
    "Full Stack Developer",
    "DevOps Enthusiast",
  ],
  loop: {},
});

  return (
    <section id="home"  className="space-y-16  p-7 md:p-10"  >
    <div className="max-w-7xl grid lg:grid-cols-[60%_40%] gap-10 items-center mt-17"> <div className="space-y-6"> <p className="uppercase tracking-[0.25em] text-orange-400 text-sm font-semibold"> tousifwebwor@gmail.com </p> <h1 className="text-5xl md:text-7xl font-extrabold leading-tight text-white"> Who am I? <br /> <span className="inline-block text-orange-500"> {text} <Cursor cursorColor="#f97316" /> </span> </h1> <p className="text-neutral-400 text-lg leading-8 max-w-xl"> I build modern, scalable web applications using the MERN stack and cloud technologies, focusing on clean architecture, reliable APIs, responsive interfaces, and production-ready deployments. </p> <button onClick={onOpenContact} className="inline-flex items-center gap-3 rounded-xl bg-orange-500 px-6 py-3 font-semibold text-white transition hover:bg-orange-600" > Let's Work Together <ArrowRight size={18} /> </button> </div> <div className="mb-40 p-10 glass-panel rounded-3xl border border-white/25"> <div className="space-y-5"> <span className="text-orange-400 font-semibold uppercase tracking-wider"> What I Bring </span> <h2 className="text-3xl font-bold text-white"> Code with Purpose, <br /> Built for the Cloud </h2> <p className="leading-8 text-neutral-400"> I combine full-stack development with cloud and DevOps practices to build applications that are fast, maintainable, secure, and ready for real-world deployment. </p> </div> </div> </div> {/* Skills */} <div className="glass-panel rounded-3xl p-10"> <div className="mb-10"> <h2 className="text-4xl font-bold text-white"> What I Do </h2> <p className="text-neutral-400 mt-3"> Building modern full-stack applications and deploying reliable cloud-based solutions. </p> </div> <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6"> {skills.map((item) => { const Icon = item.icon; return ( <div key={item.num} className="rounded-2xl border border-white/10 bg-white/5 p-6 hover:border-orange-500 hover:-translate-y-2 transition duration-300" > <div className="flex justify-between items-center mb-6"> <span className="text-orange-400 font-bold"> {item.num} </span> <Icon className="text-orange-400" size={22} /> </div> <h3 className="text-xl font-semibold text-white mb-3"> {item.title} </h3> <p className="text-neutral-400 text-sm leading-7"> {item.desc} </p> </div> ); })} </div> </div> {/* Tech Stack */} <div className="glass-panel rounded-2xl px-8 py-8"> <div className="flex flex-wrap gap-5 items-center justify-center"> {technologies.map((tech) => ( <div key={tech} className="px-6 py-3 rounded-full border border-white/10 bg-white/5 hover:bg-orange-500 hover:border-orange-500 transition text-white font-medium" > {tech} </div> ))} </div> </div>

    </section>
  );
}