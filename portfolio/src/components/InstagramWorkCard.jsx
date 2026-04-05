import { useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import InstagramLocalThumbnail from "./InstagramLocalThumbnail";
import { formatPostDate } from "../utils/formatRelativeTime";
import { cardHover } from "../utils/animationVariants";

function badgeFromEnriched(item) {
  if (item.__orphan) return "Visual";
  if (item.kind === "reel") return "Reel";
  if (item.igType === "Sidecar") {
    return item.carouselImageCount
      ? `Carousel · ${item.carouselImageCount}`
      : "Carousel";
  }
  if (item.igType === "Video") return "Clip";
  return "Post";
}

function tagExploreUrl(tag) {
  const t = String(tag).replace(/^#/, "");
  return `https://www.instagram.com/explore/tags/${encodeURIComponent(t)}/`;
}

function captionPreview(caption, maxLen = 140) {
  if (!caption || typeof caption !== "string") return "";
  const t = caption.trim();
  if (t.length <= maxLen) return t;
  return `${t.slice(0, maxLen).trim()}…`;
}

export default function InstagramWorkCard({ item, index }) {
  const fromEnriched = Boolean(item.__enriched && item.ownerUsername);
  const isOrphan = Boolean(item.__orphan);
  const linkUrl = item.url;
  const shortCode = item.id;
  
  const initial = String(fromEnriched ? item.ownerUsername : (isOrphan ? "H" : "?"))
    .replace(/^@/, "")
    .slice(0, 1)
    .toUpperCase();

  const dateLabel = fromEnriched && item.postedAt ? formatPostDate(item.postedAt) : null;
  const [captionExpanded, setCaptionExpanded] = useState(false);
  const caption = fromEnriched && item.caption ? item.caption.trim() : "";
  const captionLong = caption.length > 140;

  // 3D Tilt Logic
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="group relative h-full perspective-1000"
    >
      <article className="flex h-full w-full flex-col overflow-hidden rounded-xl border border-forest/10 bg-white shadow-soft transition-shadow duration-500 group-hover:shadow-xl group-hover:border-forest/20">
        {/* Header */}
        <div className="flex items-center gap-2.5 px-3 py-3">
          <div
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#833AB4] via-[#FD1D1D] to-[#FCAF45] text-[10px] font-bold text-white shadow-sm"
            aria-hidden
          >
            {initial}
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate font-sans text-xs font-bold text-forest">
              {fromEnriched ? item.ownerUsername : (isOrphan ? "hridyaz" : `Post ${index + 1}`)}
            </p>
            {item.locationName && fromEnriched && (
              <p className="truncate font-sans text-[10px] text-forest/40">{item.locationName}</p>
            )}
          </div>
          <span className="shrink-0 rounded-full bg-forest/[0.05] px-2 py-0.5 font-sans text-[9px] font-bold uppercase tracking-wider text-forest/60">
            {badgeFromEnriched(item)}
          </span>
        </div>

        {/* Media */}
        <div className="relative aspect-square overflow-hidden bg-forest/[0.02]">
          <InstagramLocalThumbnail
            shortCode={shortCode}
            alt={fromEnriched && caption ? captionPreview(caption, 60) : `Work item ${shortCode}`}
            href={linkUrl}
            isReel={item.kind === "reel"}
          />
          
          {isOrphan && (
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-forest/40 opacity-0 backdrop-blur-[2px] transition-opacity duration-500 group-hover:opacity-100">
              <span className="rounded-full bg-white/20 px-4 py-2 font-sans text-xs font-semibold text-white shadow-lg backdrop-blur-md ring-1 ring-white/10">
                View Project
              </span>
            </div>
          )}
        </div>

        {/* Dynamic Action & Meta (Only for Enriched) */}
        {!isOrphan && (
          <div className="flex flex-col p-3">
            <div className="flex items-center gap-4 text-forest/80" aria-hidden>
              <span className="text-base leading-none transition-transform hover:scale-125">♡</span>
              <span className="text-base leading-none transition-transform hover:scale-125">💬</span>
              <span className="text-base leading-none transition-transform hover:scale-125">↗</span>
            </div>

            {fromEnriched && (item.likesCount != null || item.videoViewCount != null) && (
              <div className="mt-2 font-sans text-xs text-forest">
                {item.likesCount != null && (
                  <p className="font-bold">
                    {item.likesCount.toLocaleString()}{" "}
                    <span className="font-normal text-forest/70">likes</span>
                  </p>
                )}
              </div>
            )}

            {fromEnriched && caption && (
              <div className="mt-2.5 overflow-hidden">
                <p className="font-sans text-xs leading-relaxed text-forest/85">
                  <span className="font-bold text-forest">{item.ownerUsername}</span>{" "}
                  <span className="whitespace-pre-wrap transition-all">
                    {captionExpanded ? caption : captionPreview(caption, 140)}
                  </span>
                </p>
                {captionLong && (
                  <button
                    type="button"
                    className="mt-1 font-sans text-[10px] font-bold text-sky opacity-80 hover:opacity-100"
                    onClick={() => setCaptionExpanded((e) => !e)}
                  >
                    {captionExpanded ? "show less" : "read more"}
                  </button>
                )}
              </div>
            )}

            {fromEnriched && item.hashtags?.length > 0 && (
              <div className="mt-2 flex flex-wrap gap-x-2 gap-y-1">
                {item.hashtags.slice(0, 4).map((tag) => (
                  <a
                    key={tag}
                    href={tagExploreUrl(tag)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-sans text-[10px] font-medium text-sky hover:underline"
                  >
                    #{String(tag).replace(/^#/, "")}
                  </a>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Footer Link */}
        <div className="mt-auto border-t border-forest/[0.05] px-3 py-3">
          <a
            href={linkUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between font-sans text-[10px] font-bold uppercase tracking-widest text-earth transition-colors hover:text-forest"
          >
            {isOrphan ? "Full Resolution" : "Open in Instagram"}
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M7 17L17 7M17 7H9M17 7v8" />
            </svg>
          </a>
        </div>
      </article>
    </motion.div>
  );
}
