// Sky image behind the top band of each inner page (SkyBackdrop.astro).
// Our composites (src/data/composites.json lists their bands) on the pages
// about our work, Webb release images on the public-facing ones. On a page
// whose band also has a framed map, the backdrop shows the same region or
// theme in other data, never the framed image itself. Each file exists at the
// two widths in `w` (default 960 and 1920); `position` is the CSS
// object-position of the crop.
// dim: CSS brightness that brings an image's bright structure (90th percentile
// of linear luminance in the smaller file) down to about 0.16, so the pages
// look like one set: dim = (0.16 / p90) ^ (1 / 2.2), as brightness() works on
// sRGB values. Only images above 0.16 get one (measured 2026-12-03).
export interface Backdrop { src: string; caption: string; position?: string; dim?: number; w?: [number, number] }

const webb = (name: string, caption: string, position?: string, dim?: number): Backdrop => ({ src: `/webb/${name}`, caption: `${caption} · JWST NIRCam, ESA/Webb`, position, dim });
const comp = (field: string, caption: string, position?: string, dim?: number): Backdrop => ({ src: `/sky/comp-${field}`, caption, position, dim });

const MON = "Mon OB1 · SHASSA Hα, WISE, Herschel SPIRE";
const GC = "Galactic centre · Spitzer IRAC, Herschel PACS and SPIRE";
const RIDGES = "filament ridges in Herschel 250 µm (Hessian filter)";

export const backdrops = {
  // The framed map there is the Mon OB1 composite with the Planck field.
  research: webb("pillars", "Pillars of Creation, M16", "50% 35%", 0.87),
  // Person heads show the image only at the screen edges; this one has
  // structure there (Rho Oph is dark at its edges).
  people: comp("monoceros_ob1", MON, "60% 40%"),
  publications: comp("galactic_centre", GC, "50% 45%", 0.89),
  // The framed map there is the LMC in Planck; 30 Doradus is inside it.
  data: { src: "/sky/lmc-30dor", caption: "30 Doradus, LMC · SHASSA Hα, WISE, Herschel SPIRE", dim: 0.7, w: [1024, 2048] },
  outreach: webb("cliffs", "Cosmic Cliffs, Carina Nebula", "50% 60%", 0.8),
  join: webb("ngc346", "NGC 346, Small Magellanic Cloud", "50% 40%"),
  contact: webb("pillars", "Pillars of Creation, M16", "50% 35%", 0.87),
  news: webb("rhooph", "Rho Ophiuchi", "50% 30%", 0.73),
  notFound: webb("deepfield", "SMACS 0723 deep field"),
} satisfies Record<string, Backdrop>;

// Research lines, by project id. Each complements the line's own framed image.
export const lineBackdrops: Record<string, Backdrop> = {
  lmc: webb("tarantula", "Tarantula Nebula (30 Doradus), LMC", "50% 50%", 0.82),
  filaments: comp("monoceros_ob1-ridges", `Mon OB1 · ${RIDGES}`, "50% 35%"),
  "star-formation": webb("pillars", "Pillars of Creation, M16", "50% 35%", 0.87),
  "dust-polarization": comp("galactic_centre-field", `${GC}, Planck field as texture`, "50% 45%", 0.84),
  "hub-filament-systems": webb("ngc346", "NGC 346, Small Magellanic Cloud", "50% 40%"),
  // G202.3+2.5, the framed field, lies inside Mon OB1.
  "machine-learning": comp("monoceros_ob1", MON, "55% 40%"),
  "optical-polarimetry": webb("deepfield", "SMACS 0723 deep field"),
};
