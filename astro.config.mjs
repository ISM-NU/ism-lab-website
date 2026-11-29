// @ts-check
import { defineConfig } from "astro/config";

export default defineConfig({
  // Public origin; used for canonical URLs and absolute links. Base.astro emits
  // an absolute og:image only when this is not localhost.
  site: "https://ism-lab.org",
  trailingSlash: "ignore",
  prefetch: { prefetchAll: true },
});
