// Sky image behind the header of each inner page without its own framed image
// (Research, Data and the research lines have one; People has no title band).
// Our composites (src/data/composites.json lists their bands) on the pages
// about our work, Webb release images on the public-facing ones. Every file
// has -960 and -1920 versions; `position` is the CSS object-position of the crop.
export interface Backdrop { src: string; caption: string; position?: string }

const webb = (name: string, caption: string, position?: string): Backdrop => ({ src: `/webb/${name}`, caption: `${caption} · JWST NIRCam, ESA/Webb`, position });
const comp = (field: string, caption: string, position?: string): Backdrop => ({ src: `/sky/comp-${field}`, caption, position });

export const backdrops = {
  publications: comp("galactic_centre", "Galactic centre · Spitzer IRAC, Herschel PACS and SPIRE", "50% 45%"),
  outreach: webb("cliffs", "Cosmic Cliffs, Carina Nebula", "50% 60%"),
  join: webb("ngc346", "NGC 346, Small Magellanic Cloud", "50% 40%"),
  contact: webb("pillars", "Pillars of Creation, M16", "50% 35%"),
  news: webb("rhooph", "Rho Ophiuchi", "50% 30%"),
  notFound: webb("deepfield", "SMACS 0723 deep field"),
} satisfies Record<string, Backdrop>;
