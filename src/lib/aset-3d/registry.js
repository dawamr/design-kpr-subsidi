export var ASSET_REGISTRY={};
export var ASSET_ORDER=[];
export var ASSET_CATEGORIES=["Kasur","Jendela","Pintu","Furnitur","Dapur & Kamar Mandi"];
export function registerAsset(def){ASSET_REGISTRY[def.id]=def;ASSET_ORDER.push(def.id);}
export function assetDef(id){return ASSET_REGISTRY[id];}
