/**
 * Instagram portfolio links from works_from_instagram.txt — deduped by post/reel path.
 *
 * To add a post: copy its permalink from the app or browser (same URL as when using
 * Instagram’s desktop “⋯ → Embed” flow — you only need the URL here, not the blockquote HTML).
 */

/** Kept in sync with `works_from_instagram.txt` (order = portfolio order). */
const RAW_URLS = `
https://www.instagram.com/p/DWGYv_TFYgO/?igsh=MTF1MG9yY255Z28zYg==
https://www.instagram.com/reel/DV3douTE-oV/?igsh=NGY0cTdnN2tuMm1r
https://www.instagram.com/p/DVyT7EsAQB_/?igsh=b2Y2N3pxc20ydXRy
https://www.instagram.com/p/DVtKVmLlXMu/?img_index=1&igsh=MWVhMmZrNXBxeXByZA==
https://www.instagram.com/p/DVazPCYIFu8/?igsh=cHU0cGpjcmVqZXhn
https://www.instagram.com/p/DVV7apJGgvq/?igsh=NDZjazQ5OGwyb2hn
https://www.instagram.com/reel/DVLaS8HCiRK/?igsh=MzZwenB1czBxMDhn
https://www.instagram.com/p/DVIo7nzjwog/?igsh=NmJ3ajBieTViNzNy
https://www.instagram.com/p/DU-iBiGFHlU/?igsh=ZjVlNjd3dW92NThi
https://www.instagram.com/p/DU5eT1KkYBX/?igsh=MTRlc250OXo3MDFteQ==
https://www.instagram.com/reel/DUvMI3DlSRT/?igsh=MTd1eHA1dGpsM3V5ZQ==
https://www.instagram.com/p/DUpN86VlEZ_/?igsh=dXN0c2N2bW8waDJ4
https://www.instagram.com/p/DUhyKE5lMAz/?igsh=cDcwbzhtZjQxODI4
https://www.instagram.com/reel/DUYJ9knEhjk/?igsh=MXExa2t1bjJ2MGU4OQ==
https://www.instagram.com/p/DUW00KVEijx/?igsh=bWl3MHVuN2NvczZ1
https://www.instagram.com/reel/DUF9YEvknbk/?igsh=MWdoeGcwNWR3ODBoag==
https://www.instagram.com/p/DT9U6XRkvGN/?igsh=ZGxrMjlqOHF6d3Q3
https://www.instagram.com/p/DT7Rkx4gJUt/?igsh=ZzM4dDBxMHNwanpl
https://www.instagram.com/p/DT5F3jCkqkb/?igsh=MXBienl0bHRmcDA1bg==
https://www.instagram.com/reel/DTzh38gAD0J/?igsh=MXAzazMzaHFweHVlZQ==
https://www.instagram.com/p/DTxssD7EgC7/?igsh=MWhhdzN1YTBqYnc2Mg==
https://www.instagram.com/reel/DVN3BPqglSI/?igsh=MXFyNGp1b2RsbG16dQ==
https://www.instagram.com/p/DVD6cXMkaYV/?igsh=ZTd0b2U2Y3o3ZDBl
https://www.instagram.com/reel/DVAnQ3vggT2/?igsh=MTg2Mmg1azV2a2s0Zw==
`.trim();

function buildWorks() {
  const byPath = new Map();
  const lines = RAW_URLS.split("\n").map((l) => l.trim()).filter(Boolean);

  for (const line of lines) {
    try {
      const url = new URL(line);
      const path = url.pathname.replace(/\/$/, "");
      if (byPath.has(path)) continue;

      const segments = path.split("/").filter(Boolean);
      const kind = segments[0] === "reel" ? "reel" : "post";
      const code = segments[1] ?? path;
      const canonical = `https://www.instagram.com${path}/`;

      byPath.set(path, {
        id: code,
        url: canonical,
        kind,
      });
    } catch {
      /* ignore malformed */
    }
  }

  return [...byPath.values()];
}

export const instagramWorks = buildWorks();
