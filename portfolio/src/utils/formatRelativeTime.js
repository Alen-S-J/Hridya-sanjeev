/** Short date like Instagram (“Mar 12” or “Mar 12, 2025” if another year). */
export function formatPostDate(iso) {
  if (!iso || typeof iso !== "string") return null;
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return null;
  const yNow = new Date().getFullYear();
  return d.toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    ...(d.getFullYear() !== yNow ? { year: "numeric" } : {}),
  });
}
