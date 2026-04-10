import { SectionHeading } from "@/components/section-heading";
import { focusAreas } from "@/data/content";

export function StorySection() {
  return (
    <section className="mx-auto grid w-full max-w-7xl gap-8 px-6 py-10 md:px-10 lg:grid-cols-[1.15fr_0.85fr]">
      <div className="panel rounded-[32px] p-8 md:p-10">
        <SectionHeading
          eyebrow="About"
          title="My mission is to make complex AI systems feel useful, credible, and easy to adopt."
          description="I pair product thinking with machine learning engineering so every model has a clear decision surface, observable behavior, and a visual language that earns confidence."
        />
      </div>
      <div className="grid gap-8">
        <div className="panel rounded-[32px] p-8">
          <p className="text-xs uppercase tracking-[0.3em] text-accent">What I focus on</p>
          <ul className="mt-5 space-y-4 text-sm leading-7 text-zinc-300">
            {focusAreas.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div className="rounded-[32px] border border-white/10 bg-gradient-to-br from-accent/15 via-white/5 to-white/0 p-8">
          <p className="font-display text-2xl text-white">Current Work: Audio Language Model</p>
          <p className="mt-4 text-sm leading-7 text-zinc-300">
            I am currently building an ALM similar to GPT that can understand spoken input, detect
            background music and surrounding sounds, and respond with more context-aware audio
            intelligence.
          </p>
        </div>
      </div>
    </section>
  );
}
