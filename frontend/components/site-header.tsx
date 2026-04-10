import { navigation, profile } from "@/data/content";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-6 backdrop-blur md:px-10">
      <a href="#" className="font-display text-lg tracking-[0.3em] text-white">
        {profile.name}
      </a>
      <nav className="hidden items-center gap-8 text-sm text-zinc-300 md:flex">
        {navigation.map((item) => (
          <a key={item.href} href={item.href} className="transition hover:text-white">
            {item.label}
          </a>
        ))}
      </nav>
      <a
        href="#contact"
        className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.3em] text-white transition hover:border-accent hover:text-accent"
      >
        Let&apos;s Build
      </a>
    </header>
  );
}
