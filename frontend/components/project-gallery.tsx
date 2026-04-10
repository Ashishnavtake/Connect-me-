"use client";

import { motion } from "framer-motion";
import { featuredProjects } from "@/data/content";
import { SectionHeading } from "@/components/section-heading";

export function ProjectGallery() {
  return (
    <section id="work" className="mx-auto w-full max-w-7xl px-6 py-24 md:px-10">
      <SectionHeading
        eyebrow="Project Deep-Dive"
        title="Flagship AI projects with clear problem framing, architecture decisions, and measurable outcomes."
        description="Each case study is structured around business context, data preparation, modeling approach, and production-ready performance metrics."
      />
      <div className="mt-12 grid gap-8">
        {featuredProjects.map((project, index) => (
          <motion.article
            key={project.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className="panel overflow-hidden rounded-[36px]"
          >
            <div className="grid gap-8 p-6 md:p-8 lg:grid-cols-[0.9fr_1.1fr]">
              <div
                className={`relative min-h-[320px] rounded-[28px] border border-white/10 bg-gradient-to-br ${project.accent} p-6`}
              >
                <div className="absolute inset-0 rounded-[28px] bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.18),transparent_20%),linear-gradient(180deg,rgba(255,255,255,0.06),transparent)]" />
                <div className="relative flex h-full flex-col justify-between">
                  <div>
                    <p className="text-xs uppercase tracking-[0.3em] text-white/70">{project.category}</p>
                    <h3 className="mt-4 max-w-sm font-display text-3xl text-white">
                      {project.title}
                    </h3>
                    <p className="mt-4 max-w-md text-sm leading-7 text-white/70">{project.summary}</p>
                  </div>
                  <div className="grid grid-cols-3 gap-3">
                    {project.results.map((metric) => (
                      <div
                        key={metric}
                        className="rounded-2xl border border-white/10 bg-black/20 p-3 text-xs text-white/80"
                      >
                        {metric}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <div className="grid gap-5 md:grid-cols-2">
                <div className="rounded-[28px] border border-white/10 bg-white/5 p-5">
                  <p className="text-xs uppercase tracking-[0.3em] text-accent">Problem Statement</p>
                  <p className="mt-3 text-sm leading-7 text-zinc-300">{project.problem}</p>
                </div>
                <div className="rounded-[28px] border border-white/10 bg-white/5 p-5">
                  <p className="text-xs uppercase tracking-[0.3em] text-accent">Data Processing</p>
                  <p className="mt-3 text-sm leading-7 text-zinc-300">{project.processing}</p>
                </div>
                <div className="rounded-[28px] border border-white/10 bg-white/5 p-5 md:col-span-2">
                  <p className="text-xs uppercase tracking-[0.3em] text-accent">Model Architecture & Approach</p>
                  <p className="mt-3 text-sm leading-7 text-zinc-300">{project.architecture}</p>
                </div>
                <div className="rounded-[28px] border border-white/10 bg-white/5 p-5 md:col-span-2">
                  <p className="text-xs uppercase tracking-[0.3em] text-accent">Technology Stack</p>
                  <div className="mt-4 flex flex-wrap gap-3">
                    {project.stack.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-white/10 px-4 py-2 text-xs uppercase tracking-[0.2em] text-zinc-300"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
