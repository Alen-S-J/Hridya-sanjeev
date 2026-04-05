// Statically import all thumbnails from the assets folder.
// This ensures Vite bundles and hashes them instead of fetching them dynamically at runtime.
const modules = import.meta.glob('../assets/thumbnails/*.{png,jpg,jpeg,webp}', { eager: true, import: 'default' });

export default function InstagramLocalThumbnail({ shortCode, alt, href, isReel }) {
  const matchKey = Object.keys(modules).find(k => k.includes(`/${shortCode}.`));
  const src = matchKey ? modules[matchKey] : null;

  if (!src || !shortCode) {
    return (
      <div
        className="flex aspect-square w-full items-center justify-center bg-gradient-to-br from-forest/[0.07] to-earth/[0.12]"
        aria-hidden
      >
        <span className="px-4 text-center font-sans text-xs text-forest/45">
          Add{" "}
          <code className="rounded bg-forest/10 px-1 py-0.5 font-mono text-[11px]">
            {String(shortCode || "?")}.png
          </code>{" "}
          to{" "}
          <code className="rounded bg-forest/10 px-1 py-0.5 text-[11px]">src/assets/thumbnails/</code>
        </span>
      </div>
    );
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="relative block aspect-square w-full overflow-hidden bg-forest/[0.06]"
    >
      <img
        src={src}
        alt={alt || "Post thumbnail"}
        className="h-full w-full object-cover transition duration-300 hover:opacity-95"
        loading="lazy"
        decoding="async"
      />
      {isReel ? (
        <span
          className="pointer-events-none absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-md bg-forest/80 text-white shadow-md backdrop-blur-sm"
          aria-label="Reel"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
            <path d="M8 5v14l11-7L8 5z" />
          </svg>
        </span>
      ) : null}
    </a>
  );
}
