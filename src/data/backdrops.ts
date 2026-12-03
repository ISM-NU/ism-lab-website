// Sky image behind the top band of each inner page without its own framed
// image (pages with one get a blurred copy of it, see PageHead.astro). People
// and the person pages use `people` behind the person block.
// Our composites (src/data/composites.json lists their bands) on the pages
// about our work, Webb release images on the public-facing ones. Every file
// has -960 and -1920 versions; `position` is the CSS object-position of the crop.
// blur: shown as a soft glow (no detail, so no credit line), for a band that
// already has a framed image; `src` is then the full file path.
export interface Backdrop { src: string; caption: string; position?: string; blur?: boolean }

const webb = (name: string, caption: string, position?: string): Backdrop => ({ src: `/webb/${name}`, caption: `${caption} · JWST NIRCam, ESA/Webb`, position });
const comp = (field: string, caption: string, position?: string): Backdrop => ({ src: `/sky/comp-${field}`, caption, position });

export const backdrops = {
  people: comp("monoceros_ob1", "Mon OB1 · SHASSA Hα, WISE, Herschel SPIRE", "60% 40%"),
  // The framed LMC map there averages near black, so a blur of it shows
  // nothing; the Taurus Planck render is the brightest of our maps.
  data: { src: "/sky/region-taurus.webp", caption: "Taurus · Planck 353 GHz dust", blur: true },
  publications: comp("galactic_centre", "Galactic centre · Spitzer IRAC, Herschel PACS and SPIRE", "50% 45%"),
  outreach: webb("cliffs", "Cosmic Cliffs, Carina Nebula", "50% 60%"),
  join: webb("ngc346", "NGC 346, Small Magellanic Cloud", "50% 40%"),
  contact: webb("pillars", "Pillars of Creation, M16", "50% 35%"),
  news: webb("rhooph", "Rho Ophiuchi", "50% 30%"),
  notFound: webb("deepfield", "SMACS 0723 deep field"),
} satisfies Record<string, Backdrop>;
