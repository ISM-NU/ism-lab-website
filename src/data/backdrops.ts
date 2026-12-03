// Sky image behind the top band of each inner page without its own framed
// image (pages with one get a blurred copy of it, see PageHead.astro). People
// and the person pages use `people` behind the person block.
// Our composites (src/data/composites.json lists their bands) on the pages
// about our work, Webb release images on the public-facing ones. Every file
// has -960 and -1920 versions; `position` is the CSS object-position of the crop.
// blur: shown as a soft glow (no detail, so no credit line), for a band that
// already has a framed image; `src` is then the full file path.
// dim: CSS brightness that brings an image's bright structure (90th percentile
// of linear luminance in the -960 file) down to about 0.16, so the pages
// look like one set. Only images above that get one: cliffs 0.26, rhooph
// 0.32, pillars 0.22, galactic_centre 0.21 (measured 2026-12-03); the factor
// is (0.16 / p90) ^ (1 / 2.2), as brightness() works on sRGB values.
export interface Backdrop { src: string; caption: string; position?: string; blur?: boolean; dim?: number }

const webb = (name: string, caption: string, position?: string, dim?: number): Backdrop => ({ src: `/webb/${name}`, caption: `${caption} · JWST NIRCam, ESA/Webb`, position, dim });
const comp = (field: string, caption: string, position?: string, dim?: number): Backdrop => ({ src: `/sky/comp-${field}`, caption, position, dim });

export const backdrops = {
  people: comp("monoceros_ob1", "Mon OB1 · SHASSA Hα, WISE, Herschel SPIRE", "60% 40%"),
  // The framed LMC map there averages near black, so a blur of it shows
  // nothing; the Taurus Planck render is the brightest of our maps.
  data: { src: "/sky/region-taurus.webp", caption: "Taurus · Planck 353 GHz dust", blur: true },
  publications: comp("galactic_centre", "Galactic centre · Spitzer IRAC, Herschel PACS and SPIRE", "50% 45%", 0.89),
  outreach: webb("cliffs", "Cosmic Cliffs, Carina Nebula", "50% 60%", 0.8),
  join: webb("ngc346", "NGC 346, Small Magellanic Cloud", "50% 40%"),
  contact: webb("pillars", "Pillars of Creation, M16", "50% 35%", 0.87),
  news: webb("rhooph", "Rho Ophiuchi", "50% 30%", 0.73),
  notFound: webb("deepfield", "SMACS 0723 deep field"),
} satisfies Record<string, Backdrop>;
