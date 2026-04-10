import { architectureSteps } from "@/data/content";
import { SectionHeading } from "@/components/section-heading";

export function ArchitectureSection() {
  return (
    <section id="systems" className="mx-auto w-full max-w-7xl px-6 py-24 md:px-10">
      <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <SectionHeading
          eyebrow="Interactive Architecture"
          title="A mobile-friendly system diagram for how data, retrieval, inference, and UX connect."
          description="The diagram is intentionally lightweight and responsive, using SVG instead of heavy client-side graph rendering for faster load times on both desktop and mobile."
        />
        <div className="panel rounded-[34px] p-5 md:p-8">
          <div className="rounded-[30px] border border-white/8 bg-white/[0.02] p-4 md:p-7">
            <div className="rounded-[28px] border border-white/8 bg-white/[0.02] p-4 md:p-10">
              <div className="grid gap-4 md:grid-cols-2 md:gap-6">
                {architectureSteps.map((step, index) => (
                  <div
                    key={step.title}
                    className="rounded-[24px] border border-white/10 bg-white/[0.03] p-6"
                  >
                    <p className="text-xs uppercase tracking-[0.3em] text-accent">0{index + 1}</p>
                    <p className="mt-3 font-display text-[clamp(1.55rem,2vw,2.15rem)] leading-tight text-white">
                      {step.title}
                    </p>
                    <p className="mt-3 text-sm leading-6 text-zinc-400">{step.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {architectureSteps.map((step) => (
          <div key={step.title} className="rounded-[28px] border border-white/10 bg-white/5 p-5 overflow-hidden">
            <p className="font-display text-xl text-white">{step.title}</p>
            <p className="mt-3 text-sm leading-7 text-zinc-400">{step.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
