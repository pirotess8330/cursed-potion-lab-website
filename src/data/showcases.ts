/** Public presentation data only. No recipes, secret identities or commerce IDs. */
export type DisplayObject = {
  id: string;
  name: string;
  asset: string;
  description: string;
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
  {id:'briarheart',name:'Briarheart',asset:'SUPP-COLLECTOR-briarheart',description:'Rose-like curves, golden briars and a little green at its heart.',classification:'Optional collector flask'},
  {id:'cathedral-tear',name:'Cathedral Tear',asset:'SUPP-COLLECTOR-cathedral_tear',description:'A slender teardrop held in an elaborate gothic setting.',classification:'Optional collector flask'},
  {id:'pressureglass',name:'Pressureglass',asset:'SUPP-COLLECTOR-pressureglass',description:'Clean glass, metal fittings and a delightfully mechanical little gauge.',classification:'Optional collector flask'},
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
  greetingAsset?:string;
  acquisition:'Optional companion'|'Optional chapter discovery reward';
  shopVisibleVerified:boolean; ownerApproved:boolean;
};
// Populate only from the verified shop roster and individually approved exports.
// Existing private bestiary references are NOT a source for this collection.
export const shopFamiliars: ShopFamiliar[] = [];
export const visibleShopFamiliars = (entries:ShopFamiliar[]) => entries.filter(x => x.ownerApproved && x.shopVisibleVerified);
export type UpcomingPreview = {
  id:string; title:string; description:string; asset:string;
  category:'Collection'|'Companion'|'Ingredient'|'Decoration'|'Laboratory';
  status:'In development'|'Coming later'; ownerApproved:boolean;
};
// No approved upcoming-art delivery yet: no public section or dead navigation.
export const upcomingContent: UpcomingPreview[] = [];
export const visibleUpcomingContent = (entries:UpcomingPreview[]) => entries.filter(x => x.ownerApproved);
