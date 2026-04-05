import { profile } from "../data/profile";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-forest/10 bg-forest py-12 text-cream">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-5 text-center md:flex-row md:text-left md:px-8">
        <div>
          <p className="font-display text-lg font-semibold">{profile.name}</p>
          <p className="mt-1 font-sans text-sm text-cream/70">
            {profile.role} · {profile.tagline}
          </p>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap items-center justify-center gap-6 font-sans text-sm">
          <a href="#hero" className="text-cream/80 transition hover:text-cream">
            Top
          </a>
          <a href="#works" className="text-cream/80 transition hover:text-cream">
            Instagram
          </a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="text-cream/80 transition hover:text-cream">
            LinkedIn
          </a>
          <a href={`mailto:${profile.email}`} className="text-cream/80 transition hover:text-cream">
            Email
          </a>
        </nav>
        <p className="font-sans text-xs text-cream/55">
          © {year} {profile.name.split(" ")[0]}. Crafted with organic calm & data discipline.
        </p>
      </div>
    </footer>
  );
}
