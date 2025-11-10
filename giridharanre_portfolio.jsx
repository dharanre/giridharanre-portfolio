import React, { useState, useEffect } from "react";
import { motion, useMotionValue, useTransform } from "framer-motion";
import { Download, Linkedin, Mail, Sun, Moon } from "lucide-react";

/*
  Option 4 — Creative Interactive Portfolio
  Style: neon gradients, parallax hero, glow cards, animated skill bars, smooth scroll reveals.
  Tech: TailwindCSS + Framer Motion
  Assets (place in /public):
    - /giri-ieee-wie1.jpg (avatar)
    - /Screenshot 2025-11-11 011312.png (leadership/team)
    - /Profile (8).pdf (resume)
*/

export default function PortfolioInteractive() {
  const NAME = "Giridharan R E";
  const ROLE = "UI/UX Designer · Business Analyst";
  const EMAIL = "giridharanre04@gmail.com";
  const LINKEDIN = "https://www.linkedin.com/in/regiridharan";
  const RESUME = "/Profile (8).pdf";
  const AVATAR = "/giri-ieee-wie1.jpg";
  const TEAM = "/Screenshot 2025-11-11 011312.png";

  const [theme, setTheme] = useState("dark");
  const toggleTheme = () => setTheme((t) => (t === "light" ? "dark" : "light"));

  // Mouse parallax for hero foreground layer
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotX = useTransform(my, [-50, 50], [8, -8]);
  const rotY = useTransform(mx, [-50, 50], [-8, 8]);

  const handleMouseMove = (e) => {
    const { innerWidth, innerHeight } = window;
    const x = (e.clientX - innerWidth / 2) / (innerWidth / 2);
    const y = (e.clientY - innerHeight / 2) / (innerHeight / 2);
    mx.set(x * 50);
    my.set(y * 50);
  };

  const summary = `I blend product design with business insight — research to prototypes to metrics. I turn user problems into crisp interfaces and measurable outcomes.`;

  const skills = [
    { name: "UX Research", pct: 88 },
    { name: "Interaction Design", pct: 92 },
    { name: "Figma / Prototyping", pct: 90 },
    { name: "Business Analysis", pct: 82 },
    { name: "Data Analytics", pct: 76 },
    { name: "Python / ML (Basics)", pct: 60 }
  ];

  const experience = [
    { org: "IEEE Women in Engineering", role: "Vice Chairperson", period: "Sep 2025 – Present", bullets: ["Chapter strategy & engagement", "National-level hackathon & mentorship"], image: TEAM },
    { org: "Mavericks BlackboxAI", role: "State AI Head – Tamil Nadu", period: "Mar 2025 – Present", bullets: ["Coordinated AI programs across colleges", "Campus Head (Feb–Mar 2025)"] },
    { org: "Vertex Innovate", role: "Co‑Founder", period: "Feb 2025 – Present", bullets: ["EdTech platform; college collaboration", "Academia ↔ Industry bridge"] },
    { org: "180 Degrees Consulting — VIT", role: "Technical Consultant", period: "Mar 2024 – Present", bullets: ["Product & tech advisory to meet business goals"] },
    { org: "Makefin Robotics", role: "Business Strategy Executive (Intern)", period: "Jun – Jul 2024", bullets: ["Pricing models; lead qualification", "Negotiated pilots; funnel dashboard"] },
    { org: "Unstop", role: "Student Director", period: "Oct 2024 – Present", bullets: ["Student partnerships & campus programs"] },
    { org: "MoE Innovation Cell — VIT", role: "Innovation Ambassador", period: "Feb 2025 – Present", bullets: ["Campus innovation initiatives"] },
    { org: "VIT Chennai — MIA Dept.", role: "Program Representative", period: "Jan – Sep 2024", bullets: ["Student–faculty bridge; feedback loops"] }
  ];

  const section = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <div onMouseMove={handleMouseMove} className={`${theme === "dark" ? "bg-slate-950 text-slate-100" : "bg-white text-slate-900"} min-h-screen overflow-x-hidden`}> 
      {/* Glow background */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute -top-24 -left-24 w-[40rem] h-[40rem] rounded-full blur-3xl opacity-30 bg-gradient-to-br from-indigo-600 via-fuchsia-500 to-cyan-400" />
        <div className="absolute top-1/2 -right-24 w-[36rem] h-[36rem] rounded-full blur-3xl opacity-20 bg-gradient-to-tr from-emerald-500 via-sky-400 to-purple-600" />
      </div>

      {/* Nav */}
      <header className="max-w-6xl mx-auto px-6 py-5 flex items-center justify-between sticky top-0 z-40 backdrop-blur supports-[backdrop-filter]:bg-white/5">
        <a href="#hero" className="text-sm font-semibold tracking-wide">{NAME}</a>
        <nav className="flex items-center gap-2 text-sm">
          <a href="#about" className="px-3 py-2 rounded-full hover:bg-white/10">About</a>
          <a href="#skills" className="px-3 py-2 rounded-full hover:bg-white/10">Skills</a>
          <a href="#experience" className="px-3 py-2 rounded-full hover:bg-white/10">Experience</a>
          <a href="#contact" className="px-3 py-2 rounded-full hover:bg-white/10">Contact</a>
          <a href={LINKEDIN} target="_blank" rel="noreferrer" className="px-3 py-2 rounded-full border border-white/20 hover:border-white/40 inline-flex items-center gap-2"><Linkedin size={14}/>LinkedIn</a>
          <a href={RESUME} download className="px-3 py-2 rounded-full border border-white/20 hover:border-white/40 inline-flex items-center gap-2"><Download size={14}/>Resume</a>
          <button onClick={toggleTheme} className="p-2 rounded-full border border-white/20" aria-label="Toggle theme">{theme === "light" ? <Moon size={14}/> : <Sun size={14}/>}</button>
        </nav>
      </header>

      <main className="max-w-6xl mx-auto px-6">
        {/* HERO with parallax card */}
        <section id="hero" className="py-16">
          <div className="grid md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-7">
              <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="text-4xl md:text-6xl font-black leading-[1.05]">
                Hey everyone — I'm Giridharan, a UI/UX Designer & Business Analyst
              </motion.h1>
              <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0, transition: { delay: 0.1 } }} className="mt-5 text-lg text-slate-300/90 max-w-2xl">
                {summary}
              </motion.p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={`mailto:${EMAIL}`} className="px-5 py-3 rounded-2xl bg-white text-slate-900 font-semibold shadow-[0_0_30px_rgba(255,255,255,0.15)] hover:brightness-95 inline-flex items-center gap-2"><Mail size={16}/>Contact</a>
                <a href="#skills" className="px-5 py-3 rounded-2xl border border-white/30 backdrop-blur hover:border-white/60">View skills</a>
              </div>
            </div>

            <div className="md:col-span-5">
              <motion.div style={{ rotateX: rotX, rotateY: rotY }} className="relative w-full max-w-sm mx-auto">
                <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-tr from-indigo-500 via-fuchsia-500 to-cyan-400 opacity-40 blur-2xl" />
                <div className="relative rounded-[2rem] overflow-hidden border border-white/20 bg-white/5 backdrop-blur-xl shadow-2xl">
                  <img src={AVATAR} alt={NAME} className="w-full h-[420px] object-cover" />
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <motion.section id="about" variants={section} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} className="py-10">
          <h2 className="text-2xl font-bold">About</h2>
          <p className="mt-3 text-slate-300/90 max-w-3xl">Integrated M.Tech (CSE + Business Analytics). Vice Chair at IEEE WIE, Co‑founder at Vertex Innovate, State AI Head (TN) at Mavericks BlackboxAI, and Business Strategy Intern at Makefin Robotics. I design with intent and validate with data.</p>
        </motion.section>

        {/* SKILLS — animated bars */}
        <motion.section id="skills" variants={section} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} className="py-10">
          <h2 className="text-2xl font-bold">Skills</h2>
          <div className="mt-6 grid md:grid-cols-2 gap-5">
            {skills.map((s, i) => (
              <div key={s.name} className="p-4 rounded-2xl border border-white/10 bg-white/5 backdrop-blur">
                <div className="flex items-center justify-between">
                  <div className="font-semibold">{s.name}</div>
                  <div className="text-sm text-slate-300/70">{s.pct}%</div>
                </div>
                <div className="h-2 mt-3 rounded-full bg-white/10 overflow-hidden">
                  <motion.div initial={{ width: 0 }} whileInView={{ width: `${s.pct}%` }} viewport={{ once: true }} transition={{ duration: 0.9, delay: i * 0.06 }} className="h-full rounded-full bg-gradient-to-r from-indigo-400 via-fuchsia-400 to-cyan-400" />
                </div>
              </div>
            ))}
          </div>
        </motion.section>

        {/* EXPERIENCE — glow cards */}
        <motion.section id="experience" variants={section} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} className="py-10">
          <h2 className="text-2xl font-bold">Experience</h2>
          <div className="mt-6 grid md:grid-cols-2 gap-6">
            {experience.map((e, idx) => (
              <motion.article key={`${e.org}-${idx}`} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: idx * 0.04 }} className="p-5 rounded-2xl border border-white/10 bg-white/5 backdrop-blur shadow-[0_0_30px_rgba(99,102,241,0.15)]">
                <div className="flex items-start gap-4">
                  {e.image ? (
                    <div className="w-16 h-16 rounded-xl overflow-hidden border border-white/20 flex-shrink-0">
                      <img src={e.image} alt={e.org} className="w-full h-full object-cover" />
                    </div>
                  ) : null}
                  <div>
                    <div className="font-semibold">{e.role} — <span className="text-slate-300/80">{e.org}</span></div>
                    <div className="text-xs text-slate-400 mt-1">{e.period}</div>
                    <ul className="mt-2 text-sm text-slate-200/90 space-y-1 list-disc list-inside">
                      {e.bullets.map((b, i) => <li key={i}>{b}</li>)}
                    </ul>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </motion.section>

        {/* CONTACT */}
        <motion.section id="contact" variants={section} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} className="py-14">
          <div className="rounded-3xl p-8 border border-white/10 bg-gradient-to-br from-indigo-600/20 via-fuchsia-500/10 to-cyan-500/20 backdrop-blur">
            <h2 className="text-2xl font-bold">Let’s collaborate</h2>
            <p className="mt-2 text-slate-300/90 max-w-2xl">Open to internships, part‑time design and analyst roles, and collabs that need both craft and numbers.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={`mailto:${EMAIL}`} className="px-5 py-3 rounded-2xl bg-white text-slate-900 font-semibold inline-flex items-center gap-2 shadow-[0_8px_30px_rgba(255,255,255,0.15)]"><Mail size={16}/>Email</a>
              <a href={LINKEDIN} target="_blank" rel="noreferrer" className="px-5 py-3 rounded-2xl border border-white/30">LinkedIn</a>
              <a href={RESUME} download className="px-5 py-3 rounded-2xl border border-white/30"><Download size={16}/>Resume</a>
            </div>
          </div>
        </motion.section>

        <footer className="py-10 text-center text-sm text-slate-400">© {new Date().getFullYear()} {NAME} — Crafted with motion.</footer>
      </main>
    </div>
  );
}
