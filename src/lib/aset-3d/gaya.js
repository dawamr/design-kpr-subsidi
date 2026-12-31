/* pemetaan gaya desain -> aset & varian (data-driven, bukan hardcode halaman) */
export var STYLE_ASSETS={
  "Minimalis Modern":{bedMain:"kasur-queen",bedChild:"kasur-single",window:"jendela-geser",
    windowSide:"jendela-casement",door:"pintu-panel-kayu",innerDoor:"pintu-panel-kayu",
    bathDoor:"pintu-pvc",variant:0,frameVariant:0,grille:true,sofaVariant:0},
  "Japandi":{bedMain:"kasur-platform",bedChild:"kasur-platform",window:"jendela-geser",
    windowSide:"jendela-geser",door:"pintu-panel-kayu",innerDoor:"pintu-geser",
    bathDoor:"pintu-pvc",variant:0,frameVariant:2,grille:false,sofaVariant:1},
  "Tropis Modern":{bedMain:"dipan-kayu",bedChild:"kasur-single",window:"jendela-jalusi",
    windowSide:"jendela-jalusi",door:"pintu-panel-kayu",innerDoor:"pintu-panel-kayu",
    bathDoor:"pintu-pvc",variant:0,frameVariant:0,grille:true,sofaVariant:0,roster:true},
  "Industrial":{bedMain:"kasur-platform",bedChild:"kasur-tingkat",window:"jendela-kaca-mati",
    windowSide:"jendela-kaca-mati",door:"pintu-kaca-aluminium",innerDoor:"pintu-geser",
    bathDoor:"pintu-pvc",variant:2,frameVariant:1,grille:false,sofaVariant:2},
  "Skandinavia":{bedMain:"kasur-platform",bedChild:"kasur-single",window:"jendela-casement",
    windowSide:"jendela-casement",door:"pintu-panel-kayu",innerDoor:"pintu-panel-kayu",
    bathDoor:"pintu-pvc",variant:0,frameVariant:0,grille:false,sofaVariant:1},
  "Klasik Modern":{bedMain:"dipan-kayu",bedChild:"kasur-queen",window:"jendela-lengkung",
    windowSide:"jendela-casement",door:"pintu-kupu-tarung",innerDoor:"pintu-panel-kayu",
    bathDoor:"pintu-pvc",variant:1,frameVariant:2,grille:true,sofaVariant:1}
};
export function styleAssets(d){return STYLE_ASSETS[d.style]||STYLE_ASSETS["Minimalis Modern"];}
