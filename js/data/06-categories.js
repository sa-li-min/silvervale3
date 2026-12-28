// A001-06 bagCategory + priceFor
const BAG_TABS=["Materials","Items","Gear"];const GEAR_SLOTS=new Set(["Body","Head","Cape","Bag","Feet","Left Hand","Right Hand","Mount"]);const EQUIP_SLOTS=new Set(["Body","Head","Cape","Bag","Feet","Left Hand","Right Hand","Mount","Food","Potion"]);const ITEM_SLOTS=new Set(["Food","Potion","Decor"]);
function bagCategory(fullKey){let p=parseItem(fullKey);if(HASIL_NAMES.has(p.name))return "Materials";let rec=recipeForItem(fullKey);if(rec){if(GEAR_SLOTS.has(rec.slot))return "Gear";if(ITEM_SLOTS.has(rec.slot))return "Items";return "Items"}return "Materials"}
function priceFor(fullKey){let base=parseItem(fullKey).name;return BASE_PRICE[base]||20}
