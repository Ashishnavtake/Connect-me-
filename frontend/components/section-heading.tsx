type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description
}: SectionHeadingProps) {
  return (
    <div className="max-w-2xl space-y-4">
      <p className="text-xs uppercase tracking-[0.35em] text-accent">{eyebrow}</p>
      <h2 className="font-display text-3xl font-semibold tracking-tight text-white md:text-5xl">
        {title}
      </h2>
      <p className="text-sm leading-7 text-zinc-400 md:text-base">{description}</p>
    </div>
  );
}
