import { profile } from "@/data/content";

export function SiteFooter() {
  return (
    <footer className="mx-auto flex w-full max-w-7xl flex-col gap-5 px-6 py-12 text-sm text-zinc-500 md:flex-row md:items-center md:justify-between md:px-10">
      <p>{profile.name} AI Portfolio</p>
      <p>Designed for AI portfolios and freelance product storytelling.</p>
    </footer>
  );
}
