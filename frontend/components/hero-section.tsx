"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowUpRight, Bot, Sparkles } from "lucide-react";
import { heroStats, profile } from "@/data/content";
import { PlaygroundCard } from "@/components/playground-card";

export function HeroSection() {
  return (
    <section className="mx-auto grid min-h-[92vh] w-full max-w-7xl gap-10 px-6 pb-20 pt-4 md:px-10 lg:grid-cols-[1.08fr_0.92fr] lg:items-start lg:gap-10 lg:pb-28 lg:pt-8">
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="max-w-3xl space-y-8 lg:pt-24"
      >
        <div className="inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent/10 px-4 py-2 text-xs uppercase tracking-[0.3em] text-accent">
          <Sparkles className="h-4 w-4" />
          AI systems designer
        </div>
        <div className="space-y-6">
          <p className="text-sm uppercase tracking-[0.35em] text-accent">{profile.fullName}</p>
          <p className="max-w-xl text-sm uppercase tracking-[0.35em] text-zinc-400">
            Next.js portfolio, FastAPI inference, and product-grade ML delivery
          </p>
          <h1 className="max-w-5xl font-display text-5xl font-semibold leading-[0.95] tracking-tight text-white md:text-7xl">
            Building <span className="text-gradient">applied AI products</span> that look sharp,
            reason clearly, and ship with measurable impact.
          </h1>
          <p className="max-w-2xl text-base leading-8 text-zinc-400 md:text-lg">
            I design production-ready AI experiences across retrieval, vision, forecasting, and
            MLOps, turning experimental models into reliable systems teams actually trust.
          </p>
        </div>
        <div className="flex flex-col gap-4 sm:flex-row">
          <a
            href="#work"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-ink transition hover:brightness-110"
          >
            Explore projects
            <ArrowUpRight className="h-4 w-4" />
          </a>
          <a
            href="#systems"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-white/10 px-6 py-3 text-sm text-white transition hover:border-white/30"
          >
            <Bot className="h-4 w-4" />
            View AI architecture
          </a>
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          {heroStats.map((stat) => (
            <div key={stat.label} className="panel rounded-[28px] p-5">
              <p className="font-display text-3xl text-white">{stat.value}</p>
              <p className="mt-2 text-sm text-zinc-400">{stat.label}</p>
            </div>
          ))}
        </div>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, x: 28 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.15 }}
        className="w-full max-w-[540px] space-y-6 lg:justify-self-end lg:pt-8"
      >
        <div className="panel relative overflow-hidden rounded-[34px] p-4">
          <div className="absolute inset-x-8 top-0 h-32 rounded-full bg-accent/10 blur-3xl" />
          <div className="absolute left-8 top-8 z-20 rounded-full border border-white/10 bg-black/55 px-4 py-2 text-[11px] uppercase tracking-[0.35em] text-white/90 backdrop-blur">
            AI Engineer
          </div>
          <div className="absolute right-8 top-8 z-20 rounded-full border border-accent/25 bg-black/45 px-4 py-2 text-[11px] uppercase tracking-[0.35em] text-accent backdrop-blur">
            Multimodal Builder
          </div>
          <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-black/20">
            <div className="relative aspect-[4/5] w-full">
              <Image
                src={profile.photo}
                alt={`${profile.fullName} portrait`}
                fill
                priority
                className="object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-transparent" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(0,0,0,0.18),transparent_32%)]" />
              <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 flex items-end justify-between gap-4 p-6">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.45em] text-white/55">
                    Personal Brand
                  </p>
                  <p className="mt-2 font-display text-2xl text-white">{profile.fullName}</p>
                  <p className="mt-1 text-sm text-white/75">
                    AI Engineer focused on generative and audio intelligence
                  </p>
                </div>
                <div className="hidden rounded-full border border-white/10 bg-white/5 px-4 py-2 text-[11px] uppercase tracking-[0.3em] text-white/80 backdrop-blur sm:block">
                  Available
                </div>
              </div>
            </div>
          </div>
        </div>
        <PlaygroundCard />
      </motion.div>
    </section>
  );
}
