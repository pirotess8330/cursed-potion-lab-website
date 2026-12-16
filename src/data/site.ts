import {visiblePolicyPages} from "./policy-pages";
import productConfig from "./product-release.json";
export const review = import.meta.env.SITE_MODE !== "production";
export const base = import.meta.env.BASE_URL;
export const url = (path = "") =>
  base + (path.startsWith("/") ? path.slice(1) : path);
export const studio = "https://velvetandpixel.com/";
export const contact = "potionlab@outreach.velvetandpixel.com";
export const storeTitle = "Enchanted Potion Lab: Alchemy";
export const release = {
  status: productConfig.release.status === 'released' ? 'available' : 'release-preparation',
  packageId: 'com.velvetandpixel.cursedpotionlab',
  storeUrl: productConfig.googlePlayUrl,
  publicStoreVerifiedAt: (productConfig.release as {verifiedAt?:string}).verifiedAt || null,
  policyVerified:true,
  pressDownloadsApproved:true,
  youtubeId: productConfig.trailer ? new URL(productConfig.trailer.url).searchParams.get('v') : null,
};
export const available = release.status === 'available' && Boolean(release.publicStoreVerifiedAt);
export const releaseLabel = available ? 'Available on Google Play' : 'Coming soon to Android';
export const trailer = productConfig.trailer;
export const labs = [
  {
    slug: "moonlit-apothecary",
    id: "apothecary",
    name: "Moonlit Apothecary",
    accent: "#85d6cf",
    note: "A little moonlight. A little mischief.",
    description:
      "Timber, herbs and warm candlelight surround luminous brews. An inviting corner for favorite bottles and some unusual company.",
  },
  {
    slug: "velvet-nocturne",
    id: "nocturne",
    name: "Velvet Nocturne",
    accent: "#d1a0cf",
    note: "For experiments after dark.",
    description:
      "Velvet shadows, ornate glass and violet mixtures. A darker, theatrical atmosphere for a curious evening at the workbench.",
  },
  {
    slug: "the-sparkworks",
    id: "sparkworks",
    name: "The Sparkworks",
    accent: "#b8d79a",
    note: "A spark of something unexpected.",
    description:
      "Bubbling machinery, worn industrial character and bright glitter. A laboratory with a mischievous mechanical streak.",
  },
];
export const routes = [
  "",
  "gameplay/",
  "learning-through-magic/",
  "laboratories/",
  ...labs.map((l) => `laboratories/${l.slug}/`),
  "companions/",
  "grimoire/",
  "customization/",
  "gallery/",
  "support/",
  "account-help/",
  "account-deletion/",
  "privacy/",
  "press/",
  ...visiblePolicyPages(review).map(p=>p.route),
];
