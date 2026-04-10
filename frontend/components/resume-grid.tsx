import { SectionHeading } from "@/components/section-heading";
import { skillGroups, timeline, writingHighlights } from "@/data/content";

export function ResumeGrid() {
  return (
    <section id="resume" className="mx-auto w-full max-w-7xl px-6 py-24 md:px-10">
      <SectionHeading
        eyebrow="Resume & Skills"
        title="A bento layout that balances technical depth, delivery range, and communication."
        description="The layout stays touch-friendly on mobile by collapsing into single-column cards while preserving the visual hierarchy from the desktop experience."
      />
      <div className="mt-12 grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="grid gap-6 md:grid-cols-2">
          {skillGroups.map((group) => (
            <div key={group.title} className="panel rounded-[30px] p-6">
              <p className="text-xs uppercase tracking-[0.3em] text-accent">{group.title}</p>
              <div className="mt-5 flex flex-wrap gap-3">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-zinc-200"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
          <div className="panel rounded-[30px] p-6 md:col-span-2">
            <p className="text-xs uppercase tracking-[0.3em] text-accent">Selected Writing</p>
            <div className="mt-5 grid gap-4">
              {writingHighlights.map((entry) => (
                <div key={entry} className="rounded-[22px] border border-white/10 bg-white/5 p-4 text-sm text-zinc-200">
                  {entry}
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="panel rounded-[30px] p-6">
          <p className="text-xs uppercase tracking-[0.3em] text-accent">Experience Timeline</p>
          <div className="mt-6 space-y-5">
            {timeline.map((item) => (
              <div key={item.period} className="rounded-[24px] border border-white/10 bg-white/5 p-5">
                <p className="text-xs uppercase tracking-[0.3em] text-zinc-500">{item.period}</p>
                <p className="mt-3 font-display text-xl text-white">{item.title}</p>
                <p className="mt-2 text-sm leading-7 text-zinc-400">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
