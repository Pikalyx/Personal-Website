import React from "react";
import Layout from "../components/Layout";
import Header from "../components/Header";
import Hero from "../components/Hero";
import TimelineItem from "../components/TimelineItem";
import ProjectCard from "../components/ProjectCard";
import SkillsGrid from "../components/SkillsGrid";
import ContactForm from "../components/ContactForm";
import Footer from "../components/Footer";
import { resume } from "../data/resume";

export default function MainPage() {
  return (
    <Layout title={`${resume.name} — Resume`}>
      <Header />
      <Hero name={resume.name} tagline={resume.tagline} />

      <section id="about" className="pt-8 pb-6">
        <h2 className="text-2xl font-semibold">About</h2>
        <p className="mt-3 text-slate-700">{resume.about}</p>
      </section>

      <section id="experience" className="pt-6 pb-6">
        <h2 className="text-2xl font-semibold">Experience</h2>
        <div className="mt-4">
          {resume.experience.map((e, i) => (
            <TimelineItem key={i} company={e.company} role={e.role} date={e.date} bullets={e.bullets} />
          ))}
        </div>
      </section>

      <section id="projects" className="pt-6 pb-6">
        <h2 className="text-2xl font-semibold">Projects</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {resume.projects.map((p, i) => (
            <ProjectCard key={i} title={p.title} desc={p.desc} tech={p.tech} href={p.href} />
          ))}
        </div>
      </section>

      <section id="skills" className="pt-6 pb-6">
        <h2 className="text-2xl font-semibold">Skills</h2>
        <div className="mt-4"><SkillsGrid skills={resume.skills} /></div>
      </section>

      <section id="contact" className="pt-6 pb-6">
        <h2 className="text-2xl font-semibold">Contact</h2>
        <div className="mt-3">
          <ContactForm email={resume.contact.email} />
          <p className="mt-3">
            <a className="text-sky-600 hover:underline" href={resume.contact.github} target="_blank" rel="noreferrer">GitHub</a>
            <span className="mx-2">•</span>
            <a className="text-sky-600 hover:underline" href={resume.contact.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          </p>
        </div>
      </section>

      <Footer />
    </Layout>
  );
}
