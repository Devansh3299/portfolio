/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { motion } from "motion/react";
import { 
  Mail, 
  Linkedin, 
  ExternalLink, 
  Code2, 
  Briefcase, 
  GraduationCap, 
  Award, 
  ChevronRight,
  Github,
  Database,
  Layers,
  Terminal
} from "lucide-react";
import { portfolioData } from "./constants";

const Section = ({ children, className = "", id }: { children: React.ReactNode; className?: string; id?: string }) => (
  <section id={id} className={`py-20 px-6 md:px-12 max-w-7xl mx-auto ${className}`}>
    {children}
  </section>
);

export default function App() {
  return (
    <div className="min-h-screen bg-black text-white selection:bg-white/20 overflow-x-hidden glow-mesh">
      {/* Background Atmosphere */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-white/5 blur-[150px] rounded-full animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-white/5 blur-[150px] rounded-full animate-pulse" style={{ animationDelay: '2s' }} />
      </div>

      {/* Navigation */}
      <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 bg-white/5 backdrop-blur-2xl border border-white/10 rounded-full px-8 py-4">
        <div className="flex gap-8 text-[10px] font-mono uppercase tracking-[0.3em] text-white/40">
          {["home", "experience", "skills", "education"].map((item) => (
            <motion.a 
              key={item}
              href={`#${item}`} 
              whileHover={{ color: "#fff", scale: 1.1 }}
              className="transition-all"
            >
              {item}
            </motion.a>
          ))}
        </div>
      </nav>

      {/* Main Content - Bento Grid */}
      <main className="relative z-10 pt-32 pb-20 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 auto-rows-min">
          
          {/* Hero Card */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:col-span-3 md:row-span-2 glass-card p-10 md:p-16 flex flex-col md:flex-row gap-12 items-center overflow-hidden relative group"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
            
            <div className="relative shrink-0">
              <div className="w-48 h-48 md:w-64 md:h-64 rounded-3xl overflow-hidden border border-white/10 shadow-2xl relative z-10">
                <img 
                  src={portfolioData.profileImage} 
                  alt={portfolioData.name}
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -inset-4 bg-white/5 blur-2xl rounded-full -z-10" />
            </div>

            <div className="relative z-10 text-center md:text-left">
              <p className="mono-label mb-4 text-white/60">Available for projects</p>
              <h1 className="text-5xl md:text-7xl font-serif font-light leading-tight mb-6 tracking-tighter">
                I'm <span className="italic font-extralight text-gradient">{portfolioData.name}</span>
              </h1>
              <p className="text-lg text-white/40 max-w-lg mb-8 font-light leading-relaxed">
                {portfolioData.summary}
              </p>
              <div className="flex flex-wrap gap-4 justify-center md:justify-start">
                <motion.a 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  href={`mailto:${portfolioData.email}`}
                  className="bg-white text-black px-8 py-3 rounded-full font-medium text-sm"
                >
                  Contact Me
                </motion.a>
                <div className="flex gap-4 items-center">
                  <a href={portfolioData.linkedin} target="_blank" className="p-3 glass-card rounded-full hover:text-white transition-colors">
                    <Linkedin size={18} />
                  </a>
                  <a href="#" className="p-3 glass-card rounded-full hover:text-white transition-colors">
                    <Github size={18} />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Experience Summary Card */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="md:col-span-1 md:row-span-1 glass-card p-8 flex flex-col justify-between group"
          >
            <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/40 group-hover:text-white transition-colors">
              <Briefcase size={20} />
            </div>
            <div>
              <h3 className="text-3xl font-serif font-light mb-2">2.1+</h3>
              <p className="text-[10px] font-mono uppercase tracking-widest text-white/30">Years of Experience</p>
            </div>
          </motion.div>

          {/* Social Links Card */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="md:col-span-1 md:row-span-1 glass-card p-8 flex flex-col justify-between group"
          >
            <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/40 group-hover:text-white transition-colors">
              <ExternalLink size={20} />
            </div>
            <div className="space-y-2">
              <p className="text-[10px] font-mono uppercase tracking-widest text-white/30">Connect</p>
              <div className="flex gap-4">
                <Linkedin size={16} className="opacity-40 hover:opacity-100 cursor-pointer transition-opacity" />
                <Github size={16} className="opacity-40 hover:opacity-100 cursor-pointer transition-opacity" />
                <Mail size={16} className="opacity-40 hover:opacity-100 cursor-pointer transition-opacity" />
              </div>
            </div>
          </motion.div>

          {/* Skills Bento Section */}
          <div className="md:col-span-4 grid grid-cols-2 md:grid-cols-4 gap-6 mt-6">
            {[
              { title: "Frontend", icon: Code2, items: ["Angular", "Ionic", "React"] },
              { title: "Backend", icon: Terminal, items: ["Node.js", "Express", "Spring Boot"] },
              { title: "Database", icon: Database, items: ["MongoDB", "MySQL", "PostgreSQL"] },
              { title: "Cloud", icon: Layers, items: ["AWS", "Azure", "Git"] },
            ].map((skill, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="glass-card p-8 group hover:bg-white/10 transition-all"
              >
                <skill.icon size={24} className="mb-6 text-white/20 group-hover:text-white transition-colors" />
                <h4 className="text-sm font-mono uppercase tracking-widest mb-4">{skill.title}</h4>
                <div className="flex flex-wrap gap-2">
                  {skill.items.map((item, i) => (
                    <span key={i} className="text-[9px] font-mono text-white/30">{item}</span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Featured Work Section */}
          <div className="md:col-span-4 mt-12">
            <h2 className="section-title mb-12">Featured Work</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                { title: "HRMS Portal", tech: "Angular 19 • Node.js", desc: "A comprehensive human resource management system with real-time tracking and payroll." },
                { title: "Storyboard Gen", tech: "Angular • Express", desc: "AI-powered storyboard and shot list generator for creative studios and filmmakers." }
              ].map((project, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  className="glass-card p-10 group relative overflow-hidden"
                >
                  <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-100 transition-opacity">
                    <ExternalLink size={20} />
                  </div>
                  <h3 className="text-2xl font-serif font-light mb-2">{project.title}</h3>
                  <p className="text-[10px] font-mono uppercase tracking-widest text-white/40 mb-6">{project.tech}</p>
                  <p className="text-white/40 text-sm font-light leading-relaxed">{project.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Detailed Experience Section */}
          <div className="md:col-span-4 mt-12">
            <h2 className="section-title mb-12">Experience</h2>
            <div className="space-y-6">
              {portfolioData.experience.map((exp, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="glass-card p-10 group"
                >
                  <div className="flex flex-col md:flex-row justify-between gap-6">
                    <div className="space-y-2">
                      <span className="text-[10px] font-mono text-white/20 uppercase tracking-widest">{exp.period}</span>
                      <h3 className="text-2xl font-serif font-light">{exp.company}</h3>
                      <p className="text-white/40 font-mono text-[11px] uppercase tracking-widest">{exp.role}</p>
                    </div>
                    <div className="max-w-xl">
                      <ul className="space-y-3">
                        {exp.description.slice(0, 3).map((item, i) => (
                          <li key={i} className="text-white/50 text-sm font-light leading-relaxed flex gap-3">
                            <span className="w-1 h-1 rounded-full bg-white/20 mt-2 shrink-0" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Education & Achievements Bento */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="md:col-span-2 glass-card p-12"
          >
            <p className="mono-label mb-6">Education</p>
            {portfolioData.education.map((edu, idx) => (
              <div key={idx} className="space-y-4">
                <h3 className="text-2xl font-serif font-light">{edu.degree}</h3>
                <p className="text-white/40 font-light text-sm">{edu.institution}</p>
                <div className="flex gap-6 text-[10px] font-mono text-white/20 tracking-widest">
                  <span>{edu.period}</span>
                  <span>{edu.score}</span>
                </div>
              </div>
            ))}
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="md:col-span-2 glass-card p-12"
          >
            <p className="mono-label mb-6">Achievements</p>
            <div className="space-y-6">
              {portfolioData.achievements.map((ach, idx) => (
                <div key={idx} className="flex gap-4 items-start group">
                  <Award size={18} className="text-white/20 group-hover:text-white transition-colors mt-1" />
                  <p className="text-white/50 text-sm font-light leading-relaxed">{ach}</p>
                </div>
              ))}
            </div>
          </motion.div>

        </div>
      </main>

      {/* Footer */}
      <footer className="py-20 border-t border-white/5 relative z-10">
        <div className="max-w-7xl mx-auto px-6 flex flex-col items-center text-center">
          <h2 className="text-4xl md:text-6xl font-serif font-light mb-8 tracking-tighter opacity-10">
            Devanshu Bhalerao
          </h2>
          <div className="flex gap-12 text-[10px] font-mono uppercase tracking-[0.3em] text-white/30">
            <a href={`mailto:${portfolioData.email}`} className="hover:text-white transition-colors">Email</a>
            <a href={portfolioData.linkedin} target="_blank" className="hover:text-white transition-colors">LinkedIn</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
