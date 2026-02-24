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
    <div className="min-h-screen selection:bg-white/20 overflow-x-hidden">
      {/* Background Atmosphere */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-white/5 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-white/5 blur-[120px] rounded-full" />
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-black/50 backdrop-blur-xl border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <motion.span 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="font-serif text-2xl font-bold tracking-tighter"
          >
            DB.
          </motion.span>
          <div className="flex gap-8 text-[11px] font-mono uppercase tracking-widest text-white/60">
            {["experience", "skills", "education"].map((item) => (
              <motion.a 
                key={item}
                href={`#${item}`} 
                whileHover={{ color: "#fff", x: 2 }}
                className="transition-colors"
              >
                {item}
              </motion.a>
            ))}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <Section className="pt-48 md:pt-64 relative z-10">
        <div className="max-w-4xl">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="mono-label mb-6">Full Stack Software Engineer</p>
            <h1 className="text-7xl md:text-9xl font-serif font-light leading-[0.85] mb-12 tracking-tighter text-gradient">
              {portfolioData.name.split(' ')[0]} <br />
              <span className="italic font-extralight opacity-80">{portfolioData.name.split(' ')[1]}</span>
            </h1>
            
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 1 }}
              className="text-xl text-white/50 max-w-2xl mb-16 leading-relaxed font-light"
            >
              {portfolioData.summary}
            </motion.p>
            
            <div className="flex flex-wrap gap-6">
              <motion.a 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href={`mailto:${portfolioData.email}`}
                className="flex items-center gap-3 bg-white text-black px-8 py-4 rounded-full font-medium transition-all shadow-[0_0_40px_rgba(255,255,255,0.1)]"
              >
                <Mail size={20} />
                <span>Get in touch</span>
              </motion.a>
              <motion.a 
                whileHover={{ backgroundColor: "rgba(255,255,255,0.05)" }}
                href={portfolioData.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 border border-white/10 px-8 py-4 rounded-full transition-all"
              >
                <Linkedin size={20} />
                <span>LinkedIn</span>
              </motion.a>
            </div>
          </motion.div>
        </div>
      </Section>

      {/* Experience Section */}
      <Section id="experience" className="relative z-10">
        <div className="max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="mono-label mb-6">The Journey</p>
            <h2 className="section-title">Experience</h2>
          </motion.div>
          
          <div className="space-y-24">
            {portfolioData.experience.map((exp, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="group relative"
              >
                <div className="grid md:grid-cols-[1fr_2fr] gap-8 md:gap-16">
                  <div className="space-y-2">
                    <span className="text-xs font-mono text-white/30">{exp.period}</span>
                    <h3 className="text-2xl font-serif font-light">{exp.company}</h3>
                    <p className="text-white/50 font-mono text-[11px] uppercase tracking-widest">{exp.role}</p>
                  </div>
                  
                  <div className="space-y-6">
                    <ul className="space-y-4">
                      {exp.description.map((item, i) => (
                        <motion.li 
                          key={i} 
                          initial={{ opacity: 0, x: 10 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.1 }}
                          className="text-white/60 flex gap-4 text-sm leading-relaxed font-light"
                        >
                          <span className="shrink-0 w-1 h-1 rounded-full bg-white/20 mt-2" />
                          {item}
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="absolute -bottom-12 left-0 right-0 h-[1px] bg-white/5" />
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* Skills Section */}
      <Section id="skills" className="relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="mono-label mb-6">Capabilities</p>
          <h2 className="section-title">Expertise</h2>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { title: "Languages", items: portfolioData.skills.languages, icon: Code2 },
            { title: "Frameworks", items: portfolioData.skills.frameworks, icon: Layers },
            { title: "Databases", items: portfolioData.skills.databases, icon: Database },
            { title: "Tools & Cloud", items: portfolioData.skills.tools, icon: Briefcase },
          ].map((skillGroup, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ y: -5, backgroundColor: "rgba(255,255,255,0.08)" }}
              className="p-10 glass-card transition-all duration-500"
            >
              <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center mb-8 text-white/40">
                <skillGroup.icon size={20} />
              </div>
              <h3 className="text-sm font-mono uppercase tracking-widest mb-6 text-white/80">{skillGroup.title}</h3>
              <div className="flex flex-wrap gap-2">
                {skillGroup.items.map((skill, i) => (
                  <span key={i} className="px-3 py-1 border border-white/10 rounded-full text-[10px] font-mono text-white/40">
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Education & Achievements */}
      <Section id="education" className="relative z-10">
        <div className="grid md:grid-cols-2 gap-32">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <p className="mono-label mb-6">Foundation</p>
            <h2 className="text-5xl font-serif font-light mb-16">Education</h2>
            {portfolioData.education.map((edu, idx) => (
              <div key={idx} className="space-y-6">
                <h3 className="text-2xl font-serif font-light leading-tight">{edu.degree}</h3>
                <p className="text-white/40 font-light">{edu.institution}</p>
                <div className="flex gap-8 text-[11px] font-mono tracking-widest text-white/20">
                  <span>{edu.period}</span>
                  <span>{edu.score}</span>
                </div>
              </div>
            ))}
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <p className="mono-label mb-6">Recognition</p>
            <h2 className="text-5xl font-serif font-light mb-16">Achievements</h2>
            <div className="space-y-12">
              {portfolioData.achievements.map((ach, idx) => (
                <motion.div 
                  key={idx} 
                  whileHover={{ x: 10 }}
                  className="flex gap-6 group"
                >
                  <div className="shrink-0 w-12 h-12 rounded-full border border-white/10 flex items-center justify-center group-hover:border-white/40 transition-colors">
                    <Award size={20} className="text-white/20 group-hover:text-white transition-colors" />
                  </div>
                  <p className="text-white/50 leading-relaxed font-light text-sm pt-2">{ach}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </Section>

      {/* Footer */}
      <footer className="py-32 px-6 border-t border-white/5 relative z-10">
        <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="mb-16"
          >
            <h2 className="font-serif text-6xl md:text-8xl font-light mb-8 tracking-tighter opacity-20">
              Devanshu Bhalerao
            </h2>
            <div className="flex justify-center gap-12 text-[11px] font-mono uppercase tracking-[0.3em] text-white/40">
              <a href={`mailto:${portfolioData.email}`} className="hover:text-white transition-colors">Email</a>
              <a href={portfolioData.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">LinkedIn</a>
            </div>
          </motion.div>
          
          <p className="text-white/10 text-[10px] font-mono uppercase tracking-widest">
            &copy; {new Date().getFullYear()} &mdash; Designed for the future
          </p>
        </div>
      </footer>
    </div>
  );
}
