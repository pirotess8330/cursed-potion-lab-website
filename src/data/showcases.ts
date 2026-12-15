/** Public presentation data only. No recipes, secret identities or commerce IDs. */
export type DisplayObject = {
  id: string;
  name: string;
  asset: string;
  description: string;
  filledAsset?: string; filledNote?: string;
  classification: 'Optional decoration' | 'Earned collectible' | 'Optional collector flask';
};
export const curiosities: DisplayObject[] = [
  {id:'rose-cloche',name:'Velvet Rose Cloche',asset:'SUPP-velvet_rose_cloche',description:'A velvet rose, kept beneath a jeweled glass dome.',classification:'Optional decoration'},
  {id:'venom-orchid',name:'Venom Orchid',asset:'SUPP-venom_orchid',description:'Deep crimson petals in an ornate little planter.',classification:'Optional decoration'},
  {id:'clockwork-dragonfly',name:'Clockwork Dragonfly',asset:'SUPP-premium_sparkworks_3',description:'Iridescent wings, delicate clockwork and a brass display stand.',classification:'Optional decoration'},
  {id:'magnetic-orrery',name:'Magnetic Orrery',asset:'SUPP-magnetic_orrery',description:'A tiny celestial arrangement of metal rings and a luminous crystal.',classification:'Optional decoration'},
  {id:'pocket-bubbler',name:'Pocket Bubbler',asset:'SUPP-premium_sparkworks_2',description:'Copper pipes, a round gauge and a bright green chamber.',classification:'Optional decoration'},
  {id:'mooncap-mushrooms',name:'Mooncap Mushrooms',asset:'SUPP-premium_apothecary_2',description:'A little cluster of jewel-colored mushrooms on a woodland base.',classification:'Optional decoration'},
  {id:'earned-curio',name:'An earned curiosity',asset:'CUSTOM-curio',description:'A little treasure for the shelf, earned through the collection. Its discovery is yours to make.',classification:'Earned collectible'},
  {id:'moonlit-keepsake',name:'A moonlit keepsake',asset:'KEEPSAKES-01',description:'An illustrated emblem from the collection. A memento of something discovered.',classification:'Earned collectible'},
];
export const collectorGlass: DisplayObject[] = [
  {id:'briarheart',name:'Briarheart',asset:'SUPP-COLLECTOR-briarheart',filledAsset:'FILLED-collector-briarheart-filled151',filledNote:'Actual renderer fill uses optional premium materials.',description:'Rose-like curves, golden briars and a little green at its heart.',classification:'Optional collector flask'},
  {id:'cathedral-tear',name:'Cathedral Tear',asset:'SUPP-COLLECTOR-cathedral_tear',filledAsset:'FILLED-collector-cathedral_tear-filled151',filledNote:'Fill shows core ingredients; the collector flask is optional premium.',description:'A slender teardrop held in an elaborate gothic setting.',classification:'Optional collector flask'},
  {id:'pressureglass',name:'Pressureglass',asset:'SUPP-COLLECTOR-pressureglass',filledAsset:'FILLED-collector-pressureglass-filled151',filledNote:'Actual renderer fill uses optional Stormglass and metallic materials.',description:'Clean glass, metal fittings and a delightfully mechanical little gauge.',classification:'Optional collector flask'},
];
export const materials = [
  {name:'Wispfire',asset:'SUPP-wispfire',note:'A jewel-bright jar',kind:'Optional premium'},
  {name:'Rose-gold Leaf',asset:'SUPP-rose_gold_leaf',note:'Metallic flakes',kind:'Optional premium'},
  {name:'Heart Confetti',asset:'SUPP-heart_confetti',note:'A little celebration',kind:'Optional premium'},
  {name:'Pearl Essence',asset:'INGREDIENT-pearl_essence',note:'Pearlescent inspiration',kind:'Core ingredient'},
  {name:'Star sand',asset:'INGREDIENT-star_sand',note:'A sprinkle of sparkle',kind:'Core ingredient'},
  {name:'Frostglass Syrup',asset:'SUPP-frostglass_syrup',note:'A luminous blue bottle',kind:'Core ingredient'},
];
export type ShopFamiliar = {
  id:string; name:string; asset:string; description:string;
  /** Individually approved single-frame pose, never an atlas or multi-frame strip. */
  greetingAsset?:string; celebrationAsset?:string; collection:string;
  acquisition:'Optional companion'|'Optional chapter discovery reward'|'Core discovery companion';
  shopVisibleVerified:boolean; ownerApproved:boolean;
};
// Populate only from the verified shop roster and individually approved exports.
// Existing private bestiary references are NOT a source for this collection.
export const shopFamiliars: ShopFamiliar[] = [
  {
    "id": "nova",
    "name": "Nova",
    "asset": "SHOP-companion-nova-rest-shop151",
    "description": "A velvet-pawed astronomer.",
    "greetingAsset": "SHOP-companion-nova-greet-shop151",
    "celebrationAsset": "SHOP-companion-nova-celebrate-shop151",
    "collection": "Celestial Mischief",
    "acquisition": "Optional chapter discovery reward",
    "shopVisibleVerified": true,
    "ownerApproved": true
  },
  {
    "id": "orbit",
    "name": "Orbit",
    "asset": "SHOP-companion-orbit-rest-shop151",
    "description": "A pearl-white moon hare with long listening ears.",
    "greetingAsset": "SHOP-companion-orbit-greet-shop151",
    "celebrationAsset": "SHOP-companion-orbit-celebrate-shop151",
    "collection": "Celestial Mischief",
    "acquisition": "Optional chapter discovery reward",
    "shopVisibleVerified": true,
    "ownerApproved": true
  },
  {
    "id": "valentine",
    "name": "Valentine",
    "asset": "SHOP-companion-valentine-rest-shop151",
    "description": "A roseglass dragon with a soft spot for mischief.",
    "greetingAsset": "SHOP-companion-valentine-greet-shop151",
    "celebrationAsset": "SHOP-companion-valentine-celebrate-shop151",
    "collection": "Love & Little Curses",
    "acquisition": "Optional chapter discovery reward",
    "shopVisibleVerified": true,
    "ownerApproved": true
  },
  {
    "id": "thimble",
    "name": "Thimble",
    "asset": "SHOP-companion-thimble-rest-shop151",
    "description": "A shy patchwork mouse who mends little hearts.",
    "greetingAsset": "SHOP-companion-thimble-greet-shop151",
    "celebrationAsset": "SHOP-companion-thimble-celebrate-shop151",
    "collection": "Love & Little Curses",
    "acquisition": "Optional chapter discovery reward",
    "shopVisibleVerified": true,
    "ownerApproved": true
  },
  {
    "id": "nimbus",
    "name": "Nimbus",
    "asset": "SHOP-companion-nimbus-rest-shop151",
    "description": "A silver-cloud kitten with a bright lightning tail.",
    "greetingAsset": "SHOP-companion-nimbus-greet-shop151",
    "celebrationAsset": "SHOP-companion-nimbus-celebrate-shop151",
    "collection": "Stormglass",
    "acquisition": "Optional chapter discovery reward",
    "shopVisibleVerified": true,
    "ownerApproved": true
  },
  {
    "id": "rumble",
    "name": "Rumble",
    "asset": "SHOP-companion-rumble-rest-shop151",
    "description": "A pocket thunderbird with a very big opinion of its little wings.",
    "greetingAsset": "SHOP-companion-rumble-greet-shop151",
    "celebrationAsset": "SHOP-companion-rumble-celebrate-shop151",
    "collection": "Stormglass",
    "acquisition": "Optional chapter discovery reward",
    "shopVisibleVerified": true,
    "ownerApproved": true
  },
  {
    "id": "bonbon",
    "name": "Bonbon",
    "asset": "SHOP-companion-bonbon-rest-shop151",
    "description": "A caramel kitten with sugar-crystal fur and a raspberry bow.",
    "greetingAsset": "SHOP-companion-bonbon-greet-shop151",
    "celebrationAsset": "SHOP-companion-bonbon-celebrate-shop151",
    "collection": "Enchanted Confections",
    "acquisition": "Optional chapter discovery reward",
    "shopVisibleVerified": true,
    "ownerApproved": true
  },
  {
    "id": "truffle",
    "name": "Truffle",
    "asset": "SHOP-companion-truffle-rest-shop151",
    "description": "A shy candy-winged moth with crystalline wing edges.",
    "greetingAsset": "SHOP-companion-truffle-greet-shop151",
    "celebrationAsset": "SHOP-companion-truffle-celebrate-shop151",
    "collection": "Enchanted Confections",
    "acquisition": "Optional chapter discovery reward",
    "shopVisibleVerified": true,
    "ownerApproved": true
  },
  {
    "id": "hush",
    "name": "Hush",
    "asset": "SHOP-companion-hush-rest-shop151",
    "description": "Practices saying boo. Usually settles for a very quiet hello.",
    "greetingAsset": "SHOP-companion-hush-greet-shop151",
    "celebrationAsset": "SHOP-companion-hush-celebrate-shop151",
    "collection": "Core discoveries",
    "acquisition": "Core discovery companion",
    "shopVisibleVerified": true,
    "ownerApproved": true
  },
  {
    "id": "pip",
    "name": "Pip",
    "asset": "PIP-GUIDE-REST",
    "description": "A tiny bat with a grand entrance. Sneezes first. Takes a bow anyway.",
    "greetingAsset": "PIP-GUIDE-GREET",
    "celebrationAsset": "PIP-GUIDE-CELEBRATE",
    "collection": "Core discoveries",
    "acquisition": "Core discovery companion",
    "shopVisibleVerified": true,
    "ownerApproved": true
  }
];
export const visibleShopFamiliars = (entries:ShopFamiliar[]) => entries.filter(x => x.ownerApproved && x.shopVisibleVerified);
export type UpcomingPreview = {
  id:string; title:string; description:string; asset:string;
  category:'Collection'|'Companion'|'Ingredient'|'Decoration'|'Laboratory';
  status:'In development'|'Coming later'; ownerApproved:boolean;
};
// Upcoming illustrations are owner-review-only; no public selection is authorized.
export const upcomingContent: UpcomingPreview[] = [];
export const visibleUpcomingContent = (entries:UpcomingPreview[]) => entries.filter(x => x.ownerApproved);

export const materialTakes = [
 {asset:'EFFECT-effect-wispfire-151',title:'Wispfire',description:'Optional premium material · Actual desktop gameplay.'},
 {asset:'EFFECT-effect-metallic-leaf-151',title:'Rose-gold Leaf',description:'Optional premium material · Actual desktop gameplay.'},
 {asset:'EFFECT-effect-confetti-151',title:'Heart Confetti',description:'Optional premium material · Actual desktop gameplay.'},
 {asset:'EFFECT-effect-pearlescence-151',title:'Pearl Essence',description:'Core discovery ingredient · Actual desktop gameplay.'},
];
