'use strict';
const $=id=>document.getElementById(id), canvas=$('world'),ctx=canvas.getContext('2d'),panel=$('panel');
const KEY='petal-paws-sanctuary-save-v3', LEGACY_KEYS=['petal-paws-sanctuary-save-v2','petal-paws-sanctuary-save-v1'], SAVEVERSION=1;
const AX_MORPHS=[
 {name:'Leucistic',group:'Core morphs',desc:'Pale pink-white skin, rosy gills and dark eyes.'},
 {name:'Lavender / Silver Dalmatian',group:'Pattern varieties',desc:'Silver-grey to muted lavender, with dark freckles. A trade name rather than a single standardized gene.'},
 {name:'Axanthic',group:'Core morphs',desc:'Silver to grey tones, with greatly reduced yellow pigment.'},
 {name:'Wild Type',group:'Core morphs',desc:'Olive-brown, dark mottling and gold flecks.'},
 {name:'Gold Albino',group:'Core morphs',desc:'Yellow-gold skin, delicate red gills and pale reddish eyes.'},
 {name:'Leucistic Albino',group:'Core morphs',desc:'Pink-white skin and rosy gills, with pink-red eyes.'},
 {name:'Black',group:'Core morphs',desc:'Dark charcoal-black skin and glossy dark eyes.'},
 {name:'Copper',group:'Core morphs',desc:'Warm cinnamon-brown skin and darker copper speckles.'},
 {name:'Freckled leucistic',group:'Pattern varieties',desc:'Also called dirty Lucy: a pale body with dark facial freckles.'},
 {name:'Piebald',group:'Pattern varieties',desc:'Pale body with large, irregular areas of dark pigment.'},
 {name:'Starburst wild type',group:'Pattern varieties',desc:'Wild-type colouring with notably abundant reflective gold flecks.'},
 {name:'White melanoid',group:'Compound morphs',desc:'Leucistic and melanoid combined; pale skin and dark eyes without an iris ring.'},
 {name:'Heavily marked melanoid',group:'Pattern varieties',desc:'Dark melanoid colouring with patches of lighter pigment.'},
 {name:'Mosaic',group:'Special varieties',desc:'Mixed dark and light pigment patterns; the patchwork itself is not a predictable inherited trait.',special:true,base:3},
 {name:'Chimera',group:'Special varieties',desc:'Two distinct cell lineages create contrasting colour regions. Not a predictable inherited pattern.',special:true,base:0},
 {name:'GFP leucistic',group:'Special varieties',desc:'Leucistic carrying the laboratory-derived GFP marker, shown under suitable blue-light excitation.',gfp:true,base:0},
 {name:'Copper melanoid',group:'Compound morphs',desc:'Copper brown combined with melanoid pigmentation.'},
 {name:'Axanthic albino',group:'Compound morphs',desc:'Paler cream-white tones with pinkish eyes and less yellow pigment.'},
 {name:'Melanoid albino',group:'Compound morphs',desc:'A combined albino and melanoid phenotype with pale skin.'},
 {name:'Blue-gilled leucistic',group:'Pattern varieties',desc:'Pale body with a subdued bluish-grey or violet gill hue; a trade description.'},
 {name:'GFP wild type',group:'Special varieties',desc:'A wild-type animal carrying GFP, shown with subtle fluorescence under blue light.',gfp:true,base:3},
 {name:'Enigma',group:'Special varieties',desc:'An unusual, poorly documented trade variety with dark, pale and reflective gold patches.',special:true,base:3},
 {name:'Firefly',group:'Special varieties',desc:'An artificially produced contrasting-tail pattern; it is not inherited. Available as a sanctuary rescue only.',special:true,base:0,rescue:true},
 {name:'Light copper',group:'Pattern varieties',desc:'A light sandy copper variation with brown freckles.'},
 {name:'Gold',desc:'Golden-yellow skin, peach gills and dark eyes.'}
];
// Stable saved colour IDs: retired morphs are still rendered for existing animals.
const AX_AVAILABLE=[0,3,5,24,4,6];
const AX_LEGACY_BASE=[0,6,6,3,4,5,6,24,0,0,3,0,6,3,0,0,6,5,4,0,3,3,0,24,24];
// Append-only horse variety IDs preserve previous chestnut/white saves.
const HORSE_VARIANTS=[{"breed":"Warmblood","coat":"Chestnut","adult":84,"baby":92,"atlas":"horseFamily","adultIndex":0,"babyIndex":1},{"breed":"Warmblood","coat":"Snow white","adult":88,"baby":96,"atlas":"horseFamily","adultIndex":3,"babyIndex":4},{"breed":"Warmblood","coat":"Bay","adult":530,"baby":541,"atlas":"horseBreedsA","adultIndex":0,"babyIndex":4},{"breed":"Warmblood","coat":"Black","adult":531,"baby":542,"atlas":"horseBreedsA","adultIndex":1,"babyIndex":5},{"breed":"Arabian","coat":"Dapple grey","adult":532,"baby":543,"atlas":"horseBreedsA","adultIndex":2,"babyIndex":6},{"breed":"Arabian","coat":"Chestnut","adult":533,"baby":544,"atlas":"horseBreedsA","adultIndex":3,"babyIndex":7},{"breed":"Friesian","coat":"Black","adult":534,"baby":545,"atlas":"horseBreedsB","adultIndex":0,"babyIndex":4},{"breed":"Clydesdale","coat":"Bay","adult":535,"baby":546,"atlas":"horseBreedsB","adultIndex":1,"babyIndex":5},{"breed":"Clydesdale","coat":"Black","adult":536,"baby":547,"atlas":"horseBreedsB","adultIndex":2,"babyIndex":6},{"breed":"Appaloosa","coat":"Leopard spotted","adult":537,"baby":548,"atlas":"horseBreedsB","adultIndex":3,"babyIndex":7},{"breed":"Appaloosa","coat":"Blanket spotted","adult":538,"baby":549,"atlas":"horseBreedsC","adultIndex":0,"babyIndex":3},{"breed":"Quarter Horse","coat":"Palomino","adult":539,"baby":550,"atlas":"horseBreedsC","adultIndex":1,"babyIndex":4},{"breed":"Quarter Horse","coat":"Buckskin","adult":540,"baby":551,"atlas":"horseBreedsC","adultIndex":2,"babyIndex":5}];
const HORSE_BREEDS=[...new Set(HORSE_VARIANTS.map(v=>v.breed))];
const horseVariant=c=>HORSE_VARIANTS[c]||HORSE_VARIANTS[0];
const horseColours=breed=>HORSE_VARIANTS.map((v,i)=>v.breed===breed?i:-1).filter(i=>i>=0);
const HORSE_REFS=Object.fromEntries(HORSE_VARIANTS.flatMap(v=>[[v.adult,[v.atlas,v.adultIndex]],[v.baby,[v.atlas,v.babyIndex]]]).concat([[528,['horseFamily',2]],[529,['horseFamily',5]]]));
const HORSE_BABY_IDS=new Set([...HORSE_VARIANTS.map(v=>v.baby),528,529]);
const DOG_BREEDS=["dalmatian","pug","staffy","collie","chihuahua","poodle","germanShepherd","goldenRetriever","labrador","cavalier","lapphund","saintBernard","newfoundland","corgi","cardiganCorgi"];
const DOG_REFS={"560":["dogsA",0],"561":["dogsA",1],"562":["dogsA",2],"563":["dogsA",3],"564":["dogsA",4],"565":["dogsA",5],"566":["dogsA",6],"567":["dogsA",7],"568":["dogsB",0],"569":["dogsB",1],"570":["dogsB",2],"571":["dogsB",3],"572":["dogsB",4],"573":["dogsB",5],"574":["dogsB",6],"575":["dogsB",7],"576":["dogsC",0],"577":["dogsC",1],"578":["dogsC",2],"579":["dogsC",3],"580":["dogsC",4],"581":["dogsC",5],"582":["dogsD",0],"583":["dogsD",1],"584":["dogsD",2],"585":["dogsD",3],"586":["dogsD",4],"587":["dogsD",5],"588":["dogsE",0],"589":["dogsE",1],"590":["dogsE",2],"591":["dogsE",3],"592":["dogsE",4],"593":["dogsE",5],"594":["dogsE",6],"595":["dogsE",7],"596":["dogsF",0],"597":["dogsF",1],"598":["dogsF",2],"599":["dogsF",3],"600":["dogsF",4],"601":["dogsF",5],"602":["dogsF",6],"603":["dogsF",7],"604":["dogsG",0],"605":["dogsG",1],"606":["dogsG",2],"607":["dogsG",3],"608":["dogsG",4],"609":["dogsG",5],"610":["dogsH",0],"611":["dogsH",1],"612":["dogsH",2],"613":["dogsH",3],"614":["dogsI",0],"615":["dogsI",1],"616":["dogsI",2],"617":["dogsI",3],"618":["dogsI",4],"619":["dogsI",5],"620":["dogsI",6],"621":["dogsI",7],"622":["dogsJ",0],"623":["dogsJ",1],"624":["dogsJ",2],"625":["dogsJ",3],"626":["dogsJ",4],"627":["dogsJ",5],"628":["dogsJ",6],"629":["dogsJ",7],"630":["dogsK",0],"631":["dogsK",1],"632":["dogsK",2],"633":["dogsK",3],"634":["dogsK",4],"635":["dogsK",5],"636":["dogsK",6],"637":["dogsK",7]};
const DOG_BABIES={"560":564,"561":565,"562":566,"563":567,"568":572,"569":573,"570":574,"571":575,"576":579,"577":580,"578":581,"582":585,"583":586,"584":587,"588":592,"589":593,"590":594,"591":595,"596":600,"597":601,"598":602,"599":603,"604":607,"605":608,"606":609,"610":612,"611":613,"614":618,"615":619,"616":620,"617":621,"622":626,"623":627,"624":628,"625":629,"630":634,"631":635,"632":636,"633":637};
const DOG_BABY_IDS=new Set(Object.values(DOG_BABIES));
const REPTILE_TYPES=["ballPython","cornSnake","boaConstrictor","hognose","kingSnake","leopardGecko","crestedGecko","gargoyleGecko","tokayGecko","dayGecko","beardedDragon","nileCrocodile","saltwaterCrocodile"];
const SNAKE_TYPES=["ballPython","cornSnake","boaConstrictor","hognose","kingSnake"];
const CROCODILE_TYPES=["nileCrocodile","saltwaterCrocodile"];
const REPTILE_REFS={"638":["reptilesL",0],"639":["reptilesL",1],"640":["reptilesL",2],"641":["reptilesL",3],"642":["reptilesL",4],"643":["reptilesL",5],"644":["reptilesL",6],"645":["reptilesL",7],"646":["reptilesM",0],"647":["reptilesM",1],"648":["reptilesM",2],"649":["reptilesM",3],"650":["reptilesM",4],"651":["reptilesM",5],"652":["reptilesM",6],"653":["reptilesM",7],"654":["reptilesN",0],"655":["reptilesN",1],"656":["reptilesN",2],"657":["reptilesN",3],"658":["reptilesN",4],"659":["reptilesN",5],"660":["reptilesN",6],"661":["reptilesN",7],"662":["reptilesO",0],"663":["reptilesO",1],"664":["reptilesO",2],"665":["reptilesO",3],"666":["reptilesO",4],"667":["reptilesO",5],"668":["reptilesO",6],"669":["reptilesO",7]};
const REPTILE_BABIES={"638":642,"639":643,"640":644,"641":645,"646":650,"647":651,"648":652,"649":653,"654":658,"655":659,"656":660,"657":661,"662":666,"663":667,"664":668,"665":669};
const REPTILE_BABY_IDS=new Set(Object.values(REPTILE_BABIES));
const WILDLIFE_TYPES=["fennec","cheetah","seaTurtle","redPanda","lynx","meerkat","emperorPenguin","gentooPenguin","africanPenguin","littlePenguin","squirrel","raccoon","lemur","flamingo","peafowl","sloth","kangaroo","galapagosTortoise","aldabraTortoise","housecat","siamese","persian","scottishFold","devonRex"];
const WILDLIFE_AGES={"fennec":"Kit","cheetah":"Cub","seaTurtle":"Hatchling","redPanda":"Cub","lynx":"Kitten","meerkat":"Pup","emperorPenguin":"Chick","gentooPenguin":"Chick","africanPenguin":"Chick","littlePenguin":"Chick","squirrel":"Kit","raccoon":"Kit","lemur":"Infant","flamingo":"Chick","peafowl":"Peachick","sloth":"Infant","kangaroo":"Joey","galapagosTortoise":"Hatchling","aldabraTortoise":"Hatchling","housecat":"Kitten","siamese":"Kitten","persian":"Kitten","scottishFold":"Kitten","devonRex":"Kitten"};
const WILDLIFE_LAYOUTS={"fennec":"desertBurrows","cheetah":"zebra","seaTurtle":"seaTurtle","redPanda":"panda","lynx":"wolf","meerkat":"desertBurrows","emperorPenguin":"penguinIce","gentooPenguin":"penguinIce","africanPenguin":"penguinCoast","littlePenguin":"penguinCoast","squirrel":"wolf","raccoon":"wolf","lemur":"chimp","flamingo":"flamingoLagoon","peafowl":"deer","sloth":"chimp","kangaroo":"zebra","galapagosTortoise":"tortoise","aldabraTortoise":"tortoise","housecat":"housecatGarden","siamese":"housecatGarden","persian":"housecatGarden","scottishFold":"housecatGarden","devonRex":"housecatGarden"};
const WILDLIFE_REFS={"670":["wildlifeA",0],"671":["wildlifeA",1],"672":["wildlifeA",2],"673":["wildlifeA",3],"674":["wildlifeA",4],"675":["wildlifeA",5],"676":["wildlifeB",0],"677":["wildlifeB",1],"678":["wildlifeB",2],"679":["wildlifeB",3],"680":["wildlifeB",4],"681":["wildlifeB",5],"682":["faunaA",0],"683":["faunaA",1],"684":["faunaA",2],"685":["faunaA",3],"686":["faunaA",4],"687":["faunaA",5],"688":["faunaA",6],"689":["faunaA",7],"690":["faunaB",0],"691":["faunaB",1],"692":["faunaB",2],"693":["faunaB",3],"694":["faunaB",4],"695":["faunaB",5],"696":["faunaB",6],"697":["faunaB",7],"698":["faunaC",0],"699":["faunaC",1],"700":["faunaC",2],"701":["faunaC",3],"702":["faunaC",4],"703":["faunaC",5],"704":["faunaC",6],"705":["faunaC",7],"706":["faunaD",0],"707":["faunaD",1],"708":["faunaD",2],"709":["faunaD",3],"710":["faunaD",4],"711":["faunaD",5],"712":["moggyA",0],"713":["moggyA",1],"714":["moggyA",2],"715":["moggyA",3],"716":["moggyA",4],"717":["moggyA",5],"718":["moggyA",6],"719":["moggyA",7],"720":["moggyB",0],"721":["moggyB",1],"722":["moggyB",2],"723":["moggyB",3],"724":["moggyB",4],"725":["moggyB",5],"726":["moggyB",6],"727":["moggyB",7],"728":["moggyC",0],"729":["moggyC",1],"730":["moggyC",2],"731":["moggyC",3],"732":["moggyC",4],"733":["moggyC",5],"734":["moggyC",6],"735":["moggyC",7],"736":["pedigreeA",0],"737":["pedigreeA",1],"738":["pedigreeA",2],"739":["pedigreeA",3],"740":["pedigreeA",4],"741":["pedigreeA",5],"742":["pedigreeA",6],"743":["pedigreeA",7],"744":["pedigreeB",0],"745":["pedigreeB",1],"746":["pedigreeB",2],"747":["pedigreeB",3],"748":["pedigreeB",4],"749":["pedigreeB",5],"750":["pedigreeB",6],"751":["pedigreeB",7],"752":["pedigreeC",0],"753":["pedigreeC",1],"754":["pedigreeC",2],"755":["pedigreeC",3],"756":["pedigreeC",4],"757":["pedigreeC",5],"758":["pedigreeC",6],"759":["pedigreeC",7],"760":["pedigreeD",0],"761":["pedigreeD",1],"762":["pedigreeD",2],"763":["pedigreeD",3],"764":["pedigreeD",4],"765":["pedigreeD",5],"766":["pedigreeD",6],"767":["pedigreeD",7],"768":["giraffeRedo",0],"769":["giraffeRedo",1],"770":["giraffeRedo",2],"771":["giraffeRedo",3],"772":["bengalRedo",0],"773":["bengalRedo",1],"774":["bengalRedo",2],"775":["bengalRedo",3],"776":["bengalRedo",4],"777":["bengalRedo",5],"778":["bengalRedo",6],"779":["bengalRedo",7],"780":["maineRedo",0],"781":["maineRedo",1],"782":["maineRedo",2],"783":["maineRedo",3],"784":["cockatooRedo",0],"785":["cockatooRedo",1],"786":["cockatooRedo",2],"787":["cockatooRedo",3],"788":["cockatielRedo",0],"789":["cockatielRedo",1],"790":["cockatielRedo",2],"791":["cockatielRedo",3],"792":["cockatielRedo",4],"793":["cockatielRedo",5],"794":["rhinoRedo",0],"795":["rhinoRedo",1],"796":["rhinoRedo",2],"797":["rhinoRedo",3],"798":["deerRedo",0],"799":["deerRedo",1],"800":["deerRedo",2],"801":["deerRedo",3],"802":["deerRedo",4],"803":["deerRedo",5],"804":["deerRedo",6],"805":["deerRedo",7],"806":["deerRedo",8],"807":["foxRedo",0],"808":["foxRedo",1],"809":["foxRedo",2],"810":["foxRedo",3],"811":["ragdollRedo",0],"812":["ragdollRedo",1],"813":["ragdollRedo",2],"814":["ragdollRedo",3],"815":["lionheadRedo",0],"816":["lionheadRedo",1],"817":["lionheadRedo",2],"818":["lionheadRedo",3],"819":["lionheadRedo",4],"820":["lionheadRedo",5],"821":["dwarfRedo",0],"822":["dwarfRedo",1],"823":["dwarfRedo",2],"824":["dwarfRedo",3],"825":["dwarfRedo",4],"826":["dwarfRedo",5],"827":["chimpRedo",0],"828":["chimpRedo",1],"829":["chimpRedo",2],"830":["chimpRedo",3],"831":["hippoRedo",0],"832":["hippoRedo",1],"833":["hippoRedo",2],"834":["hippoRedo",3],"835":["sealRedo",0],"836":["sealRedo",1],"837":["sealRedo",2],"838":["sealRedo",3]};
const WILDLIFE_BABIES={"670":673,"671":674,"672":675,"676":679,"677":680,"678":681,"682":686,"683":687,"684":688,"685":689,"690":694,"691":695,"692":696,"693":697,"698":702,"699":703,"700":704,"701":705,"706":709,"707":710,"708":711,"712":716,"713":717,"714":718,"715":719,"720":724,"721":725,"722":726,"723":727,"728":732,"729":733,"730":734,"731":735,"736":740,"737":741,"738":742,"739":743,"744":748,"745":749,"746":750,"747":751,"752":756,"753":757,"754":758,"755":759,"760":764,"761":765,"762":766,"763":767,"768":770,"769":771,"772":776,"773":777,"774":778,"775":779,"780":782,"781":783,"784":786,"785":787,"788":791,"789":792,"790":793,"794":796,"795":797,"798":804,"799":805,"800":806,"807":809,"808":810,"811":813,"812":814,"815":818,"816":819,"817":820,"821":824,"822":825,"823":826,"827":829,"828":830,"831":833,"832":834,"835":837,"836":838};
const REDESIGNED_TYPES=["giraffe","bengal","mainecoon","cockatoo","bird","rhino","deer","fox","ragdoll","chimp","hippo","seal"];
const WILDLIFE_BABY_IDS=new Set(Object.values(WILDLIFE_BABIES));
const PENGUIN_TYPES=["emperorPenguin","gentooPenguin","africanPenguin","littlePenguin"];
const FAUNA_BIRDS=["emperorPenguin","gentooPenguin","africanPenguin","littlePenguin","flamingo","peafowl"];
const GIANT_TORTOISE_TYPES=["galapagosTortoise","aldabraTortoise"];
const SPECIES={
 siamese:{"name":"Siamese cat","habitat":"Siamese cottage garden","art":-1,"colors":["Seal point","Blue point","Chocolate point","Lilac point"],"sprites":[736,737,738,739],"cost":175,"food":"Cat food","desc":"A sunny cottage garden with elevated climbing shelves along the sides and a spacious open lawn for Siamese cats.","buildCost":245},
 persian:{"name":"Persian cat","habitat":"Persian cottage garden","art":-1,"colors":["White","Blue-grey","Golden shaded","Silver chinchilla"],"sprites":[744,745,746,747],"cost":190,"food":"Cat food","desc":"A cosy flowered garden with a sheltered bed, rear perches and a spacious clear lawn for fluffy Persians.","buildCost":265},
 scottishFold:{"name":"Scottish Fold","habitat":"Scottish Fold cottage garden","art":-1,"colors":["Blue-grey","Silver tabby","Golden brown tabby","Cream & white"],"sprites":[752,753,754,755],"cost":170,"food":"Cat food","desc":"A calm cottage garden with sheltered resting spots and a spacious clear lawn.","buildCost":240},
 devonRex:{"name":"Devon Rex","habitat":"Devon Rex cottage garden","art":-1,"colors":["Black","Cream","Blue-grey","Tortoiseshell"],"sprites":[760,761,762,763],"cost":180,"food":"Cat food","desc":"A warm sheltered cat garden with climbing shelves along the rear and open space for playful Devon Rex cats.","buildCost":250},

 housecat:{"name":"Domestic shorthair (house cat)","habitat":"House cat cottage garden","art":-1,"colors":["Brown tabby","Silver tabby","Ginger tabby","Black & white tuxedo","Tortoiseshell","Calico","Black","White","Blue-grey","Dilute calico","Cream tabby","Tabby & white"],"sprites":[712,713,714,715,720,721,722,723,728,729,730,731],"cost":130,"food":"Cat food","desc":"A sunny cottage cat garden with shelter, side climbing perches and plenty of clear grassy space","buildCost":210},

 emperorPenguin:{"name":"Emperor penguin","habitat":"Emperor penguin ice coast","art":-1,"colors":["Black white & gold"],"sprites":[682],"cost":310,"food":"Fish","desc":"Spacious snowy banks beside a deep cold marine pool","buildCost":410},
 gentooPenguin:{"name":"Gentoo penguin","habitat":"Gentoo penguin ice coast","art":-1,"colors":["Black & white"],"sprites":[683],"cost":235,"food":"Fish","desc":"A roomy rocky ice coast with cold swimming water","buildCost":320},
 africanPenguin:{"name":"African penguin","habitat":"African penguin coastal reserve","art":-1,"colors":["Black & white banded"],"sprites":[684],"cost":210,"food":"Fish","desc":"A temperate coastal beach with nesting shelters and a marine pool","buildCost":295},
 littlePenguin:{"name":"Little blue penguin","habitat":"Little blue penguin coastal reserve","art":-1,"colors":["Slate blue"],"sprites":[685],"cost":160,"food":"Fish","desc":"A coastal reserve with small nesting burrows and a marine pool","buildCost":235},
 squirrel:{"name":"Squirrel","habitat":"Squirrel woodland","art":-1,"colors":["Red","Brown"],"sprites":[690,691],"cost":120,"food":"Seeds & Fruit","desc":"Woodland with tree cover, shelter and a clear forest floor","buildCost":195},
 raccoon:{"name":"Raccoon","habitat":"Raccoon woodland","art":-1,"colors":["Silver brown"],"sprites":[692],"cost":175,"food":"Fruit & Meaty feed & Insect feed","desc":"A peaceful woodland den and open clearing for foraging","buildCost":255},
 lemur:{"name":"Ring-tailed lemur","habitat":"Lemur rainforest","art":-1,"colors":["Grey & black ringed tail"],"sprites":[693],"cost":260,"food":"Fruit & Leafy greens & Leafy branches","desc":"A tropical forest clearing with rear climbing branches","buildCost":355},
 flamingo:{"name":"Greater flamingo","habitat":"Flamingo wading lagoon","art":-1,"colors":["Rosy pink"],"sprites":[698],"cost":240,"food":"Insect feed & Aquatic feed","desc":"A broad shallow wetland lagoon with grassy banks and clear wading space","buildCost":345},
 peafowl:{"name":"Indian peafowl (peacock)","habitat":"Peafowl garden","art":-1,"colors":["Indian blue"],"sprites":[699],"cost":210,"food":"Seeds & Insect feed & Leafy greens","desc":"A sheltered spacious bird garden with a large open clearing","buildCost":320},
 sloth:{"name":"Three-toed sloth","habitat":"Sloth rainforest","art":-1,"colors":["Warm brown"],"sprites":[701],"cost":255,"food":"Leafy branches & Leafy greens","desc":"A shady rainforest with climbing branches and clear space","buildCost":340},
 kangaroo:{"name":"Red kangaroo","habitat":"Kangaroo grassland","art":-1,"colors":["Reddish brown"],"sprites":[706],"cost":330,"food":"Hay & Leafy greens","desc":"A large open dry grassland with plenty of room to hop","buildCost":425},
 galapagosTortoise:{"name":"Galápagos giant tortoise","habitat":"Galápagos tortoise sun reserve","art":-1,"colors":["Dark domed shell"],"sprites":[707],"cost":380,"food":"Leafy greens & Hay & Wildflowers","desc":"An expansive warm sun garden with giant tortoise-sized open ground","buildCost":475},
 aldabraTortoise:{"name":"Aldabra giant tortoise","habitat":"Aldabra tortoise sun reserve","art":-1,"colors":["Charcoal domed shell"],"sprites":[708],"cost":410,"food":"Leafy greens & Hay & Wildflowers","desc":"An expansive island-style sunny reserve for giant tortoises","buildCost":510},

 fennec:{"name":"Fennec fox","habitat":"Fennec desert burrows","art":-1,"colors":["Sandy cream"],"sprites":[670],"cost":165,"food":"Meaty feed & Insect feed & Fruit","desc":"Warm desert sand, shaded burrows and ample space to explore","buildCost":235},
 cheetah:{"name":"Cheetah","habitat":"Cheetah savannah reserve","art":-1,"colors":["Golden spotted"],"sprites":[671],"cost":350,"food":"Meaty feed","desc":"A broad dry savannah with clear space to run and rest","buildCost":440},
 seaTurtle:{"name":"Green sea turtle","habitat":"Sea turtle reef aquarium","art":-1,"colors":["Olive green"],"sprites":[672],"cost":255,"food":"Sea grass & Leafy greens","desc":"A clear fully underwater marine aquarium with sea grass and room to swim","buildCost":350},
 redPanda:{"name":"Red panda","habitat":"Red panda bamboo woodland","art":-1,"colors":["Rust red"],"sprites":[676],"cost":265,"food":"Bamboo & Fruit","desc":"A peaceful bamboo grove with shelter and open ground","buildCost":335},
 lynx:{"name":"Eurasian lynx","habitat":"Lynx forest reserve","art":-1,"colors":["Tawny spotted"],"sprites":[677],"cost":255,"food":"Meaty feed","desc":"A woodland retreat with a sheltered den and open woodland floor","buildCost":335},
 meerkat:{"name":"Meerkat","habitat":"Meerkat desert burrows","art":-1,"colors":["Sandy brown"],"sprites":[678],"cost":145,"food":"Insect feed & Meaty feed","desc":"A sunny sandy burrow garden with plenty of clear sand for meerkats to explore","buildCost":210},

 ballPython:{"name":"Ball python","habitat":"Ball python tropical vivarium","art":-1,"colors":["Normal","Banana"],"sprites":[638,647],"cost":155,"food":"Meaty feed","desc":"A roomy planted vivarium with rear climbing branches, sheltered hides and an unobstructed forest floor","buildCost":240},
 cornSnake:{"name":"Corn snake","habitat":"Corn snake woodland vivarium","art":-1,"colors":["Orange saddle"],"sprites":[639],"cost":135,"food":"Meaty feed","desc":"A roomy planted vivarium with rear climbing branches, sheltered hides and an unobstructed forest floor","buildCost":215},
 boaConstrictor:{"name":"Boa constrictor","habitat":"Boa tropical vivarium","art":-1,"colors":["Red-tailed"],"sprites":[640],"cost":245,"food":"Meaty feed","desc":"A roomy planted vivarium with rear climbing branches, sheltered hides and an unobstructed forest floor","buildCost":320},
 hognose:{"name":"Western hognose snake","habitat":"Hognose desert vivarium","art":-1,"colors":["Wild type"],"sprites":[641],"cost":135,"food":"Meaty feed","desc":"A warm, spacious arid vivarium with sandy substrate, a basking spot, rear hide and clear floor","buildCost":205},
 kingSnake:{"name":"California kingsnake","habitat":"Kingsnake arid vivarium","art":-1,"colors":["Black & white banded"],"sprites":[646],"cost":155,"food":"Meaty feed","desc":"A warm, spacious arid vivarium with sandy substrate, a basking spot, rear hide and clear floor","buildCost":225},
 leopardGecko:{"name":"Leopard gecko","habitat":"Leopard gecko desert vivarium","art":-1,"colors":["Spotted"],"sprites":[648],"cost":125,"food":"Insect feed","desc":"A warm, spacious arid vivarium with sandy substrate, a basking spot, rear hide and clear floor","buildCost":200},
 crestedGecko:{"name":"Crested gecko","habitat":"Crested gecko rainforest vivarium","art":-1,"colors":["Orange harlequin"],"sprites":[649],"cost":135,"food":"Insect feed & Fruit nectar & Fruit","desc":"A roomy planted vivarium with rear climbing branches, sheltered hides and an unobstructed forest floor","buildCost":205},
 gargoyleGecko:{"name":"Gargoyle gecko","habitat":"Gargoyle gecko rainforest vivarium","art":-1,"colors":["Reticulated tan"],"sprites":[654],"cost":155,"food":"Insect feed & Fruit nectar & Fruit","desc":"A roomy planted vivarium with rear climbing branches, sheltered hides and an unobstructed forest floor","buildCost":225},
 tokayGecko:{"name":"Tokay gecko","habitat":"Tokay tropical vivarium","art":-1,"colors":["Blue & orange spotted"],"sprites":[655],"cost":160,"food":"Insect feed","desc":"A roomy planted vivarium with rear climbing branches, sheltered hides and an unobstructed forest floor","buildCost":230},
 dayGecko:{"name":"Madagascar giant day gecko","habitat":"Day gecko tropical vivarium","art":-1,"colors":["Green & red"],"sprites":[656],"cost":165,"food":"Insect feed & Fruit nectar & Fruit","desc":"A roomy planted vivarium with rear climbing branches, sheltered hides and an unobstructed forest floor","buildCost":245},
 beardedDragon:{"name":"Bearded dragon","habitat":"Bearded dragon desert vivarium","art":-1,"colors":["Wild type","Citrus yellow","Red"],"sprites":[657,662,663],"cost":165,"food":"Leafy greens & Insect feed","desc":"A warm, spacious arid vivarium with sandy substrate, a basking spot, rear hide and clear floor","buildCost":240},
 nileCrocodile:{"name":"Nile crocodile","habitat":"Nile crocodile river reserve","art":-1,"colors":["Olive brown"],"sprites":[664],"cost":490,"food":"Meaty feed & Fish","desc":"A large secure wetland with clear water and broad sandy banks for basking","buildCost":575},
 saltwaterCrocodile:{"name":"Saltwater crocodile","habitat":"Saltwater crocodile estuary reserve","art":-1,"colors":["Grey-green"],"sprites":[665],"cost":560,"food":"Meaty feed & Fish","desc":"A large secure wetland with clear water and broad sandy banks for basking","buildCost":640},

 saintBernard:{"name":"Saint Bernard","habitat":"Saint Bernard lodge garden","art":-1,"colors":["Mahogany & white"],"sprites":[614],"cost":265,"food":"Dog biscuits & meaty feed","desc":"A spacious country lodge with a broad unobstructed lawn for these giant dogs and their puppies","buildCost":370},
 newfoundland:{"name":"Newfoundland","habitat":"Newfoundland woodland lodge","art":-1,"colors":["Black","Chocolate","Landseer · Black & white"],"sprites":[615,616,617],"cost":260,"food":"Dog biscuits & meaty feed","desc":"A spacious country lodge with a broad unobstructed lawn for these giant dogs and their puppies","buildCost":365},
 corgi:{"name":"Pembroke Welsh Corgi","habitat":"Pembroke Corgi cottage garden","art":-1,"colors":["Red & white","Fawn & white","Sable & white","Black-headed tricolour","Red-headed tricolour"],"sprites":[622,623,624,625,630],"cost":155,"food":"Dog biscuits & meaty feed","desc":"A cosy low-door cottage garden with a clear open lawn for low-slung corgis and their puppies","buildCost":225},
 cardiganCorgi:{"name":"Cardigan Welsh Corgi","habitat":"Cardigan Corgi cottage garden","art":-1,"colors":["Blue merle & white","Brindle & white","Black & white"],"sprites":[631,632,633],"cost":165,"food":"Dog biscuits & meaty feed","desc":"A cosy low-door cottage garden with a clear open lawn for low-slung corgis and their puppies","buildCost":240},

 lapphund:{"name":"Finnish Lapphund","habitat":"Finnish Lapphund woodland garden","art":-1,"colors":["Cream","Black & tan","Wolf sable","Brown & tan","Black & white"],"sprites":[604,605,606,610,611],"cost":185,"food":"Dog biscuits & meaty feed","desc":"A cosy woodland cottage garden with shelter and a spacious open lawn for Finnish Lapphunds and their puppies","buildCost":280},
 dalmatian:{"name":"Dalmatian","habitat":"Dalmatian exercise garden","art":-1,"colors":["Black spotted"],"sprites":[560],"cost":180,"food":"Dog biscuits & meaty feed","desc":"A cosy cottage with a clear lawn and space to play for dalmatians and their puppies","buildCost":285},
 pug:{"name":"Pug","habitat":"Pug cottage garden","art":-1,"colors":["Fawn"],"sprites":[561],"cost":150,"food":"Dog biscuits & meaty feed","desc":"A cosy cottage with a clear lawn and space to play for pugs and their puppies","buildCost":220},
 staffy:{"name":"Staffordshire bull terrier","habitat":"Staffy play garden","art":-1,"colors":["Blue"],"sprites":[562],"cost":165,"food":"Dog biscuits & meaty feed","desc":"A cosy cottage with a clear lawn and space to play for staffordshire bull terriers and their puppies","buildCost":250},
 collie:{"name":"Border collie","habitat":"Border collie agility garden","art":-1,"colors":["Black & white"],"sprites":[563],"cost":175,"food":"Dog biscuits & meaty feed","desc":"A cosy cottage with a clear lawn and space to play for border collies and their puppies","buildCost":275},
 chihuahua:{"name":"Chihuahua","habitat":"Chihuahua cottage garden","art":-1,"colors":["Smooth coat · Fawn & white","Long coat · Cream & tan"],"sprites":[568,569],"cost":135,"food":"Dog biscuits & meaty feed","desc":"A cosy cottage with a clear lawn and space to play for chihuahuas and their puppies","buildCost":205},
 poodle:{"name":"Standard poodle","habitat":"Poodle garden","art":-1,"colors":["Apricot","Black","White","Chocolate","Silver","Cream","Red"],"sprites":[570,590,591,596,597,598,599],"cost":185,"food":"Dog biscuits & meaty feed","desc":"A cosy cottage with a clear lawn and space to play for standard poodles and their puppies","buildCost":280},
 germanShepherd:{"name":"German shepherd","habitat":"German shepherd exercise garden","art":-1,"colors":["Black & tan"],"sprites":[571],"cost":215,"food":"Dog biscuits & meaty feed","desc":"A cosy cottage with a clear lawn and space to play for german shepherds and their puppies","buildCost":310},
 goldenRetriever:{"name":"Golden retriever","habitat":"Golden retriever meadow","art":-1,"colors":["Golden"],"sprites":[576],"cost":195,"food":"Dog biscuits & meaty feed","desc":"A cosy cottage with a clear lawn and space to play for golden retrievers and their puppies","buildCost":290},
 labrador:{"name":"Labrador retriever","habitat":"Labrador exercise garden","art":-1,"colors":["Yellow","Chocolate","Black"],"sprites":[577,588,589],"cost":190,"food":"Dog biscuits & meaty feed","desc":"A cosy cottage with a clear lawn and space to play for labrador retrievers and their puppies","buildCost":285},
 cavalier:{"name":"Cavalier King Charles spaniel","habitat":"Cavalier cottage garden","art":-1,"colors":["Blenheim","Black & tan","Ruby","Tricolour"],"sprites":[578,582,583,584],"cost":165,"food":"Dog biscuits & meaty feed","desc":"A cosy cottage with a clear lawn and space to play for cavalier king charles spaniels and their puppies","buildCost":240},

 unicorn:{name:'Unicorn',habitat:'Pearlblossom meadow',art:-1,colors:['Pearl white','Rose quartz','Lilac mist','Midnight starlight'],sprites:[512,513,514,515],food:'Hay & moonfruit',desc:'A spacious enchanted meadow with pearly arches and flowering trees for unicorns and foals',buildCost:495,magical:true},
 pomacorn:{name:'Pomacorn',habitat:'Petalhorn cottage garden',art:-1,colors:['Pearl white','Golden apricot','Lilac mist','Moonlight charcoal'],sprites:[520,521,522,523],food:'Dog biscuits & meaty feed',desc:'A magical cottage garden with a broad open lawn for fluffy little Pomacorns',buildCost:390,magical:true},
 dachshund:{name:'Dachshund',habitat:'Dachshund cottage garden',art:-1,colors:['Smooth · Red','Smooth · Black & tan','Smooth · Chocolate & tan','Smooth · Silver dapple','Long-haired · Red','Long-haired · Black & tan','Long-haired · Cream','Long-haired · Silver dapple'],sprites:[467,468,469,470,479,480,481,482],cost:165,food:'Dog biscuits & meaty feed',desc:'A cosy low-door cottage with a spacious flat lawn for smooth and long-haired dachshunds and their puppies',buildCost:245},
 eagle:{name:'Eagle',habitat:'Mountain eagle aviary',art:-1,colors:['Bald eagle','Golden eagle','Harpy eagle','Steller’s sea eagle','White-tailed eagle','Martial eagle'],sprites:[491,492,493,497,498,499],cost:380,food:'Meaty feed & fish',desc:'A broad alpine flight sanctuary with shelter, rocky roosts and an open clearing for eagles and eaglets',buildCost:430},
 narwhal:{name:'Narwhal',habitat:'Arctic narwhal lagoon',art:-1,colors:['Mottled slate grey','Pale pearl grey','Charcoal mottled'],sprites:[503,504,505],cost:525,food:'Fish',desc:'A spacious Arctic marine reserve with a clear underwater swimming area and icy shoreline for narwhals and calves',buildCost:595},

 hedgehog:{"name": "Hedgehog", "habitat": "Hedgehog woodland", "art": -1, "colors": ["Brown", "Cream"], "sprites": [347, 348], "cost": 125, "food": "Insects & meaty feed", "desc": "A sheltered woodland floor with leaf litter, logs and cosy little hides", "buildCost": 185},
 squid:{"name": "Squid", "habitat": "Saltwater aquarium", "art": -1, "colors": ["Rosy pink", "Pearl blue"], "sprites": [349, 350], "cost": 190, "food": "Fish", "desc": "A glass marine tank with submerged rocks, seaweed and open swimming water", "buildCost": 285},
 chicken:{"name": "Bantam chicken", "habitat": "Bantam chicken coop", "art": -1, "colors": ["Farm bantam · Red-brown", "Silkie · White", "Orpington · Buff", "Araucana · Blue", "Farm bantam · Gold-laced", "Farm bantam · Silver-laced", "Farm bantam · Black", "Farm bantam · Speckled", "Silkie · Black", "Silkie · Lavender", "Silkie · Buff", "Silkie · Splash", "Orpington · Lavender", "Orpington · Blue", "Orpington · Gold-laced", "Orpington · Silver-laced", "Araucana · Lavender", "Araucana · Black", "Araucana · White", "Araucana · Silver duckwing"], "sprites": [355, 356, 357, 358, 387, 388, 389, 390, 395, 396, 397, 398, 403, 404, 405, 406, 411, 412, 413, 414], "cost": 120, "food": "Seeds, pellets & greens", "desc": "A grassy chicken run with a cosy nesting coop for all four bantam breeds", "buildCost": 190},
 pigeon:{"name": "Pigeon", "habitat": "Pigeon aviary", "art": -1, "colors": ["Blue", "Red", "Black", "White", "Yellow", "Silver", "Cream", "Brown", "Lavender", "Opal", "Mealy", "T-pattern"], "sprites": [363, 364, 365, 366, 367, 368, 375, 376, 377, 378, 379, 380], "cost": 135, "food": "Seeds & pellets", "desc": "A timber dovecote and airy mesh aviary with sheltered nesting spots", "buildCost": 220},
 gembutterfly:{name:'Gemstone butterfly',habitat:'Moonpetal butterfly garden',art:-1,colors:[],sprites:[],food:'Flower nectar',desc:'An airy enchanted flower garden with a broad clear lawn, magical nectar flowers and leafy host plants for butterflies and caterpillars',buildCost:285,magical:true},
 gemwolf:{name:'Gemstone wolf',habitat:'Moonshadow wolf grove',art:-1,colors:[],sprites:[],food:'Meaty feed',desc:'A spacious enchanted pine woodland with a glowing rocky den and a broad grassy clearing for gemstone wolves and pups',buildCost:325,magical:true},
 gemaxolotl:{name:'Gemstone axolotl',habitat:'Moonlit crystal aquarium',art:-1,colors:[],sprites:[],food:'Aquatic feed',desc:'A sparkling freshwater aquarium with a clear underwater swimming area for magical axolotls and hatchlings',buildCost:300,magical:true},
 gemfox:{name:'Gemstone fox',habitat:'Starlit fox glade',art:-1,colors:[],sprites:[],food:'Meaty feed',desc:'A luminous woodland den with an open grassy clearing for all six gemstone fox forms and kits',buildCost:285,magical:true},
 gemrabbit:{name:'Gemstone lop',habitat:'Crystal burrow',art:-1,colors:[],sprites:[],food:'Leafy greens',desc:'A glowing Petalveil garden for all six gemstone lop forms, including babies',buildCost:260,magical:true},
 mouse:{"name":"Mouse","habitat":"Mouse burrow garden","art":-1,"colors":["White","Golden agouti","Black & white pied"],"sprites":[275,276,277],"cost":85,"food":"Seeds & leafy greens","desc":"A cosy burrow garden with nesting hideouts and climbing branches","buildCost":140},
 rat:{"name":"Rat","habitat":"Rat climbing garden","art":-1,"colors":["Grey hooded","Chocolate brown","Cream dumbo"],"sprites":[281,282,283],"cost":105,"food":"Seeds & leafy greens","desc":"A leafy garden with hammocks, ramps and climbing bridges","buildCost":165},
 gerbil:{"name":"Gerbil","habitat":"Gerbil burrow garden","art":-1,"colors":["Golden agouti","Sandy cream","Black"],"sprites":[287,288,289],"cost":95,"food":"Seeds & greens","desc":"A deep sandy garden with burrowing tunnels and driftwood","buildCost":155},
 chinchilla:{"name":"Chinchilla","habitat":"Chinchilla rock garden","art":-1,"colors":["Silver grey","Ebony","Beige"],"sprites":[293,294,295],"cost":145,"food":"Hay & leafy greens","desc":"A sheltered dry rock garden with ledges, cosy hides and dust baths","buildCost":210},
 sugarglider:{"name":"Sugar glider","habitat":"Sugar glider canopy","art":-1,"colors":["Standard grey","Leucistic white","Creamino"],"sprites":[299,300,301],"cost":180,"food":"Fruit, nectar & insects","desc":"A tall airy mesh canopy with branches, rope bridges and sleeping pouches","buildCost":245},
 hamster:{"name":"Hamster","habitat":"Hamster cottage garden","art":-1,"colors":["Golden","Cream","Black & white banded"],"sprites":[305,306,307],"cost":90,"food":"Seeds & leafy greens","desc":"Deep bedding, nesting hideouts, tunnels and a solid running wheel","buildCost":150},
 guineapig:{"name":"Guinea pig","habitat":"Guinea pig meadow","art":-1,"colors":["Peruvian · Agouti","Peruvian · Himalayan","Peruvian · Normal (solid ginger)","Peruvian · Patched","Teddy · Agouti","Teddy · Himalayan","Teddy · Normal (solid ginger)","Teddy · Patched","Short coat · Agouti","Short coat · Himalayan","Short coat · Normal (solid ginger)","Short coat · Patched"],"sprites":[311,312,313,314,319,320,321,322,327,328,329,330],"cost":120,"food":"Hay, greens & carrots","desc":"A grassy meadow with hay racks, cosy huts and short tunnels","buildCost":185},
 rabbit:{name:'Lop rabbit',habitat:'Rabbit meadow',art:4,colors:['Caramel & white','Cream','Silver'],sprites:[3,4,5],cost:110,food:'Leafy greens',desc:'Grassy meadow with a burrow',buildCost:170},
 uprightRabbit:{name:'Upright-eared rabbit',habitat:'Clover hollow',art:-1,colors:['Lionhead · Cream','Lionhead · Caramel & white','Lionhead · Silver','Netherland Dwarf · Cream','Netherland Dwarf · Caramel & white','Netherland Dwarf · Silver'],sprites:[815,816,817,821,822,823],cost:145,food:'Leafy greens',desc:'A willow-fenced meadow for Lionheads and Netherland Dwarfs',buildCost:210},
 butterfly:{name:'Butterfly',habitat:'Butterfly garden',art:-1,colors:['Monarch','Blue Morpho','Peacock','Old World Swallowtail','Painted Lady','Glasswing'],sprites:[140,141,142,143,144,145],cost:125,food:'Flower nectar',desc:'A sunny flight garden with nectar flowers and leafy host plants',buildCost:205},
 dog:{name:'Pomeranian',habitat:'Pom garden',art:5,colors:['Snow white','Apricot','Charcoal'],sprites:[12,1,2],cost:150,food:'Dog biscuits',desc:'A grassy garden and cosy kennel',buildCost:220},
 axolotl:{name:'Axolotl',habitat:'Axolotl pond',art:6,colors:AX_MORPHS.map(m=>m.name),sprites:AX_MORPHS.map((m,i)=>13+i),cost:140,food:'Aquatic feed',desc:'Cool water, rocks and hiding spots',buildCost:200},
 bird:{name:'Cockatiel',habitat:'Cockatiel aviary',art:7,colors:['Pearl grey','Buttercream','Silver pied'],sprites:[788,789,790],cost:140,food:'Seeds & greens',desc:'A roomy aviary with perches',buildCost:200},
 tiger:{name:'Tiger',habitat:'Tiger forest',art:14,colors:['Bengal orange','Snow white'],sprites:[41,45],cost:240,food:'Meaty feed',desc:'A leafy forest with a shady cave and room to roam',buildCost:310},
 leopard:{name:'Leopard',habitat:'Leopard grove',art:15,colors:['Golden rosettes','Snow white'],sprites:[42,46],cost:215,food:'Meaty feed',desc:'A woodland grove with climbing branches and rock hides',buildCost:285},
 lion:{name:'Lion',habitat:'Lion savannah',art:16,colors:['Golden tawny','Snow white'],sprites:[43,47],cost:240,food:'Meaty feed',desc:'Sunny grassland with a shaded rocky den',buildCost:310},
 fox:{name:'Fox',habitat:'Fox woodland',art:17,colors:['Red fox','Snow white'],sprites:[807,808],cost:170,food:'Meaty feed',desc:'Autumn woodland with a snug den and logs',buildCost:240},
 budgie:{name:'Budgie',habitat:'Budgie aviary',art:-1,colors:['Green & yellow','Sky blue'],sprites:[82,86],cost:115,food:'Seeds & greens',desc:'A leafy walk-in aviary with perches and toys',buildCost:180},
 elephant:{name:'Elephant',habitat:'Elephant meadow',art:-1,colors:['Slate grey','Silver grey'],sprites:[83,87],cost:265,food:'Leafy branches',desc:'Roomy sandy savannah with a dust bath, acacia shade and watering spot',buildCost:340},
 horse:{name:'Horse',habitat:'Horse paddock',art:-1,colors:HORSE_VARIANTS.map(v=>v.breed+' · '+v.coat),sprites:HORSE_VARIANTS.map(v=>v.adult),cost:210,food:'Hay & greens',desc:'A sunny paddock with a comfy stable and hay',buildCost:275},
 zebra:{name:'Zebra',habitat:'Zebra savannah',art:-1,colors:['Classic stripes','Golden stripes'],sprites:[85,89],cost:225,food:'Grass & hay',desc:'Open dry savannah with acacia shade and golden grasses',buildCost:290},
 bengal:{name:'Bengal cat',habitat:'Bengal climbing garden',art:-1,colors:['Original','Silver','Snow','Charcoal'],sprites:[772,773,774,775],cost:170,food:'Cat food',desc:'A leafy climbing garden with perches, scratching posts and a den',buildCost:245},
 cockatoo:{name:'Cockatoo',habitat:'Cockatoo aviary',art:-1,colors:['White & lemon','Rosy pink'],sprites:[784,785],cost:160,food:'Pellets & greens',desc:'A roomy leafy aviary with thick branches, swings and toys',buildCost:230},
 ragdoll:{name:'Ragdoll cat',habitat:'Ragdoll cottage garden',art:-1,colors:['Seal point','Blue point'],sprites:[811,812],cost:175,food:'Cat food',desc:'A cosy cottage garden with soft beds and a sunny lawn',buildCost:250},
 mainecoon:{name:'Maine Coon',habitat:'Maine Coon woodland',art:-1,colors:['Brown tabby','Silver tabby'],sprites:[780,781],cost:190,food:'Cat food',desc:'A spacious woodland garden with large climbing platforms and shelter',buildCost:270},
 seal:{name:'Seal',habitat:'Seal marine cove',art:-1,colors:['Spotted silver','Pale cream'],sprites:[835,836],cost:245,food:'Fish',desc:'A spacious saltwater swimming lagoon with a sandy resting beach',buildCost:325},
 axobun:{name:'Axobun',habitat:'Axobun lagoon',art:13,colors:['Strawberry Cream','Honey Gold','Lilac Mist'],sprites:[38,39,40],food:'Aquatic greens',desc:'Soft grass, a burrow and a sparkling shallow pool',buildCost:240,magical:true},
 bunseal:{name:'Bunseal',habitat:'Pearl lagoon',art:-1,colors:['Pearl cream','Silver speckled','Caramel cream'],sprites:[134,135,136],food:'Fish & aquatic greens',desc:'A shimmering lagoon with shells, sandy banks and cosy resting spots',buildCost:350,magical:true},
 flutterfox:{name:'Flutterfox',habitat:'Flutterfox glade',art:-1,colors:['Red','Snow'].flatMap(coat=>['Monarch','Blue Morpho','Peacock','Old World Swallowtail','Painted Lady','Glasswing'].map(wing=>coat+' · '+wing)),sprites:Array.from({length:12},(_,i)=>152+i),food:'Nectar & berries',desc:'A magical woodland clearing with mossy dens, glowing mushrooms and a shallow stream',buildCost:310,magical:true},
 polar:{name:'Polar bear',habitat:'Polar ice lagoon',art:-1,colors:['Snow white','Ivory'],sprites:[242,243],cost:450,food:'Fish & meaty feed',desc:'A snowy arctic lagoon with ice dens, cold water and snowy resting banks',buildCost:570},
 panda:{name:'Giant panda',habitat:'Panda bamboo grove',art:-1,colors:['Black & white','Chocolate & white'],sprites:[244,245],cost:420,food:'Bamboo',desc:'A peaceful bamboo garden with climbing logs and leafy shelters',buildCost:540},
 koala:{name:'Koala',habitat:'Koala eucalyptus grove',art:-1,colors:['Silver grey','Warm grey'],sprites:[250,251],cost:380,food:'Eucalyptus leaves',desc:'A shady eucalyptus grove with tree perches and cosy resting platforms',buildCost:490},
 forestbear:{name:'Forest bear',habitat:'Forest bear woodland',art:-1,colors:['Black','Chestnut brown','Cinnamon'],sprites:[252,253,254],cost:400,food:'Berries, fish & meaty feed',desc:'Roomy woodland with rocky dens, trees, fallen logs and fresh water',buildCost:515},
 husky:{name:'Husky',habitat:'Husky alpine garden',art:-1,colors:['Black & white','Silver & white','Copper & white','Agouti','Snow white'],sprites:[260,261,262,263,264],cost:215,food:'Dog biscuits & meaty feed',desc:'A playful alpine garden with cosy kennels, pine trees and agility logs',buildCost:280},
 giraffe:{name:'Giraffe',habitat:'Giraffe savannah',art:-1,colors:['Golden reticulated','Pale honey'],sprites:[768,769],cost:310,food:'Leafy branches & greens',desc:'A sunny sandy savannah with tall shelter and elevated feeders',buildCost:410},
 rhino:{name:'Rhino',habitat:'Rhino grassland',art:-1,colors:['Slate grey','Silver grey'],sprites:[794,795],cost:330,food:'Grass, hay & leafy greens',desc:'Open savannah, a muddy wallow, shady rocks and a roomy shelter',buildCost:430},
 hippo:{name:'Hippo',habitat:'Hippo river haven',art:-1,colors:['Slate grey','Rosy brown'],sprites:[831,832],cost:350,food:'Grass & aquatic greens',desc:'A broad freshwater swimming pool with sandy banks and leafy shade',buildCost:460},
 chimp:{name:'Chimpanzee',habitat:'Chimpanzee rainforest',art:-1,colors:['Charcoal','Warm brown'],sprites:[827,828],cost:375,food:'Fruit, berries & leafy greens',desc:'A lush rainforest clearing with climbing frames, branches and ropes',buildCost:480},
 tortoise:{name:'Tortoise',habitat:'Tortoise sun garden',art:-1,colors:['Leopard',"Hermann’s",'Indian Star','Sulcata','Russian','Red-footed'],sprites:[194,195,196,197,198,199],cost:180,food:'Leafy plants & wildflowers',desc:'A sunny, sheltered garden with basking rocks, hides and a shallow water dish',buildCost:245},
 ladybug:{name:'Ladybug',habitat:'Ladybug garden',art:-1,colors:['Red seven-spot','Yellow twenty-two-spot','Black two-spot','Orange cream-spotted'],sprites:[206,207,208,209],cost:105,food:'Aphids or mildew leaves',desc:'A leafy garden with host plants, logs and insect hotels',buildCost:190},
 wolf:{name:'Wolf',habitat:'Wolf pine woodland',art:-1,colors:['Timber grey','Arctic white','Midnight black','Tawny red'],sprites:[214,215,216,217],cost:285,food:'Meaty feed',desc:'A spacious pine woodland with rocky dens, grassy clearings and water',buildCost:365},
 deer:{name:'Deer',habitat:'Deer meadow',art:-1,colors:['Red deer','Fallow spotted','Snow white'],sprites:[798,799,800],cost:220,food:'Hay, leaves & berries',desc:'A peaceful woodland meadow with shady trees, grazing grass and a cosy shelter',buildCost:290},
 fawngi:{name:'Fawngi',habitat:'Mooncap grove',art:-1,colors:['Rosecap','Lilac cap','Moonblue'],sprites:[185,186,187],food:'Dewy moss & moonfruit',desc:'A glowing mushroom woodland for deer transformed with a Mooncap mushroom',buildCost:360,magical:true},
 spongleboop:{name:'Spongleboop',habitat:'Spongleboop grove',art:-1,colors:['Honey & lavender'],sprites:[79],cost:195,food:'Dewy moss',desc:'A soft mossy grove with golden sponge mushrooms and cosy shelter',buildCost:260,magical:true,magicAdopt:true}
};
const HYBRID_RECIPES={
 axobun:{first:'rabbit',second:'axolotl',cost:90,match:'a lop rabbit and an axolotl',firstLabel:'Rabbit',secondLabel:'Axolotl'},
 bunseal:{first:'uprightRabbit',second:'seal',cost:140,match:'a Lionhead or Netherland Dwarf and a seal',firstLabel:'Rabbit',secondLabel:'Seal'},
 flutterfox:{first:'fox',second:'butterfly',cost:120,match:'a fox and a butterfly',firstLabel:'Fox',secondLabel:'Butterfly'},
 unicorn:{first:'horse',second:'narwhal',cost:180,match:'a horse and a narwhal',firstLabel:'Horse',secondLabel:'Narwhal'},
 pomacorn:{first:'dog',second:'narwhal',cost:165,match:'a Pomeranian and a narwhal',firstLabel:'Pomeranian',secondLabel:'Narwhal'}
};
const HYBRID_TYPES=Object.keys(HYBRID_RECIPES);
const availableColors=type=>type==='axolotl'?AX_AVAILABLE:SPECIES[type].colors.map((_,i)=>i);
const CHICKEN_BREEDS=["Farm bantam", "Silkie", "Orpington", "Araucana"],CHICKEN_PALETTES=[["Red-brown", "Gold-laced", "Silver-laced", "Black", "Speckled"], ["White", "Black", "Lavender", "Buff", "Splash"], ["Buff", "Lavender", "Blue", "Gold-laced", "Silver-laced"], ["Blue", "Lavender", "Black", "White", "Silver duckwing"]];
const chickenBreed=c=>c<4?c:Math.floor((c-4)/4);
const chickenCoat=c=>c<4?0:(c-4)%4+1;
const chickenColor=(breed,coat)=>coat===0?breed:4+breed*4+coat-1;
const NEW_RESIDENTS=['hedgehog','squid','chicken','pigeon'];
const NEW_LARGE_RESIDENTS=['dachshund','eagle','narwhal',...DOG_BREEDS,...REPTILE_TYPES,...WILDLIFE_TYPES];
const DACH_COATS=[['Red','Black & tan','Chocolate & tan','Silver dapple'],['Red','Black & tan','Cream','Silver dapple']];
const SMALL_PETS=['mouse','rat','gerbil','chinchilla','sugarglider','hamster','guineapig'];
const GUINEA_BREEDS=['Peruvian','Teddy','Short coat'],GUINEA_COATS=['Agouti','Himalayan','Normal (solid ginger)','Patched'];
const guineaBreed=c=>Math.floor(c/4);
const UPRIGHT_BREEDS=['Lionhead','Netherland Dwarf'],UPRIGHT_COATS=['Cream','Caramel & white','Silver'];
const uprightBreed=c=>Math.floor(c/3);
const petSpeciesName=p=>p.type==='horse'?horseVariant(p.color).breed:p.type==='chicken'?(chickenBreed(p.color)===0?'Farm bantam':CHICKEN_BREEDS[chickenBreed(p.color)]+' bantam'):p.type==='guineapig'?(GUINEA_BREEDS[guineaBreed(p.color)]||'Short coat')+' guinea pig':p.type==='uprightRabbit'?UPRIGHT_BREEDS[uprightBreed(p.color)]||'Upright-eared rabbit':SPECIES[p.type].name;
const petAgeLabel=p=>WILDLIFE_TYPES.includes(p.type)?(isBaby(p)?WILDLIFE_AGES[p.type]:'Adult'):REPTILE_TYPES.includes(p.type)?(isBaby(p)?(p.type==='boaConstrictor'?'Baby':'Hatchling'):'Adult'):DOG_BREEDS.includes(p.type)?(isBaby(p)?'Puppy':'Adult'):['horse','zebra','unicorn','pomacorn'].includes(p.type)?(isBaby(p)?(p.type==='pomacorn'?'Puppy':'Foal'):'Adult'):NEW_LARGE_RESIDENTS.includes(p.type)?(isBaby(p)?({dachshund:'Puppy',eagle:'Eaglet',narwhal:'Calf'}[p.type]):'Adult'):NEW_RESIDENTS.includes(p.type)?(isBaby(p)?({hedgehog:'Hoglet',squid:'Hatchling',chicken:'Chick',pigeon:'Squab'}[p.type]):'Adult'):SMALL_PETS.includes(p.type)?(isBaby(p)?(p.type==='sugarglider'?'Joey':p.type==='chinchilla'?'Kit':'Pup'):'Adult'):['polar','panda','forestbear','leopard','tiger'].includes(p.type)?(isBaby(p)?'Cub':'Adult'):p.type==='koala'?(isBaby(p)?'Joey':'Adult'):p.type==='husky'?(isBaby(p)?'Puppy':'Adult'):['elephant','giraffe','rhino','hippo'].includes(p.type)?(isBaby(p)?'Calf':'Adult'):p.type==='chimp'?(isBaby(p)?'Infant':'Adult'):p.type==='ladybug'?(isBaby(p)?'Larva':'Adult'):p.type==='tortoise'?(isBaby(p)?'Hatchling':'Adult'):p.type==='wolf'?(isBaby(p)?'Puppy':'Adult'):p.type==='fox'?(isBaby(p)?'Kit':'Adult'):p.type==='axolotl'?(isBaby(p)?'Hatchling':'Adult'):p.type==='butterfly'?(isBaby(p)?'Caterpillar':'Butterfly'):(isBaby(p)?'Baby':'Adult');
const petColourName=p=>SanctuaryCove.validForm(p)?SanctuaryCove.formName(p.gemForm,p.type)+(p.type==='butterfly'&&isBaby(p)?' · caterpillar':''):p.type==='horse'?horseVariant(p.color).coat:p.type==='chicken'?CHICKEN_PALETTES[chickenBreed(p.color)][chickenCoat(p.color)]:p.type==='guineapig'?GUINEA_COATS[p.color%4]:p.type==='uprightRabbit'?UPRIGHT_COATS[p.color%3]:SPECIES[p.type].colors[p.color];
const WILD=['tiger','leopard','lion','fox'];
const MEADOW=['budgie','elephant','horse','zebra'];
const CAT_AND_SHORE=['bengal','cockatoo','ragdoll','mainecoon','seal'];
const CATS=['bengal','ragdoll','mainecoon','housecat',"siamese","persian","scottishFold","devonRex"];
const EXTRA_HABS=[...WILD,...MEADOW,...CAT_AND_SHORE];
const isBird=type=>FAUNA_BIRDS.includes(type)||type==='bird'||type==='budgie'||type==='cockatoo'||type==='pigeon'||type==='chicken'||type==='eagle';
const adoptableHere=sp=>!!sp&&!!sp.magical===isMagic()&&(!sp.magical||sp.magicAdopt);
const COLLECTION_TOTAL=Object.keys(SPECIES).reduce((n,k)=>n+availableColors(k).length,0);
const LAMPS={gardenLamp:{name:'Woodland lantern',cost:55,tint:'#ffd98e',index:0},sakuraLamp:{name:'Sakura lantern',cost:80,tint:'#ffb5dc',index:1},mushroomLamp:{name:'Mushroom lamp',cost:70,tint:'#ffd7a3',index:2},moonLamp:{name:'Moon crystal lantern',cost:110,tint:'#aeefff',index:3}};
const THEMED_DECOR={"roseFountain":{"name":"Rose garden fountain","cost":135,"art":-2,"zone":"woodland","atlas":"woodlandDecor","index":0,"size":[109,112]},"woodlandBin":{"name":"Woodland litter bin","cost":35,"art":-2,"zone":"woodland","atlas":"woodlandDecor","index":1,"size":[45,57]},"roseArch":{"name":"Climbing rose arch","cost":120,"art":-2,"zone":"woodland","atlas":"woodlandDecor","index":2,"size":[128,137],"tiles":[2,1]},"gardenBench":{"name":"Garden bench","cost":55,"art":-2,"zone":"woodland","atlas":"woodlandDecor","index":3,"size":[91,69]},"wildflowerBed":{"name":"Wildflower bed","cost":45,"art":-2,"zone":"woodland","atlas":"woodlandDecor","index":4,"size":[96,57]},"birdBath":{"name":"Stone birdbath","cost":65,"art":-2,"zone":"woodland","atlas":"woodlandDecor","index":5,"size":[66,84]},"picnicSpot":{"name":"Picnic table","cost":95,"art":-2,"zone":"woodland","atlas":"woodlandDecor","index":6,"size":[115,108],"tiles":[2,1]},"mossyLog":{"name":"Mossy mushroom log","cost":40,"art":-2,"zone":"woodland","atlas":"woodlandDecor","index":7,"size":[96,64]},"moonFountain":{"name":"Moon crystal fountain","cost":210,"art":-2,"zone":"petalveil","atlas":"petalveilDecor","index":0,"size":[116,127],"glow":{"color":"#a6f0ff","points":[[0,0.49,42]],"sparkles":true}},"pearlBin":{"name":"Pearl shell litter bin","cost":65,"art":-2,"zone":"petalveil","atlas":"petalveilDecor","index":1,"size":[48,60],"glow":{"color":"#f4d5ff","points":[[0,0.44,20]]}},"crystalArch":{"name":"Crystal blossom arch","cost":175,"art":-2,"zone":"petalveil","atlas":"petalveilDecor","index":2,"size":[134,148],"tiles":[2,1],"glow":{"color":"#d9bbff","points":[[0,0.74,42],[-0.2,0.44,24],[0.2,0.44,24]]}},"giantMoonshrooms":{"name":"Giant glow mushrooms","cost":155,"art":-2,"zone":"petalveil","atlas":"petalveilDecor","index":3,"size":[116,143],"glow":{"color":"#f5aaff","points":[[0,0.72,50],[-0.27,0.27,25],[0.27,0.31,25]],"sparkles":true}},"moonWillow":{"name":"Luminous willow","cost":195,"art":-2,"zone":"petalveil","atlas":"petalveilDecor","index":4,"size":[132,158],"glow":{"color":"#d1b6ff","points":[[0,0.74,48]],"sparkles":true}},"crystalCluster":{"name":"Crystal cluster","cost":105,"art":-2,"zone":"petalveil","atlas":"petalveilDecor","index":5,"size":[91,94],"glow":{"color":"#b7eaff","points":[[0,0.58,40]],"sparkles":true}},"moonBench":{"name":"Crescent moon bench","cost":85,"art":-2,"zone":"petalveil","atlas":"petalveilDecor","index":6,"size":[96,75],"glow":{"color":"#e3c8ff","points":[[0,0.49,26]]}},"starflowerBed":{"name":"Starflower garden","cost":75,"art":-2,"zone":"petalveil","atlas":"petalveilDecor","index":7,"size":[99,62],"glow":{"color":"#a9eaff","points":[[0,0.34,41]],"sparkles":true}}};
// Biome pieces can be mixed freely in either sanctuary. Fences are repeatable,
// rotatable decorative sections; the actual animal habitat still provides containment.
const BIOME_GROUPS=[['forest','Forest'],['jungle','Jungle'],['savannah','Savannah'],['alpine','Snow & alpine'],['aquatic','Aquatic & coast'],['farm','Farm']];
const biomeFences=[['forestFence','Mossy woodland fence',28],['jungleFence','Bamboo vine fence',32],['savannahWall','Sandstone wall',35],['alpineWall','Snowy stone wall',36],['coastFence','Seashell rope fence',30],['farmFence','White picket fence',25]];
biomeFences.forEach(([id,name,cost],i)=>THEMED_DECOR[id]={name,cost,art:-2,biome:BIOME_GROUPS[i][0],fence:true,atlas:'biomeFences',index:i,size:[74,68]});
const biomeProps=[
 ['forestFerns','Fern & toadstool patch',42,[82,64]],['forestStump','Woodland mushroom stump',58,[92,89]],
 ['junglePalm','Tropical banana palm',90,[105,145]],['jungleOrchids','Jungle orchids',62,[94,85]],
 ['savannahAcacia','Acacia shade tree',100,[134,144]],['savannahRocks','Sandstone rock garden',56,[98,73]],
 ['alpinePine','Snow-covered pine',95,[107,146]],['alpineIce','Ice crystal rocks',72,[95,89]],
 ['coastCoral','Pastel coral garden',75,[92,95]],['coastPool','Shell tidepool',105,[112,79]],
 ['farmHay','Sunflower hay bales',52,[92,76]],['farmPlanter','Farm trough planter',48,[96,76]]
];
biomeProps.forEach(([id,name,cost,size],i)=>THEMED_DECOR[id]={name,cost,art:-2,biome:BIOME_GROUPS[Math.floor(i/2)][0],atlas:'biomeProps',index:i,size});
let decorTheme='all';
const decorAvailable=(type,zone)=>!!DECOR[type]&&(!DECOR[type].zone||DECOR[type].zone===zone);
const DECOR={...SanctuaryPaths.styles,...THEMED_DECOR,...Object.fromEntries(Object.entries(LAMPS).map(([k,v])=>[k,{...v,art:-2}])),tree:{name:'Woodland tree',art:8,cost:35},sakura:{name:'Sakura tree',art:9,cost:65},fountain:{name:'Little fountain',art:10,cost:100},bridge:{name:'Wooden bridge',art:11,cost:60}};
const isPath=type=>SanctuaryPaths.isPath(type);
const isFence=type=>!!THEMED_DECOR[type]?.fence;
const STRUCT={cottage:{name:'Owner’s cottage',art:0},adoption:{name:'Adoption centre',art:1},nursery:{name:'Nursery',art:2},portal:{name:'Petalveil portal',art:3},crossnursery:{name:'Crossbreeding nursery',art:12},vet:{name:'Vet clinic',art:0},cove:{name:'Moonpearl Cove',art:-2}};
const uid=()=>Math.random().toString(36).slice(2,10)+Date.now().toString(36).slice(-4);
// World scale uses fixed silhouette lengths at 1x zoom, independent of enclosure level,
 // number of residents, coat, and camera. Tiny species are deliberately enlarged for playability.
const SCALE_LAYOUT_VERSION=2;
// Retain the previous footprint calculations until each existing habitat has
// safely moved or expanded. Unchanged species keep their exact plot sizes.
const SCALE_V1_ENVELOPES={elephant:265,horse:185,lion:210,tiger:175,leopard:155,zebra:155};
const ANIMAL_SCALE={
 siamese:[64,35,96],persian:[69,38,105],scottishFold:[62,35,93],devonRex:[59,33,93],
 housecat:[61,35,92],
 emperorPenguin:[108,54,138],gentooPenguin:[78,40,110],africanPenguin:[66,36,95],littlePenguin:[43,24,65],squirrel:[43,25,67],raccoon:[78,42,110],lemur:[84,45,125],flamingo:[122,52,160],peafowl:[112,39,157],sloth:[69,38,101],kangaroo:[177,76,224],galapagosTortoise:[155,43,195],aldabraTortoise:[166,45,204],
 fennec:[64,37,92],cheetah:[173,81,220],seaTurtle:[113,34,145],redPanda:[83,44,120],lynx:[125,61,176],meerkat:[48,26,71],
 ballPython:[64,35,91],cornSnake:[54,30,78],boaConstrictor:[109,52,145],hognose:[42,25,65],kingSnake:[53,30,76],leopardGecko:[35,20,54],crestedGecko:[34,19,53],gargoyleGecko:[36,20,55],tokayGecko:[42,23,65],dayGecko:[38,21,59],beardedDragon:[60,31,86],nileCrocodile:[240,78,275],saltwaterCrocodile:[270,85,300],
 saintBernard:[145,76,195],newfoundland:[142,75,192],corgi:[65,36,95],cardiganCorgi:[70,39,100],
 lapphund:[87,49,127],
 dalmatian:[96,53,132],pug:[57,34,85],staffy:[76,44,110],collie:[85,48,127],chihuahua:[40,25,65],poodle:[95,52,132],germanShepherd:[108,58,142],goldenRetriever:[99,55,135],labrador:[100,55,135],cavalier:[62,36,90],
 ladybug:[17,12],butterfly:[24,15],gembutterfly:[28,17],mouse:[24,18],gerbil:[27,19],hamster:[30,21],
 rat:[34,23],sugarglider:[35,24],budgie:[30,21],bird:[36,25],pigeon:[40,27],hedgehog:[34,23],
 axolotl:[38,25],gemaxolotl:[43,28],chinchilla:[43,28],guineapig:[42,28],rabbit:[47,29],uprightRabbit:[45,28],
 gemrabbit:[51,32],chicken:[48,27],cockatoo:[50,31],tortoise:[54,33],squid:[57,34],dog:[56,34],
 pomacorn:[62,37],dachshund:[62,36],bengal:[64,35,59],ragdoll:[64,37],mainecoon:[85,44,72],axobun:[55,34],
 spongleboop:[57,35],fox:[79,45,106],gemfox:[85,49],flutterfox:[83,48,115],koala:[73,45,115],eagle:[83,49],
 husky:[91,50],wolf:[104,56],gemwolf:[109,61],chimp:[102,58,128],panda:[116,64],bunseal:[91,52],
 seal:[133,72],leopard:[170,86,175],lion:[195,99,260],tiger:[208,105,195],deer:[139,74],fawngi:[145,78,175],
 zebra:[213,109,187],horse:[230,116,218],unicorn:[173,94],forestbear:[151,80,175],polar:[177,89,200],
 rhino:[201,104],hippo:[196,103],elephant:[315,160,300],giraffe:[300,160,240],narwhal:[258,123]
};
function animalWorldSize(p,baby){
 const profile=ANIMAL_SCALE[p.type]||[50,32];let size=profile[baby?1:0];
 if(!baby&&p.type==='peafowl'&&p.sex==='F')size*=.72;
 if(!baby&&p.type==='horse')size=({Clydesdale:253,Friesian:240,Arabian:208,'Quarter Horse':219})[horseVariant(p.color).breed]||size;
 if(!baby&&p.type==='narwhal'&&p.sex==='F')size*=.85;
 if(!baby&&p.type==='lion'&&p.sex==='F')size*=.94;
 if(!baby&&p.type==='tortoise')size*=p.color===3?1.35:p.color===4?.76:1;
 if(p.gemForm&&ANIMAL_SCALE['gem'+p.type])size=ANIMAL_SCALE['gem'+p.type][baby?1:0];
 return size;
}
const createObj=(kind,type,x,y,extra={})=>({id:uid(),kind,type,x,y,rot:0,level:1,...(kind==='habitat'?{plotLevel:1,roomy:true,grand:true,scaleLayout:SCALE_LAYOUT_VERSION}:{}),...extra});
const HABITAT_TIERS=[
 {w:2,h:2,capacity:3},{w:3,h:2,capacity:4},{w:3,h:3,capacity:6},
 {w:4,h:3,capacity:8},{w:4,h:4,capacity:10}
];
// Larger animals get an extra plot in both axes at full size. Capacity is unchanged.
const LARGE_HOMES=new Set(['unicorn','eagle','narwhal','gemwolf','gemaxolotl','gemfox','forestbear','polar','panda','hippo','rhino','elephant','giraffe','lion','tiger','leopard','horse','zebra','deer','fawngi','wolf','husky','chimp','seal']);
const ROOMY_PLOTS=[[3,2],[3,3],[4,3],[4,4],[5,4]],OLD_LARGE_PLOTS=[[3,3],[4,3],[4,4],[5,4],[5,5]],LARGE_PLOTS=[[4,4],[5,4],[5,5],[6,6],[7,7]];
const SPACE_VERSION=2,START_LAND_VERSION=1,START_WOODLAND_SIZE=13,OLD_WOODLAND_START=9,MAX_ZONE_SIZE=Number.MAX_SAFE_INTEGER-1024,TILE_WIDTH=114,TILE_HEIGHT=66;
const plotLevel=o=>Math.max(1,Math.min(5,Number.isInteger(o?.plotLevel)?o.plotLevel:1));
const tier=level=>HABITAT_TIERS[Math.max(0,Math.min(4,(Number(level)||1)-1))];
// Keep all old footprints until migration has reserved a new, collision-free position.
// Larger species' space increases with full adult capacity, not just current residents.
function scalePlotDimensions(type,level,w,h,layout=SCALE_LAYOUT_VERSION){
 const a=ANIMAL_SCALE[type];if(!a)return [w,h];
 const envelope=(layout===1?SCALE_V1_ENVELOPES[type]:undefined)||a[2]||a[0]*(type==='tortoise'?1.35:1);
 const factor=[4.8,5.5,6.3,7.05,7.8][level-1];
 const side=Math.ceil(envelope*factor/108);
 return [Math.max(w,side),Math.max(h,side)];
}
function footprint(o){if(o?.kind==='structure')return o.structureCompact?[1,1]:[2,2];if(o?.kind==='decor'&&THEMED_DECOR[o.type]?.tiles){const [w,h]=THEMED_DECOR[o.type].tiles;return o.rot%2?[h,w]:[w,h]}if(!o||o.kind!=='habitat'||o.compact)return [1,1];let {w,h}=tier(plotLevel(o));if(o.roomy===true)[w,h]=(LARGE_HOMES.has(o.type)?(o.grand?LARGE_PLOTS:OLD_LARGE_PLOTS):ROOMY_PLOTS)[plotLevel(o)-1];if(o.scaleLayout===1||o.scaleLayout===SCALE_LAYOUT_VERSION)[w,h]=scalePlotDimensions(o.type,plotLevel(o),w,h,o.scaleLayout);return o.rot%2?[h,w]:[w,h]}
const plotText=o=>footprint(o).join(' × ');
const solidBuilding=o=>o?.kind==='habitat'||o?.kind==='structure';
// Main landmarks now have doors scaled to the 85-pixel workers.
const structureArtSize=o=>o.structureCompact?(o.type==='portal'?[161,185]:o.type==='crossnursery'?[214,214]:[185,185]):o.type==='portal'?[287,330]:['crossnursery','cove'].includes(o.type)?[360,360]:[330,330];
const structureBaseOffset=o=>o.structureCompact?(o.type==='cove'?20:TILE_HEIGHT*.37):TILE_HEIGHT*.78;
const zoneKey=o=>o?.zone==='petalveil'?'petalveil':'woodland';
// The projected bounds match the largest possible artwork rectangle at this plot size.
// This catches roof/fence collisions even when the two ground plots don't touch.
function buildingBounds(o,x=o.x,y=o.y){
 const [w,h]=footprint(o),scale=(w+h)/4,hab=o.kind==='habitat';
 const cx=(x+(w-1)/2-y-(h-1)/2)*TILE_WIDTH/2;
 const cy=(x+(w-1)/2+y+(h-1)/2)*TILE_HEIGHT/2;
 const [width,height]=hab?(o.compact?[139,110]:[225*scale,172*scale]):structureArtSize(o);
 const base=cy+(hab?(o.compact?TILE_HEIGHT*.37:TILE_HEIGHT*.86*scale):structureBaseOffset(o));
 return {l:cx-width/2,r:cx+width/2,t:base-height,b:base};
}
function boundsTouch(a,b,pad=4){return a.l<b.r+pad&&a.r+pad>b.l&&a.t<b.b+pad&&a.b+pad>b.t}

const breedingAppearance=p=>p&&SPECIES[p.type]&&Number.isInteger(p.color)&&SPECIES[p.type].colors[p.color]!==undefined?{type:p.type,color:p.color,sex:p.sex==='M'?'M':'F'}:null;
const combinationKey=(type,parents)=>type+'|'+parents.map(p=>p.type+':'+p.color).sort().join('|');
function parentAppearances(s,ids){return (ids||[]).map(id=>breedingAppearance(s.pets.find(p=>p.id===id)))}
function recordBreeding(s,b,p,at=Date.now()){
 const pa=(Array.isArray(b.parentAppearances)?b.parentAppearances:parentAppearances(s,b.parents)).map(breedingAppearance),child=breedingAppearance(p);
 if(pa.length!==2||pa.some(x=>!x)||!child||!p.id||s.breedingHistory.some(r=>r.id===p.id))return false;
 s.breedingHistory.push({id:p.id,type:child.type,parents:pa,color:child.color,at:Number.isFinite(at)?at:null});
 return true;
}
function normaliseBreeding(s){
 const seen=new Set();
 s.breedingHistory=(Array.isArray(s.breedingHistory)?s.breedingHistory:[]).filter(r=>r&&typeof r.id==='string'&&r.id&&!seen.has(r.id)&&SPECIES[r.type]?.colors[r.color]!==undefined&&Array.isArray(r.parents)&&r.parents.length===2&&r.parents.every(breedingAppearance)&&(seen.add(r.id),true));
 if(!s.breedingHistoryVersion){
  for(const p of s.pets.filter(p=>Array.isArray(p.parents)&&p.parents.length===2))recordBreeding(s,{parents:p.parents,parentAppearances:p.parentAppearances},p,null);
  s.breedingHistoryVersion=1;
 }
 for(const b of s.births)if(!Array.isArray(b.parentAppearances)||b.parentAppearances.length!==2||!b.parentAppearances.every(breedingAppearance))b.parentAppearances=parentAppearances(s,b.parents);
 return s;
}
function validAlbumAppearance(a){return !!(a&&SPECIES[a.type]&&Number.isInteger(a.color)&&availableColors(a.type).includes(a.color)&&typeof a.baby==='boolean'&&(!a.gemForm||SanctuaryCove.validForm(a)))}
function albumAppearance(p,baby=SanctuaryCare.isBaby(p),at=null){
 return {type:p.type,color:p.color,sex:p.sex==='M'?'M':'F',baby:!!baby,at:Number.isFinite(at)?at:null,...(SanctuaryCove.validForm(p)?{gemForm:p.gemForm}:{})};
}
function addAlbumAppearance(record,a){
 if(!validAlbumAppearance(a))return;
 if(!record.appearances.some(x=>x.type===a.type&&x.color===a.color&&x.baby===a.baby&&(x.gemForm||null)===(a.gemForm||null)))record.appearances.push(a);
}
function normaliseAlbum(s){
 const seen=new Set();
 s.album=(Array.isArray(s.album)?s.album:[]).filter(r=>r&&typeof r.id==='string'&&r.id&&!seen.has(r.id)&&Array.isArray(r.appearances)&&(seen.add(r.id),true)).map(r=>({id:r.id,name:typeof r.name==='string'?r.name.slice(0,24):'',firstSeen:Number.isFinite(r.firstSeen)?r.firstSeen:null,appearances:r.appearances.filter(validAlbumAppearance)}));
 // Existing breeding journal proves the baby's appearance, even if the pet has since left.
 const byId=new Map(s.album.map(r=>[r.id,r]));
 for(const b of s.breedingHistory||[]){
  let r=byId.get(b.id);
  if(!r){r={id:b.id,name:'',firstSeen:Number.isFinite(b.at)?b.at:null,appearances:[]};s.album.push(r);byId.set(r.id,r)}
  const pet=s.pets.find(p=>p.id===r.id);
  addAlbumAppearance(r,{type:b.type,color:b.color,sex:pet?.sex||'F',baby:true,at:b.at||null});
 }
 syncAlbum(s,null);
}
function syncAlbum(s,at=Date.now()){
 if(!Array.isArray(s.album))s.album=[];
 const byId=new Map(s.album.map(r=>[r.id,r]));
 for(const p of s.pets){
  if(!validAlbumAppearance(albumAppearance(p)))continue;
  let r=byId.get(p.id);
  if(!r){r={id:p.id,name:p.name||'',firstSeen:at,appearances:[]};s.album.push(r);byId.set(p.id,r)}
  r.name=p.name||r.name;
  addAlbumAppearance(r,albumAppearance(p,SanctuaryCare.isBaby(p),at));
 }
}
function albumStage(s,type,color,baby){return (s.album||[]).some(r=>r.appearances.some(a=>a.type===type&&a.color===color&&a.baby===baby&&!a.gemForm))}
const DAY_MS=8*60*1000,NIGHT_MS=3*60*1000,CYCLE_MS=DAY_MS+NIGHT_MS;
function normaliseClock(s,now=Date.now()){
 if(!Number.isFinite(s.dayStarted)||s.dayStarted<0||s.dayStarted>now)s.dayStarted=now;
 s.daylightOnly=s.daylightOnly===true;
}
function lightPhase(s,now=Date.now()){
 const elapsed=Math.max(0,now-(Number.isFinite(s.dayStarted)?s.dayStarted:now))%CYCLE_MS;
 if(s.daylightOnly)return {night:false,shade:0,left:0};
 const night=elapsed>=DAY_MS;
 const shade=night?Math.min(1,(elapsed-DAY_MS)/12000,(CYCLE_MS-elapsed)/12000):0;
 return {night,shade,left:Math.ceil(((night?CYCLE_MS:DAY_MS)-elapsed)/1000)};
}
function historyGroups(s,type='all'){
 const groups=new Map();
 for(const r of s.breedingHistory){if(type!=='all'&&r.type!==type)continue;const k=combinationKey(r.type,r.parents);let g=groups.get(k);if(!g){g={type:r.type,parents:r.parents,outcomes:new Map(),count:0,at:0};groups.set(k,g)}g.count++;g.at=Math.max(g.at,r.at||0);g.outcomes.set(r.color,(g.outcomes.get(r.color)||0)+1)}
 return [...groups.values()].sort((a,b)=>b.at-a.at);
}
const defaultState=()=>{const fresh={version:SAVEVERSION,layoutVersion:2,startLandVersion:START_LAND_VERSION,magicSize:7,zone:'woodland',magicUnlocked:false,coins:1100,stars:0,wood:12,xp:0,levelRewarded:1,owner:'Lily',sanctuary:'Woodland Sanctuary',hair:'Rose',outfit:'Cottagecore',ownerLook:{...OwnerAvatar.DEFAULT},staff:SanctuaryStaff.normalise(),size:START_WOODLAND_SIZE,quest:0,objects:[
 createObj('structure','cottage',2,1),createObj('structure','adoption',4,1),createObj('structure','nursery',6,1),createObj('structure','portal',8,0),createObj('decor','tree',1,0),createObj('decor','sakura',0,3),createObj('decor','tree',8,3),createObj('decor','fountain',4,3),
 ...[[2,2],[3,2],[4,2],[5,2],[6,2],[3,3],[3,4],[3,5],[4,5],[5,5],[6,5],[7,5]].map(([x,y])=>createObj('decor','path',x,y))
],pets:[],births:[],breedingHistory:[],breedingHistoryVersion:1,album:[],cove:SanctuaryCove.normalise(),dayStarted:Date.now(),daylightOnly:false,mooncaps:0,mooncapDigDue:0,mooncapNextDig:0,discovered:[],careCount:0,upgrades:0,lastGrant:Date.now(),introSeen:false,settings:{sound:true,music:true,musicVolume:35,effectsVolume:80,ambient:true,ambientVolume:35},updated:Date.now()};migrateHabitatSpace(fresh);SanctuaryCare.normalise(fresh);SanctuaryCleaning.normalise(fresh);SanctuaryDonations.normalise(fresh);ensureClinic(fresh);fresh.landmarkVersion=1;fresh.roomyVersion=2;fresh.animalScaleVersion=SCALE_LAYOUT_VERSION;delete fresh.layoutNotice;return fresh};
function validSave(s){return s&&s.version===SAVEVERSION&&Number.isFinite(s.coins)&&s.coins>=0&&Array.isArray(s.objects)&&Array.isArray(s.pets)&&Array.isArray(s.births)&&Array.isArray(s.discovered)&&Number.isSafeInteger(s.size)&&s.size>=9&&s.size<=MAX_ZONE_SIZE}
function occupies(o,x,y){const [w,h]=footprint(o);return x>=o.x&&y>=o.y&&x<o.x+w&&y<o.y+h}
function freeRegion(objects,x,y,size,plot,exclude=null,clearance=true){
 const candidate=typeof plot==='string'?{kind:plot}:plot;
 if(!candidate)return false;
 const [w,h]=footprint(candidate);
 if(!Number.isInteger(x)||!Number.isInteger(y)||x<0||y<0||x+w>size||y+h>size)return false;
 return !objects.some(o=>{
   if(o.id===exclude||o.stored)return false;
   const [ow,oh]=footprint(o),gap=clearance&&solidBuilding(candidate)&&solidBuilding(o)?1:0;
   const gridConflict=x<o.x+ow+gap&&x+w+gap>o.x&&y<o.y+oh+gap&&y+h+gap>o.y;
   return gridConflict||(gap>0&&boundsTouch(buildingBounds(candidate,x,y),buildingBounds(o)));
 });
}
function nearestPlot(objects,o,size,target,withinOld=false,limit=Infinity){
 const [ow,oh]=footprint(o),[w,h]=footprint(target);
 const minX=withinOld?Math.max(0,o.x+ow-w):0,maxX=withinOld?Math.min(size-w,o.x):size-w;
 const minY=withinOld?Math.max(0,o.y+oh-h):0,maxY=withinOld?Math.min(size-h,o.y):size-h;
 if(minX>maxX||minY>maxY)return null;
 const cx=Math.max(minX,Math.min(maxX,Math.round(o.x))),cy=Math.max(minY,Math.min(maxY,Math.round(o.y)));
 const maxD=Math.min(limit,Math.max(cx-minX,maxX-cx)+Math.max(cy-minY,maxY-cy));
 for(let d=0;d<=maxD;d++)for(let dx=-d;dx<=d;dx++){
  const x=cx+dx,dy=d-Math.abs(dx);if(x<minX||x>maxX)continue;
  for(const y of dy?[cy-dy,cy+dy]:[cy])if(y>=minY&&y<=maxY&&freeRegion(objects,x,y,size,target,o.id))return {x,y};
 }
 return null;
}
function migrateHabitatSpace(s){
 s.magicSize=Math.max(7,Math.min(MAX_ZONE_SIZE,Number.isInteger(s.magicSize)?s.magicSize:7));
 if(s.spaceVersion===SPACE_VERSION)return s;
 let moved=0,expanded=0,extra=false,limited=0;
 for(const zone of ['woodland','petalveil']){
  let size=zone==='woodland'?s.size:s.magicSize;
  const all=s.objects.filter(o=>zoneKey(o)===zone&&!o.stored),placed=all.filter(o=>!solidBuilding(o));
  // Keep decorations and paths fixed, prioritise existing landmark buildings,
  // and move only buildings whose enlarged or separated plots cannot fit.
  const homes=all.filter(solidBuilding).sort((a,b)=>(a.kind==='structure'?0:1)-(b.kind==='structure'?0:1));
  for(const o of homes){
   const oldX=o.x,oldY=o.y,oldPlot=plotLevel(o),oldCompact=!!o.compact;
   const desired=o.kind==='habitat'?Math.max(1,Math.min(5,o.level||1)):1;
   let target={...o,plotLevel:desired,compact:false};
   let pos=nearestPlot(placed,o,size,target,true)||nearestPlot(placed,o,size,target);
   while(!pos&&size<MAX_ZONE_SIZE){size=Math.min(MAX_ZONE_SIZE,size+2);extra=true;pos=nearestPlot(placed,o,size,target,true)||nearestPlot(placed,o,size,target)}
   if(!pos&&o.kind==='habitat'){
    for(let level=desired-1;level>=1&&!pos;level--){target={...o,plotLevel:level,compact:false};pos=nearestPlot(placed,o,size,target)}
   }
   if(pos){
    o.x=pos.x;o.y=pos.y;if(o.kind==='habitat'){o.plotLevel=target.plotLevel;delete o.compact;if(o.plotLevel>oldPlot||oldCompact)expanded++;if(o.plotLevel<desired)limited++}
    if(o.x!==oldX||o.y!==oldY)moved++;
   }else{if(o.kind==='habitat'){o.plotLevel=oldPlot;limited++}}
   placed.push(o);
  }
  if(zone==='woodland')s.size=size;else s.magicSize=size;
 }
 s.spaceVersion=SPACE_VERSION;
 if(moved||expanded||extra||limited)s.layoutNotice='Habitat space updated! '+(expanded?expanded+' larger '+(expanded===1?'home. ':'homes. '):'')+(moved?moved+' '+(moved===1?'building moved':'buildings moved')+' to prevent overlap. ':'')+(extra?'Extra land unlocked free. ':'')+(limited?'Some homes still need room to expand.':'All residents and progress are safe.');
 return s;
}
// One-time main-building expansion preserves all animal habitats, paths, decor,
// residents, currencies and IDs. Reserve existing sites until each can be moved.
function migrateLandmarks(s){
 if(s.landmarkVersion===1)return s;
 let moved=0,extra=false,compact=0;
 for(const zone of ['woodland','petalveil']){
  const objects=s.objects.filter(o=>zoneKey(o)===zone&&!o.stored),landmarks=objects.filter(o=>o.kind==='structure');
  let size=zone==='woodland'?s.size:s.magicSize;
  for(const o of landmarks)o.structureCompact=true;
  for(const o of landmarks){
   const target={...o,structureCompact:false};
   let pos=freeRegion(objects,o.x,o.y,size,target,o.id)?{x:o.x,y:o.y}:nearestPlot(objects,o,size,target);
   while(!pos&&size<MAX_ZONE_SIZE){size=Math.min(MAX_ZONE_SIZE,size+2);extra=true;pos=nearestPlot(objects,o,size,target)}
   if(pos){if(o.x!==pos.x||o.y!==pos.y)moved++;o.x=pos.x;o.y=pos.y;delete o.structureCompact}
   else compact++;
  }
  if(zone==='woodland')s.size=size;else s.magicSize=size;
 }
 s.landmarkVersion=1;
 if(moved||extra||compact)s.layoutNotice=(s.layoutNotice?s.layoutNotice+' ':'')+'Main buildings enlarged! '+(moved?moved+' '+(moved===1?'landmark moved':'landmarks moved')+' to clear land. ':'')+(extra?'Extra land unlocked for free. ':'')+(compact?'Some buildings need a larger clear plot to expand. ':'')+'Animal habitats and decorations stayed in place.';
 return s;
}
// Once per save, grant the roomier footprints free, keeping every ID, animal,
// decoration and landmark. Only a habitat that cannot fit in place may move.
function migrateRoomyHabitats(s){
 if(s.roomyVersion===2)return s;
 for(const o of s.objects.filter(o=>o.stored&&o.kind==='habitat')){o.roomy=true;o.grand=true;o.plotLevel=Math.max(plotLevel(o),o.level||1);delete o.compact}
 let expanded=0,moved=0,extra=false,limited=0;
 for(const zone of ['woodland','petalveil']){
  const objects=s.objects.filter(o=>zoneKey(o)===zone&&!o.stored),homes=objects.filter(o=>o.kind==='habitat'&&(!o.roomy||(LARGE_HOMES.has(o.type)&&!o.grand)));
  let size=zone==='woodland'?s.size:s.magicSize;
  const targetFor=o=>({...o,roomy:true,grand:true,compact:false,plotLevel:Math.max(plotLevel(o),o.level||1)});
  const apply=(o,target,pos)=>{if(o.x!==pos.x||o.y!==pos.y)moved++;o.x=pos.x;o.y=pos.y;o.roomy=true;o.grand=true;o.plotLevel=target.plotLevel;delete o.compact;expanded++};
  for(const o of homes){const target=targetFor(o);if(freeRegion(objects,o.x,o.y,size,target,o.id))apply(o,target,{x:o.x,y:o.y})}
  for(const o of homes.filter(o=>!o.roomy||(LARGE_HOMES.has(o.type)&&!o.grand))){
   const target=targetFor(o);let pos=nearestPlot(objects,o,size,target,true)||nearestPlot(objects,o,size,target);
   while(!pos&&size<MAX_ZONE_SIZE){size=Math.min(MAX_ZONE_SIZE,size+Math.max(...footprint(target))+2);extra=true;pos=nearestPlot(objects,o,size,target)}
   if(pos)apply(o,target,pos);else limited++;
  }
  if(zone==='woodland')s.size=size;else s.magicSize=size;
 }
 s.roomyVersion=2;
 if(expanded||limited)s.layoutNotice=(s.layoutNotice?s.layoutNotice+' ':'')+'Roomier animal habitats! '+expanded+' homes expanded for free. '+(moved?moved+' homes moved to nearby clear land. ':'')+(extra?'Extra land unlocked free. ':'')+(limited?limited+' homes retain their old plots until you can expand them for free. ':'')+'All animals, decorations and progress are safe.';
 return s;
}
// Choose a nearby site first. On enormous maps bound the local search, then
// try the empty outer strip rather than enumerating every square of the map.
function scaleSite(objects,o,size,target){
 const rot=target.rot||0,[w,h]=footprint(target);
 let pos=nearestPlot(objects,o,size,target,true)||nearestPlot(objects,o,size,target,false,size<=80?Infinity:Math.max(30,2*Math.max(w,h)+8));
 if(pos)return {pos,size,rot};
 const oldSize=size;
 const extentX=Math.max(0,...objects.filter(x=>!x.stored&&x.id!==o.id).map(x=>x.x+footprint(x)[0]));
 const extentY=Math.max(0,...objects.filter(x=>!x.stored&&x.id!==o.id).map(x=>x.y+footprint(x)[1]));
 // Try the outer fringe first, including unused land already purchased.
 for(let step=2;step<=Math.max(w,h)*2+8;step+=2){
  const candidates=[{x:Math.max(0,extentX+step),y:Math.max(0,Math.min(o.y,size-h))},{x:Math.max(0,Math.min(o.x,size-w)),y:Math.max(0,extentY+step)},{x:extentX+step,y:extentY+step}];
  const possible=candidates.map(p=>({pos:p,size:Math.max(oldSize,p.x+w+1,p.y+h+1),rot})).filter(c=>c.size<=MAX_ZONE_SIZE&&freeRegion(objects,c.pos.x,c.pos.y,c.size,target,o.id)).sort((a,b)=>a.size-b.size||Math.abs(a.pos.x-o.x)+Math.abs(a.pos.y-o.y)-Math.abs(b.pos.x-o.x)-Math.abs(b.pos.y-o.y));
  if(possible.length)return possible[0];
 }
 return {pos:null,size:oldSize,rot};
}
function migrateAnimalScale(s){
 if(s.animalScaleVersion===SCALE_LAYOUT_VERSION)return s;
 let moved=0,expanded=0,limited=0,extra=false;
 const scaledTarget=o=>({...o,scaleLayout:SCALE_LAYOUT_VERSION,roomy:true,grand:true,compact:false,plotLevel:Math.max(plotLevel(o),o.level||1)});
 for(const o of s.objects.filter(o=>o.kind==='habitat'&&o.stored)){
  Object.assign(o,scaledTarget(o));delete o.compact;
 }
 for(const zone of ['woodland','petalveil']){
  const objects=s.objects.filter(o=>zoneKey(o)===zone&&!o.stored),homes=objects.filter(o=>o.kind==='habitat'&&o.scaleLayout!==SCALE_LAYOUT_VERSION);
  let size=zone==='woodland'?s.size:s.magicSize;
  const apply=(o,target,pos)=>{const before=footprint(o),after=footprint(target);if(before[0]!==after[0]||before[1]!==after[1])expanded++;if(o.x!==pos.x||o.y!==pos.y)moved++;
   Object.assign(o,{x:pos.x,y:pos.y,scaleLayout:SCALE_LAYOUT_VERSION,roomy:true,grand:true,plotLevel:target.plotLevel});delete o.compact;};
  // Keep all buildings, decor, paths, animals and unfinished jobs reserved.
  // First change footprints where they fit exactly in place.
  for(const o of homes){const target=scaledTarget(o),before=footprint(o),after=footprint(target);if(before[0]===after[0]&&before[1]===after[1]||freeRegion(objects,o.x,o.y,size,target,o.id))apply(o,target,{x:o.x,y:o.y})}
  for(const o of homes.filter(o=>o.scaleLayout!==SCALE_LAYOUT_VERSION)){
   const target=scaledTarget(o),site=scaleSite(objects,o,size,target);
   if(!site.pos){limited++;continue}
   if(site.size>size){size=site.size;extra=true}apply(o,target,site.pos);
  }
  const key=zone==='woodland'?'scaleFreeWoodland':'scaleFreePetalveil',oldSize=zone==='woodland'?s.size:s.magicSize;
  if(size>oldSize)s[key]=Math.max(0,Number.isSafeInteger(s[key])?s[key]:0)+(size-oldSize);
  if(zone==='woodland')s.size=size;else s.magicSize=size;
 }
 if(!limited)s.animalScaleVersion=SCALE_LAYOUT_VERSION;
 if(expanded||moved||extra||limited)s.layoutNotice=(s.layoutNotice?s.layoutNotice+' ':'')+'Animal sizes updated! '+expanded+' habitats expanded free. '+(moved?moved+' habitats relocated to clear space. ':'')+(extra?'Extra land unlocked free. ':'')+(limited?'Some habitats can still be expanded free. ':'')+'All residents, upgrades, buildings and decorations are preserved.';
 return s;
}
function ensureClinic(s){
 if(s.objects.some(o=>o.kind==='structure'&&o.type==='vet'))return;
 const woodland=s.objects.filter(o=>zoneKey(o)==='woodland'),nursery=woodland.find(o=>o.type==='nursery');
 const clinic=createObj('structure','vet',nursery?.x??6,(nursery?.y??1)+3,{zone:'woodland'});
 let pos=nearestPlot(woodland,clinic,s.size,clinic);
 while(!pos&&s.size<MAX_ZONE_SIZE){s.size=Math.min(MAX_ZONE_SIZE,s.size+2);pos=nearestPlot(woodland,clinic,s.size,clinic)}
 if(pos){clinic.x=pos.x;clinic.y=pos.y;s.objects.push(clinic)}
}
function ensureCove(s){
 if(!s.magicUnlocked||s.objects.some(o=>o.kind==='structure'&&o.type==='cove'))return;
 const others=s.objects.filter(o=>zoneKey(o)==='petalveil'),c=createObj('structure','cove',0,5,{zone:'petalveil'});
 s.magicSize=Math.max(7,s.magicSize||7);
 let pos=nearestPlot(others,c,s.magicSize,c);
 while(!pos&&s.magicSize<MAX_ZONE_SIZE){s.magicSize=Math.min(MAX_ZONE_SIZE,s.magicSize+2);pos=nearestPlot(others,c,s.magicSize,c)}
 if(pos){c.x=pos.x;c.y=pos.y;s.objects.push(c)}
}
function gemHome(s,p,create=false,migration=false){
 const type=SanctuaryCove.homeType(p.type);if(!type)return null;
 const homes=s.objects.filter(o=>o.kind==='habitat'&&o.type===type&&zoneKey(o)==='petalveil');
 const old=homes.find(o=>o.id===p.home&&!o.construction);
 if(old)return old;
 const free=homes.find(o=>!o.stored&&!o.construction&&s.pets.filter(q=>q.home===o.id).length+s.births.filter(b=>b.home===o.id).length<capacity(o));
 if(free)return free;
 if(!create||homes.length&&!migration)return null;
 const objects=s.objects.filter(o=>zoneKey(o)==='petalveil'),cove=objects.find(o=>o.type==='cove');
 const home=createObj('habitat',type,cove?.x??1,(cove?.y??1)+2,{zone:'petalveil'});
 let size=s.magicSize,pos=nearestPlot(objects,home,size,home);
 while(!pos&&size<MAX_ZONE_SIZE){size=Math.min(MAX_ZONE_SIZE,size+2);pos=nearestPlot(objects,home,size,home)}
 if(!pos)return null;
 s.magicSize=size;home.x=pos.x;home.y=pos.y;s.objects.push(home);return home;
}
function migrateGemHomes(s){
 if(!s.magicUnlocked)return;
 let count=0;
 for(const p of s.pets.filter(SanctuaryCove.validForm)){
  const old=p.home,home=gemHome(s,p,true,true);
  if(home&&old!==home.id){p.home=home.id;count++}
 }
 if(count)s.layoutNotice=(s.layoutNotice?s.layoutNotice+' ':'')+count+' gemstone '+(count===1?'animal has':'animals have')+' moved to magical homes in Petalveil!';
}
function petHomeType(p){return SanctuaryCove.validForm(p)?SanctuaryCove.homeType(p.type):p.type}
function breedingHomeFor(p){if(!p)return null;const homes=habitatFor(p.type);return SanctuaryCove.validForm(p)?homes.find(h=>usedSpace(h)<capacity(h))||homes[0]:state.objects.find(h=>h.id===p.home)}
function migrateSave(s){
 SanctuaryLevels.normalise(s);
 normaliseBreeding(s);
 normaliseMooncaps(s); normaliseClock(s); normaliseAlbum(s); s.cove=SanctuaryCove.normalise(s.cove);
 SanctuaryCare.normalise(s);SanctuaryCleaning.normalise(s);SanctuaryDonations.normalise(s);
 s.ownerLook=OwnerAvatar.normalise(s.ownerLook||{hair:s.hair,outfit:s.outfit});
 s.staff=SanctuaryStaff.normalise(s.staff);
 // Grant returning players the same four extra plot rows/columns as new players,
 // once only. Previously purchased land remains ahead of the new starter size.
 const oldStartSize=s.size,needsStarterLand=s.startLandVersion!==START_LAND_VERSION;
 if(needsStarterLand){s.size=Math.min(MAX_ZONE_SIZE,s.size+START_WOODLAND_SIZE-OLD_WOODLAND_START);s.startLandVersion=START_LAND_VERSION}
 const starterNotice=needsStarterLand&&s.size>oldStartSize;
 const finish=()=>{const restored=migrateHabitatSpace(s);ensureClinic(restored);ensureCove(restored);migrateGemHomes(restored);migrateLandmarks(restored);migrateRoomyHabitats(restored);migrateAnimalScale(restored);if(starterNotice)restored.layoutNotice=(restored.layoutNotice?restored.layoutNotice+' ':'')+'Kanna: Free extra woodland grassland unlocked!';return restored};
 s.settings={sound:true,music:true,musicVolume:35,effectsVolume:80,ambient:true,ambientVolume:35,...s.settings};
 s.magicUnlocked=!!s.magicUnlocked||s.objects.some(o=>o.zone==='petalveil');
 s.zone=s.magicUnlocked&&s.zone==='petalveil'?'petalveil':'woodland';
 if(s.layoutVersion===2)return finish();
 // Leave every non-habitat in its original location. Reserve old habitat anchors until their turn.
 let habitats=s.objects.filter(o=>o.kind==='habitat');let placed=s.objects.filter(o=>o.kind!=='habitat');
 const pending=habitats.map(o=>({...o,compact:true}));
 let moved=0,oldSize=s.size;
 for(let h of habitats){
   const others=()=>placed.concat(pending.filter(p=>p.id!==h.id));
   let best=null;
   while(!best){
     for(let x=0;x<s.size-1;x++)for(let y=0;y<s.size-1;y++){
       if(!freeRegion(others(),x,y,s.size,'habitat',null,false))continue;
       let cost=Math.abs(x-h.x)+Math.abs(y-h.y);
       if(!best||cost<best.cost)best={x,y,cost};
     }
     if(best||s.size>=MAX_ZONE_SIZE)break;s.size+=2;
   }
   pending.splice(pending.findIndex(p=>p.id===h.id),1);
   if(best){if(h.x!==best.x||h.y!==best.y)moved++;h.x=best.x;h.y=best.y;delete h.compact;}
   else h.compact=true;
   placed.push(h);
 }
 s.objects=placed;s.layoutVersion=2;
 if(moved||s.size!==oldSize)s.layoutNotice=moved+' habitat'+(moved===1?' was':'s were')+' moved to fit the larger homes.'+(s.size!==oldSize?' Extra land was unlocked for free.':'');
 return finish();
}
let loadedLocal=false,loadedCurrent=false,wroteCurrent=false;
function readStored(key){try{let raw=localStorage.getItem(key);if(raw){let s=JSON.parse(raw);if(validSave(s))return s}}catch(e){}return null}
function load(){for(let key of [KEY,KEY+'-backup',...LEGACY_KEYS.flatMap(k=>[k,k+'-backup'])]){let s=readStored(key);if(s){loadedLocal=true;loadedCurrent=key.startsWith(KEY);return migrateSave(s)}}return defaultState()}
let state=load(),storageOK=true;
const isMagic=()=>state.zone==='petalveil';
const zoneOf=o=>o?.zone==='petalveil'?'petalveil':'woodland';
const zoneObjects=()=>state.objects.filter(o=>zoneOf(o)===state.zone&&!o.stored);
const storedHabitats=()=>state.objects.filter(o=>o.kind==='habitat'&&o.stored===true);
const isStoredPet=p=>!!state.objects.find(o=>o.id===p?.home&&o.stored);
function storageButton(){return '<button class="soft-btn wide" data-act="panel" data-key="storage">Enclosure storage · '+storedHabitats().length+'</button>'}
const zoneSize=()=>isMagic()?state.magicSize:state.size;
const landCost=()=>{const free=state[isMagic()?'scaleFreePetalveil':'scaleFreeWoodland'];return 250+Math.max(0,zoneSize()-(isMagic()?7:START_WOODLAND_SIZE)-Math.max(0,Number.isSafeInteger(free)?free:0))*120};let backupDB=null;let initialized=false;
function adoptSyncedState(s,message){clearLevelReward();state=migrateSave(s);refresh();closePanel();cancelPlacement();centerCamera();updateAudio();$('intro').hidden=!!state.introSeen;if(message)notify(message)}
function save(force=false){
 const stored=readStored(KEY);
 // Older tabs write their own legacy keys, never the new Petalveil save.
 // If another new tab made a newer change, don't overwrite it with an older copy.
 if(force!==true&&stored&&stored.updated>state.updated){adoptSyncedState(stored,'Synced progress from your other sanctuary tab.');return false}
 // Reward and high-water mark are saved together, after rejecting stale tabs.
 const levelReward=SanctuaryLevels.award(state);
 syncAlbum(state);state.updated=Math.max(Date.now(),(state.updated||0)+1);wroteCurrent=true;
 try{let json=JSON.stringify(state);localStorage.setItem(KEY,json);localStorage.setItem(KEY+'-backup',json);storageOK=true;$('saveStatus').textContent='Saved';$('saveStatus').dataset.status='ok'}
 catch(e){storageOK=false;$('saveStatus').textContent='Save blocked';$('saveStatus').dataset.status='blocked'}
 if(backupDB){try{backupDB.transaction('saves','readwrite').objectStore('saves').put(state,'current')}catch(e){}}
 if(levelReward)queueLevelReward(levelReward);
 return true;
}
function restoreLegacyDB(done,dbs=['petal-paws-backup-v2','petal-paws-backup']){
 if(!dbs.length)return done();
 const [name,...rest]=dbs;
 const next=()=>restoreLegacyDB(done,rest);
 try{let req=indexedDB.open(name,1);req.onupgradeneeded=()=>{if(!req.result.objectStoreNames.contains('saves'))req.result.createObjectStore('saves')};req.onerror=next;req.onsuccess=()=>{let db=req.result;let q=db.transaction('saves').objectStore('saves').get('current');q.onsuccess=()=>{let old=q.result;if(!wroteCurrent&&!loadedCurrent&&validSave(old)&&(!loadedLocal||old.updated>state.updated))adoptSyncedState(old,'Sanctuary restored from your earlier save.');db.close();if(validSave(old))done();else next()};q.onerror=()=>{db.close();next()}}}catch(e){next()}
}
function setUpIDB(){try{let req=indexedDB.open('petal-paws-backup-v3',1);req.onupgradeneeded=()=>req.result.createObjectStore('saves');req.onsuccess=()=>{backupDB=req.result;const q=backupDB.transaction('saves').objectStore('saves').get('current');q.onsuccess=()=>{
 let recovered=q.result;
 if(validSave(recovered)&&((!loadedCurrent&&!wroteCurrent)||recovered.updated>state.updated)){adoptSyncedState(recovered,'Sanctuary restored from backup.');loadedCurrent=true}
 let finish=()=>{initialized=true;save()};
 if(!validSave(recovered)&&!loadedCurrent&&!wroteCurrent)restoreLegacyDB(finish);else finish();
 };q.onerror=()=>{initialized=true;save()}};req.onerror=()=>{initialized=true;save()}}catch(e){initialized=true;save()}}
setUpIDB();
window.addEventListener('storage',e=>{if(e.key!==KEY||!e.newValue)return;try{let remote=JSON.parse(e.newValue);if(validSave(remote)&&remote.updated>state.updated){adoptSyncedState(remote,'Progress synced from another sanctuary tab.');if(backupDB)backupDB.transaction('saves','readwrite').objectStore('saves').put(state,'current')}}catch(e){}});
document.addEventListener('visibilitychange',()=>{if(!document.hidden)tick()});
const level=()=>SanctuaryLevels.levelFor(state.xp);
const busyWorkers=()=>SanctuaryCare.busy(state);
const availableWorkers=()=>{let busy=busyWorkers();return SanctuaryStaff.home(state.staff,level()).filter(w=>!busy.has(w.id))};
const workerCount=()=>availableWorkers().length;
const buildDuration=type=>SanctuaryCare.buildSeconds(SanctuaryStaff.requiredLevel(type));
const portalAvailable=()=>state.magicUnlocked||level()>=SanctuaryStaff.PORTAL_LEVEL;
const speciesUnlocked=type=>level()>=SanctuaryStaff.requiredLevel(type);
const speciesAdoptable=type=>adoptableHere(SPECIES[type])&&(speciesUnlocked(type)||habitatFor(type).length>0);
const sortedSpecies=()=>Object.entries(SPECIES).sort(([a],[b])=>SanctuaryStaff.requiredLevel(a)-SanctuaryStaff.requiredLevel(b));
function workersText(n){return n+' worker'+(n===1?'':'s')}
function buildBlock(type,tier=1,existing=false){
 if(!existing&&!speciesUnlocked(type))return 'Unlocks at sanctuary level '+SanctuaryStaff.requiredLevel(type);
 const needed=SanctuaryStaff.needed(type,tier);
 if(workerCount()<needed)return 'Requires '+workersText(needed)+' ready to build ('+workerCount()+' available)';
 return '';
}
function constructionNote(type,tier=1,existing=false){
 const message=buildBlock(type,tier,existing);
 const requirement=workersText(SanctuaryStaff.needed(type,tier))+' required at home';
 const text=!existing&&!speciesUnlocked(type)?message+' · '+requirement:message||requirement;
 return '<small class="staff-requirement '+(message?'missing':'')+'">'+text+'</small>';
}
function tryConstruction(type,tier=1,existing=false){
 const message=buildBlock(type,tier,existing);if(message){notify(message+'.');return false}return true;
}
function unlockMagic(){
 if(state.magicUnlocked)return false;
 const z={zone:'petalveil'};state.magicSize=state.magicSize||7;
 state.objects.push(createObj('structure','portal',1,1,z),createObj('structure','crossnursery',3,1,z),createObj('habitat','axobun',2,3,z),
 createObj('decor','sakura',0,3,z),createObj('decor','sakura',5,1,z),createObj('decor','fountain',5,4,z),
 ...[[2,1],[2,2],[3,2],[4,2],[4,3],[4,4]].map(([x,y])=>createObj('decor','path',x,y,z)));
 state.magicUnlocked=true;delete state.spaceVersion;migrateHabitatSpace(state);ensureCove(state);return true;
}
function enterZone(zone,nursery=false){
 if(zone==='petalveil'&&!portalAvailable()){notify('Petalveil unlocks at sanctuary level '+SanctuaryStaff.PORTAL_LEVEL+'.');return false}
 let first=zone==='petalveil'&&unlockMagic();state.zone=zone;cancelPlacement();closePanel();if(zone==='petalveil')ensureCove(state);commit();centerCamera();
 if(first)notify('Kanna: Welcome to Petalveil! Your first lagoon is a gift.');
 if(nursery)renderPanel('hybrid');
 return true;
}

function earn(coins=0,xp=0,stars=0,wood=0){state.coins+=coins;state.xp+=xp;state.stars+=stars;state.wood+=wood}
function commit(){if(ownerWalk)ownerWalk.dirty=true;checkQuest();save();refresh()}
function refresh(){$('coveBtn').hidden=!isMagic();$('coins').textContent=Math.floor(state.coins).toLocaleString();$('stars').textContent=state.stars;$('wood').textContent=state.wood;$('level').textContent='Lv. '+level();$('xpBar').style.width=(state.xp%100)+'%';$('xpBar').parentElement.title=(state.xp%100)+' / 100 XP to the next level · '+SanctuaryLevels.bonusFor(level()+1).toLocaleString()+' coin level-up bonus';$('xpBar').parentElement.setAttribute('aria-label',(state.xp%100)+' of 100 XP towards level '+(level()+1)+' · '+SanctuaryLevels.bonusFor(level()+1).toLocaleString()+' coin level-up bonus');$('zoneName').textContent=isMagic()?'Petalveil · Magical Sanctuary':state.sanctuary||'Woodland Sanctuary';$('game').classList.toggle('magic-zone',isMagic());$('portalBtn').querySelector('small').textContent=isMagic()?'Woodland':'Petal Portal';$('portalBtn').querySelector('span').className='ui-icon quick-icon ui-'+(isMagic()?'home':'portal');$('portalBtn').title=isMagic()?'Return to woodland':'Enter Petalveil';renderQuestSummary();updateOwnerHud();updateTeamHud();updateVetHud();const b=$('forageBtn');b.hidden=!isMagic();b.querySelector('small').textContent='Forage · '+state.mooncaps}
let toastTimer;function notify(msg){$('toast').textContent=msg;$('toast').classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').classList.remove('show'),2600)}
// Independent of normal action toasts, so another action can't hide a level-up.
var levelRewardNotice=null,levelRewardWait=null,levelRewardHide=null;
function queueLevelReward(reward){
 if(levelRewardNotice){
  levelRewardNotice.to=reward.to;levelRewardNotice.coins+=reward.coins;levelRewardNotice.count+=reward.count;
 }else levelRewardNotice={...reward};
 if(levelRewardWait===null)displayLevelReward();
}
function displayLevelReward(){
 clearTimeout(levelRewardWait);levelRewardWait=null;
 if(!levelRewardNotice)return;
 if(document.hidden||document.querySelector('dialog[open]')||!$('intro').hidden){
  levelRewardWait=setTimeout(displayLevelReward,350);return;
 }
 const r=levelRewardNotice;levelRewardNotice=null;
 $('levelRewardTitle').textContent='Sanctuary level '+r.to+'!';
 $('levelRewardAmount').textContent='+'+r.coins.toLocaleString()+' coins';
 $('levelRewardDetail').textContent=r.count>1?r.count+' levels reached!':'Kanna is so proud of you!';
 const card=$('levelReward');card.hidden=false;clearTimeout(levelRewardHide);
 levelRewardHide=setTimeout(()=>{card.hidden=true},8500);
 playSfx('success',{channel:'level-up'});
}
function clearLevelReward(){
 clearTimeout(levelRewardWait);clearTimeout(levelRewardHide);levelRewardWait=levelRewardHide=null;levelRewardNotice=null;$('levelReward').hidden=true;
}
$('levelRewardClose').onclick=()=>{clearTimeout(levelRewardHide);$('levelReward').hidden=true};
const soundtrack=new Audio('assets/audio/garden.mp3');soundtrack.loop=true;soundtrack.preload='auto';soundtrack.id='gardenMusic';soundtrack.hidden=true;document.body.append(soundtrack);
const effects=Object.fromEntries(['dog','rabbit','bird','axolotl',...WILD,...MEADOW,'cockatoo','cat','seal','butterfly','wolf','giraffe','rhino','hippo','chimp','polar','panda','koala','forestbear','husky','smallrodent','chinchilla','sugarglider','guineapig'].map(k=>{const audio=new Audio('assets/audio/'+k+'.mp3'+(k==='bird'?'?v=cockatiel-chirp-1':k==='cat'?'?v=cute-meow-2':k==='butterfly'?'?v=wing-flutter-1':k==='cockatoo'?'?v=parrot-call70':k==='seal'?'?v=seal-call70':''));audio.preload='auto';audio.id='sound-'+k;audio.hidden=true;document.body.append(audio);return [k,audio]}));
let audioUnlocked=false,fxStamp=0,duckTimer=0;function musicStatus(){const el=$('musicStatus');if(el)el.textContent=soundtrack.error?'Music unavailable':!state.settings.music?'Music off':soundtrack.paused?'Tap to start the soundtrack':'Playing'}soundtrack.addEventListener('playing',musicStatus);soundtrack.addEventListener('pause',musicStatus);soundtrack.addEventListener('error',musicStatus);
function syncSoundscape(){
 const p=currentPanel==='pet'?state.pets.find(p=>p.id===selectedPet):null;
 const h=currentPanel==='habitat'?state.objects.find(o=>o.id===selectedHabitat):p?state.objects.find(o=>o.id===p.home):null;
 const type=h?.type||p?.type,zone=(typeof SanctuaryIntro!=='undefined'&&SanctuaryIntro.isPlaying())?'woodland':type&&['bird','budgie','cockatoo','pigeon','eagle'].includes(type)?'aviary':type&&['axolotl','gemaxolotl','seal','bunseal','axobun','hippo','polar','squid','narwhal','seaTurtle','flamingo',...PENGUIN_TYPES].includes(type)?'water':h?zoneOf(h):state.zone;
 SanctuarySound.sync({unlocked:audioUnlocked,enabled:state.settings.sound,volume:state.settings.effectsVolume,ambientEnabled:state.settings.ambient,ambientVolume:state.settings.ambientVolume,zone,hidden:document.hidden});
}
function playSfx(name,options){SanctuarySound.play(name,options)}
function updateAudio(){syncSoundscape();soundtrack.volume=(state.settings.musicVolume??35)/100*.7;if(audioUnlocked&&state.settings.music&&!document.hidden){if(soundtrack.paused)soundtrack.play().catch(()=>{});}else soundtrack.pause();for(const a of Object.values(effects)){a.volume=(state.settings.effectsVolume??80)/100*.85;if(!state.settings.sound)a.pause()}}
function unlockAudio(){audioUnlocked=true;updateAudio()}
document.addEventListener('pointerdown',unlockAudio,{capture:true,passive:true});
document.addEventListener('click',unlockAudio,{capture:true,passive:true});
document.addEventListener('keydown',unlockAudio,{capture:true,passive:true});
document.addEventListener('visibilitychange',updateAudio);
window.addEventListener('pagehide',()=>{soundtrack.pause();Object.values(effects).forEach(a=>a.pause());SanctuarySound.sync({hidden:true})});
function playAnimal(type){if(DOG_BREEDS.includes(type)||type==='dachshund'||type==='pomacorn')type='dog';if(type==='unicorn')type='horse';if(type==='eagle')type='bird';if(type==='fennec')type='fox';if(type==='squirrel')type='smallrodent';if(type==='narwhal')type='seal';if(type==='pigeon'||type==='chicken')type='bird';if(type==='hedgehog')type='smallrodent';if(['mouse','rat','gerbil','hamster'].includes(type))type='smallrodent';if(type==='flutterfox')type='fox';if(type==='tortoise')type='rabbit';if(type==='ladybug')type='butterfly';if(type==='deer'||type==='fawngi')type='rabbit';if(type==='uprightRabbit'||type==='gemrabbit')type='rabbit';if(type==='gemfox')type='fox';if(type==='gemwolf')type='wolf';if(type==='gembutterfly')type='butterfly';if(type==='gemaxolotl')type='axolotl';if(type==='bunseal')type='seal';if(type==='axobun'||type==='spongleboop')type='axolotl';if(CATS.includes(type))type='cat';if(!state.settings.sound||!audioUnlocked||!effects[type]||Date.now()-fxStamp<180)return;fxStamp=Date.now();for(const a of Object.values(effects)){a.pause();a.currentTime=0}let a=effects[type];a.volume=(state.settings.effectsVolume??80)/100*.85;a.play().then(()=>{soundtrack.volume=(state.settings.musicVolume??35)/100*.38;clearTimeout(duckTimer);duckTimer=setTimeout(updateAudio,1900)}).catch(()=>{})}
function beep(){playAnimal('dog')}
const quests=[
 {title:'A blooming beginning',brief:'Build a rabbit meadow',speech:'Woof! Let’s make our first little home. Build a rabbit meadow on some open grass!',test:()=>state.objects.some(x=>x.kind==='habitat'&&x.type==='rabbit'),reward:[110,25,0,2],go:'build'},
 {title:'A new furry friend',brief:'Adopt a lop rabbit',speech:'The meadow looks wonderful! Let’s welcome our very first rabbit from the adoption centre.',test:()=>state.pets.some(x=>x.type==='rabbit'),reward:[100,25,0,1],go:'adopt'},
 {title:'Love and care',brief:'Care for an animal 3 times',speech:'All our little friends deserve love! Visit your rabbit and feed, stroke, or play with them three times.',test:()=>state.careCount>=3,reward:[70,25,2,1],go:'animals'},
 {title:'A friend for life',brief:'Adopt an opposite-sex rabbit',speech:'Find another adult rabbit of the opposite sex so our meadow has a lovely pair!',test:()=>state.pets.some(a=>a.type==='rabbit'&&state.pets.some(b=>b.type===a.type&&b.sex!==a.sex)),reward:[120,25,0,2],go:'adopt'},
 {title:'Little paws',brief:'Start a breeding match',speech:'We can welcome a sweet little baby! Choose compatible male and female adults in the breeding centre.',test:()=>state.births.length>0||state.pets.some(a=>a.parents),reward:[100,35,1,2],go:'breed'},
 {title:'A prettier home',brief:'Upgrade an enclosure',speech:'Earn stars by caring for your animals, then upgrade their habitat with extra enrichment!',test:()=>state.upgrades>0,reward:[160,35,2,4],go:'animals'},
 {title:'Four little worlds',brief:'Build two different habitat types',speech:'Let’s give even more animals a safe home. Try an aviary, pond or Pom garden!',test:()=>new Set(state.objects.filter(x=>x.kind==='habitat'&&!x.construction).map(x=>x.type)).size>=2,reward:[220,50,2,5],go:'build'}
];
let completedQuest=false;function checkQuest(){if(state.quest<quests.length&&quests[state.quest].test()&&!state.questReady){state.questReady=true;completedQuest=true;beep();notify('Kanna: Quest complete!')}}
function renderQuestSummary(){let q=quests[state.quest];$('questTitle').textContent=q?.title||'A sanctuary in bloom';$('questBrief').textContent=state.questReady?'Reward ready!':q?.brief||'Enjoy your sanctuary!';$('questIndicator').textContent=state.questReady?'':'!';$('questIndicator').classList.toggle('quest-done',!!state.questReady);$('questIndicator').setAttribute('aria-label',state.questReady?'Quest complete':'Quest available');$('questIndicator').hidden=!q}
function claimQuest(){let q=quests[state.quest];if(!q||!q.test())return;earn(...q.reward);state.quest++;state.questReady=false;commit();playSfx('success',{channel:'reward'});beep();renderPanel('quest')}
const uiIcon=(name,extra='',label='')=>'<span class="ui-icon ui-'+name+(extra?' '+extra:'')+'" '+(label?'role="img" aria-label="'+label+'"':'aria-hidden="true"')+'></span>';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
// Baby artwork has separate sprite IDs; saved species, sex, colour and age never change.
const BABY_ATLASES=[
 {key:'babyPets',start:53,end:58,cols:3,rows:2},
 {key:'babyAxolotl',start:59,end:64,cols:3,rows:2},
 {key:'babyBirdAxobun',start:65,end:70,cols:3,rows:2},
 {key:'babyWild',start:71,end:78,cols:4,rows:2},
 {key:'babyMeadow',start:90,end:97,cols:4,rows:2},
 {key:'babyCoast',start:110,end:121,cols:4,rows:3},
 {key:'bunseals',start:137,end:139,cols:3,rows:2}
];
const babyAtlas=n=>BABY_ATLASES.find(a=>n>=a.start&&n<=a.end);
// Preserve the original leopard adult/cub sprite IDs for every saved coat.
// Keep classic and golden zebra IDs stable for saved animals.
// Keep Bengal and white tiger IDs stable for saved animals.
// Keep saved slate and silver elephant IDs stable.
const ELEPHANT_REFS={83:0,87:3,91:1,95:4,558:2,559:5};
const ELEPHANT_BABY_IDS=new Set([91,95,558,559]);
const TIGER_REFS={41:0,45:3,71:1,75:4,556:2,557:5};
const TIGER_BABY_IDS=new Set([71,75,556,557]);
const ZEBRA_REFS={85:0,89:3,93:1,97:4,554:2,555:5};
const ZEBRA_BABY_IDS=new Set([93,97,554,555]);
const LEOPARD_REFS={42:0,46:3,72:1,76:4,552:2,553:5};
const LEOPARD_BABY_IDS=new Set([72,76,552,553]);
const LION_REFS={43:0,49:1,73:2,47:3,50:4,77:5,51:2,52:5};
function animalRef(n){if(WILDLIFE_REFS[n])return WILDLIFE_REFS[n];if(REPTILE_REFS[n])return REPTILE_REFS[n];if(DOG_REFS[n])return DOG_REFS[n];if(ELEPHANT_REFS[n]!==undefined)return ['elephantFamily',ELEPHANT_REFS[n]];if(TIGER_REFS[n]!==undefined)return ['tigerFamily',TIGER_REFS[n]];if(ZEBRA_REFS[n]!==undefined)return ['zebraFamily',ZEBRA_REFS[n]];if(LEOPARD_REFS[n]!==undefined)return ['leopardFamily',LEOPARD_REFS[n]];if(HORSE_REFS[n])return HORSE_REFS[n];if(n>=520&&n<=527)return ['pomacorns',n-520];if(n>=512&&n<=519)return ['unicorns',n-512];if(n>=503&&n<=511)return ['narwhals',n-503];if(n>=491&&n<=502)return ['eagles',n-491];if(n>=479&&n<=490)return ['dachLong',n-479];if(n>=467&&n<=478)return ['dachSmooth',n-467];if(n>=455&&n<=466)return ['gemButterflies',n-455];if(n>=443&&n<=454)return ['gemWolves',n-443];if(n>=431&&n<=442)return ['gemAxolotls',n-431];if(LION_REFS[n]!==undefined)return ['lionFamily',LION_REFS[n]];if(n>=419&&n<=430)return ['gemFoxes',n-419];if(n>=387&&n<=418)return [['farmBantam','silkieBantam','orpingtonBantam','araucanaBantam'][Math.floor((n-387)/8)],(n-387)%8];if(n>=347&&n<=362)return ['newResidents',n-347];if(n>=363&&n<=374)return ['pigeonsA',n-363];if(n>=375&&n<=386)return ['pigeonsB',n-375];if(n>=335&&n<=346)return ['gemRabbits',n-335];if(n>=275&&n<=286)return ['mouseRat',n-275];if(n>=287&&n<=298)return ['gerbilChinchilla',n-287];if(n>=299&&n<=310)return ['gliderHamster',n-299];if(n>=311&&n<=334)return [['peruvian','teddy','shortcoat'][Math.floor((n-311)/8)],(n-311)%8];if(n>=242&&n<=249)return ['polarPanda',n-242];if(n>=250&&n<=259)return ['forestKoala',n-250];if(n>=260&&n<=274)return ['huskies',n-260];if(n>=226&&n<=233)return ['safariAnimals',n-226];if(n>=234&&n<=241)return ['hippoChimp',n-234];if(n>=194&&n<=205)return ['tortoises',n-194];if(n>=206&&n<=213)return ['ladybugs',n-206];if(n>=214&&n<=225)return ['wolves',n-214];if(n>=176&&n<=193)return n<185?['deerAnimals',n-176]:['fawngiAnimals',n-185];if(n>=152&&n<=175){const baby=n>=164,c=(baby?n-164:n-152);return [c>=6?'flutterSnow':'flutterRed',c%6+(baby?6:0)]}if(n>=140&&n<=151)return ['butterflies',n-140];if(n>=122&&n<=124)return ['lionheads',n-122];if(n>=128&&n<=130)return ['lionheads',n-125];if(n>=122&&n<=133)return ['uprightRabbits',n-122];if(n>=134&&n<=139)return ['bunseals',n-134];if(n>=98&&n<=109)return ['coastAnimals',n-98];if(n>=82&&n<=89)return ['meadowAnimals',n-82];if(n>=79&&n<=81)return ['spongles',n-79];const baby=babyAtlas(n);if(baby)return [baby.key,n-baby.start];return n>=49&&n<=52?['lions',n-49]:n>=41&&n<=48?['wildlife',n-41]:n===38?['axobun',0]:n===39||n===40?['axobunvariants',n-39]:n===37?['goldax',0]:n===12?['whitepom',0]:n>=13&&n<25?['axmorph1',n-13]:n>=25?['axmorph2',n-25]:['animals',n]}
const SPONGLE_RECTS=[[20,39,706,659],[733,48,739,647],[1482,133,668,539]];
const SPONGLE_CSS_RECTS=[[0,0,730,724],[730,0,745,724],[1475,0,697,724]];
// Explicit source rectangles avoid cutting off ears or touching sprites where
// the generated atlas rows have uneven heights. Both canvas and menus use them.
const NEW_ATLASES={
 rhinoRedo:{"file":"rhinoRedo-family.webp","w":1312,"h":1199,"rects":[[17,60,622,494],[672,59,623,495],[57,676,515,465],[704,664,507,456]],"clips":{}},
 deerRedo:{"file":"deerRedo-family.webp","w":1216,"h":1293,"rects":[[47,15,326,425],[451,13,307,428],[844,16,325,427],[44,470,320,383],[453,475,307,378],[848,472,320,386],[70,896,281,373],[460,900,286,370],[861,904,290,367]],"clips":{}},
 foxRedo:{"file":"foxRedo-family.webp","w":1312,"h":1199,"rects":[[20,11,616,591],[678,27,615,575],[67,673,491,462],[693,693,550,426]],"clips":{}},
 ragdollRedo:{"file":"ragdollRedo-family.webp","w":1312,"h":1199,"rects":[[14,19,633,593],[667,20,634,591],[32,665,603,484],[684,662,603,488]],"clips":{}},
 lionheadRedo:{"file":"lionheadRedo-family.webp","w":1536,"h":1024,"rects":[[19,6,446,529],[529,6,450,533],[1044,6,462,531],[64,591,372,394],[537,631,440,355],[1107,587,338,402]],"clips":{}},
 dwarfRedo:{"file":"dwarfRedo-family.webp","w":1536,"h":1024,"rects":[[20,18,468,524],[524,30,464,511],[1037,26,476,520],[52,712,392,275],[583,609,345,377],[1121,608,359,388]],"clips":{}},
 chimpRedo:{"file":"chimpRedo-family.webp","w":1312,"h":1199,"rects":[[39,5,600,613],[755,5,515,615],[107,675,480,507],[792,678,402,510]],"clips":{}},
 hippoRedo:{"file":"hippoRedo-family.webp","w":1320,"h":1192,"rects":[[9,68,649,507],[669,75,649,500],[71,691,526,409],[730,682,497,424]],"clips":{}},
 sealRedo:{"file":"sealRedo-family.webp","w":1536,"h":1024,"rects":[[26,90,722,361],[790,96,722,359],[72,574,629,357],[822,650,632,256]],"clips":{}},

 giraffeRedo:{"file":"giraffeRedo-family.webp","w":1086,"h":1448,"rects":[[89,9,399,745],[607,8,405,745],[116,798,338,619],[636,800,341,616]],"clips":{}},
 bengalRedo:{"file":"bengalRedo-family.webp","w":1774,"h":887,"rects":[[10,9,421,424],[454,9,421,425],[898,8,420,426],[1341,9,419,424],[80,518,310,311],[523,518,314,308],[967,519,310,309],[1411,519,311,309]],"clips":{}},
 maineRedo:{"file":"maineRedo-family.webp","w":1536,"h":1024,"rects":[[18,7,718,510],[786,6,722,511],[153,563,495,424],[896,554,520,421]],"clips":{}},
 cockatooRedo:{"file":"cockatooRedo-family.webp","w":1312,"h":1199,"rects":[[59,6,519,624],[717,31,518,597],[98,684,447,504],[778,718,425,469]],"clips":{}},
 cockatielRedo:{"file":"cockatielRedo-family.webp","w":1536,"h":1024,"rects":[[6,0,530,658],[511,1,472,660],[990,1,491,672],[75,641,410,382],[572,654,377,347],[1075,639,394,376]],"clips":{"0":[[86.415,0.0],[86.415,0.456],[86.038,0.456],[86.038,0.912],[85.472,0.912],[85.472,1.368],[84.906,1.368],[84.906,1.824],[84.717,1.824],[84.717,2.28],[84.34,2.28],[84.34,2.736],[84.151,2.736],[84.151,3.191],[83.774,3.191],[83.774,3.647],[81.509,3.647],[81.509,4.103],[80.943,4.103],[80.943,4.559],[80.755,4.559],[80.755,5.015],[80.566,5.015],[80.566,5.471],[80.377,5.471],[80.377,5.927],[80.377,5.927],[80.377,6.383],[80.189,6.383],[80.189,6.839],[80.189,6.839],[80.189,7.295],[80.0,7.295],[80.0,7.751],[80.0,7.751],[80.0,8.207],[80.0,8.207],[80.0,8.663],[79.811,8.663],[79.811,9.119],[79.434,9.119],[79.434,9.574],[79.434,9.574],[79.434,10.03],[79.434,10.03],[79.434,10.486],[79.623,10.486],[79.623,10.942],[75.66,10.942],[75.66,11.398],[75.66,11.398],[75.66,11.854],[75.849,11.854],[75.849,12.31],[76.038,12.31],[76.038,12.766],[76.226,12.766],[76.226,13.222],[76.415,13.222],[76.415,13.678],[76.792,13.678],[76.792,14.134],[76.981,14.134],[76.981,14.59],[77.358,14.59],[77.358,15.046],[77.736,15.046],[77.736,15.502],[78.113,15.502],[78.113,15.957],[76.792,15.957],[76.792,16.413],[76.415,16.413],[76.415,16.869],[76.792,16.869],[76.792,17.325],[77.17,17.325],[77.17,17.781],[77.547,17.781],[77.547,18.237],[78.113,18.237],[78.113,18.693],[78.491,18.693],[78.491,19.149],[79.057,19.149],[79.057,19.605],[79.811,19.605],[79.811,20.061],[80.377,20.061],[80.377,20.517],[77.925,20.517],[77.925,20.973],[77.547,20.973],[77.547,21.429],[77.925,21.429],[77.925,21.884],[79.057,21.884],[79.057,22.34],[79.245,22.34],[79.245,22.796],[79.434,22.796],[79.434,23.252],[79.434,23.252],[79.434,23.708],[78.679,23.708],[78.679,24.164],[77.925,24.164],[77.925,24.62],[77.358,24.62],[77.358,25.076],[76.981,25.076],[76.981,25.532],[76.415,25.532],[76.415,25.988],[76.038,25.988],[76.038,26.444],[75.472,26.444],[75.472,26.9],[75.283,26.9],[75.283,27.356],[74.906,27.356],[74.906,27.812],[74.717,27.812],[74.717,28.267],[74.151,28.267],[74.151,28.723],[74.151,28.723],[74.151,29.179],[73.962,29.179],[73.962,29.635],[73.585,29.635],[73.585,30.091],[73.396,30.091],[73.396,30.547],[73.396,30.547],[73.396,31.003],[73.396,31.003],[73.396,31.459],[73.208,31.459],[73.208,31.915],[73.396,31.915],[73.396,32.371],[73.208,32.371],[73.208,32.827],[73.208,32.827],[73.208,33.283],[73.208,33.283],[73.208,33.739],[73.208,33.739],[73.208,34.195],[73.208,34.195],[73.208,34.65],[73.019,34.65],[73.019,35.106],[72.83,35.106],[72.83,35.562],[72.83,35.562],[72.83,36.018],[72.642,36.018],[72.642,36.474],[72.453,36.474],[72.453,36.93],[72.075,36.93],[72.075,37.386],[72.075,37.386],[72.075,37.842],[71.887,37.842],[71.887,38.298],[71.321,38.298],[71.321,38.754],[70.943,38.754],[70.943,39.21],[70.566,39.21],[70.566,39.666],[70.189,39.666],[70.189,40.122],[69.623,40.122],[69.623,40.578],[69.057,40.578],[69.057,41.033],[68.491,41.033],[68.491,41.489],[68.113,41.489],[68.113,41.945],[67.547,41.945],[67.547,42.401],[66.981,42.401],[66.981,42.857],[66.226,42.857],[66.226,43.313],[65.66,43.313],[65.66,43.769],[65.094,43.769],[65.094,44.225],[64.34,44.225],[64.34,44.681],[63.774,44.681],[63.774,45.137],[63.396,45.137],[63.396,45.593],[62.642,45.593],[62.642,46.049],[62.075,46.049],[62.075,46.505],[61.509,46.505],[61.509,46.96],[60.943,46.96],[60.943,47.416],[60.377,47.416],[60.377,47.872],[60.0,47.872],[60.0,48.328],[59.434,48.328],[59.434,48.784],[58.868,48.784],[58.868,49.24],[58.491,49.24],[58.491,49.696],[57.925,49.696],[57.925,50.152],[57.547,50.152],[57.547,50.608],[57.17,50.608],[57.17,51.064],[56.604,51.064],[56.604,51.52],[56.415,51.52],[56.415,51.976],[56.038,51.976],[56.038,52.432],[55.66,52.432],[55.66,52.888],[55.283,52.888],[55.283,53.343],[54.717,53.343],[54.717,53.799],[54.34,53.799],[54.34,54.255],[53.962,54.255],[53.962,54.711],[53.774,54.711],[53.774,55.167],[53.396,55.167],[53.396,55.623],[53.208,55.623],[53.208,56.079],[52.642,56.079],[52.642,56.535],[52.453,56.535],[52.453,56.991],[52.075,56.991],[52.075,57.447],[51.698,57.447],[51.698,57.903],[51.509,57.903],[51.509,58.359],[51.132,58.359],[51.132,58.815],[50.566,58.815],[50.566,59.271],[50.189,59.271],[50.189,59.726],[49.623,59.726],[49.623,60.182],[49.245,60.182],[49.245,60.638],[48.679,60.638],[48.679,61.094],[48.113,61.094],[48.113,61.55],[47.736,61.55],[47.736,62.006],[47.17,62.006],[47.17,62.462],[46.792,62.462],[46.792,62.918],[46.415,62.918],[46.415,63.374],[45.849,63.374],[45.849,63.83],[45.472,63.83],[45.472,64.286],[45.094,64.286],[45.094,64.742],[44.717,64.742],[44.717,65.198],[44.34,65.198],[44.34,65.653],[43.962,65.653],[43.962,66.109],[43.585,66.109],[43.585,66.565],[43.396,66.565],[43.396,67.021],[43.019,67.021],[43.019,67.477],[42.642,67.477],[42.642,67.933],[42.642,67.933],[42.642,68.389],[42.075,68.389],[42.075,68.845],[41.509,68.845],[41.509,69.301],[40.943,69.301],[40.943,69.757],[40.189,69.757],[40.189,70.213],[39.434,70.213],[39.434,70.669],[38.491,70.669],[38.491,71.125],[37.925,71.125],[37.925,71.581],[36.981,71.581],[36.981,72.036],[36.226,72.036],[36.226,72.492],[35.283,72.492],[35.283,72.948],[34.717,72.948],[34.717,73.404],[33.962,73.404],[33.962,73.86],[33.208,73.86],[33.208,74.316],[32.642,74.316],[32.642,74.772],[31.887,74.772],[31.887,75.228],[31.132,75.228],[31.132,75.684],[30.566,75.684],[30.566,76.14],[29.811,76.14],[29.811,76.596],[29.245,76.596],[29.245,77.052],[28.679,77.052],[28.679,77.508],[28.113,77.508],[28.113,77.964],[27.17,77.964],[27.17,78.419],[26.792,78.419],[26.792,78.875],[26.226,78.875],[26.226,79.331],[25.66,79.331],[25.66,79.787],[25.094,79.787],[25.094,80.243],[24.717,80.243],[24.717,80.699],[24.151,80.699],[24.151,81.155],[23.962,81.155],[23.962,81.611],[23.585,81.611],[23.585,82.067],[23.774,82.067],[23.774,82.523],[25.66,82.523],[25.66,82.979],[24.906,82.979],[24.906,83.435],[24.151,83.435],[24.151,83.891],[23.208,83.891],[23.208,84.347],[22.453,84.347],[22.453,84.802],[21.698,84.802],[21.698,85.258],[20.943,85.258],[20.943,85.714],[20.0,85.714],[20.0,86.17],[19.434,86.17],[19.434,86.626],[18.679,86.626],[18.679,87.082],[17.736,87.082],[17.736,87.538],[16.981,87.538],[16.981,87.994],[16.415,87.994],[16.415,88.45],[15.66,88.45],[15.66,88.906],[14.906,88.906],[14.906,89.362],[14.151,89.362],[14.151,89.818],[13.396,89.818],[13.396,90.274],[12.83,90.274],[12.83,90.729],[12.075,90.729],[12.075,91.185],[11.321,91.185],[11.321,91.641],[10.755,91.641],[10.755,92.097],[10.0,92.097],[10.0,92.553],[9.057,92.553],[9.057,93.009],[8.491,93.009],[8.491,93.465],[7.925,93.465],[7.925,93.921],[7.17,93.921],[7.17,94.377],[6.604,94.377],[6.604,94.833],[5.849,94.833],[5.849,95.289],[5.094,95.289],[5.094,95.745],[4.528,95.745],[4.528,96.201],[3.774,96.201],[3.774,96.657],[3.208,96.657],[3.208,97.112],[2.453,97.112],[2.453,97.568],[1.887,97.568],[1.887,98.024],[1.321,98.024],[1.321,98.48],[0.755,98.48],[0.755,98.936],[0.189,98.936],[0.189,99.392],[0.0,99.392],[0.0,99.848],[0.377,99.848],[0.377,100.0],[0.755,100.0],[0.755,99.848],[2.642,99.848],[2.642,99.392],[3.774,99.392],[3.774,98.936],[4.906,98.936],[4.906,98.48],[8.679,98.48],[8.679,98.024],[10.189,98.024],[10.189,97.568],[11.509,97.568],[11.509,97.112],[12.642,97.112],[12.642,96.657],[13.585,96.657],[13.585,96.201],[14.717,96.201],[14.717,95.745],[15.849,95.745],[15.849,95.289],[19.434,95.289],[19.434,94.833],[20.755,94.833],[20.755,94.377],[22.075,94.377],[22.075,93.921],[23.019,93.921],[23.019,93.465],[24.151,93.465],[24.151,93.009],[25.283,93.009],[25.283,92.553],[26.226,92.553],[26.226,92.097],[27.17,92.097],[27.17,91.641],[27.925,91.641],[27.925,91.185],[28.868,91.185],[28.868,90.729],[82.453,90.729],[82.453,90.274],[83.019,90.274],[83.019,89.818],[82.83,89.818],[82.83,89.362],[82.83,89.362],[82.83,88.906],[82.453,88.906],[82.453,88.45],[82.075,88.45],[82.075,87.994],[86.415,87.994],[86.415,87.538],[86.604,87.538],[86.604,87.082],[91.509,87.082],[91.509,86.626],[91.698,86.626],[91.698,86.17],[91.698,86.17],[91.698,85.714],[91.509,85.714],[91.509,85.258],[91.132,85.258],[91.132,84.802],[90.566,84.802],[90.566,84.347],[89.811,84.347],[89.811,83.891],[88.491,83.891],[88.491,83.435],[82.075,83.435],[82.075,82.979],[80.943,82.979],[80.943,82.523],[80.189,82.523],[80.189,82.067],[79.434,82.067],[79.434,81.611],[79.057,81.611],[79.057,81.155],[78.491,81.155],[78.491,80.699],[78.113,80.699],[78.113,80.243],[77.736,80.243],[77.736,79.787],[77.358,79.787],[77.358,79.331],[76.981,79.331],[76.981,78.875],[77.17,78.875],[77.17,78.419],[77.358,78.419],[77.358,77.964],[77.547,77.964],[77.547,77.508],[77.736,77.508],[77.736,77.052],[78.113,77.052],[78.113,76.596],[78.491,76.596],[78.491,76.14],[78.868,76.14],[78.868,75.684],[79.057,75.684],[79.057,75.228],[79.623,75.228],[79.623,74.772],[80.0,74.772],[80.0,74.316],[80.377,74.316],[80.377,73.86],[80.755,73.86],[80.755,73.404],[80.943,73.404],[80.943,72.948],[81.509,72.948],[81.509,72.492],[81.887,72.492],[81.887,72.036],[82.264,72.036],[82.264,71.581],[82.83,71.581],[82.83,71.125],[83.396,71.125],[83.396,70.669],[83.962,70.669],[83.962,70.213],[84.717,70.213],[84.717,69.757],[85.283,69.757],[85.283,69.301],[85.849,69.301],[85.849,68.845],[86.415,68.845],[86.415,68.389],[86.981,68.389],[86.981,67.933],[87.547,67.933],[87.547,67.477],[87.925,67.477],[87.925,67.021],[88.491,67.021],[88.491,66.565],[88.868,66.565],[88.868,66.109],[89.245,66.109],[89.245,65.653],[89.811,65.653],[89.811,65.198],[90.189,65.198],[90.189,64.742],[90.566,64.742],[90.566,64.286],[91.132,64.286],[91.132,63.83],[91.509,63.83],[91.509,63.374],[91.887,63.374],[91.887,62.918],[92.264,62.918],[92.264,62.462],[92.642,62.462],[92.642,62.006],[93.019,62.006],[93.019,61.55],[93.396,61.55],[93.396,61.094],[93.585,61.094],[93.585,60.638],[93.962,60.638],[93.962,60.182],[94.34,60.182],[94.34,59.726],[94.717,59.726],[94.717,59.271],[94.906,59.271],[94.906,58.815],[95.094,58.815],[95.094,58.359],[95.472,58.359],[95.472,57.903],[95.66,57.903],[95.66,57.447],[95.849,57.447],[95.849,56.991],[96.038,56.991],[96.038,56.535],[96.226,56.535],[96.226,56.079],[96.415,56.079],[96.415,55.623],[96.604,55.623],[96.604,55.167],[96.792,55.167],[96.792,54.711],[96.792,54.711],[96.792,54.255],[96.981,54.255],[96.981,53.799],[97.17,53.799],[97.17,53.343],[97.17,53.343],[97.17,52.888],[97.358,52.888],[97.358,52.432],[97.358,52.432],[97.358,51.976],[97.547,51.976],[97.547,51.52],[97.547,51.52],[97.547,51.064],[97.547,51.064],[97.547,50.608],[97.547,50.608],[97.547,50.152],[97.547,50.152],[97.547,49.696],[97.547,49.696],[97.547,49.24],[97.547,49.24],[97.547,48.784],[97.358,48.784],[97.358,48.328],[97.358,48.328],[97.358,47.872],[97.17,47.872],[97.17,47.416],[97.17,47.416],[97.17,46.96],[97.17,46.96],[97.17,46.505],[96.981,46.505],[96.981,46.049],[96.981,46.049],[96.981,45.593],[96.981,45.593],[96.981,45.137],[96.981,45.137],[96.981,44.681],[96.792,44.681],[96.792,44.225],[96.792,44.225],[96.792,43.769],[96.792,43.769],[96.792,43.313],[96.604,43.313],[96.604,42.857],[96.415,42.857],[96.415,42.401],[96.226,42.401],[96.226,41.945],[96.038,41.945],[96.038,41.489],[95.849,41.489],[95.849,41.033],[95.66,41.033],[95.66,40.578],[95.472,40.578],[95.472,40.122],[95.283,40.122],[95.283,39.666],[95.094,39.666],[95.094,39.21],[95.094,39.21],[95.094,38.754],[94.717,38.754],[94.717,38.298],[94.717,38.298],[94.717,37.842],[94.906,37.842],[94.906,37.386],[95.094,37.386],[95.094,36.93],[95.283,36.93],[95.283,36.474],[95.472,36.474],[95.472,36.018],[95.472,36.018],[95.472,35.562],[95.66,35.562],[95.66,35.106],[95.849,35.106],[95.849,34.65],[98.113,34.65],[98.113,34.195],[98.679,34.195],[98.679,33.739],[99.057,33.739],[99.057,33.283],[99.434,33.283],[99.434,32.827],[99.623,32.827],[99.623,32.371],[99.811,32.371],[99.811,31.915],[100.0,31.915],[100.0,31.459],[100.0,31.459],[100.0,31.003],[100.0,31.003],[100.0,30.547],[100.0,30.547],[100.0,30.091],[99.811,30.091],[99.811,29.635],[99.811,29.635],[99.811,29.179],[99.623,29.179],[99.623,28.723],[99.245,28.723],[99.245,28.267],[99.057,28.267],[99.057,27.812],[98.679,27.812],[98.679,27.356],[98.679,27.356],[98.679,26.9],[98.679,26.9],[98.679,26.444],[98.302,26.444],[98.302,25.988],[98.302,25.988],[98.302,25.532],[98.113,25.532],[98.113,25.076],[97.925,25.076],[97.925,24.62],[97.736,24.62],[97.736,24.164],[97.358,24.164],[97.358,23.708],[97.17,23.708],[97.17,23.252],[96.792,23.252],[96.792,22.796],[96.415,22.796],[96.415,22.34],[96.226,22.34],[96.226,21.884],[95.849,21.884],[95.849,21.429],[95.66,21.429],[95.66,20.973],[95.283,20.973],[95.283,20.517],[94.906,20.517],[94.906,20.061],[94.528,20.061],[94.528,19.605],[93.962,19.605],[93.962,19.149],[93.585,19.149],[93.585,18.693],[93.019,18.693],[93.019,18.237],[92.642,18.237],[92.642,17.781],[92.264,17.781],[92.264,17.325],[91.698,17.325],[91.698,16.869],[91.132,16.869],[91.132,16.413],[90.755,16.413],[90.755,15.957],[90.189,15.957],[90.189,15.502],[89.811,15.502],[89.811,15.046],[89.434,15.046],[89.434,14.59],[88.868,14.59],[88.868,14.134],[88.491,14.134],[88.491,13.678],[88.113,13.678],[88.113,13.222],[87.736,13.222],[87.736,12.766],[87.547,12.766],[87.547,12.31],[87.17,12.31],[87.17,11.854],[86.792,11.854],[86.792,11.398],[86.604,11.398],[86.604,10.942],[86.415,10.942],[86.415,10.486],[86.226,10.486],[86.226,10.03],[86.038,10.03],[86.038,9.574],[85.849,9.574],[85.849,9.119],[85.66,9.119],[85.66,8.663],[85.472,8.663],[85.472,8.207],[85.472,8.207],[85.472,7.751],[85.472,7.751],[85.472,7.295],[85.283,7.295],[85.283,6.839],[85.283,6.839],[85.283,6.383],[85.472,6.383],[85.472,5.927],[85.472,5.927],[85.472,5.471],[85.66,5.471],[85.66,5.015],[85.66,5.015],[85.66,4.559],[85.66,4.559],[85.66,4.103],[85.849,4.103],[85.849,3.647],[85.849,3.647],[85.849,3.191],[86.226,3.191],[86.226,2.736],[86.415,2.736],[86.415,2.28],[86.604,2.28],[86.604,1.824],[86.792,1.824],[86.792,1.368],[87.17,1.368],[87.17,0.912],[87.547,0.912],[87.547,0.456],[87.736,0.456],[87.736,0.0]],"1":[[81.568,0.0],[81.568,0.455],[81.144,0.455],[81.144,0.909],[80.085,0.909],[80.085,1.364],[79.661,1.364],[79.661,1.818],[79.025,1.818],[79.025,2.273],[78.602,2.273],[78.602,2.727],[78.178,2.727],[78.178,3.182],[77.754,3.182],[77.754,3.636],[77.542,3.636],[77.542,4.091],[77.331,4.091],[77.331,4.545],[73.941,4.545],[73.941,5.0],[73.517,5.0],[73.517,5.455],[73.305,5.455],[73.305,5.909],[73.093,5.909],[73.093,6.364],[72.881,6.364],[72.881,6.818],[72.881,6.818],[72.881,7.273],[72.881,7.273],[72.881,7.727],[72.881,7.727],[72.881,8.182],[72.458,8.182],[72.458,8.636],[72.458,8.636],[72.458,9.091],[72.458,9.091],[72.458,9.545],[72.458,9.545],[72.458,10.0],[72.669,10.0],[72.669,10.455],[72.881,10.455],[72.881,10.909],[72.881,10.909],[72.881,11.364],[73.093,11.364],[73.093,11.818],[70.551,11.818],[70.551,12.273],[70.339,12.273],[70.339,12.727],[70.551,12.727],[70.551,13.182],[70.763,13.182],[70.763,13.636],[70.975,13.636],[70.975,14.091],[71.186,14.091],[71.186,14.545],[71.398,14.545],[71.398,15.0],[71.61,15.0],[71.61,15.455],[71.822,15.455],[71.822,15.909],[72.458,15.909],[72.458,16.364],[72.881,16.364],[72.881,16.818],[73.305,16.818],[73.305,17.273],[71.822,17.273],[71.822,17.727],[71.398,17.727],[71.398,18.182],[71.61,18.182],[71.61,18.636],[72.246,18.636],[72.246,19.091],[73.093,19.091],[73.093,19.545],[73.517,19.545],[73.517,20.0],[69.068,20.0],[69.068,20.455],[69.28,20.455],[69.28,20.909],[70.127,20.909],[70.127,21.364],[70.763,21.364],[70.763,21.818],[71.822,21.818],[71.822,22.273],[72.669,22.273],[72.669,22.727],[73.729,22.727],[73.729,23.182],[74.576,23.182],[74.576,23.636],[75.636,23.636],[75.636,24.091],[74.788,24.091],[74.788,24.545],[74.153,24.545],[74.153,25.0],[73.305,25.0],[73.305,25.455],[72.669,25.455],[72.669,25.909],[72.881,25.909],[72.881,26.364],[75.424,26.364],[75.424,26.818],[75.0,26.818],[75.0,27.273],[74.576,27.273],[74.576,27.727],[73.941,27.727],[73.941,28.182],[73.729,28.182],[73.729,28.636],[73.093,28.636],[73.093,29.091],[72.669,29.091],[72.669,29.545],[72.458,29.545],[72.458,30.0],[72.034,30.0],[72.034,30.455],[71.822,30.455],[71.822,30.909],[71.61,30.909],[71.61,31.364],[71.398,31.364],[71.398,31.818],[71.186,31.818],[71.186,32.273],[70.975,32.273],[70.975,32.727],[70.975,32.727],[70.975,33.182],[70.975,33.182],[70.975,33.636],[70.763,33.636],[70.763,34.091],[70.551,34.091],[70.551,34.545],[70.551,34.545],[70.551,35.0],[70.763,35.0],[70.763,35.455],[70.763,35.455],[70.763,35.909],[70.763,35.909],[70.763,36.364],[70.763,36.364],[70.763,36.818],[70.763,36.818],[70.763,37.273],[70.551,37.273],[70.551,37.727],[70.551,37.727],[70.551,38.182],[70.339,38.182],[70.339,38.636],[70.339,38.636],[70.339,39.091],[70.127,39.091],[70.127,39.545],[69.915,39.545],[69.915,40.0],[69.703,40.0],[69.703,40.455],[69.28,40.455],[69.28,40.909],[68.856,40.909],[68.856,41.364],[68.432,41.364],[68.432,41.818],[68.008,41.818],[68.008,42.273],[67.797,42.273],[67.797,42.727],[67.373,42.727],[67.373,43.182],[66.737,43.182],[66.737,43.636],[66.314,43.636],[66.314,44.091],[65.89,44.091],[65.89,44.545],[65.254,44.545],[65.254,45.0],[64.831,45.0],[64.831,45.455],[64.195,45.455],[64.195,45.909],[63.771,45.909],[63.771,46.364],[63.136,46.364],[63.136,46.818],[62.5,46.818],[62.5,47.273],[61.864,47.273],[61.864,47.727],[61.229,47.727],[61.229,48.182],[60.593,48.182],[60.593,48.636],[59.958,48.636],[59.958,49.091],[59.534,49.091],[59.534,49.545],[58.898,49.545],[58.898,50.0],[58.475,50.0],[58.475,50.455],[57.839,50.455],[57.839,50.909],[57.415,50.909],[57.415,51.364],[56.992,51.364],[56.992,51.818],[56.568,51.818],[56.568,52.273],[56.144,52.273],[56.144,52.727],[55.72,52.727],[55.72,53.182],[55.297,53.182],[55.297,53.636],[54.873,53.636],[54.873,54.091],[54.449,54.091],[54.449,54.545],[54.025,54.545],[54.025,55.0],[53.814,55.0],[53.814,55.455],[53.178,55.455],[53.178,55.909],[52.966,55.909],[52.966,56.364],[52.542,56.364],[52.542,56.818],[52.331,56.818],[52.331,57.273],[51.907,57.273],[51.907,57.727],[51.483,57.727],[51.483,58.182],[51.059,58.182],[51.059,58.636],[50.847,58.636],[50.847,59.091],[50.424,59.091],[50.424,59.545],[50.212,59.545],[50.212,60.0],[49.788,60.0],[49.788,60.455],[49.153,60.455],[49.153,60.909],[48.729,60.909],[48.729,61.364],[48.093,61.364],[48.093,61.818],[47.669,61.818],[47.669,62.273],[47.246,62.273],[47.246,62.727],[46.822,62.727],[46.822,63.182],[46.398,63.182],[46.398,63.636],[45.975,63.636],[45.975,64.091],[45.551,64.091],[45.551,64.545],[45.127,64.545],[45.127,65.0],[44.492,65.0],[44.492,65.455],[44.068,65.455],[44.068,65.909],[43.644,65.909],[43.644,66.364],[43.22,66.364],[43.22,66.818],[43.008,66.818],[43.008,67.273],[42.585,67.273],[42.585,67.727],[41.949,67.727],[41.949,68.182],[41.525,68.182],[41.525,68.636],[41.102,68.636],[41.102,69.091],[40.466,69.091],[40.466,69.545],[40.042,69.545],[40.042,70.0],[39.407,70.0],[39.407,70.455],[38.771,70.455],[38.771,70.909],[38.347,70.909],[38.347,71.364],[37.924,71.364],[37.924,71.818],[37.5,71.818],[37.5,72.273],[37.076,72.273],[37.076,72.727],[36.441,72.727],[36.441,73.182],[36.017,73.182],[36.017,73.636],[35.805,73.636],[35.805,74.091],[35.593,74.091],[35.593,74.545],[35.169,74.545],[35.169,75.0],[34.746,75.0],[34.746,75.455],[34.322,75.455],[34.322,75.909],[33.686,75.909],[33.686,76.364],[33.051,76.364],[33.051,76.818],[32.203,76.818],[32.203,77.273],[31.568,77.273],[31.568,77.727],[30.932,77.727],[30.932,78.182],[30.297,78.182],[30.297,78.636],[29.661,78.636],[29.661,79.091],[29.025,79.091],[29.025,79.545],[28.602,79.545],[28.602,80.0],[27.966,80.0],[27.966,80.455],[27.542,80.455],[27.542,80.909],[27.119,80.909],[27.119,81.364],[26.695,81.364],[26.695,81.818],[26.483,81.818],[26.483,82.273],[26.483,82.273],[26.483,82.727],[26.059,82.727],[26.059,83.182],[25.424,83.182],[25.424,83.636],[24.576,83.636],[24.576,84.091],[23.729,84.091],[23.729,84.545],[23.093,84.545],[23.093,85.0],[22.246,85.0],[22.246,85.455],[21.398,85.455],[21.398,85.909],[20.551,85.909],[20.551,86.364],[19.915,86.364],[19.915,86.818],[19.068,86.818],[19.068,87.273],[18.432,87.273],[18.432,87.727],[17.585,87.727],[17.585,88.182],[16.949,88.182],[16.949,88.636],[16.314,88.636],[16.314,89.091],[15.466,89.091],[15.466,89.545],[14.619,89.545],[14.619,90.0],[13.983,90.0],[13.983,90.455],[13.347,90.455],[13.347,90.909],[12.712,90.909],[12.712,91.364],[12.076,91.364],[12.076,91.818],[11.229,91.818],[11.229,92.273],[10.593,92.273],[10.593,92.727],[9.958,92.727],[9.958,93.182],[9.322,93.182],[9.322,93.636],[8.475,93.636],[8.475,94.091],[7.627,94.091],[7.627,94.545],[6.992,94.545],[6.992,95.0],[6.144,95.0],[6.144,95.455],[5.508,95.455],[5.508,95.909],[4.873,95.909],[4.873,96.364],[4.025,96.364],[4.025,96.818],[3.39,96.818],[3.39,97.273],[2.542,97.273],[2.542,97.727],[1.907,97.727],[1.907,98.182],[1.271,98.182],[1.271,98.636],[0.636,98.636],[0.636,99.091],[0.0,99.091],[0.0,99.545],[0.0,99.545],[0.0,100.0],[2.331,100.0],[2.331,99.545],[4.237,99.545],[4.237,99.091],[5.508,99.091],[5.508,98.636],[6.992,98.636],[6.992,98.182],[8.686,98.182],[8.686,97.727],[9.958,97.727],[9.958,97.273],[11.441,97.273],[11.441,96.818],[13.136,96.818],[13.136,96.364],[14.195,96.364],[14.195,95.909],[15.89,95.909],[15.89,95.455],[17.161,95.455],[17.161,95.0],[18.432,95.0],[18.432,94.545],[19.492,94.545],[19.492,94.091],[21.398,94.091],[21.398,93.636],[23.093,93.636],[23.093,93.182],[24.364,93.182],[24.364,92.727],[25.636,92.727],[25.636,92.273],[27.119,92.273],[27.119,91.818],[28.178,91.818],[28.178,91.364],[84.11,91.364],[84.11,90.909],[84.746,90.909],[84.746,90.455],[84.746,90.455],[84.746,90.0],[84.746,90.0],[84.746,89.545],[86.229,89.545],[86.229,89.091],[86.229,89.091],[86.229,88.636],[86.229,88.636],[86.229,88.182],[86.017,88.182],[86.017,87.727],[85.593,87.727],[85.593,87.273],[91.949,87.273],[91.949,86.818],[92.373,86.818],[92.373,86.364],[92.373,86.364],[92.373,85.909],[92.161,85.909],[92.161,85.455],[91.949,85.455],[91.949,85.0],[91.314,85.0],[91.314,84.545],[90.678,84.545],[90.678,84.091],[89.619,84.091],[89.619,83.636],[88.347,83.636],[88.347,83.182],[81.992,83.182],[81.992,82.727],[80.72,82.727],[80.72,82.273],[79.661,82.273],[79.661,81.818],[78.814,81.818],[78.814,81.364],[78.178,81.364],[78.178,80.909],[77.754,80.909],[77.754,80.455],[77.331,80.455],[77.331,80.0],[76.695,80.0],[76.695,79.545],[76.483,79.545],[76.483,79.091],[76.695,79.091],[76.695,78.636],[76.695,78.636],[76.695,78.182],[76.907,78.182],[76.907,77.727],[77.331,77.727],[77.331,77.273],[77.542,77.273],[77.542,76.818],[77.754,76.818],[77.754,76.364],[78.178,76.364],[78.178,75.909],[78.39,75.909],[78.39,75.455],[78.814,75.455],[78.814,75.0],[79.237,75.0],[79.237,74.545],[79.661,74.545],[79.661,74.091],[79.873,74.091],[79.873,73.636],[80.297,73.636],[80.297,73.182],[80.72,73.182],[80.72,72.727],[81.356,72.727],[81.356,72.273],[81.78,72.273],[81.78,71.818],[82.415,71.818],[82.415,71.364],[83.051,71.364],[83.051,70.909],[83.686,70.909],[83.686,70.455],[84.322,70.455],[84.322,70.0],[84.958,70.0],[84.958,69.545],[85.593,69.545],[85.593,69.091],[86.017,69.091],[86.017,68.636],[86.653,68.636],[86.653,68.182],[87.288,68.182],[87.288,67.727],[87.924,67.727],[87.924,67.273],[88.559,67.273],[88.559,66.818],[88.983,66.818],[88.983,66.364],[89.407,66.364],[89.407,65.909],[89.831,65.909],[89.831,65.455],[90.466,65.455],[90.466,65.0],[91.102,65.0],[91.102,64.545],[91.525,64.545],[91.525,64.091],[91.949,64.091],[91.949,63.636],[92.161,63.636],[92.161,63.182],[92.585,63.182],[92.585,62.727],[93.22,62.727],[93.22,62.273],[93.432,62.273],[93.432,61.818],[93.856,61.818],[93.856,61.364],[94.28,61.364],[94.28,60.909],[94.492,60.909],[94.492,60.455],[94.915,60.455],[94.915,60.0],[95.127,60.0],[95.127,59.545],[95.339,59.545],[95.339,59.091],[95.763,59.091],[95.763,58.636],[95.975,58.636],[95.975,58.182],[96.186,58.182],[96.186,57.727],[96.398,57.727],[96.398,57.273],[96.61,57.273],[96.61,56.818],[96.822,56.818],[96.822,56.364],[97.034,56.364],[97.034,55.909],[97.246,55.909],[97.246,55.455],[97.246,55.455],[97.246,55.0],[97.458,55.0],[97.458,54.545],[97.458,54.545],[97.458,54.091],[97.669,54.091],[97.669,53.636],[97.669,53.636],[97.669,53.182],[97.881,53.182],[97.881,52.727],[97.881,52.727],[97.881,52.273],[97.881,52.273],[97.881,51.818],[97.881,51.818],[97.881,51.364],[97.881,51.364],[97.881,50.909],[97.881,50.909],[97.881,50.455],[97.881,50.455],[97.881,50.0],[97.881,50.0],[97.881,49.545],[97.881,49.545],[97.881,49.091],[97.881,49.091],[97.881,48.636],[97.881,48.636],[97.881,48.182],[97.881,48.182],[97.881,47.727],[97.881,47.727],[97.881,47.273],[97.881,47.273],[97.881,46.818],[97.669,46.818],[97.669,46.364],[97.669,46.364],[97.669,45.909],[97.458,45.909],[97.458,45.455],[97.246,45.455],[97.246,45.0],[97.246,45.0],[97.246,44.545],[97.034,44.545],[97.034,44.091],[96.822,44.091],[96.822,43.636],[96.61,43.636],[96.61,43.182],[96.398,43.182],[96.398,42.727],[96.186,42.727],[96.186,42.273],[95.975,42.273],[95.975,41.818],[95.763,41.818],[95.763,41.364],[95.339,41.364],[95.339,40.909],[95.127,40.909],[95.127,40.455],[94.915,40.455],[94.915,40.0],[94.492,40.0],[94.492,39.545],[94.492,39.545],[94.492,39.091],[94.28,39.091],[94.28,38.636],[94.28,38.636],[94.28,38.182],[94.492,38.182],[94.492,37.727],[94.703,37.727],[94.703,37.273],[94.703,37.273],[94.703,36.818],[95.127,36.818],[95.127,36.364],[95.339,36.364],[95.339,35.909],[95.339,35.909],[95.339,35.455],[97.881,35.455],[97.881,35.0],[98.517,35.0],[98.517,34.545],[99.153,34.545],[99.153,34.091],[99.364,34.091],[99.364,33.636],[99.576,33.636],[99.576,33.182],[99.788,33.182],[99.788,32.727],[99.788,32.727],[99.788,32.273],[100.0,32.273],[100.0,31.818],[100.0,31.818],[100.0,31.364],[99.788,31.364],[99.788,30.909],[99.788,30.909],[99.788,30.455],[99.576,30.455],[99.576,30.0],[99.364,30.0],[99.364,29.545],[99.153,29.545],[99.153,29.091],[98.729,29.091],[98.729,28.636],[98.305,28.636],[98.305,28.182],[98.093,28.182],[98.093,27.727],[97.669,27.727],[97.669,27.273],[97.458,27.273],[97.458,26.818],[97.246,26.818],[97.246,26.364],[97.246,26.364],[97.246,25.909],[96.822,25.909],[96.822,25.455],[96.61,25.455],[96.61,25.0],[96.186,25.0],[96.186,24.545],[95.763,24.545],[95.763,24.091],[95.551,24.091],[95.551,23.636],[95.127,23.636],[95.127,23.182],[94.703,23.182],[94.703,22.727],[94.28,22.727],[94.28,22.273],[93.856,22.273],[93.856,21.818],[93.22,21.818],[93.22,21.364],[92.797,21.364],[92.797,20.909],[92.373,20.909],[92.373,20.455],[91.949,20.455],[91.949,20.0],[91.525,20.0],[91.525,19.545],[90.89,19.545],[90.89,19.091],[90.254,19.091],[90.254,18.636],[89.619,18.636],[89.619,18.182],[88.983,18.182],[88.983,17.727],[88.559,17.727],[88.559,17.273],[88.136,17.273],[88.136,16.818],[87.5,16.818],[87.5,16.364],[86.864,16.364],[86.864,15.909],[86.229,15.909],[86.229,15.455],[85.805,15.455],[85.805,15.0],[85.169,15.0],[85.169,14.545],[84.746,14.545],[84.746,14.091],[84.322,14.091],[84.322,13.636],[83.898,13.636],[83.898,13.182],[83.475,13.182],[83.475,12.727],[83.051,12.727],[83.051,12.273],[82.627,12.273],[82.627,11.818],[82.203,11.818],[82.203,11.364],[81.992,11.364],[81.992,10.909],[81.78,10.909],[81.78,10.455],[81.356,10.455],[81.356,10.0],[81.144,10.0],[81.144,9.545],[80.932,9.545],[80.932,9.091],[80.72,9.091],[80.72,8.636],[80.508,8.636],[80.508,8.182],[80.508,8.182],[80.508,7.727],[80.297,7.727],[80.297,7.273],[80.297,7.273],[80.297,6.818],[80.085,6.818],[80.085,6.364],[80.085,6.364],[80.085,5.909],[80.085,5.909],[80.085,5.455],[80.297,5.455],[80.297,5.0],[80.297,5.0],[80.297,4.545],[80.508,4.545],[80.508,4.091],[80.508,4.091],[80.508,3.636],[80.72,3.636],[80.72,3.182],[80.932,3.182],[80.932,2.727],[81.356,2.727],[81.356,2.273],[81.568,2.273],[81.568,1.818],[81.78,1.818],[81.78,1.364],[82.203,1.364],[82.203,0.909],[82.627,0.909],[82.627,0.455],[82.627,0.455],[82.627,0.0]],"2":[[85.947,0.0],[85.947,0.446],[85.336,0.446],[85.336,0.893],[84.929,0.893],[84.929,1.339],[83.503,1.339],[83.503,1.786],[82.892,1.786],[82.892,2.232],[82.485,2.232],[82.485,2.679],[82.077,2.679],[82.077,3.125],[81.67,3.125],[81.67,3.571],[81.466,3.571],[81.466,4.018],[81.059,4.018],[81.059,4.464],[80.855,4.464],[80.855,4.911],[80.652,4.911],[80.652,5.357],[80.448,5.357],[80.448,5.804],[80.041,5.804],[80.041,6.25],[79.837,6.25],[79.837,6.696],[79.43,6.696],[79.43,7.143],[79.226,7.143],[79.226,7.589],[79.226,7.589],[79.226,8.036],[79.022,8.036],[79.022,8.482],[78.819,8.482],[78.819,8.929],[77.393,8.929],[77.393,9.375],[76.782,9.375],[76.782,9.821],[76.782,9.821],[76.782,10.268],[76.782,10.268],[76.782,10.714],[76.782,10.714],[76.782,11.161],[76.782,11.161],[76.782,11.607],[76.782,11.607],[76.782,12.054],[76.578,12.054],[76.578,12.5],[76.782,12.5],[76.782,12.946],[76.782,12.946],[76.782,13.393],[76.986,13.393],[76.986,13.839],[76.375,13.839],[76.375,14.286],[76.171,14.286],[76.171,14.732],[76.171,14.732],[76.171,15.179],[76.578,15.179],[76.578,15.625],[76.578,15.625],[76.578,16.071],[76.782,16.071],[76.782,16.518],[77.189,16.518],[77.189,16.964],[77.597,16.964],[77.597,17.411],[78.004,17.411],[78.004,17.857],[78.411,17.857],[78.411,18.304],[78.819,18.304],[78.819,18.75],[75.56,18.75],[75.56,19.196],[75.153,19.196],[75.153,19.643],[75.56,19.643],[75.56,20.089],[76.171,20.089],[76.171,20.536],[76.782,20.536],[76.782,20.982],[77.393,20.982],[77.393,21.429],[78.411,21.429],[78.411,21.875],[79.022,21.875],[79.022,22.321],[77.393,22.321],[77.393,22.768],[76.986,22.768],[76.986,23.214],[77.189,23.214],[77.189,23.661],[77.8,23.661],[77.8,24.107],[78.819,24.107],[78.819,24.554],[78.004,24.554],[78.004,25.0],[77.189,25.0],[77.189,25.446],[76.578,25.446],[76.578,25.893],[75.967,25.893],[75.967,26.339],[75.356,26.339],[75.356,26.786],[74.949,26.786],[74.949,27.232],[74.338,27.232],[74.338,27.679],[74.134,27.679],[74.134,28.125],[73.523,28.125],[73.523,28.571],[73.116,28.571],[73.116,29.018],[72.912,29.018],[72.912,29.464],[72.709,29.464],[72.709,29.911],[72.505,29.911],[72.505,30.357],[72.301,30.357],[72.301,30.804],[72.098,30.804],[72.098,31.25],[71.894,31.25],[71.894,31.696],[71.69,31.696],[71.69,32.143],[71.69,32.143],[71.69,32.589],[71.69,32.589],[71.69,33.036],[71.69,33.036],[71.69,33.482],[71.487,33.482],[71.487,33.929],[71.487,33.929],[71.487,34.375],[71.69,34.375],[71.69,34.821],[71.69,34.821],[71.69,35.268],[71.69,35.268],[71.69,35.714],[71.69,35.714],[71.69,36.161],[71.69,36.161],[71.69,36.607],[71.487,36.607],[71.487,37.054],[71.283,37.054],[71.283,37.5],[71.283,37.5],[71.283,37.946],[71.079,37.946],[71.079,38.393],[70.672,38.393],[70.672,38.839],[70.468,38.839],[70.468,39.286],[70.265,39.286],[70.265,39.732],[69.857,39.732],[69.857,40.179],[69.45,40.179],[69.45,40.625],[69.043,40.625],[69.043,41.071],[68.635,41.071],[68.635,41.518],[68.228,41.518],[68.228,41.964],[67.821,41.964],[67.821,42.411],[67.21,42.411],[67.21,42.857],[66.395,42.857],[66.395,43.304],[65.784,43.304],[65.784,43.75],[65.377,43.75],[65.377,44.196],[64.969,44.196],[64.969,44.643],[64.358,44.643],[64.358,45.089],[63.544,45.089],[63.544,45.536],[62.933,45.536],[62.933,45.982],[62.322,45.982],[62.322,46.429],[61.711,46.429],[61.711,46.875],[61.1,46.875],[61.1,47.321],[60.285,47.321],[60.285,47.768],[59.674,47.768],[59.674,48.214],[59.063,48.214],[59.063,48.661],[58.656,48.661],[58.656,49.107],[58.045,49.107],[58.045,49.554],[57.434,49.554],[57.434,50.0],[56.823,50.0],[56.823,50.446],[56.415,50.446],[56.415,50.893],[56.008,50.893],[56.008,51.339],[55.601,51.339],[55.601,51.786],[54.99,51.786],[54.99,52.232],[54.582,52.232],[54.582,52.679],[54.175,52.679],[54.175,53.125],[53.768,53.125],[53.768,53.571],[53.564,53.571],[53.564,54.018],[53.157,54.018],[53.157,54.464],[52.749,54.464],[52.749,54.911],[52.342,54.911],[52.342,55.357],[52.138,55.357],[52.138,55.804],[51.731,55.804],[51.731,56.25],[51.527,56.25],[51.527,56.696],[51.12,56.696],[51.12,57.143],[50.713,57.143],[50.713,57.589],[50.509,57.589],[50.509,58.036],[50.102,58.036],[50.102,58.482],[49.695,58.482],[49.695,58.929],[49.287,58.929],[49.287,59.375],[48.88,59.375],[48.88,59.821],[48.269,59.821],[48.269,60.268],[47.862,60.268],[47.862,60.714],[47.251,60.714],[47.251,61.161],[46.64,61.161],[46.64,61.607],[46.029,61.607],[46.029,62.054],[45.621,62.054],[45.621,62.5],[45.214,62.5],[45.214,62.946],[44.603,62.946],[44.603,63.393],[44.196,63.393],[44.196,63.839],[43.788,63.839],[43.788,64.286],[43.177,64.286],[43.177,64.732],[42.77,64.732],[42.77,65.179],[42.566,65.179],[42.566,65.625],[42.363,65.625],[42.363,66.071],[42.159,66.071],[42.159,66.518],[41.752,66.518],[41.752,66.964],[41.344,66.964],[41.344,67.411],[41.141,67.411],[41.141,67.857],[40.937,67.857],[40.937,68.304],[40.733,68.304],[40.733,68.75],[40.122,68.75],[40.122,69.196],[39.715,69.196],[39.715,69.643],[39.104,69.643],[39.104,70.089],[38.493,70.089],[38.493,70.536],[37.678,70.536],[37.678,70.982],[36.864,70.982],[36.864,71.429],[36.253,71.429],[36.253,71.875],[35.845,71.875],[35.845,72.321],[35.234,72.321],[35.234,72.768],[34.623,72.768],[34.623,73.214],[34.216,73.214],[34.216,73.661],[33.809,73.661],[33.809,74.107],[33.198,74.107],[33.198,74.554],[32.383,74.554],[32.383,75.0],[31.568,75.0],[31.568,75.446],[30.754,75.446],[30.754,75.893],[29.939,75.893],[29.939,76.339],[29.328,76.339],[29.328,76.786],[28.513,76.786],[28.513,77.232],[27.699,77.232],[27.699,77.679],[26.884,77.679],[26.884,78.125],[26.273,78.125],[26.273,78.571],[25.662,78.571],[25.662,79.018],[24.847,79.018],[24.847,79.464],[24.236,79.464],[24.236,79.911],[23.625,79.911],[23.625,80.357],[23.014,80.357],[23.014,80.804],[22.403,80.804],[22.403,81.25],[21.996,81.25],[21.996,81.696],[21.385,81.696],[21.385,82.143],[20.978,82.143],[20.978,82.589],[20.367,82.589],[20.367,83.036],[19.959,83.036],[19.959,83.482],[19.552,83.482],[19.552,83.929],[19.145,83.929],[19.145,84.375],[19.145,84.375],[19.145,84.821],[19.552,84.821],[19.552,85.268],[21.792,85.268],[21.792,85.714],[20.978,85.714],[20.978,86.161],[20.367,86.161],[20.367,86.607],[19.756,86.607],[19.756,87.054],[18.941,87.054],[18.941,87.5],[18.33,87.5],[18.33,87.946],[17.312,87.946],[17.312,88.393],[16.701,88.393],[16.701,88.839],[16.293,88.839],[16.293,89.286],[15.479,89.286],[15.479,89.732],[14.868,89.732],[14.868,90.179],[14.257,90.179],[14.257,90.625],[13.442,90.625],[13.442,91.071],[12.627,91.071],[12.627,91.518],[11.813,91.518],[11.813,91.964],[11.202,91.964],[11.202,92.411],[10.387,92.411],[10.387,92.857],[9.776,92.857],[9.776,93.304],[8.961,93.304],[8.961,93.75],[8.35,93.75],[8.35,94.196],[7.536,94.196],[7.536,94.643],[6.721,94.643],[6.721,95.089],[5.906,95.089],[5.906,95.536],[5.295,95.536],[5.295,95.982],[4.684,95.982],[4.684,96.429],[4.073,96.429],[4.073,96.875],[3.259,96.875],[3.259,97.321],[2.648,97.321],[2.648,97.768],[2.037,97.768],[2.037,98.214],[1.222,98.214],[1.222,98.661],[0.611,98.661],[0.611,99.107],[0.0,99.107],[0.0,99.554],[0.0,99.554],[0.0,100.0],[1.629,100.0],[1.629,99.554],[3.259,99.554],[3.259,99.107],[4.277,99.107],[4.277,98.661],[5.295,98.661],[5.295,98.214],[6.517,98.214],[6.517,97.768],[7.739,97.768],[7.739,97.321],[9.369,97.321],[9.369,96.875],[10.387,96.875],[10.387,96.429],[11.813,96.429],[11.813,95.982],[13.035,95.982],[13.035,95.536],[14.257,95.536],[14.257,95.089],[15.479,95.089],[15.479,94.643],[16.497,94.643],[16.497,94.196],[19.959,94.196],[19.959,93.75],[21.181,93.75],[21.181,93.304],[22.403,93.304],[22.403,92.857],[23.422,92.857],[23.422,92.411],[24.236,92.411],[24.236,91.964],[25.255,91.964],[25.255,91.518],[26.069,91.518],[26.069,91.071],[27.495,91.071],[27.495,90.625],[28.921,90.625],[28.921,90.179],[29.735,90.179],[29.735,89.732],[30.55,89.732],[30.55,89.286],[31.365,89.286],[31.365,88.839],[32.179,88.839],[32.179,88.393],[82.281,88.393],[82.281,87.946],[82.688,87.946],[82.688,87.5],[82.688,87.5],[82.688,87.054],[82.485,87.054],[82.485,86.607],[82.077,86.607],[82.077,86.161],[89.206,86.161],[89.206,85.714],[89.817,85.714],[89.817,85.268],[90.428,85.268],[90.428,84.821],[90.835,84.821],[90.835,84.375],[90.835,84.375],[90.835,83.929],[90.631,83.929],[90.631,83.482],[90.224,83.482],[90.224,83.036],[89.613,83.036],[89.613,82.589],[88.798,82.589],[88.798,82.143],[87.373,82.143],[87.373,81.696],[81.466,81.696],[81.466,81.25],[80.448,81.25],[80.448,80.804],[79.633,80.804],[79.633,80.357],[78.819,80.357],[78.819,79.911],[78.208,79.911],[78.208,79.464],[77.8,79.464],[77.8,79.018],[77.189,79.018],[77.189,78.571],[76.782,78.571],[76.782,78.125],[76.171,78.125],[76.171,77.679],[76.375,77.679],[76.375,77.232],[76.375,77.232],[76.375,76.786],[76.782,76.786],[76.782,76.339],[76.986,76.339],[76.986,75.893],[77.189,75.893],[77.189,75.446],[77.597,75.446],[77.597,75.0],[77.8,75.0],[77.8,74.554],[78.208,74.554],[78.208,74.107],[78.615,74.107],[78.615,73.661],[79.022,73.661],[79.022,73.214],[79.226,73.214],[79.226,72.768],[79.633,72.768],[79.633,72.321],[79.837,72.321],[79.837,71.875],[80.244,71.875],[80.244,71.429],[80.855,71.429],[80.855,70.982],[81.466,70.982],[81.466,70.536],[82.281,70.536],[82.281,70.089],[82.892,70.089],[82.892,69.643],[83.503,69.643],[83.503,69.196],[84.318,69.196],[84.318,68.75],[84.929,68.75],[84.929,68.304],[85.54,68.304],[85.54,67.857],[86.151,67.857],[86.151,67.411],[86.762,67.411],[86.762,66.964],[87.373,66.964],[87.373,66.518],[87.984,66.518],[87.984,66.071],[88.595,66.071],[88.595,65.625],[89.002,65.625],[89.002,65.179],[89.613,65.179],[89.613,64.732],[90.02,64.732],[90.02,64.286],[90.631,64.286],[90.631,63.839],[91.242,63.839],[91.242,63.393],[91.65,63.393],[91.65,62.946],[92.057,62.946],[92.057,62.5],[92.464,62.5],[92.464,62.054],[92.872,62.054],[92.872,61.607],[93.279,61.607],[93.279,61.161],[93.686,61.161],[93.686,60.714],[94.094,60.714],[94.094,60.268],[94.501,60.268],[94.501,59.821],[94.705,59.821],[94.705,59.375],[95.112,59.375],[95.112,58.929],[95.316,58.929],[95.316,58.482],[95.723,58.482],[95.723,58.036],[95.927,58.036],[95.927,57.589],[96.13,57.589],[96.13,57.143],[96.334,57.143],[96.334,56.696],[96.538,56.696],[96.538,56.25],[96.945,56.25],[96.945,55.804],[96.945,55.804],[96.945,55.357],[97.149,55.357],[97.149,54.911],[97.352,54.911],[97.352,54.464],[97.352,54.464],[97.352,54.018],[97.556,54.018],[97.556,53.571],[97.556,53.571],[97.556,53.125],[97.76,53.125],[97.76,52.679],[97.76,52.679],[97.76,52.232],[97.76,52.232],[97.76,51.786],[97.963,51.786],[97.963,51.339],[97.963,51.339],[97.963,50.893],[97.76,50.893],[97.76,50.446],[97.76,50.446],[97.76,50.0],[97.76,50.0],[97.76,49.554],[97.76,49.554],[97.76,49.107],[97.76,49.107],[97.76,48.661],[97.556,48.661],[97.556,48.214],[97.556,48.214],[97.556,47.768],[97.556,47.768],[97.556,47.321],[97.352,47.321],[97.352,46.875],[97.352,46.875],[97.352,46.429],[97.352,46.429],[97.352,45.982],[97.352,45.982],[97.352,45.536],[97.149,45.536],[97.149,45.089],[96.945,45.089],[96.945,44.643],[96.945,44.643],[96.945,44.196],[96.741,44.196],[96.741,43.75],[96.741,43.75],[96.741,43.304],[96.538,43.304],[96.538,42.857],[96.334,42.857],[96.334,42.411],[96.13,42.411],[96.13,41.964],[95.927,41.964],[95.927,41.518],[95.723,41.518],[95.723,41.071],[95.519,41.071],[95.519,40.625],[95.316,40.625],[95.316,40.179],[95.112,40.179],[95.112,39.732],[94.705,39.732],[94.705,39.286],[94.705,39.286],[94.705,38.839],[94.501,38.839],[94.501,38.393],[94.501,38.393],[94.501,37.946],[94.501,37.946],[94.501,37.5],[94.705,37.5],[94.705,37.054],[94.908,37.054],[94.908,36.607],[94.908,36.607],[94.908,36.161],[95.112,36.161],[95.112,35.714],[95.316,35.714],[95.316,35.268],[97.963,35.268],[97.963,34.821],[98.371,34.821],[98.371,34.375],[98.982,34.375],[98.982,33.929],[99.389,33.929],[99.389,33.482],[99.593,33.482],[99.593,33.036],[99.796,33.036],[99.796,32.589],[99.796,32.589],[99.796,32.143],[100.0,32.143],[100.0,31.696],[100.0,31.696],[100.0,31.25],[99.796,31.25],[99.796,30.804],[99.796,30.804],[99.796,30.357],[99.593,30.357],[99.593,29.911],[99.389,29.911],[99.389,29.464],[99.185,29.464],[99.185,29.018],[98.778,29.018],[98.778,28.571],[98.574,28.571],[98.574,28.125],[98.574,28.125],[98.574,27.679],[98.167,27.679],[98.167,27.232],[97.963,27.232],[97.963,26.786],[97.963,26.786],[97.963,26.339],[97.963,26.339],[97.963,25.893],[97.76,25.893],[97.76,25.446],[97.352,25.446],[97.352,25.0],[97.149,25.0],[97.149,24.554],[96.945,24.554],[96.945,24.107],[96.538,24.107],[96.538,23.661],[96.334,23.661],[96.334,23.214],[95.927,23.214],[95.927,22.768],[95.723,22.768],[95.723,22.321],[95.316,22.321],[95.316,21.875],[95.112,21.875],[95.112,21.429],[94.705,21.429],[94.705,20.982],[94.297,20.982],[94.297,20.536],[94.094,20.536],[94.094,20.089],[93.483,20.089],[93.483,19.643],[93.279,19.643],[93.279,19.196],[92.668,19.196],[92.668,18.75],[92.261,18.75],[92.261,18.304],[91.853,18.304],[91.853,17.857],[91.446,17.857],[91.446,17.411],[91.039,17.411],[91.039,16.964],[90.631,16.964],[90.631,16.518],[90.02,16.518],[90.02,16.071],[89.409,16.071],[89.409,15.625],[89.002,15.625],[89.002,15.179],[88.595,15.179],[88.595,14.732],[88.187,14.732],[88.187,14.286],[87.984,14.286],[87.984,13.839],[87.576,13.839],[87.576,13.393],[86.965,13.393],[86.965,12.946],[86.558,12.946],[86.558,12.5],[86.354,12.5],[86.354,12.054],[85.947,12.054],[85.947,11.607],[85.743,11.607],[85.743,11.161],[85.336,11.161],[85.336,10.714],[85.336,10.714],[85.336,10.268],[85.132,10.268],[85.132,9.821],[84.929,9.821],[84.929,9.375],[84.725,9.375],[84.725,8.929],[84.521,8.929],[84.521,8.482],[84.521,8.482],[84.521,8.036],[84.521,8.036],[84.521,7.589],[84.318,7.589],[84.318,7.143],[84.318,7.143],[84.318,6.696],[84.318,6.696],[84.318,6.25],[84.318,6.25],[84.318,5.804],[84.318,5.804],[84.318,5.357],[84.521,5.357],[84.521,4.911],[84.521,4.911],[84.521,4.464],[84.725,4.464],[84.725,4.018],[84.929,4.018],[84.929,3.571],[85.132,3.571],[85.132,3.125],[85.336,3.125],[85.336,2.679],[85.54,2.679],[85.54,2.232],[85.947,2.232],[85.947,1.786],[86.151,1.786],[86.151,1.339],[86.558,1.339],[86.558,0.893],[86.965,0.893],[86.965,0.446],[86.965,0.446],[86.965,0.0]]}},

 pedigreeA:{"file":"pedigree-cats-a.webp","w":1774,"h":887,"rects":[[22,5,432,448],[487,7,404,446],[914,6,427,444],[1413,5,334,450],[39,511,373,338],[510,483,314,378],[941,492,355,364],[1359,557,389,299]],"clips":{}},
 pedigreeB:{"file":"pedigree-cats-b.webp","w":1774,"h":887,"rects":[[12,23,435,407],[455,22,433,407],[901,27,432,402],[1345,26,429,402],[61,489,361,347],[499,499,344,334],[911,545,399,280],[1364,483,359,355]],"clips":{}},
 pedigreeC:{"file":"pedigree-cats-c.webp","w":1774,"h":887,"rects":[[8,14,437,452],[453,20,434,445],[897,22,436,442],[1334,17,434,448],[23,528,412,321],[488,501,324,348],[907,499,404,350],[1365,500,329,347]],"clips":{}},
 pedigreeD:{"file":"pedigree-cats-d.webp","w":1774,"h":887,"rects":[[3,1,431,467],[458,0,407,466],[909,2,416,464],[1348,1,420,467],[34,514,390,336],[494,475,294,383],[912,489,365,369],[1347,482,390,375]],"clips":{}},

 moggyA:{"file":"moggy-sprites-a.webp","w":1774,"h":887,"rects":[[3,21,434,443],[461,28,428,434],[902,26,426,438],[1345,29,429,435],[68,504,323,347],[523,496,255,349],[927,523,370,325],[1418,495,259,352]],"clips":{}},
 moggyB:{"file":"moggy-sprites-b.webp","w":1774,"h":887,"rects":[[13,20,430,444],[463,19,428,445],[902,20,427,447],[1343,18,431,449],[37,524,373,314],[492,505,378,337],[944,489,292,359],[1331,568,422,257]],"clips":{}},
 moggyC:{"file":"moggy-sprites-c.webp","w":1774,"h":887,"rects":[[6,14,439,452],[470,6,364,461],[890,22,443,445],[1353,14,421,454],[43,507,364,352],[529,509,261,349],[922,518,365,338],[1402,500,276,359]],"clips":{}},
 housecatGarden:{"file":"housecat-cottage-gardens.webp","w":1536,"h":1024,"rects":[[57,84,292,302],[446,66,388,336],[927,11,549,424],[18,452,624,509],[681,413,842,611]],"clips":{"2":[[44.627,0.708],[40.619,1.415],[39.891,2.123],[39.162,2.83],[38.069,3.538],[37.341,4.245],[29.326,4.953],[28.962,5.66],[28.78,6.368],[28.78,7.075],[27.869,7.783],[24.954,8.491],[23.497,9.198],[23.133,9.906],[22.951,10.613],[22.404,11.321],[20.219,12.028],[19.854,12.736],[19.672,13.443],[19.49,14.151],[18.761,14.858],[17.304,15.566],[17.122,16.274],[16.94,16.981],[16.94,17.689],[16.94,18.396],[16.393,19.104],[14.39,19.811],[13.843,20.519],[13.661,21.226],[13.661,21.934],[13.115,22.642],[12.75,23.349],[12.568,24.057],[12.204,24.764],[11.475,25.472],[11.111,26.179],[10.383,26.887],[9.654,27.594],[8.743,28.302],[8.197,29.009],[2.186,29.717],[1.275,30.425],[0.729,31.132],[0.729,31.84],[0.729,32.547],[0.364,33.255],[0.182,33.962],[0.182,34.67],[0.182,35.377],[0.182,36.085],[0.364,36.792],[0.546,37.5],[0.546,38.208],[0.546,38.915],[0.546,39.623],[0.546,40.33],[0.546,41.038],[0.546,41.745],[0.546,42.453],[0.546,43.16],[0.546,43.868],[0.546,44.575],[0.546,45.283],[0.546,45.991],[0.546,46.698],[0.546,47.406],[0.546,48.113],[0.364,48.821],[0.364,49.528],[0.364,50.236],[0.364,50.943],[0.364,51.651],[0.364,52.358],[0.364,53.066],[0.546,53.774],[0.546,54.481],[0.546,55.189],[0.546,55.896],[0.546,56.604],[0.546,57.311],[0.546,58.019],[0.546,58.726],[0.546,59.434],[0.546,60.142],[0.546,60.849],[0.546,61.557],[0.546,62.264],[0.546,62.972],[0.546,63.679],[0.546,64.387],[0.546,65.094],[0.546,65.802],[1.275,66.509],[2.368,67.217],[4.007,67.925],[5.1,68.632],[6.011,69.34],[7.104,70.047],[8.197,70.755],[9.107,71.462],[10.018,72.17],[11.111,72.877],[12.204,73.585],[13.115,74.292],[14.026,75.0],[15.118,75.708],[15.665,76.415],[16.576,77.123],[18.033,77.83],[18.944,78.538],[20.036,79.245],[20.765,79.953],[22.04,80.66],[23.133,81.368],[23.862,82.075],[25.137,82.783],[26.047,83.491],[26.958,84.198],[28.051,84.906],[29.144,85.613],[30.237,86.321],[30.601,87.028],[31.512,87.736],[33.333,88.443],[34.244,89.151],[34.791,89.858],[36.066,90.566],[36.976,91.274],[38.069,91.981],[39.344,92.689],[40.437,93.396],[41.348,94.104],[42.259,94.811],[42.987,95.519],[44.262,96.226],[45.355,96.934],[46.266,97.642],[46.63,98.349],[47.541,99.057],[51.184,99.764],[52.095,99.057],[52.823,98.349],[53.37,97.642],[54.281,96.934],[55.92,96.226],[56.466,95.519],[57.559,94.811],[58.47,94.104],[59.381,93.396],[60.838,92.689],[61.749,91.981],[62.295,91.274],[63.57,90.566],[64.481,89.858],[65.392,89.151],[67.395,88.443],[68.124,87.736],[68.67,87.028],[69.581,86.321],[70.674,85.613],[71.767,84.906],[72.678,84.198],[73.953,83.491],[74.863,82.783],[75.774,82.075],[76.867,81.368],[77.96,80.66],[78.871,79.953],[79.781,79.245],[80.874,78.538],[81.967,77.83],[83.607,77.123],[84.517,76.415],[85.064,75.708],[85.974,75.0],[87.067,74.292],[88.16,73.585],[89.071,72.877],[90.164,72.17],[91.075,71.462],[92.168,70.755],[93.26,70.047],[94.171,69.34],[95.264,68.632],[96.357,67.925],[97.996,67.217],[99.271,66.509],[99.454,65.802],[99.454,65.094],[99.636,64.387],[99.636,63.679],[99.636,62.972],[99.636,62.264],[99.636,61.557],[99.636,60.849],[99.636,60.142],[99.636,59.434],[99.636,58.726],[99.636,58.019],[99.636,57.311],[99.636,56.604],[99.636,55.896],[99.636,55.189],[99.636,54.481],[99.636,53.774],[99.636,53.066],[99.636,52.358],[99.636,51.651],[99.636,50.943],[99.636,50.236],[99.636,49.528],[99.636,48.821],[99.636,48.113],[99.636,47.406],[99.636,46.698],[99.636,45.991],[99.636,45.283],[99.636,44.575],[99.636,43.868],[99.636,43.16],[99.636,42.453],[99.636,41.745],[99.636,41.038],[99.636,40.33],[99.636,39.623],[99.636,38.915],[99.636,38.208],[99.818,37.5],[99.818,36.792],[99.818,36.085],[99.818,35.377],[99.818,34.67],[99.454,33.962],[99.271,33.255],[99.271,32.547],[98.907,31.84],[97.632,31.132],[92.714,30.425],[91.803,29.717],[91.439,29.009],[90.893,28.302],[90.528,27.594],[90.164,26.887],[89.617,26.179],[89.071,25.472],[87.614,24.764],[85.792,24.057],[85.246,23.349],[85.064,22.642],[84.882,21.934],[84.699,21.226],[84.335,20.519],[83.789,19.811],[83.424,19.104],[83.242,18.396],[82.878,17.689],[81.967,16.981],[73.77,16.274],[71.949,15.566],[71.038,14.858],[69.945,14.151],[68.488,13.443],[67.395,12.736],[66.485,12.028],[65.938,11.321],[65.574,10.613],[65.392,9.906],[64.845,9.198],[64.481,8.491],[62.113,7.783],[61.749,7.075],[61.02,6.368],[60.109,5.66],[59.016,4.953],[55.556,4.245],[54.463,3.538],[53.916,2.83],[53.552,2.123],[53.188,1.415]],"4":[[44.537,0.491],[44.299,0.982],[43.943,1.473],[43.468,1.964],[42.162,2.455],[40.38,2.946],[40.261,3.437],[40.024,3.928],[32.898,4.419],[32.542,4.91],[32.185,5.401],[31.829,5.892],[31.591,6.383],[31.473,6.874],[31.473,7.365],[31.473,7.856],[31.473,8.347],[27.197,8.838],[25.416,9.329],[25.297,9.82],[24.822,10.311],[24.109,10.802],[22.447,11.293],[22.09,11.784],[21.734,12.275],[21.734,12.766],[21.615,13.257],[21.496,13.748],[20.546,14.239],[19.596,14.73],[19.359,15.221],[19.121,15.712],[18.527,16.203],[18.171,16.694],[17.933,17.185],[17.815,17.676],[17.34,18.167],[14.964,18.658],[14.252,19.149],[14.133,19.64],[14.133,20.131],[13.895,20.622],[13.658,21.113],[13.658,21.604],[13.658,22.095],[13.539,22.586],[13.064,23.077],[12.233,23.568],[12.114,24.059],[12.114,24.55],[11.995,25.041],[11.876,25.532],[11.52,26.023],[10.808,26.514],[10.214,27.005],[9.857,27.496],[9.382,27.987],[8.789,28.478],[8.076,28.969],[7.482,29.46],[7.126,29.951],[6.532,30.442],[6.176,30.933],[5.582,31.424],[0.831,31.915],[0.594,32.406],[0.475,32.897],[0.475,33.388],[0.356,33.879],[0.238,34.37],[0.119,34.861],[0.119,35.352],[0.119,35.843],[0.119,36.334],[0.238,36.825],[0.238,37.316],[0.238,37.807],[0.238,38.298],[0.238,38.789],[0.238,39.28],[0.238,39.771],[0.238,40.262],[0.238,40.753],[0.238,41.244],[0.238,41.735],[0.238,42.226],[0.238,42.717],[0.238,43.208],[0.238,43.699],[0.238,44.19],[0.238,44.681],[0.238,45.172],[0.238,45.663],[0.238,46.154],[0.238,46.645],[0.238,47.136],[0.238,47.627],[0.238,48.118],[0.238,48.609],[0.238,49.1],[0.238,49.591],[0.238,50.082],[0.238,50.573],[0.238,51.064],[0.238,51.555],[0.238,52.046],[0.238,52.537],[0.238,53.028],[0.238,53.519],[0.238,54.01],[0.238,54.501],[0.238,54.992],[0.238,55.483],[0.238,55.974],[0.238,56.465],[0.238,56.956],[0.238,57.447],[0.238,57.938],[0.238,58.429],[0.238,58.92],[0.238,59.411],[0.238,59.902],[0.238,60.393],[0.238,60.884],[0.238,61.375],[0.238,61.866],[0.238,62.357],[0.238,62.848],[0.238,63.339],[0.238,63.83],[0.475,64.321],[1.069,64.812],[1.781,65.303],[3.207,65.794],[3.8,66.285],[4.513,66.776],[5.107,67.267],[5.701,67.758],[6.413,68.249],[7.007,68.74],[7.72,69.231],[8.432,69.722],[9.026,70.213],[9.739,70.704],[10.214,71.195],[10.926,71.686],[11.283,72.177],[11.876,72.668],[12.47,73.159],[13.539,73.65],[14.252,74.141],[14.964,74.632],[15.677,75.123],[16.271,75.614],[16.983,76.105],[17.577,76.596],[18.171,77.087],[18.884,77.578],[19.596,78.069],[20.19,78.56],[20.903,79.051],[21.496,79.542],[21.971,80.033],[22.328,80.524],[23.04,81.015],[24.228,81.506],[24.822,81.997],[25.416,82.488],[26.01,82.979],[26.841,83.47],[27.316,83.961],[27.91,84.452],[28.741,84.943],[29.454,85.434],[30.048,85.925],[30.76,86.416],[31.235,86.907],[31.948,87.398],[32.66,87.889],[33.254,88.38],[33.967,88.871],[34.204,89.362],[34.798,89.853],[35.392,90.344],[36.58,90.835],[37.292,91.326],[37.886,91.817],[38.48,92.308],[39.192,92.799],[39.905,93.29],[40.499,93.781],[41.211,94.272],[41.805,94.763],[42.399,95.254],[43.112,95.745],[43.824,96.236],[44.418,96.727],[45.012,97.218],[45.724,97.709],[46.437,98.2],[46.912,98.691],[47.387,99.182],[48.1,99.673],[49.881,100.0],[50.594,99.673],[50.95,99.182],[51.425,98.691],[52.257,98.2],[52.85,97.709],[53.444,97.218],[54.157,96.727],[54.751,96.236],[55.344,95.745],[56.176,95.254],[56.77,94.763],[57.482,94.272],[58.076,93.781],[58.67,93.29],[59.501,92.799],[60.095,92.308],[60.689,91.817],[61.283,91.326],[61.876,90.835],[62.708,90.344],[63.302,89.853],[63.895,89.362],[64.608,88.871],[65.202,88.38],[66.39,87.889],[67.102,87.398],[67.34,86.907],[67.933,86.416],[68.527,85.925],[69.24,85.434],[69.834,84.943],[70.546,84.452],[71.259,83.961],[71.853,83.47],[72.447,82.979],[73.159,82.488],[73.872,81.997],[74.584,81.506],[75.178,81.015],[75.772,80.524],[76.485,80.033],[77.078,79.542],[78.147,79.051],[78.979,78.56],[79.216,78.069],[79.81,77.578],[80.641,77.087],[81.235,76.596],[81.829,76.105],[82.542,75.614],[83.017,75.123],[83.729,74.632],[84.561,74.141],[85.036,73.65],[85.748,73.159],[86.461,72.668],[87.055,72.177],[87.767,71.686],[88.955,71.195],[89.549,70.704],[90.024,70.213],[90.38,69.722],[91.093,69.231],[91.686,68.74],[92.399,68.249],[92.993,67.758],[93.705,67.267],[94.299,66.776],[95.012,66.285],[95.724,65.794],[96.437,65.303],[97.031,64.812],[98.337,64.321],[99.05,63.83],[99.644,63.339],[99.644,62.848],[99.644,62.357],[99.644,61.866],[99.644,61.375],[99.644,60.884],[99.644,60.393],[99.644,59.902],[99.762,59.411],[99.762,58.92],[99.762,58.429],[99.762,57.938],[99.762,57.447],[99.644,56.956],[99.644,56.465],[99.644,55.974],[99.644,55.483],[99.644,54.992],[99.644,54.501],[99.644,54.01],[99.644,53.519],[99.644,53.028],[99.644,52.537],[99.644,52.046],[99.644,51.555],[99.644,51.064],[99.644,50.573],[99.644,50.082],[99.644,49.591],[99.644,49.1],[99.644,48.609],[99.644,48.118],[99.644,47.627],[99.644,47.136],[99.644,46.645],[99.644,46.154],[99.644,45.663],[99.644,45.172],[99.644,44.681],[99.644,44.19],[99.644,43.699],[99.644,43.208],[99.644,42.717],[99.644,42.226],[99.644,41.735],[99.644,41.244],[99.644,40.753],[99.644,40.262],[99.644,39.771],[99.644,39.28],[99.644,38.789],[99.762,38.298],[99.762,37.807],[99.881,37.316],[99.881,36.825],[99.881,36.334],[99.881,35.843],[99.644,35.352],[99.644,34.861],[99.406,34.37],[99.287,33.879],[98.931,33.388],[95.962,32.897],[95.962,32.406],[95.843,31.915],[95.606,31.424],[95.131,30.933],[94.537,30.442],[94.181,29.951],[93.705,29.46],[92.637,28.969],[92.518,28.478],[92.399,27.987],[92.162,27.496],[91.805,27.005],[90.974,26.514],[90.261,26.023],[89.311,25.532],[86.698,25.041],[86.698,24.55],[86.58,24.059],[86.58,23.568],[86.461,23.077],[86.461,22.586],[86.342,22.095],[85.867,21.604],[80.998,21.113],[80.641,20.622],[80.048,20.131],[79.454,19.64],[78.979,19.149],[78.029,18.658],[77.197,18.167],[76.722,17.676],[76.128,17.185],[75.534,16.694],[74.584,16.203],[73.515,15.712],[73.397,15.221],[73.159,14.73],[73.159,14.239],[73.04,13.748],[72.803,13.257],[72.684,12.766],[72.328,12.275],[72.09,11.784],[71.734,11.293],[71.021,10.802],[63.658,10.311],[63.42,9.82],[63.183,9.329],[62.827,8.838],[62.233,8.347],[61.758,7.856],[61.045,7.365],[60.451,6.874],[59.857,6.383],[59.145,5.892],[57.72,5.401],[54.869,4.91],[52.969,4.419],[52.257,3.928],[51.781,3.437],[50.95,2.946],[50.238,2.455],[48.694,1.964],[48.456,1.473],[48.219,0.982]]}},

 faunaA:{"file":"fauna-sprites-a.webp","w":1536,"h":1024,"rects":[[52,2,338,578],[416,86,359,495],[821,116,318,465],[1217,179,300,398],[48,590,297,430],[439,635,308,385],[831,650,310,370],[1234,696,262,321]],"clips":{}},
 faunaB:{"file":"fauna-sprites-b.webp","w":1774,"h":887,"rects":[[11,19,403,428],[453,17,410,433],[879,68,464,376],[1377,7,383,450],[35,551,357,289],[479,548,356,300],[887,562,423,284],[1387,517,356,346]],"clips":{}},
 faunaC:{"file":"fauna-sprites-c.webp","w":1774,"h":887,"rects":[[47,8,314,493],[367,13,539,479],[933,37,421,455],[1379,45,377,446],[81,513,256,367],[519,519,325,357],[966,539,316,328],[1391,533,308,341]],"clips":{}},
 faunaD:{"file":"fauna-sprites-d.webp","w":1536,"h":1024,"rects":[[8,6,468,538],[484,145,520,381],[1004,99,520,437],[37,596,403,413],[567,721,367,241],[1063,706,410,264]],"clips":{}},
 penguinIce:{"file":"penguin-ice-coasts.webp","w":1536,"h":1024,"rects":[[42,131,291,212],[401,72,435,293],[914,28,573,366],[18,492,651,437],[698,447,824,550]],"clips":{}},
 penguinCoast:{"file":"penguin-temperate-coasts.webp","w":1536,"h":1024,"rects":[[23,169,338,215],[403,123,449,268],[887,71,607,322],[13,550,661,360],[687,496,842,435]],"clips":{}},
 flamingoLagoon:{"file":"flamingo-wetlands.webp","w":1536,"h":1024,"rects":[[75,141,292,208],[434,92,420,277],[920,53,556,326],[7,481,636,400],[659,447,872,481]],"clips":{}},

 wildlifeA:{"file":"wildlife-sprites-a.webp","w":1536,"h":1024,"rects":[[14,7,458,484],[452,10,552,492],[992,155,526,332],[49,538,341,444],[516,528,377,464],[1034,640,394,271]],"clips":{"0":[[91.921,0.62],[91.048,1.24],[90.393,1.86],[89.956,2.479],[89.52,3.099],[89.083,3.719],[88.646,4.339],[88.21,4.959],[54.148,5.579],[53.275,6.198],[52.62,6.818],[52.402,7.438],[51.965,8.058],[51.747,8.678],[51.528,9.298],[51.528,9.917],[51.31,10.537],[51.31,11.157],[51.092,11.777],[51.092,12.397],[51.092,13.017],[51.092,13.636],[51.092,14.256],[51.092,14.876],[51.092,15.496],[51.092,16.116],[51.092,16.736],[51.092,17.355],[51.31,17.975],[51.31,18.595],[51.31,19.215],[51.528,19.835],[51.528,20.455],[51.747,21.074],[51.965,21.694],[52.183,22.314],[52.402,22.934],[52.62,23.554],[52.838,24.174],[53.057,24.793],[53.275,25.413],[53.712,26.033],[53.93,26.653],[54.367,27.273],[54.803,27.893],[55.24,28.512],[55.677,29.132],[55.895,29.752],[56.114,30.372],[56.769,30.992],[56.987,31.612],[57.424,32.231],[58.079,32.851],[58.515,33.471],[58.952,34.091],[59.607,34.711],[60.48,35.331],[62.227,35.95],[62.882,36.57],[63.1,37.19],[63.537,37.81],[64.192,38.43],[43.668,39.05],[41.485,39.669],[39.301,40.289],[38.21,40.909],[36.681,41.529],[35.371,42.149],[34.716,42.769],[34.061,43.388],[33.188,44.008],[31.878,44.628],[31.441,45.248],[30.786,45.868],[29.694,46.488],[29.258,47.107],[28.603,47.727],[27.729,48.347],[27.511,48.967],[26.638,49.587],[26.201,50.207],[25.546,50.826],[24.454,51.446],[23.581,52.066],[22.489,52.686],[22.052,53.306],[20.961,53.926],[19.869,54.545],[18.996,55.165],[18.777,55.785],[18.122,56.405],[17.031,57.025],[15.721,57.645],[15.066,58.264],[14.192,58.884],[13.755,59.504],[13.1,60.124],[12.664,60.744],[11.79,61.364],[11.135,61.983],[10.917,62.603],[10.262,63.223],[9.389,63.843],[8.734,64.463],[8.079,65.083],[7.424,65.702],[6.987,66.322],[6.769,66.942],[6.114,67.562],[5.677,68.182],[5.459,68.802],[4.803,69.421],[4.803,70.041],[4.148,70.661],[3.93,71.281],[3.712,71.901],[3.493,72.521],[3.275,73.14],[2.838,73.76],[2.62,74.38],[2.62,75.0],[2.183,75.62],[1.747,76.24],[1.528,76.86],[1.31,77.479],[1.092,78.099],[0.655,78.719],[0.655,79.339],[0.655,79.959],[0.655,80.579],[0.655,81.198],[0.655,81.818],[0.437,82.438],[0.218,83.058],[0.218,83.678],[0.437,84.298],[0.218,84.917],[0.218,85.537],[0.218,86.157],[0.655,86.777],[0.655,87.397],[0.655,88.017],[0.437,88.636],[0.437,89.256],[0.437,89.876],[1.092,90.496],[1.092,91.116],[1.31,91.736],[1.31,92.355],[1.747,92.975],[1.965,93.595],[1.965,94.215],[2.183,94.835],[2.62,95.455],[3.057,96.074],[3.275,96.694],[3.93,97.314],[4.367,97.934],[4.585,98.554],[5.24,99.174],[75.764,99.793],[76.856,99.174],[80.786,98.554],[81.878,97.934],[81.878,97.314],[81.878,96.694],[81.878,96.074],[81.878,95.455],[81.659,94.835],[81.441,94.215],[81.004,93.595],[80.349,92.975],[79.913,92.355],[76.419,91.736],[75.764,91.116],[75.546,90.496],[75.328,89.876],[75.109,89.256],[75.109,88.636],[74.891,88.017],[74.891,87.397],[74.891,86.777],[74.891,86.157],[74.891,85.537],[74.891,84.917],[74.672,84.298],[74.672,83.678],[74.891,83.058],[74.891,82.438],[74.891,81.818],[74.891,81.198],[75.109,80.579],[75.109,79.959],[75.328,79.339],[75.328,78.719],[75.546,78.099],[75.764,77.479],[75.764,76.86],[75.764,76.24],[76.201,75.62],[76.638,75.0],[76.638,74.38],[76.856,73.76],[77.074,73.14],[77.074,72.521],[77.511,71.901],[77.729,71.281],[77.948,70.661],[78.603,70.041],[79.039,69.421],[79.476,68.802],[80.349,68.182],[80.568,67.562],[81.004,66.942],[81.878,66.322],[82.314,65.702],[82.751,65.083],[83.406,64.463],[83.624,63.843],[83.624,63.223],[84.498,62.603],[84.716,61.983],[84.716,61.364],[85.153,60.744],[85.371,60.124],[85.808,59.504],[85.808,58.884],[86.026,58.264],[86.463,57.645],[86.463,57.025],[86.463,56.405],[86.9,55.785],[87.336,55.165],[87.336,54.545],[87.336,53.926],[87.336,53.306],[87.773,52.686],[87.773,52.066],[87.991,51.446],[87.991,50.826],[87.991,50.207],[87.991,49.587],[88.21,48.967],[88.428,48.347],[88.428,47.727],[88.865,47.107],[89.52,46.488],[92.358,45.868],[94.541,45.248],[95.415,44.628],[95.852,44.008],[96.507,43.388],[98.908,42.769],[98.908,42.149],[98.908,41.529],[99.782,40.909],[99.782,40.289],[99.782,39.669],[99.782,39.05],[98.908,38.43],[98.908,37.81],[98.035,37.19],[96.725,36.57],[96.725,35.95],[96.507,35.331],[96.288,34.711],[95.852,34.091],[96.07,33.471],[96.07,32.851],[96.288,32.231],[96.288,31.612],[96.288,30.992],[96.07,30.372],[96.507,29.752],[96.725,29.132],[97.162,28.512],[97.38,27.893],[97.598,27.273],[97.598,26.653],[97.598,26.033],[97.598,25.413],[97.817,24.793],[97.817,24.174],[97.817,23.554],[97.817,22.934],[98.035,22.314],[98.253,21.694],[98.472,21.074],[98.472,20.455],[98.69,19.835],[98.69,19.215],[98.908,18.595],[98.908,17.975],[98.908,17.355],[98.908,16.736],[98.908,16.116],[98.908,15.496],[98.908,14.876],[99.127,14.256],[99.127,13.636],[99.127,13.017],[98.908,12.397],[98.908,11.777],[98.908,11.157],[98.908,10.537],[98.69,9.917],[98.69,9.298],[98.69,8.678],[98.472,8.058],[98.472,7.438],[98.253,6.818],[98.253,6.198],[98.035,5.579],[98.035,4.959],[97.817,4.339],[97.38,3.719],[97.38,3.099],[96.943,2.479],[96.507,1.86],[95.852,1.24]],"1":[[77.899,0.61],[77.174,1.22],[76.812,1.829],[76.449,2.439],[76.268,3.049],[76.268,3.659],[76.268,4.268],[76.268,4.878],[76.268,5.488],[76.268,6.098],[76.449,6.707],[76.449,7.317],[76.812,7.927],[76.993,8.537],[77.174,9.146],[77.355,9.756],[77.717,10.366],[77.536,10.976],[77.355,11.585],[77.355,12.195],[77.355,12.805],[77.174,13.415],[77.174,14.024],[76.993,14.634],[76.993,15.244],[76.993,15.854],[76.812,16.463],[76.63,17.073],[76.449,17.683],[76.268,18.293],[76.087,18.902],[75.906,19.512],[75.543,20.122],[75.181,20.732],[74.819,21.341],[74.457,21.951],[74.094,22.561],[73.37,23.171],[72.645,23.78],[71.92,24.39],[71.377,25.0],[70.833,25.61],[70.29,26.22],[69.746,26.829],[69.203,27.439],[68.478,28.049],[67.935,28.659],[67.029,29.268],[65.58,29.878],[63.225,30.488],[45.109,31.098],[42.754,31.707],[41.304,32.317],[39.855,32.927],[38.768,33.537],[37.319,34.146],[36.775,34.756],[36.051,35.366],[35.326,35.976],[34.601,36.585],[33.877,37.195],[33.333,37.805],[32.971,38.415],[32.609,39.024],[32.065,39.634],[31.703,40.244],[31.341,40.854],[30.978,41.463],[30.797,42.073],[30.435,42.683],[30.072,43.293],[29.891,43.902],[29.71,44.512],[29.348,45.122],[29.167,45.732],[28.804,46.341],[28.623,46.951],[28.442,47.561],[28.442,48.171],[28.08,48.78],[27.899,49.39],[27.717,50.0],[27.536,50.61],[27.355,51.22],[27.355,51.829],[26.993,52.439],[26.993,53.049],[26.63,53.659],[26.63,54.268],[26.268,54.878],[26.268,55.488],[26.087,56.098],[25.906,56.707],[25.906,57.317],[25.543,57.927],[25.543,58.537],[25.362,59.146],[25.181,59.756],[25.0,60.366],[25.0,60.976],[24.819,61.585],[24.638,62.195],[24.275,62.805],[24.094,63.415],[23.913,64.024],[23.732,64.634],[23.551,65.244],[23.37,65.854],[23.188,66.463],[23.007,67.073],[22.645,67.683],[22.464,68.293],[22.283,68.902],[21.92,69.512],[21.739,70.122],[21.377,70.732],[21.014,71.341],[20.833,71.951],[20.471,72.561],[20.109,73.171],[19.746,73.78],[19.384,74.39],[19.022,75.0],[18.478,75.61],[18.116,76.22],[17.754,76.829],[17.029,77.439],[16.486,78.049],[15.761,78.659],[15.217,79.268],[14.312,79.878],[13.225,80.488],[11.775,81.098],[4.891,81.707],[2.717,82.317],[1.993,82.927],[1.449,83.537],[1.268,84.146],[0.725,84.756],[0.543,85.366],[0.362,85.976],[0.362,86.585],[0.362,87.195],[0.362,87.805],[0.181,88.415],[0.181,89.024],[0.543,89.634],[0.543,90.244],[0.725,90.854],[1.087,91.463],[1.449,92.073],[1.993,92.683],[2.899,93.293],[3.804,93.902],[25.725,94.512],[25.725,95.122],[25.725,95.732],[25.906,96.341],[25.906,96.951],[26.087,97.561],[26.449,98.171],[27.355,98.78],[73.37,99.39],[80.797,100.0],[81.703,99.39],[87.681,98.78],[90.58,98.171],[90.761,97.561],[91.123,96.951],[91.123,96.341],[91.123,95.732],[90.942,95.122],[90.761,94.512],[90.58,93.902],[90.217,93.293],[89.674,92.683],[88.768,92.073],[86.051,91.463],[85.688,90.854],[85.326,90.244],[85.326,89.634],[85.145,89.024],[84.964,88.415],[84.783,87.805],[84.601,87.195],[84.601,86.585],[84.783,85.976],[84.783,85.366],[84.783,84.756],[84.601,84.146],[84.601,83.537],[84.601,82.927],[84.601,82.317],[84.42,81.707],[84.42,81.098],[84.42,80.488],[84.42,79.878],[84.42,79.268],[84.601,78.659],[84.601,78.049],[84.601,77.439],[84.601,76.829],[84.601,76.22],[84.601,75.61],[84.783,75.0],[84.783,74.39],[84.783,73.78],[84.783,73.171],[84.964,72.561],[84.964,71.951],[84.964,71.341],[84.964,70.732],[85.145,70.122],[85.145,69.512],[85.145,68.902],[85.326,68.293],[85.326,67.683],[85.507,67.073],[85.688,66.463],[85.688,65.854],[85.688,65.244],[85.87,64.634],[85.87,64.024],[86.051,63.415],[86.051,62.805],[86.232,62.195],[86.413,61.585],[86.594,60.976],[86.594,60.366],[86.594,59.756],[86.775,59.146],[86.957,58.537],[87.138,57.927],[87.319,57.317],[87.681,56.707],[88.225,56.098],[88.406,55.488],[88.768,54.878],[88.949,54.268],[89.312,53.659],[89.674,53.049],[89.855,52.439],[90.217,51.829],[90.399,51.22],[90.761,50.61],[90.942,50.0],[91.123,49.39],[91.486,48.78],[91.667,48.171],[91.848,47.561],[92.029,46.951],[92.029,46.341],[92.21,45.732],[92.21,45.122],[92.391,44.512],[92.391,43.902],[92.391,43.293],[92.391,42.683],[92.391,42.073],[92.391,41.463],[92.391,40.854],[92.391,40.244],[92.391,39.634],[92.391,39.024],[92.391,38.415],[92.391,37.805],[92.391,37.195],[92.21,36.585],[92.21,35.976],[92.21,35.366],[92.029,34.756],[92.029,34.146],[92.029,33.537],[92.029,32.927],[91.848,32.317],[92.029,31.707],[92.029,31.098],[92.029,30.488],[92.029,29.878],[92.029,29.268],[92.029,28.659],[92.029,28.049],[92.029,27.439],[92.029,26.829],[92.029,26.22],[92.029,25.61],[92.029,25.0],[92.21,24.39],[92.21,23.78],[92.21,23.171],[92.21,22.561],[92.391,21.951],[92.572,21.341],[96.014,20.732],[96.92,20.122],[97.464,19.512],[97.645,18.902],[98.188,18.293],[98.913,17.683],[98.913,17.073],[99.275,16.463],[99.819,15.854],[99.819,15.244],[99.819,14.634],[99.819,14.024],[98.913,13.415],[98.913,12.805],[98.551,12.195],[98.188,11.585],[98.188,10.976],[98.188,10.366],[98.188,9.756],[98.188,9.146],[98.37,8.537],[98.37,7.927],[98.188,7.317],[98.007,6.707],[98.007,6.098],[97.645,5.488],[97.464,4.878],[96.739,4.268],[95.833,3.659],[95.652,3.049],[95.471,2.439],[95.29,1.829],[94.022,1.22]]}},
 wildlifeB:{"file":"wildlife-sprites-b.webp","w":1536,"h":1024,"rects":[[11,109,597,477],[620,5,506,580],[1134,60,374,522],[25,634,487,380],[613,594,444,422],[1097,663,400,344]],"clips":{}},
 desertBurrows:{"file":"desert-burrow-habitats.webp","w":1536,"h":1024,"rects":[[57,157,293,214],[419,119,422,271],[907,81,580,328],[12,512,643,405],[670,466,858,490]],"clips":{}},
 seaTurtleReef:{"file":"sea-turtle-reefs.webp","w":1536,"h":1024,"rects":[[55,143,254,227],[411,94,379,280],[897,57,513,318],[14,521,620,406],[662,471,869,463]],"clips":{}},

 reptilesL:{"file":"reptile-sprites-l.webp","w":1774,"h":887,"rects":[[5,107,432,334],[462,107,412,337],[885,104,443,350],[1344,149,418,294],[65,579,302,233],[503,588,303,223],[933,584,342,237],[1393,605,305,213]],"clips":{}},
 reptilesM:{"file":"reptile-sprites-m.webp","w":1774,"h":887,"rects":[[14,127,414,300],[453,115,402,303],[887,124,429,285],[1333,98,429,330],[63,588,336,218],[502,579,325,228],[915,583,370,217],[1368,576,346,228]],"clips":{}},
 reptilesN:{"file":"reptile-sprites-n.webp","w":1774,"h":887,"rects":[[5,111,433,345],[447,126,428,333],[882,178,443,281],[1331,100,438,360],[58,604,327,238],[503,627,320,215],[915,635,355,207],[1367,616,349,221]],"clips":{}},
 reptilesO:{"file":"reptile-sprites-o.webp","w":1774,"h":887,"rects":[[5,162,396,304],[437,157,408,310],[860,157,452,305],[1314,137,460,329],[39,593,329,218],[453,592,337,223],[870,611,398,193],[1327,605,429,217]],"clips":{}},
 reptileDesert:{"file":"desert-vivariums.webp","w":1536,"h":1024,"rects":[[32,117,423,318],[492,105,468,332],[997,91,505,357],[18,533,501,384],[542,516,523,404]],"clips":{}},
 reptileTropical:{"file":"tropical-vivariums.webp","w":1536,"h":1024,"rects":[[35,89,431,308],[505,79,475,325],[1015,78,489,327],[18,505,475,381],[505,498,485,389]],"clips":{}},
 crocWetland:{"file":"crocodile-wetlands.webp","w":1536,"h":1024,"rects":[[6,94,447,329],[481,76,510,353],[1012,52,519,381],[5,492,521,414],[535,467,698,484]],"clips":{}},

 dogsI:{"file":"dog-breeds-i.webp","w":1536,"h":1024,"rects":[[5,35,424,457],[402,36,377,458],[774,35,382,460],[1141,37,395,457],[12,595,407,370],[417,545,353,420],[776,547,365,419],[1155,547,371,419]],"clips":{"0":[[78.302,0.0],[73.349,0.656],[71.226,1.313],[70.047,1.969],[68.16,2.626],[67.217,3.282],[65.802,3.939],[64.387,4.595],[63.679,5.252],[62.5,5.908],[61.792,6.565],[61.085,7.221],[60.377,7.877],[59.906,8.534],[59.434,9.19],[58.255,9.847],[57.547,10.503],[56.84,11.16],[56.604,11.816],[56.604,12.473],[56.132,13.129],[55.66,13.786],[55.425,14.442],[55.189,15.098],[54.953,15.755],[22.642,16.411],[19.34,17.068],[17.453,17.724],[15.566,18.381],[14.387,19.037],[13.208,19.694],[11.792,20.35],[11.321,21.007],[9.906,21.663],[9.67,22.319],[8.962,22.976],[8.019,23.632],[8.019,24.289],[7.075,24.945],[6.84,25.602],[6.84,26.258],[5.896,26.915],[5.66,27.571],[5.425,28.228],[4.481,28.884],[4.481,29.54],[3.774,30.197],[3.538,30.853],[3.066,31.51],[2.594,32.166],[2.358,32.823],[2.123,33.479],[1.651,34.136],[1.651,34.792],[1.179,35.449],[1.179,36.105],[0.943,36.761],[0.708,37.418],[0.472,38.074],[0.472,38.731],[0.236,39.387],[0.236,40.044],[0.236,40.7],[0.0,41.357],[0.0,42.013],[0.0,42.67],[0.0,43.326],[0.0,43.982],[0.236,44.639],[0.236,45.295],[0.236,45.952],[0.236,46.608],[0.236,47.265],[0.236,47.921],[0.472,48.578],[0.472,49.234],[0.943,49.891],[0.943,50.547],[1.179,51.204],[1.415,51.86],[1.887,52.516],[2.123,53.173],[2.594,53.829],[3.066,54.486],[3.774,55.142],[3.774,55.799],[3.538,56.455],[3.538,57.112],[3.302,57.768],[3.066,58.425],[3.066,59.081],[2.83,59.737],[2.594,60.394],[2.594,61.05],[2.594,61.707],[2.594,62.363],[2.358,63.02],[2.358,63.676],[2.358,64.333],[2.594,64.989],[2.594,65.646],[2.594,66.302],[2.594,66.958],[2.594,67.615],[2.83,68.271],[2.83,68.928],[3.066,69.584],[3.538,70.241],[3.538,70.897],[3.774,71.554],[4.245,72.21],[4.481,72.867],[5.189,73.523],[6.132,74.179],[5.896,74.836],[5.425,75.492],[5.425,76.149],[5.189,76.805],[4.953,77.462],[4.953,78.118],[4.717,78.775],[4.717,79.431],[4.717,80.088],[4.245,80.744],[4.245,81.4],[4.245,82.057],[4.009,82.713],[3.774,83.37],[3.538,84.026],[3.302,84.683],[3.302,85.339],[3.066,85.996],[2.83,86.652],[2.83,87.309],[2.83,87.965],[2.594,88.621],[2.594,89.278],[2.594,89.934],[2.594,90.591],[2.594,91.247],[2.594,91.904],[2.594,92.56],[2.83,93.217],[3.066,93.873],[3.066,94.53],[3.774,95.186],[4.245,95.842],[5.189,96.499],[7.783,97.155],[53.538,97.812],[54.481,98.468],[55.896,99.125],[62.028,99.781],[68.16,100.0],[71.934,99.781],[73.349,99.125],[73.821,98.468],[87.028,97.812],[89.858,97.155],[90.802,96.499],[91.274,95.842],[91.274,95.186],[91.274,94.53],[91.274,93.873],[91.274,93.217],[91.274,92.56],[91.038,91.904],[91.038,91.247],[90.566,90.591],[90.094,89.934],[89.623,89.278],[88.679,88.621],[87.736,87.965],[85.849,87.309],[85.142,86.652],[84.906,85.996],[84.434,85.339],[84.198,84.683],[83.962,84.026],[83.962,83.37],[83.962,82.713],[83.962,82.057],[83.962,81.4],[83.962,80.744],[83.962,80.088],[83.962,79.431],[84.198,78.775],[84.198,78.118],[84.198,77.462],[84.434,76.805],[84.434,76.149],[84.67,75.492],[84.67,74.836],[84.906,74.179],[85.142,73.523],[85.377,72.867],[85.613,72.21],[85.613,71.554],[85.849,70.897],[86.085,70.241],[86.085,69.584],[86.321,68.928],[86.557,68.271],[86.557,67.615],[87.028,66.958],[87.5,66.302],[87.736,65.646],[88.208,64.989],[88.443,64.333],[88.915,63.676],[89.387,63.02],[89.623,62.363],[90.094,61.707],[90.566,61.05],[91.038,60.394],[91.274,59.737],[91.745,59.081],[91.981,58.425],[92.453,57.768],[92.689,57.112],[93.16,56.455],[93.396,55.799],[93.396,55.142],[93.632,54.486],[93.868,53.829],[94.104,53.173],[94.104,52.516],[94.575,51.86],[94.575,51.204],[94.575,50.547],[94.811,49.891],[94.811,49.234],[95.283,48.578],[95.283,47.921],[95.519,47.265],[95.519,46.608],[95.519,45.952],[95.519,45.295],[95.519,44.639],[95.519,43.982],[95.991,43.326],[95.991,42.67],[95.991,42.013],[95.991,41.357],[95.991,40.7],[95.991,40.044],[95.991,39.387],[95.991,38.731],[95.991,38.074],[95.991,37.418],[95.991,36.761],[95.991,36.105],[95.991,35.449],[95.755,34.792],[95.755,34.136],[95.755,33.479],[95.755,32.823],[95.519,32.166],[95.519,31.51],[95.519,30.853],[95.519,30.197],[96.698,29.54],[97.17,28.884],[97.406,28.228],[97.406,27.571],[97.642,26.915],[97.642,26.258],[97.642,25.602],[97.642,24.945],[97.877,24.289],[98.349,23.632],[98.585,22.976],[99.057,22.319],[99.292,21.663],[99.528,21.007],[99.764,20.35],[100.0,19.694],[100.0,19.037],[100.0,18.381],[100.0,17.724],[100.0,17.068],[99.764,16.411],[99.528,15.755],[99.292,15.098],[98.821,14.442],[98.113,13.786],[97.877,13.129],[97.406,12.473],[96.934,11.816],[96.226,11.16],[95.755,10.503],[95.047,9.847],[94.575,9.19],[94.34,8.534],[94.34,7.877],[93.868,7.221],[93.632,6.565],[93.16,5.908],[92.453,5.252],[91.274,4.595],[90.33,3.939],[89.151,3.282],[87.736,2.626],[86.321,1.969],[84.434,1.313],[80.66,0.656]],"1":[[76.127,0.0],[71.353,0.655],[68.435,1.31],[66.578,1.965],[65.252,2.62],[64.191,3.275],[62.865,3.93],[62.069,4.585],[61.008,5.24],[60.212,5.895],[59.151,6.55],[58.621,7.205],[58.09,7.86],[57.294,8.515],[56.233,9.17],[55.438,9.825],[54.907,10.48],[54.377,11.135],[54.111,11.79],[53.581,12.445],[53.316,13.1],[52.52,13.755],[51.989,14.41],[51.724,15.066],[50.928,15.721],[50.398,16.376],[49.867,17.031],[49.337,17.686],[49.337,18.341],[49.337,18.996],[49.072,19.651],[48.806,20.306],[48.806,20.961],[48.806,21.616],[48.806,22.271],[48.276,22.926],[47.48,23.581],[19.629,24.236],[18.037,24.891],[16.446,25.546],[15.119,26.201],[13.793,26.856],[12.732,27.511],[11.671,28.166],[10.875,28.821],[10.08,29.476],[9.019,30.131],[8.488,30.786],[8.223,31.441],[7.958,32.096],[7.427,32.751],[6.897,33.406],[6.101,34.061],[5.57,34.716],[5.04,35.371],[4.509,36.026],[4.509,36.681],[4.244,37.336],[3.979,37.991],[3.448,38.646],[3.183,39.301],[3.183,39.956],[3.183,40.611],[2.918,41.266],[2.653,41.921],[2.653,42.576],[2.653,43.231],[2.653,43.886],[2.653,44.541],[2.653,45.197],[2.653,45.852],[2.653,46.507],[2.653,47.162],[2.918,47.817],[2.918,48.472],[2.918,49.127],[2.918,49.782],[2.918,50.437],[3.448,51.092],[3.979,51.747],[4.244,52.402],[4.509,53.057],[4.775,53.712],[4.775,54.367],[4.509,55.022],[4.244,55.677],[3.714,56.332],[3.448,56.987],[3.183,57.642],[2.918,58.297],[2.653,58.952],[2.653,59.607],[2.653,60.262],[2.653,60.917],[2.387,61.572],[2.122,62.227],[2.122,62.882],[2.122,63.537],[2.122,64.192],[1.857,64.847],[1.326,65.502],[1.061,66.157],[1.061,66.812],[1.061,67.467],[0.531,68.122],[0.531,68.777],[0.265,69.432],[0.265,70.087],[0.265,70.742],[0.265,71.397],[0.0,72.052],[0.0,72.707],[0.0,73.362],[0.0,74.017],[0.0,74.672],[0.265,75.328],[0.531,75.983],[0.531,76.638],[1.326,77.293],[1.326,77.948],[1.592,78.603],[2.122,79.258],[2.653,79.913],[2.653,80.568],[2.653,81.223],[2.653,81.878],[2.387,82.533],[2.122,83.188],[1.857,83.843],[1.592,84.498],[1.592,85.153],[1.326,85.808],[1.326,86.463],[1.326,87.118],[1.326,87.773],[1.326,88.428],[1.326,89.083],[1.326,89.738],[1.592,90.393],[1.592,91.048],[1.592,91.703],[1.857,92.358],[1.857,93.013],[2.122,93.668],[2.653,94.323],[3.448,94.978],[4.244,95.633],[6.101,96.288],[51.459,96.943],[52.52,97.598],[53.581,98.253],[54.907,98.908],[58.621,99.563],[68.7,100.0],[72.414,99.563],[74.271,98.908],[75.066,98.253],[90.981,97.598],[92.838,96.943],[93.634,96.288],[93.899,95.633],[94.164,94.978],[94.164,94.323],[94.164,93.668],[94.164,93.013],[93.899,92.358],[93.899,91.703],[93.634,91.048],[93.103,90.393],[92.573,89.738],[91.777,89.083],[90.716,88.428],[89.125,87.773],[88.594,87.118],[88.064,86.463],[87.798,85.808],[87.798,85.153],[87.533,84.498],[87.533,83.843],[87.533,83.188],[87.533,82.533],[87.268,81.878],[87.268,81.223],[87.268,80.568],[87.268,79.913],[87.533,79.258],[87.533,78.603],[87.533,77.948],[87.798,77.293],[88.064,76.638],[88.064,75.983],[88.329,75.328],[88.594,74.672],[88.859,74.017],[88.859,73.362],[88.859,72.707],[89.125,72.052],[89.125,71.397],[89.125,70.742],[89.39,70.087],[89.39,69.432],[90.186,68.777],[90.451,68.122],[91.247,67.467],[91.512,66.812],[91.777,66.157],[92.308,65.502],[92.573,64.847],[92.838,64.192],[93.103,63.537],[93.369,62.882],[93.634,62.227],[94.164,61.572],[94.43,60.917],[94.96,60.262],[95.225,59.607],[95.491,58.952],[96.021,58.297],[96.286,57.642],[96.286,56.987],[96.552,56.332],[96.817,55.677],[96.817,55.022],[97.082,54.367],[97.347,53.712],[97.347,53.057],[97.347,52.402],[97.347,51.747],[97.347,51.092],[97.878,50.437],[97.878,49.782],[97.878,49.127],[97.878,48.472],[97.878,47.817],[97.878,47.162],[97.878,46.507],[97.613,45.852],[97.613,45.197],[97.613,44.541],[98.143,43.886],[98.143,43.231],[98.143,42.576],[98.143,41.921],[98.143,41.266],[98.143,40.611],[98.143,39.956],[98.143,39.301],[98.143,38.646],[98.143,37.991],[98.143,37.336],[97.878,36.681],[97.878,36.026],[97.613,35.371],[97.613,34.716],[97.347,34.061],[97.082,33.406],[97.082,32.751],[96.817,32.096],[97.347,31.441],[97.613,30.786],[98.143,30.131],[98.408,29.476],[98.408,28.821],[98.674,28.166],[98.674,27.511],[98.674,26.856],[99.204,26.201],[99.204,25.546],[99.735,24.891],[100.0,24.236],[100.0,23.581],[100.0,22.926],[100.0,22.271],[100.0,21.616],[100.0,20.961],[100.0,20.306],[99.735,19.651],[99.469,18.996],[99.469,18.341],[99.204,17.686],[98.939,17.031],[98.408,16.376],[97.878,15.721],[97.347,15.066],[97.082,14.41],[96.817,13.755],[96.021,13.1],[96.021,12.445],[95.756,11.79],[95.225,11.135],[94.96,10.48],[94.695,9.825],[94.164,9.17],[93.899,8.515],[93.634,7.86],[93.369,7.205],[93.103,6.55],[92.573,5.895],[92.042,5.24],[90.716,4.585],[90.186,3.93],[89.125,3.275],[87.268,2.62],[85.676,1.965],[83.554,1.31],[80.637,0.655]],"2":[[78.01,0.0],[71.99,0.652],[69.372,1.304],[67.016,1.957],[65.707,2.609],[64.136,3.261],[63.351,3.913],[62.042,4.565],[61.257,5.217],[60.209,5.87],[59.686,6.522],[58.901,7.174],[58.377,7.826],[57.592,8.478],[56.806,9.13],[55.759,9.783],[55.236,10.435],[54.712,11.087],[54.188,11.739],[53.927,12.391],[53.403,13.043],[53.141,13.696],[52.618,14.348],[52.094,15.0],[51.571,15.652],[50.524,16.304],[50.0,16.957],[49.738,17.609],[49.476,18.261],[49.476,18.913],[49.215,19.565],[49.215,20.217],[48.953,20.87],[48.953,21.522],[48.953,22.174],[48.953,22.826],[47.906,23.478],[20.419,24.13],[18.586,24.783],[15.969,25.435],[14.66,26.087],[13.351,26.739],[12.042,27.391],[11.518,28.043],[10.209,28.696],[9.948,29.348],[8.639,30.0],[7.853,30.652],[7.33,31.304],[7.068,31.957],[6.545,32.609],[6.021,33.261],[5.497,33.913],[4.712,34.565],[4.45,35.217],[4.188,35.87],[3.927,36.522],[3.665,37.174],[3.403,37.826],[2.88,38.478],[2.88,39.13],[2.88,39.783],[2.618,40.435],[2.618,41.087],[2.356,41.739],[2.356,42.391],[2.356,43.043],[2.094,43.696],[2.094,44.348],[2.094,45.0],[2.356,45.652],[2.356,46.304],[2.356,46.957],[2.356,47.609],[2.356,48.261],[2.618,48.913],[2.618,49.565],[2.618,50.217],[2.88,50.87],[3.141,51.522],[3.403,52.174],[3.665,52.826],[4.188,53.478],[4.45,54.13],[4.188,54.783],[3.665,55.435],[3.665,56.087],[3.141,56.739],[2.88,57.391],[2.618,58.043],[2.356,58.696],[2.356,59.348],[2.356,60.0],[2.356,60.652],[2.094,61.304],[2.094,61.957],[2.094,62.609],[1.832,63.261],[1.832,63.913],[1.832,64.565],[1.571,65.217],[1.309,65.87],[1.047,66.522],[1.047,67.174],[0.785,67.826],[0.524,68.478],[0.262,69.13],[0.0,69.783],[0.0,70.435],[0.262,71.087],[0.262,71.739],[0.0,72.391],[0.0,73.043],[0.0,73.696],[0.0,74.348],[0.0,75.0],[0.524,75.652],[0.524,76.304],[0.785,76.957],[1.309,77.609],[1.309,78.261],[1.832,78.913],[2.356,79.565],[2.618,80.217],[2.618,80.87],[2.356,81.522],[2.356,82.174],[2.094,82.826],[1.832,83.478],[1.571,84.13],[1.309,84.783],[1.309,85.435],[1.047,86.087],[1.047,86.739],[1.047,87.391],[1.047,88.043],[1.309,88.696],[1.309,89.348],[1.309,90.0],[1.309,90.652],[1.309,91.304],[1.309,91.957],[1.832,92.609],[2.094,93.261],[2.356,93.913],[2.88,94.565],[3.403,95.217],[4.188,95.87],[6.806,96.522],[52.094,97.174],[52.88,97.826],[53.927,98.478],[56.021,99.13],[63.351,99.783],[67.277,100.0],[71.99,99.783],[73.822,99.13],[74.607,98.478],[88.482,97.826],[92.147,97.174],[93.194,96.522],[93.717,95.87],[93.979,95.217],[93.979,94.565],[93.979,93.913],[93.979,93.261],[93.979,92.609],[93.717,91.957],[93.717,91.304],[93.194,90.652],[92.67,90.0],[92.147,89.348],[91.361,88.696],[90.314,88.043],[88.743,87.391],[87.958,86.739],[87.696,86.087],[87.173,85.435],[87.173,84.783],[87.173,84.13],[87.173,83.478],[87.173,82.826],[86.911,82.174],[86.911,81.522],[86.911,80.87],[86.911,80.217],[86.911,79.565],[86.911,78.913],[87.173,78.261],[87.173,77.609],[87.435,76.957],[87.435,76.304],[87.696,75.652],[87.696,75.0],[87.958,74.348],[88.22,73.696],[88.482,73.043],[88.743,72.391],[88.743,71.739],[88.743,71.087],[88.743,70.435],[89.005,69.783],[89.529,69.13],[90.052,68.478],[90.576,67.826],[91.099,67.174],[91.361,66.522],[91.623,65.87],[91.885,65.217],[92.147,64.565],[92.147,63.913],[92.408,63.261],[92.932,62.609],[93.194,61.957],[93.455,61.304],[93.979,60.652],[94.241,60.0],[94.764,59.348],[95.026,58.696],[95.288,58.043],[95.55,57.391],[95.55,56.739],[95.812,56.087],[95.812,55.435],[96.073,54.783],[96.335,54.13],[96.597,53.478],[96.597,52.826],[96.597,52.174],[96.597,51.522],[96.859,50.87],[96.859,50.217],[97.12,49.565],[97.12,48.913],[97.12,48.261],[97.382,47.609],[97.382,46.957],[97.12,46.304],[97.12,45.652],[96.859,45.0],[97.12,44.348],[97.382,43.696],[97.644,43.043],[97.644,42.391],[97.644,41.739],[97.644,41.087],[97.382,40.435],[97.382,39.783],[97.382,39.13],[97.382,38.478],[97.382,37.826],[97.382,37.174],[97.12,36.522],[97.12,35.87],[96.859,35.217],[96.597,34.565],[96.597,33.913],[96.073,33.261],[96.073,32.609],[96.335,31.957],[97.12,31.304],[97.644,30.652],[97.906,30.0],[98.168,29.348],[98.429,28.696],[98.429,28.043],[98.691,27.391],[98.953,26.739],[98.953,26.087],[99.215,25.435],[99.476,24.783],[99.476,24.13],[99.738,23.478],[100.0,22.826],[100.0,22.174],[100.0,21.522],[99.738,20.87],[99.738,20.217],[99.476,19.565],[99.215,18.913],[98.953,18.261],[98.953,17.609],[98.429,16.957],[97.906,16.304],[97.644,15.652],[96.597,15.0],[96.335,14.348],[95.812,13.696],[95.55,13.043],[95.55,12.391],[95.288,11.739],[95.026,11.087],[94.503,10.435],[94.241,9.783],[93.979,9.13],[93.455,8.478],[93.455,7.826],[92.932,7.174],[92.408,6.522],[92.147,5.87],[91.361,5.217],[90.052,4.565],[89.529,3.913],[88.22,3.261],[86.649,2.609],[84.817,1.957],[82.723,1.304],[79.843,0.652]],"3":[[77.722,0.0],[74.177,0.656],[70.886,1.313],[69.62,1.969],[68.101,2.626],[67.342,3.282],[66.076,3.939],[64.81,4.595],[64.051,5.252],[63.038,5.908],[62.532,6.565],[61.772,7.221],[61.519,7.877],[60.759,8.534],[59.747,9.19],[58.987,9.847],[58.228,10.503],[57.722,11.16],[57.468,11.816],[56.962,12.473],[56.709,13.129],[56.203,13.786],[55.949,14.442],[55.696,15.098],[54.937,15.755],[54.177,16.411],[53.418,17.068],[53.165,17.724],[52.658,18.381],[52.405,19.037],[52.152,19.694],[52.152,20.35],[52.152,21.007],[52.152,21.663],[52.405,22.319],[51.899,22.976],[51.392,23.632],[50.127,24.289],[48.608,24.945],[23.291,25.602],[21.013,26.258],[20.506,26.915],[19.494,27.571],[17.468,28.228],[16.456,28.884],[15.443,29.54],[13.671,30.197],[12.405,30.853],[11.139,31.51],[10.127,32.166],[9.62,32.823],[8.608,33.479],[8.101,34.136],[7.595,34.792],[7.342,35.449],[6.835,36.105],[6.329,36.761],[5.823,37.418],[5.316,38.074],[5.063,38.731],[4.81,39.387],[4.557,40.044],[4.051,40.7],[3.797,41.357],[3.797,42.013],[3.797,42.67],[3.544,43.326],[3.544,43.982],[3.291,44.639],[3.291,45.295],[3.291,45.952],[3.291,46.608],[3.291,47.265],[3.544,47.921],[3.544,48.578],[4.051,49.234],[4.304,49.891],[4.557,50.547],[5.063,51.204],[5.063,51.86],[4.81,52.516],[4.557,53.173],[4.304,53.829],[3.797,54.486],[3.544,55.142],[3.291,55.799],[3.291,56.455],[3.038,57.112],[2.785,57.768],[2.532,58.425],[2.278,59.081],[2.278,59.737],[2.278,60.394],[2.278,61.05],[2.025,61.707],[1.772,62.363],[1.266,63.02],[1.266,63.676],[1.266,64.333],[1.013,64.989],[0.759,65.646],[0.506,66.302],[0.506,66.958],[0.506,67.615],[0.253,68.271],[0.253,68.928],[0.253,69.584],[0.0,70.241],[0.0,70.897],[0.0,71.554],[0.0,72.21],[0.0,72.867],[0.0,73.523],[0.0,74.179],[0.253,74.836],[0.253,75.492],[0.506,76.149],[0.759,76.805],[1.013,77.462],[1.772,78.118],[2.025,78.775],[2.532,79.431],[2.785,80.088],[3.544,80.744],[4.051,81.4],[4.557,82.057],[4.557,82.713],[4.304,83.37],[4.051,84.026],[3.797,84.683],[3.797,85.339],[3.544,85.996],[3.544,86.652],[3.544,87.309],[3.544,87.965],[3.544,88.621],[3.544,89.278],[3.544,89.934],[3.544,90.591],[3.544,91.247],[3.544,91.904],[4.051,92.56],[4.051,93.217],[4.051,93.873],[4.557,94.53],[4.557,95.186],[5.063,95.842],[5.823,96.499],[7.089,97.155],[56.203,97.812],[57.215,98.468],[58.734,99.125],[65.57,99.781],[70.886,100.0],[75.443,99.781],[76.962,99.125],[77.468,98.468],[90.886,97.812],[93.924,97.155],[94.684,96.499],[95.443,95.842],[95.443,95.186],[95.696,94.53],[95.696,93.873],[95.696,93.217],[95.443,92.56],[95.443,91.904],[95.19,91.247],[94.937,90.591],[94.43,89.934],[93.671,89.278],[92.911,88.621],[91.899,87.965],[90.127,87.309],[89.367,86.652],[88.861,85.996],[88.608,85.339],[88.608,84.683],[88.608,84.026],[88.608,83.37],[88.354,82.713],[88.354,82.057],[88.354,81.4],[88.354,80.744],[88.354,80.088],[88.354,79.431],[88.608,78.775],[88.608,78.118],[88.861,77.462],[88.861,76.805],[88.861,76.149],[89.114,75.492],[89.114,74.836],[89.367,74.179],[89.367,73.523],[89.873,72.867],[89.873,72.21],[90.127,71.554],[90.127,70.897],[90.127,70.241],[90.633,69.584],[90.886,68.928],[90.886,68.271],[91.139,67.615],[91.646,66.958],[91.899,66.302],[92.152,65.646],[92.405,64.989],[92.658,64.333],[92.911,63.676],[93.418,63.02],[93.924,62.363],[94.177,61.707],[94.43,61.05],[94.937,60.394],[95.443,59.737],[95.949,59.081],[96.203,58.425],[96.456,57.768],[96.709,57.112],[96.962,56.455],[96.962,55.799],[97.215,55.142],[97.468,54.486],[97.468,53.829],[97.468,53.173],[97.722,52.516],[97.975,51.86],[97.975,51.204],[97.975,50.547],[97.975,49.891],[97.975,49.234],[97.975,48.578],[97.975,47.921],[98.228,47.265],[98.228,46.608],[98.228,45.952],[98.481,45.295],[98.481,44.639],[98.481,43.982],[98.734,43.326],[98.734,42.67],[98.987,42.013],[98.987,41.357],[98.987,40.7],[98.734,40.044],[98.734,39.387],[98.734,38.731],[98.734,38.074],[98.734,37.418],[98.734,36.761],[98.734,36.105],[98.734,35.449],[98.481,34.792],[98.228,34.136],[98.228,33.479],[97.975,32.823],[97.722,32.166],[97.722,31.51],[97.975,30.853],[98.481,30.197],[98.734,29.54],[98.987,28.884],[98.987,28.228],[98.987,27.571],[98.987,26.915],[99.241,26.258],[99.747,25.602],[100.0,24.945],[100.0,24.289],[100.0,23.632],[100.0,22.976],[100.0,22.319],[100.0,21.663],[100.0,21.007],[100.0,20.35],[100.0,19.694],[100.0,19.037],[100.0,18.381],[99.747,17.724],[99.494,17.068],[98.987,16.411],[98.734,15.755],[98.228,15.098],[97.722,14.442],[97.215,13.786],[96.962,13.129],[96.962,12.473],[96.709,11.816],[96.456,11.16],[96.203,10.503],[95.949,9.847],[95.443,9.19],[95.19,8.534],[94.684,7.877],[94.43,7.221],[94.177,6.565],[93.671,5.908],[92.911,5.252],[92.152,4.595],[91.139,3.939],[90.633,3.282],[89.114,2.626],[87.342,1.969],[85.316,1.313],[81.519,0.656]]}},
 dogsJ:{"file":"dog-breeds-j.webp","w":1536,"h":1024,"rects":[[13,60,379,406],[395,59,377,407],[780,59,377,407],[1164,58,372,408],[21,604,376,330],[444,545,289,384],[788,605,375,329],[1208,548,283,386]],"clips":{}},
 dogsK:{"file":"dog-breeds-k.webp","w":1536,"h":1024,"rects":[[22,90,334,359],[371,75,394,374],[770,73,379,376],[1156,74,379,377],[20,594,339,311],[396,540,325,364],[780,603,363,302],[1181,540,324,365]],"clips":{}},

 dogsG:{"file":"dog-breeds-g.webp","w":1536,"h":1024,"rects":[[22,15,445,500],[527,9,463,506],[1041,9,473,503],[21,601,446,380],[514,597,489,383],[1042,540,402,452]],"clips":{}},
 dogsH:{"file":"dog-breeds-h.webp","w":1536,"h":1024,"rects":[[173,4,511,519],[846,6,530,517],[177,583,524,422],[872,531,433,478]],"clips":{}},

 dogsE:{"file":"dog-breeds-e.webp","w":1774,"h":887,"rects":[[34,35,383,406],[463,33,401,408],[941,14,366,433],[1380,14,365,432],[38,495,338,379],[468,538,397,331],[948,486,303,385],[1358,526,389,344]],"clips":{}},
 dogsF:{"file":"dog-breeds-f.webp","w":1774,"h":887,"rects":[[40,15,360,453],[482,14,362,453],[928,14,368,461],[1370,14,357,454],[22,543,393,319],[508,502,303,373],[936,494,308,383],[1352,542,391,319]],"clips":{}},

 dogsA:{"file":"dog-breeds-a.webp","w":1536,"h":1024,"rects":[[11,37,360,444],[392,123,347,360],[758,67,369,416],[1128,49,402,433],[16,561,306,386],[377,666,339,284],[759,626,383,331],[1166,558,323,393]],"clips":{}},
 dogsB:{"file":"dog-breeds-b.webp","w":1536,"h":1024,"rects":[[13,72,320,422],[350,65,380,428],[729,16,375,487],[1102,14,434,488],[11,613,332,342],[351,588,382,358],[755,540,327,426],[1104,564,432,398]],"clips":{}},
 dogsC:{"file":"dog-breeds-c.webp","w":1536,"h":1024,"rects":[[0,9,510,513],[508,23,527,494],[1016,67,520,446],[20,619,472,379],[529,548,409,450],[1043,554,440,436]],"clips":{"1":[[82.353,0.0],[78.178,0.607],[75.712,1.215],[73.814,1.822],[72.865,2.429],[71.727,3.036],[69.639,3.644],[68.691,4.251],[67.932,4.858],[67.362,5.466],[66.983,6.073],[66.414,6.68],[66.034,7.287],[65.275,7.895],[64.896,8.502],[64.137,9.109],[63.757,9.717],[63.378,10.324],[62.808,10.931],[62.239,11.538],[61.86,12.146],[61.48,12.753],[61.101,13.36],[60.911,13.968],[60.721,14.575],[60.721,15.182],[60.721,15.789],[60.721,16.397],[60.721,17.004],[60.911,17.611],[61.29,18.219],[62.049,18.826],[62.429,19.433],[62.808,20.04],[63.378,20.648],[63.947,21.255],[64.706,21.862],[65.085,22.47],[64.706,23.077],[64.326,23.684],[63.757,24.291],[63.188,24.899],[62.619,25.506],[61.86,26.113],[60.721,26.721],[59.203,27.328],[58.065,27.935],[2.277,28.543],[0.949,29.15],[0.38,29.757],[0.19,30.364],[0.0,30.972],[0.0,31.579],[0.0,32.186],[0.0,32.794],[0.0,33.401],[0.19,34.008],[0.19,34.615],[0.38,35.223],[0.569,35.83],[0.949,36.437],[1.139,37.045],[1.328,37.652],[1.898,38.259],[2.087,38.866],[2.657,39.474],[3.036,40.081],[3.416,40.688],[3.985,41.296],[4.744,41.903],[5.313,42.51],[6.072,43.117],[6.641,43.725],[7.78,44.332],[8.729,44.939],[9.867,45.547],[11.006,46.154],[12.524,46.761],[14.801,47.368],[20.873,47.976],[20.683,48.583],[20.493,49.19],[20.304,49.798],[20.114,50.405],[19.924,51.012],[19.734,51.619],[19.734,52.227],[19.545,52.834],[19.545,53.441],[19.355,54.049],[19.355,54.656],[19.165,55.263],[18.975,55.87],[18.786,56.478],[18.596,57.085],[18.596,57.692],[18.406,58.3],[18.216,58.907],[17.837,59.514],[17.837,60.121],[17.457,60.729],[17.268,61.336],[17.268,61.943],[17.078,62.551],[16.888,63.158],[16.698,63.765],[16.698,64.372],[16.509,64.98],[16.509,65.587],[16.319,66.194],[16.129,66.802],[15.939,67.409],[15.75,68.016],[15.56,68.623],[15.18,69.231],[14.801,69.838],[14.421,70.445],[13.852,71.053],[13.093,71.66],[12.524,72.267],[11.954,72.874],[11.765,73.482],[11.575,74.089],[11.385,74.696],[11.385,75.304],[11.385,75.911],[11.195,76.518],[11.195,77.126],[11.006,77.733],[11.006,78.34],[10.816,78.947],[10.626,79.555],[10.626,80.162],[10.436,80.769],[10.436,81.377],[10.247,81.984],[10.057,82.591],[10.057,83.198],[9.867,83.806],[9.677,84.413],[9.677,85.02],[9.488,85.628],[9.298,86.235],[9.108,86.842],[9.108,87.449],[8.918,88.057],[8.729,88.664],[8.729,89.271],[8.539,89.879],[8.349,90.486],[8.349,91.093],[8.159,91.7],[8.159,92.308],[8.159,92.915],[7.97,93.522],[7.97,94.13],[8.159,94.737],[8.349,95.344],[8.539,95.951],[9.298,96.559],[13.093,97.166],[58.634,97.773],[59.013,98.381],[59.583,98.988],[61.48,99.595],[70.968,100.0],[72.106,99.595],[72.865,98.988],[73.055,98.381],[73.055,97.773],[86.717,97.166],[87.287,96.559],[87.476,95.951],[87.666,95.344],[87.666,94.737],[87.476,94.13],[87.476,93.522],[87.287,92.915],[86.907,92.308],[86.717,91.7],[86.148,91.093],[85.579,90.486],[84.63,89.879],[82.732,89.271],[82.353,88.664],[81.973,88.057],[81.784,87.449],[81.784,86.842],[81.594,86.235],[81.594,85.628],[81.594,85.02],[81.594,84.413],[81.784,83.806],[81.784,83.198],[81.973,82.591],[81.973,81.984],[81.973,81.377],[81.973,80.769],[81.973,80.162],[81.973,79.555],[82.163,78.947],[82.163,78.34],[82.353,77.733],[82.353,77.126],[82.543,76.518],[82.543,75.911],[82.732,75.304],[82.922,74.696],[83.112,74.089],[83.302,73.482],[83.491,72.874],[83.491,72.267],[83.681,71.66],[84.061,71.053],[84.061,70.445],[84.25,69.838],[84.44,69.231],[84.63,68.623],[84.82,68.016],[85.009,67.409],[85.009,66.802],[85.009,66.194],[85.199,65.587],[85.199,64.98],[85.389,64.372],[85.579,63.765],[85.769,63.158],[85.958,62.551],[86.338,61.943],[86.717,61.336],[86.907,60.729],[87.287,60.121],[87.476,59.514],[87.856,58.907],[88.046,58.3],[88.235,57.692],[88.615,57.085],[88.805,56.478],[88.994,55.87],[89.184,55.263],[89.374,54.656],[89.564,54.049],[89.753,53.441],[89.943,52.834],[89.943,52.227],[90.133,51.619],[90.133,51.012],[90.133,50.405],[90.133,49.798],[90.133,49.19],[90.133,48.583],[90.133,47.976],[90.133,47.368],[90.133,46.761],[90.133,46.154],[90.323,45.547],[90.323,44.939],[90.512,44.332],[90.702,43.725],[90.702,43.117],[90.892,42.51],[91.082,41.903],[91.082,41.296],[91.082,40.688],[91.082,40.081],[91.082,39.474],[91.082,38.866],[91.082,38.259],[91.082,37.652],[91.082,37.045],[90.892,36.437],[90.702,35.83],[90.892,35.223],[91.082,34.615],[91.082,34.008],[92.789,33.401],[95.256,32.794],[96.015,32.186],[96.584,31.579],[96.964,30.972],[97.154,30.364],[97.154,29.757],[97.533,29.15],[97.723,28.543],[97.913,27.935],[97.913,27.328],[97.913,26.721],[97.913,26.113],[97.913,25.506],[97.913,24.899],[98.482,24.291],[98.861,23.684],[99.241,23.077],[99.431,22.47],[99.62,21.862],[99.81,21.255],[99.81,20.648],[100.0,20.04],[100.0,19.433],[100.0,18.826],[100.0,18.219],[99.81,17.611],[99.62,17.004],[99.62,16.397],[99.431,15.789],[99.241,15.182],[99.051,14.575],[98.861,13.968],[98.861,13.36],[98.861,12.753],[98.861,12.146],[98.861,11.538],[98.861,10.931],[98.672,10.324],[98.482,9.717],[98.102,9.109],[97.723,8.502],[97.154,7.895],[96.584,7.287],[95.825,6.68],[95.446,6.073],[95.066,5.466],[94.497,4.858],[94.118,4.251],[93.548,3.644],[93.169,3.036],[92.6,2.429],[92.03,1.822],[90.892,1.215],[87.097,0.607]],"2":[[80.0,0.0],[76.731,0.673],[74.808,1.345],[73.462,2.018],[72.115,2.691],[71.346,3.363],[70.385,4.036],[69.615,4.709],[69.038,5.381],[68.462,6.054],[67.885,6.726],[65.0,7.399],[64.808,8.072],[64.038,8.744],[64.038,9.417],[63.654,10.09],[63.077,10.762],[63.077,11.435],[62.692,12.108],[62.308,12.78],[61.923,13.453],[61.538,14.126],[61.154,14.798],[61.154,15.471],[61.154,16.143],[60.962,16.816],[60.962,17.489],[60.577,18.161],[59.808,18.834],[59.808,19.507],[59.615,20.179],[59.423,20.852],[59.423,21.525],[59.423,22.197],[60.0,22.87],[59.615,23.543],[58.846,24.215],[58.269,24.888],[57.692,25.561],[57.5,26.233],[57.5,26.906],[57.308,27.578],[57.115,28.251],[56.923,28.924],[56.731,29.596],[56.731,30.269],[56.538,30.942],[40.0,31.614],[33.846,32.287],[31.154,32.96],[29.231,33.632],[27.885,34.305],[26.731,34.978],[25.385,35.65],[24.423,36.323],[23.462,36.996],[22.692,37.668],[21.923,38.341],[21.154,39.013],[20.577,39.686],[19.808,40.359],[19.423,41.031],[18.846,41.704],[18.269,42.377],[17.885,43.049],[17.5,43.722],[16.923,44.395],[16.731,45.067],[16.346,45.74],[16.154,46.413],[15.769,47.085],[15.577,47.758],[15.385,48.43],[15.192,49.103],[15.0,49.776],[14.615,50.448],[14.615,51.121],[14.423,51.794],[14.231,52.466],[14.038,53.139],[13.846,53.812],[13.846,54.484],[13.654,55.157],[13.654,55.83],[13.462,56.502],[13.462,57.175],[13.269,57.848],[13.077,58.52],[12.885,59.193],[12.692,59.865],[12.308,60.538],[11.923,61.211],[11.154,61.883],[10.962,62.556],[10.0,63.229],[9.423,63.901],[8.846,64.574],[7.885,65.247],[7.885,65.919],[7.885,66.592],[7.885,67.265],[7.115,67.937],[6.538,68.61],[5.577,69.283],[5.192,69.955],[4.615,70.628],[3.846,71.3],[3.269,71.973],[2.885,72.646],[2.5,73.318],[2.115,73.991],[1.923,74.664],[1.538,75.336],[1.346,76.009],[0.962,76.682],[0.769,77.354],[0.577,78.027],[0.385,78.7],[0.192,79.372],[0.192,80.045],[0.0,80.717],[0.0,81.39],[0.0,82.063],[0.0,82.735],[0.0,83.408],[0.0,84.081],[0.192,84.753],[0.385,85.426],[0.577,86.099],[0.769,86.771],[0.962,87.444],[1.538,88.117],[1.923,88.789],[2.5,89.462],[2.692,90.135],[2.692,90.807],[3.846,91.48],[3.846,92.152],[10.385,92.825],[10.385,93.498],[10.385,94.17],[10.769,94.843],[11.154,95.516],[11.731,96.188],[12.308,96.861],[13.269,97.534],[15.769,98.206],[58.846,98.879],[60.385,99.552],[71.154,100.0],[72.5,99.552],[73.077,98.879],[73.269,98.206],[73.269,97.534],[84.231,96.861],[85.385,96.188],[85.769,95.516],[85.962,94.843],[85.962,94.17],[85.962,93.498],[85.962,92.825],[85.769,92.152],[85.577,91.48],[85.192,90.807],[84.808,90.135],[84.038,89.462],[80.962,88.789],[80.385,88.117],[80.0,87.444],[79.808,86.771],[79.615,86.099],[79.615,85.426],[79.615,84.753],[79.808,84.081],[79.808,83.408],[79.808,82.735],[79.808,82.063],[79.808,81.39],[79.808,80.717],[80.0,80.045],[80.0,79.372],[80.0,78.7],[80.192,78.027],[80.385,77.354],[80.385,76.682],[80.577,76.009],[80.769,75.336],[81.154,74.664],[81.346,73.991],[81.346,73.318],[82.308,72.646],[83.077,71.973],[83.654,71.3],[84.038,70.628],[84.615,69.955],[84.615,69.283],[85.0,68.61],[85.577,67.937],[85.577,67.265],[86.731,66.592],[86.923,65.919],[86.923,65.247],[86.731,64.574],[87.308,63.901],[87.5,63.229],[87.885,62.556],[88.269,61.883],[88.654,61.211],[88.846,60.538],[89.423,59.865],[89.615,59.193],[89.808,58.52],[89.808,57.848],[90.192,57.175],[90.385,56.502],[90.385,55.83],[90.385,55.157],[90.577,54.484],[90.577,53.812],[90.577,53.139],[90.577,52.466],[90.577,51.794],[90.577,51.121],[90.192,50.448],[94.038,49.776],[94.808,49.103],[95.577,48.43],[96.154,47.758],[96.923,47.085],[97.692,46.413],[97.885,45.74],[97.885,45.067],[98.269,44.395],[98.462,43.722],[98.654,43.049],[98.846,42.377],[99.038,41.704],[99.231,41.031],[99.423,40.359],[99.615,39.686],[99.808,39.013],[100.0,38.341],[100.0,37.668],[100.0,36.996],[100.0,36.323],[100.0,35.65],[100.0,34.978],[100.0,34.305],[100.0,33.632],[100.0,32.96],[100.0,32.287],[100.0,31.614],[100.0,30.942],[99.808,30.269],[99.615,29.596],[99.423,28.924],[99.231,28.251],[99.231,27.578],[98.846,26.906],[98.654,26.233],[98.269,25.561],[98.654,24.888],[98.654,24.215],[98.654,23.543],[98.462,22.87],[98.077,22.197],[98.077,21.525],[98.077,20.852],[97.885,20.179],[97.885,19.507],[97.692,18.834],[97.5,18.161],[97.5,17.489],[97.5,16.816],[97.308,16.143],[97.115,15.471],[96.731,14.798],[96.731,14.126],[96.538,13.453],[96.346,12.78],[95.962,12.108],[95.577,11.435],[95.385,10.762],[95.192,10.09],[95.0,9.417],[94.808,8.744],[94.615,8.072],[94.231,7.399],[94.038,6.726],[93.654,6.054],[93.269,5.381],[93.077,4.709],[92.5,4.036],[91.346,3.363],[88.654,2.691],[87.692,2.018],[86.154,1.345],[83.269,0.673]]}},
 dogsD:{"file":"dog-breeds-d.webp","w":1536,"h":1024,"rects":[[6,17,507,489],[516,15,507,491],[1027,16,506,490],[31,565,454,426],[538,564,457,427],[1064,565,445,425]],"clips":{}},

 elephantFamily:{"file":"elephant-family-hd.webp","w":1536,"h":1024,"rects":[[12,2,592,488],[600,129,431,361],[1084,181,417,311],[13,515,591,488],[599,642,431,360],[1083,694,418,310]]},
 tigerFamily:{"file":"tiger-family-hd.webp","w":1536,"h":1024,"rects":[[4,12,571,457],[638,102,392,367],[1113,182,404,278],[3,523,576,461],[636,610,397,374],[1113,692,404,283]]},
 zebraFamily:{"file":"zebra-family-hd.webp","w":1536,"h":1024,"rects":[[65,3,476,495],[645,37,338,458],[1065,122,385,348],[64,513,477,496],[644,549,338,458],[1065,635,385,347]]},
 leopardFamily:{file:'leopard-family-hd.webp',w:1536,h:1024,rects:[[14,39,538,439],[598,125,418,348],[1084,172,415,280],[13,540,542,446],[600,626,417,356],[1085,682,420,284]]},
horseFamily:{"file":"horse-family.webp","w":1536,"h":1024,"rects":[[38,1,498,493],[627,46,356,442],[1041,142,406,340],[37,507,504,505],[627,558,356,446],[1038,653,410,344]],"clips":{}},
horseBreedsA:{"file":"horse-breeds-a.webp","w":1659,"h":948,"rects":[[1,6,426,488],[411,6,432,491],[843,8,411,489],[1256,8,403,489],[45,506,325,429],[400,583,383,345],[868,511,323,424],[1229,595,382,334]],"clips":{"0":[[82.16,0],[82.16,1.23],[80.986,1.23],[80.986,2.459],[80.282,2.459],[80.282,3.689],[79.343,3.689],[79.343,4.918],[74.413,4.918],[74.413,6.148],[71.362,6.148],[71.362,7.377],[69.249,7.377],[69.249,8.607],[67.371,8.607],[67.371,9.836],[65.962,9.836],[65.962,11.066],[64.085,11.066],[64.085,12.295],[63.146,12.295],[63.146,13.525],[62.441,13.525],[62.441,14.754],[60.563,14.754],[60.563,15.984],[59.859,15.984],[59.859,17.213],[59.39,17.213],[59.39,18.443],[58.216,18.443],[58.216,19.672],[57.746,19.672],[57.746,20.902],[57.042,20.902],[57.042,22.131],[56.338,22.131],[56.338,23.361],[55.869,23.361],[55.869,24.59],[54.695,24.59],[54.695,25.82],[53.991,25.82],[53.991,27.049],[53.286,27.049],[53.286,28.279],[52.113,28.279],[52.113,29.508],[26.761,29.508],[26.761,30.738],[23.005,30.738],[23.005,31.967],[12.911,31.967],[12.911,33.197],[10.329,33.197],[10.329,34.426],[8.216,34.426],[8.216,35.656],[7.042,35.656],[7.042,36.885],[6.103,36.885],[6.103,38.115],[5.399,38.115],[5.399,39.344],[4.695,39.344],[4.695,40.574],[4.225,40.574],[4.225,41.803],[3.756,41.803],[3.756,44.262],[3.286,44.262],[3.286,45.492],[3.052,45.492],[3.052,49.18],[3.286,49.18],[3.286,50.41],[3.052,50.41],[3.052,51.639],[3.286,51.639],[3.286,52.869],[3.521,52.869],[3.521,55.328],[3.756,55.328],[3.756,56.557],[3.052,56.557],[3.052,57.787],[1.643,57.787],[1.643,59.016],[1.408,59.016],[1.408,60.246],[1.174,60.246],[1.174,61.475],[0.939,61.475],[0.939,62.705],[0.469,62.705],[0.469,63.934],[0.235,63.934],[0.235,65.164],[0,65.164],[0,67.623],[0.235,67.623],[0.235,68.852],[0.704,68.852],[0.704,70.082],[0.939,70.082],[0.939,71.311],[1.408,71.311],[1.408,72.541],[1.643,72.541],[1.643,73.77],[2.113,73.77],[2.113,75],[2.347,75],[2.347,76.23],[2.817,76.23],[2.817,77.459],[1.408,77.459],[1.408,79.918],[2.817,79.918],[2.817,83.607],[3.756,83.607],[3.756,84.836],[3.991,84.836],[3.991,86.066],[4.93,86.066],[4.93,87.295],[7.042,87.295],[7.042,88.525],[11.033,88.525],[11.033,92.213],[11.737,92.213],[11.737,93.443],[12.207,93.443],[12.207,94.672],[11.972,94.672],[11.972,97.131],[12.207,97.131],[12.207,98.361],[12.441,98.361],[12.441,99.59],[0,99.59],[0,100],[100,100],[100,99.59],[76.291,99.59],[76.291,98.361],[77.23,98.361],[77.23,95.902],[76.526,95.902],[76.526,94.672],[75.822,94.672],[75.822,93.443],[75.352,93.443],[75.352,92.213],[73.944,92.213],[73.944,90.984],[73.005,90.984],[73.005,89.754],[72.77,89.754],[72.77,87.295],[72.535,87.295],[72.535,86.066],[72.3,86.066],[72.3,84.836],[72.066,84.836],[72.066,83.607],[72.3,83.607],[72.3,81.148],[72.535,81.148],[72.535,79.918],[73.005,79.918],[73.005,78.689],[73.474,78.689],[73.474,77.459],[73.709,77.459],[73.709,76.23],[73.944,76.23],[73.944,75],[74.178,75],[74.178,72.541],[74.413,72.541],[74.413,71.311],[74.648,71.311],[74.648,70.082],[75.117,70.082],[75.117,68.852],[75.587,68.852],[75.587,67.623],[76.291,67.623],[76.291,66.393],[76.995,66.393],[76.995,65.164],[77.7,65.164],[77.7,63.934],[78.404,63.934],[78.404,62.705],[79.108,62.705],[79.108,61.475],[79.343,61.475],[79.343,60.246],[79.577,60.246],[79.577,57.787],[80.047,57.787],[80.047,56.557],[80.986,56.557],[80.986,55.328],[81.925,55.328],[81.925,54.098],[82.629,54.098],[82.629,52.869],[83.099,52.869],[83.099,51.639],[83.568,51.639],[83.568,50.41],[83.803,50.41],[83.803,49.18],[84.038,49.18],[84.038,45.492],[83.568,45.492],[83.568,44.262],[83.333,44.262],[83.333,43.033],[82.864,43.033],[82.864,41.803],[82.629,41.803],[82.629,40.574],[82.16,40.574],[82.16,39.344],[81.69,39.344],[81.69,38.115],[81.455,38.115],[81.455,35.656],[81.69,35.656],[81.69,34.426],[81.925,34.426],[81.925,31.967],[97.418,31.967],[97.418,30.738],[98.826,30.738],[98.826,29.508],[99.296,29.508],[99.296,28.279],[100,28.279],[100,24.59],[99.765,24.59],[99.765,23.361],[98.826,23.361],[98.826,22.131],[98.122,22.131],[98.122,20.902],[97.418,20.902],[97.418,19.672],[96.714,19.672],[96.714,18.443],[95.775,18.443],[95.775,17.213],[95.07,17.213],[95.07,14.754],[95.305,14.754],[95.305,12.295],[94.836,12.295],[94.836,11.066],[93.427,11.066],[93.427,9.836],[93.192,9.836],[93.192,8.607],[92.723,8.607],[92.723,7.377],[91.784,7.377],[91.784,6.148],[92.254,6.148],[92.254,1.23],[92.019,1.23],[92.019,0]],"1":[[82.407,0],[82.407,1.222],[81.25,1.222],[81.25,2.444],[80.324,2.444],[80.324,3.666],[79.63,3.666],[79.63,4.888],[75,4.888],[75,6.11],[71.759,6.11],[71.759,7.332],[69.676,7.332],[69.676,8.554],[67.593,8.554],[67.593,9.776],[66.435,9.776],[66.435,10.998],[64.583,10.998],[64.583,12.22],[63.426,12.22],[63.426,13.442],[62.5,13.442],[62.5,14.664],[61.806,14.664],[61.806,15.886],[60.648,15.886],[60.648,17.108],[60.185,17.108],[60.185,18.33],[59.028,18.33],[59.028,19.552],[58.333,19.552],[58.333,20.774],[57.87,20.774],[57.87,21.996],[57.176,21.996],[57.176,23.218],[56.481,23.218],[56.481,24.44],[56.019,24.44],[56.019,25.662],[55.324,25.662],[55.324,26.884],[54.861,26.884],[54.861,28.106],[53.704,28.106],[53.704,29.328],[28.704,29.328],[28.704,30.55],[24.537,30.55],[24.537,31.772],[21.991,31.772],[21.991,32.994],[12.963,32.994],[12.963,34.216],[11.111,34.216],[11.111,35.438],[9.259,35.438],[9.259,36.66],[8.333,36.66],[8.333,37.882],[6.944,37.882],[6.944,39.104],[6.25,39.104],[6.25,40.326],[5.787,40.326],[5.787,41.548],[5.093,41.548],[5.093,42.77],[4.63,42.77],[4.63,43.992],[4.167,43.992],[4.167,45.214],[3.704,45.214],[3.704,47.658],[3.472,47.658],[3.472,48.88],[3.241,48.88],[3.241,50.102],[3.009,50.102],[3.009,51.324],[2.778,51.324],[2.778,54.99],[3.009,54.99],[3.009,56.212],[3.241,56.212],[3.241,58.656],[3.472,58.656],[3.472,59.878],[3.241,59.878],[3.241,61.1],[2.778,61.1],[2.778,62.322],[1.62,62.322],[1.62,64.766],[1.389,64.766],[1.389,65.988],[0.926,65.988],[0.926,67.21],[0.463,67.21],[0.463,68.432],[0.231,68.432],[0.231,69.654],[0,69.654],[0,73.32],[0.231,73.32],[0.231,74.542],[0.463,74.542],[0.463,75.764],[0.694,75.764],[0.694,76.986],[0.926,76.986],[0.926,78.208],[1.389,78.208],[1.389,79.43],[1.852,79.43],[1.852,80.652],[2.083,80.652],[2.083,81.874],[2.546,81.874],[2.546,83.096],[3.009,83.096],[3.009,84.318],[3.472,84.318],[3.472,85.54],[4.63,85.54],[4.63,86.762],[5.093,86.762],[5.093,87.984],[10.88,87.984],[10.88,91.65],[11.111,91.65],[11.111,92.872],[11.806,92.872],[11.806,97.76],[12.269,97.76],[12.269,98.982],[14.583,98.982],[14.583,100],[68.519,100],[68.519,98.982],[81.481,98.982],[81.481,96.538],[81.25,96.538],[81.25,95.316],[80.324,95.316],[80.324,94.094],[79.861,94.094],[79.861,92.872],[78.935,92.872],[78.935,91.65],[77.778,91.65],[77.778,90.428],[77.083,90.428],[77.083,89.206],[76.852,89.206],[76.852,86.762],[76.389,86.762],[76.389,85.54],[76.157,85.54],[76.157,83.096],[75.926,83.096],[75.926,81.874],[76.157,81.874],[76.157,80.652],[76.389,80.652],[76.389,79.43],[76.852,79.43],[76.852,78.208],[77.083,78.208],[77.083,75.764],[77.315,75.764],[77.315,74.542],[77.546,74.542],[77.546,70.876],[77.778,70.876],[77.778,69.654],[78.241,69.654],[78.241,68.432],[78.704,68.432],[78.704,67.21],[79.167,67.21],[79.167,65.988],[79.861,65.988],[79.861,64.766],[80.556,64.766],[80.556,63.544],[81.019,63.544],[81.019,62.322],[81.481,62.322],[81.481,61.1],[81.713,61.1],[81.713,59.878],[81.944,59.878],[81.944,57.434],[82.639,57.434],[82.639,56.212],[83.565,56.212],[83.565,54.99],[84.259,54.99],[84.259,53.768],[84.954,53.768],[84.954,52.546],[85.417,52.546],[85.417,51.324],[85.648,51.324],[85.648,50.102],[85.88,50.102],[85.88,45.214],[85.417,45.214],[85.417,43.992],[84.954,43.992],[84.954,42.77],[84.491,42.77],[84.491,41.548],[84.259,41.548],[84.259,40.326],[83.796,40.326],[83.796,39.104],[83.333,39.104],[83.333,37.882],[82.639,37.882],[82.639,36.66],[82.87,36.66],[82.87,31.772],[97.685,31.772],[97.685,30.55],[99.074,30.55],[99.074,29.328],[99.537,29.328],[99.537,28.106],[100,28.106],[100,24.44],[99.769,24.44],[99.769,23.218],[98.843,23.218],[98.843,21.996],[98.148,21.996],[98.148,20.774],[97.454,20.774],[97.454,19.552],[96.759,19.552],[96.759,18.33],[95.833,18.33],[95.833,17.108],[95.139,17.108],[95.139,14.664],[95.37,14.664],[95.37,12.22],[94.907,12.22],[94.907,10.998],[93.287,10.998],[93.287,9.776],[93.056,9.776],[93.056,8.554],[92.361,8.554],[92.361,7.332],[91.898,7.332],[91.898,6.11],[92.361,6.11],[92.361,1.222],[91.898,1.222],[91.898,0]]}},
horseBreedsB:{"file":"horse-breeds-b.webp","w":1659,"h":948,"rects":[[3,4,409,479],[410,0,431,478],[819,1,433,483],[1232,5,427,481],[56,489,312,441],[390,560,397,362],[851,489,341,442],[1229,557,392,367]],"clips":{"1":[[82.367,0],[82.367,1.255],[81.206,1.255],[81.206,2.51],[76.566,2.51],[76.566,3.766],[72.39,3.766],[72.39,5.021],[69.606,5.021],[69.606,6.276],[66.357,6.276],[66.357,7.531],[65.197,7.531],[65.197,8.787],[64.269,8.787],[64.269,10.042],[62.413,10.042],[62.413,11.297],[60.557,11.297],[60.557,12.552],[59.861,12.552],[59.861,13.808],[59.629,13.808],[59.629,15.063],[57.309,15.063],[57.309,16.318],[55.916,16.318],[55.916,17.573],[54.988,17.573],[54.988,20.084],[54.06,20.084],[54.06,21.339],[53.596,21.339],[53.596,22.594],[51.972,22.594],[51.972,23.849],[51.044,23.849],[51.044,25.105],[50.116,25.105],[50.116,26.36],[49.42,26.36],[49.42,27.615],[48.492,27.615],[48.492,28.87],[23.666,28.87],[23.666,30.126],[20.65,30.126],[20.65,31.381],[18.561,31.381],[18.561,32.636],[16.937,32.636],[16.937,33.891],[13.921,33.891],[13.921,35.146],[12.065,35.146],[12.065,36.402],[10.209,36.402],[10.209,37.657],[9.049,37.657],[9.049,38.912],[8.353,38.912],[8.353,40.167],[7.425,40.167],[7.425,41.423],[6.961,41.423],[6.961,42.678],[6.497,42.678],[6.497,43.933],[5.8,43.933],[5.8,45.188],[5.104,45.188],[5.104,46.444],[4.64,46.444],[4.64,47.699],[4.176,47.699],[4.176,48.954],[3.48,48.954],[3.48,50.209],[3.248,50.209],[3.248,52.72],[2.552,52.72],[2.552,53.975],[2.088,53.975],[2.088,55.23],[1.856,55.23],[1.856,58.996],[2.088,58.996],[2.088,62.762],[1.392,62.762],[1.392,64.017],[0.928,64.017],[0.928,65.272],[0.464,65.272],[0.464,66.527],[0.232,66.527],[0.232,67.782],[0,67.782],[0,72.803],[0.232,72.803],[0.232,76.569],[0.464,76.569],[0.464,77.824],[0.928,77.824],[0.928,79.079],[1.856,79.079],[1.856,80.335],[1.392,80.335],[1.392,81.59],[1.16,81.59],[1.16,85.356],[2.552,85.356],[2.552,86.611],[2.32,86.611],[2.32,87.866],[2.784,87.866],[2.784,89.121],[2.32,89.121],[2.32,90.377],[2.088,90.377],[2.088,91.632],[1.856,91.632],[1.856,94.142],[2.088,94.142],[2.088,96.653],[3.248,96.653],[3.248,97.908],[6.497,97.908],[6.497,99.163],[53.132,99.163],[53.132,100],[64.269,100],[64.269,99.163],[67.285,99.163],[67.285,97.908],[81.671,97.908],[81.671,95.397],[80.974,95.397],[80.974,91.632],[80.51,91.632],[80.51,90.377],[79.814,90.377],[79.814,89.121],[78.422,89.121],[78.422,87.866],[77.03,87.866],[77.03,86.611],[76.334,86.611],[76.334,85.356],[75.638,85.356],[75.638,84.1],[75.174,84.1],[75.174,82.845],[74.71,82.845],[74.71,80.335],[74.478,80.335],[74.478,79.079],[74.942,79.079],[74.942,77.824],[75.406,77.824],[75.406,76.569],[75.638,76.569],[75.638,75.314],[75.87,75.314],[75.87,74.059],[76.102,74.059],[76.102,70.293],[76.334,70.293],[76.334,69.038],[76.798,69.038],[76.798,67.782],[77.262,67.782],[77.262,66.527],[77.958,66.527],[77.958,65.272],[78.654,65.272],[78.654,64.017],[79.35,64.017],[79.35,62.762],[79.814,62.762],[79.814,61.506],[80.278,61.506],[80.278,60.251],[80.51,60.251],[80.51,57.741],[81.206,57.741],[81.206,56.485],[82.135,56.485],[82.135,55.23],[82.831,55.23],[82.831,53.975],[83.759,53.975],[83.759,52.72],[84.223,52.72],[84.223,51.464],[84.687,51.464],[84.687,50.209],[84.919,50.209],[84.919,48.954],[85.151,48.954],[85.151,45.188],[84.919,45.188],[84.919,43.933],[84.455,43.933],[84.455,42.678],[84.223,42.678],[84.223,41.423],[83.759,41.423],[83.759,40.167],[83.295,40.167],[83.295,38.912],[82.831,38.912],[82.831,37.657],[82.367,37.657],[82.367,35.146],[97.216,35.146],[97.216,33.891],[98.144,33.891],[98.144,32.636],[99.072,32.636],[99.072,31.381],[99.536,31.381],[99.536,30.126],[99.768,30.126],[99.768,28.87],[100,28.87],[100,26.36],[99.768,26.36],[99.768,25.105],[99.072,25.105],[99.072,23.849],[98.376,23.849],[98.376,22.594],[97.912,22.594],[97.912,21.339],[97.216,21.339],[97.216,20.084],[96.752,20.084],[96.752,18.828],[96.288,18.828],[96.288,17.573],[95.824,17.573],[95.824,16.318],[96.52,16.318],[96.52,12.552],[96.288,12.552],[96.288,11.297],[95.824,11.297],[95.824,10.042],[95.36,10.042],[95.36,8.787],[94.432,8.787],[94.432,7.531],[93.968,7.531],[93.968,6.276],[93.271,6.276],[93.271,1.255],[92.807,1.255],[92.807,0]],"2":[[83.372,0],[83.372,1.242],[81.986,1.242],[81.986,2.484],[76.443,2.484],[76.443,3.727],[72.979,3.727],[72.979,4.969],[69.746,4.969],[69.746,6.211],[65.82,6.211],[65.82,7.453],[63.51,7.453],[63.51,8.696],[62.125,8.696],[62.125,9.938],[61.201,9.938],[61.201,11.18],[59.353,11.18],[59.353,12.422],[57.275,12.422],[57.275,13.665],[55.889,13.665],[55.889,14.907],[54.965,14.907],[54.965,16.149],[54.273,16.149],[54.273,17.391],[53.811,17.391],[53.811,18.634],[53.58,18.634],[53.58,19.876],[52.194,19.876],[52.194,21.118],[51.501,21.118],[51.501,22.36],[50.346,22.36],[50.346,23.602],[50.115,23.602],[50.115,24.845],[49.192,24.845],[49.192,26.087],[48.499,26.087],[48.499,27.329],[47.806,27.329],[47.806,28.571],[23.326,28.571],[23.326,29.814],[20.785,29.814],[20.785,31.056],[18.938,31.056],[18.938,32.298],[17.321,32.298],[17.321,33.54],[12.933,33.54],[12.933,34.783],[11.316,34.783],[11.316,36.025],[9.7,36.025],[9.7,37.267],[8.545,37.267],[8.545,38.509],[7.852,38.509],[7.852,39.752],[7.159,39.752],[7.159,40.994],[6.467,40.994],[6.467,42.236],[6.005,42.236],[6.005,43.478],[5.543,43.478],[5.543,44.72],[4.85,44.72],[4.85,45.963],[4.388,45.963],[4.388,47.205],[3.695,47.205],[3.695,48.447],[3.233,48.447],[3.233,50.932],[3.002,50.932],[3.002,52.174],[2.54,52.174],[2.54,53.416],[2.079,53.416],[2.079,54.658],[1.848,54.658],[1.848,55.901],[1.617,55.901],[1.617,59.627],[1.848,59.627],[1.848,60.87],[1.155,60.87],[1.155,62.112],[0.693,62.112],[0.693,64.596],[0.462,64.596],[0.462,65.839],[0.231,65.839],[0.231,69.565],[0.924,69.565],[0.924,70.807],[0.693,70.807],[0.693,72.05],[0.231,72.05],[0.231,73.292],[0,73.292],[0,78.261],[0.462,78.261],[0.462,79.503],[1.848,79.503],[1.848,80.745],[1.617,80.745],[1.617,81.988],[1.386,81.988],[1.386,85.714],[2.771,85.714],[2.771,86.957],[3.002,86.957],[3.002,88.199],[3.233,88.199],[3.233,89.441],[4.388,89.441],[4.388,90.683],[4.157,90.683],[4.157,96.894],[8.083,96.894],[8.083,98.137],[48.499,98.137],[48.499,99.379],[57.044,99.379],[57.044,100],[61.894,100],[61.894,99.379],[66.975,99.379],[66.975,98.137],[80.831,98.137],[80.831,95.652],[80.6,95.652],[80.6,93.168],[80.37,93.168],[80.37,90.683],[79.677,90.683],[79.677,89.441],[78.522,89.441],[78.522,88.199],[76.905,88.199],[76.905,86.957],[76.212,86.957],[76.212,85.714],[75.52,85.714],[75.52,84.472],[75.058,84.472],[75.058,83.23],[74.827,83.23],[74.827,81.988],[74.596,81.988],[74.596,79.503],[75.058,79.503],[75.058,78.261],[75.52,78.261],[75.52,77.019],[75.751,77.019],[75.751,75.776],[75.982,75.776],[75.982,74.534],[76.212,74.534],[76.212,73.292],[76.443,73.292],[76.443,72.05],[76.212,72.05],[76.212,70.807],[76.443,70.807],[76.443,69.565],[76.905,69.565],[76.905,68.323],[77.367,68.323],[77.367,67.081],[78.06,67.081],[78.06,65.839],[78.753,65.839],[78.753,64.596],[79.215,64.596],[79.215,63.354],[79.677,63.354],[79.677,62.112],[80.139,62.112],[80.139,60.87],[80.37,60.87],[80.37,59.627],[80.6,59.627],[80.6,57.143],[81.293,57.143],[81.293,55.901],[82.217,55.901],[82.217,54.658],[82.91,54.658],[82.91,53.416],[83.372,53.416],[83.372,52.174],[83.834,52.174],[83.834,50.932],[84.065,50.932],[84.065,49.689],[84.296,49.689],[84.296,44.72],[84.065,44.72],[84.065,43.478],[83.834,43.478],[83.834,42.236],[83.372,42.236],[83.372,40.994],[83.141,40.994],[83.141,39.752],[82.679,39.752],[82.679,38.509],[82.217,38.509],[82.217,37.267],[96.305,37.267],[96.305,36.025],[97.921,36.025],[97.921,34.783],[98.614,34.783],[98.614,33.54],[99.307,33.54],[99.307,32.298],[99.538,32.298],[99.538,31.056],[100,31.056],[100,27.329],[99.307,27.329],[99.307,26.087],[98.614,26.087],[98.614,24.845],[98.152,24.845],[98.152,23.602],[97.691,23.602],[97.691,22.36],[97.229,22.36],[97.229,21.118],[96.767,21.118],[96.767,19.876],[96.305,19.876],[96.305,18.634],[95.843,18.634],[95.843,17.391],[96.767,17.391],[96.767,13.665],[96.305,13.665],[96.305,12.422],[95.612,12.422],[95.612,11.18],[95.381,11.18],[95.381,9.938],[94.919,9.938],[94.919,8.696],[94.226,8.696],[94.226,7.453],[93.764,7.453],[93.764,6.211],[93.995,6.211],[93.995,1.242],[86.836,1.242],[86.836,0]],"3":[[82.436,0],[82.436,1.247],[81.265,1.247],[81.265,2.495],[80.328,2.495],[80.328,3.742],[74.239,3.742],[74.239,4.99],[70.96,4.99],[70.96,6.237],[68.852,6.237],[68.852,7.484],[65.808,7.484],[65.808,8.732],[64.169,8.732],[64.169,9.979],[63.466,9.979],[63.466,11.227],[62.061,11.227],[62.061,12.474],[61.358,12.474],[61.358,13.721],[59.719,13.721],[59.719,14.969],[58.314,14.969],[58.314,16.216],[57.611,16.216],[57.611,17.464],[57.377,17.464],[57.377,19.958],[55.738,19.958],[55.738,21.206],[54.801,21.206],[54.801,22.453],[53.396,22.453],[53.396,24.948],[54.098,24.948],[54.098,26.195],[53.396,26.195],[53.396,27.443],[51.756,27.443],[51.756,28.69],[51.288,28.69],[51.288,29.938],[27.869,29.938],[27.869,31.185],[24.824,31.185],[24.824,32.432],[22.951,32.432],[22.951,33.68],[19.204,33.68],[19.204,34.927],[15.925,34.927],[15.925,36.175],[13.817,36.175],[13.817,37.422],[12.646,37.422],[12.646,38.669],[11.241,38.669],[11.241,39.917],[10.304,39.917],[10.304,41.164],[9.836,41.164],[9.836,42.412],[9.133,42.412],[9.133,43.659],[8.665,43.659],[8.665,44.906],[7.728,44.906],[7.728,46.154],[6.792,46.154],[6.792,47.401],[5.855,47.401],[5.855,48.649],[4.918,48.649],[4.918,49.896],[4.684,49.896],[4.684,51.143],[4.215,51.143],[4.215,52.391],[3.981,52.391],[3.981,53.638],[3.747,53.638],[3.747,54.886],[3.044,54.886],[3.044,56.133],[2.108,56.133],[2.108,57.38],[1.639,57.38],[1.639,58.628],[1.171,58.628],[1.171,59.875],[0.937,59.875],[0.937,62.37],[1.171,62.37],[1.171,63.617],[0.937,63.617],[0.937,64.865],[0.468,64.865],[0.468,66.112],[0.234,66.112],[0.234,69.854],[0,69.854],[0,71.102],[0.234,71.102],[0.234,72.349],[0.468,72.349],[0.468,73.597],[1.171,73.597],[1.171,77.339],[1.405,77.339],[1.405,78.586],[1.639,78.586],[1.639,79.834],[2.81,79.834],[2.81,81.081],[3.044,81.081],[3.044,82.328],[3.747,82.328],[3.747,83.576],[4.918,83.576],[4.918,84.823],[7.728,84.823],[7.728,87.318],[10.773,87.318],[10.773,89.813],[11.007,89.813],[11.007,91.06],[11.944,91.06],[11.944,92.308],[11.241,92.308],[11.241,93.555],[11.007,93.555],[11.007,96.05],[11.241,96.05],[11.241,97.297],[11.475,97.297],[11.475,98.545],[55.504,98.545],[55.504,99.792],[0,99.792],[0,100],[100,100],[100,99.792],[65.808,99.792],[65.808,98.545],[76.112,98.545],[76.112,97.297],[77.049,97.297],[77.049,96.05],[76.815,96.05],[76.815,94.802],[76.112,94.802],[76.112,93.555],[75.41,93.555],[75.41,92.308],[74.941,92.308],[74.941,91.06],[73.536,91.06],[73.536,89.813],[72.6,89.813],[72.6,88.565],[71.897,88.565],[71.897,86.071],[71.429,86.071],[71.429,84.823],[71.194,84.823],[71.194,83.576],[71.429,83.576],[71.429,81.081],[71.663,81.081],[71.663,79.834],[71.897,79.834],[71.897,78.586],[72.6,78.586],[72.6,77.339],[72.834,77.339],[72.834,76.091],[73.068,76.091],[73.068,74.844],[73.302,74.844],[73.302,73.597],[73.536,73.597],[73.536,71.102],[73.77,71.102],[73.77,69.854],[74.005,69.854],[74.005,68.607],[74.473,68.607],[74.473,67.36],[74.941,67.36],[74.941,66.112],[75.41,66.112],[75.41,64.865],[75.878,64.865],[75.878,63.617],[76.347,63.617],[76.347,62.37],[76.815,62.37],[76.815,61.123],[77.049,61.123],[77.049,59.875],[77.283,59.875],[77.283,57.38],[77.518,57.38],[77.518,56.133],[78.454,56.133],[78.454,54.886],[79.157,54.886],[79.157,53.638],[79.859,53.638],[79.859,52.391],[80.562,52.391],[80.562,51.143],[80.796,51.143],[80.796,49.896],[81.03,49.896],[81.03,48.649],[81.265,48.649],[81.265,46.154],[81.03,46.154],[81.03,44.906],[80.796,44.906],[80.796,43.659],[80.562,43.659],[80.562,42.412],[80.094,42.412],[80.094,41.164],[79.625,41.164],[79.625,39.917],[79.157,39.917],[79.157,38.669],[78.923,38.669],[78.923,37.422],[79.391,37.422],[79.391,36.175],[79.625,36.175],[79.625,34.927],[79.859,34.927],[79.859,33.68],[80.094,33.68],[80.094,32.432],[80.328,32.432],[80.328,31.185],[97.19,31.185],[97.19,29.938],[98.829,29.938],[98.829,28.69],[99.297,28.69],[99.297,27.443],[99.766,27.443],[99.766,24.948],[100,24.948],[100,23.701],[99.766,23.701],[99.766,22.453],[98.829,22.453],[98.829,21.206],[97.892,21.206],[97.892,19.958],[97.19,19.958],[97.19,18.711],[96.487,18.711],[96.487,17.464],[95.55,17.464],[95.55,16.216],[94.848,16.216],[94.848,12.474],[94.614,12.474],[94.614,11.227],[93.443,11.227],[93.443,9.979],[93.208,9.979],[93.208,8.732],[92.74,8.732],[92.74,7.484],[92.037,7.484],[92.037,2.495],[91.803,2.495],[91.803,1.247],[91.569,1.247],[91.569,0]]}},
horseBreedsC:{"file":"horse-breeds-c.webp","w":1536,"h":1024,"rects":[[4,0,534,526],[508,6,533,524],[1019,4,517,524],[67,531,359,482],[499,610,450,373],[1081,533,369,481]],"clips":{"0":[[83.146,0],[83.146,1.141],[82.397,1.141],[82.397,2.281],[81.648,2.281],[81.648,3.422],[81.086,3.422],[81.086,4.563],[77.715,4.563],[77.715,5.703],[74.719,5.703],[74.719,6.844],[72.659,6.844],[72.659,7.985],[70.974,7.985],[70.974,9.125],[68.539,9.125],[68.539,10.266],[67.603,10.266],[67.603,11.407],[66.105,11.407],[66.105,12.548],[65.356,12.548],[65.356,13.688],[64.232,13.688],[64.232,14.829],[62.734,14.829],[62.734,15.97],[61.798,15.97],[61.798,17.11],[61.049,17.11],[61.049,18.251],[60.3,18.251],[60.3,19.392],[59.363,19.392],[59.363,20.532],[58.989,20.532],[58.989,21.673],[58.427,21.673],[58.427,22.814],[57.865,22.814],[57.865,23.954],[56.554,23.954],[56.554,25.095],[55.243,25.095],[55.243,26.236],[53.558,26.236],[53.558,27.376],[26.592,27.376],[26.592,28.517],[23.221,28.517],[23.221,29.658],[21.348,29.658],[21.348,30.798],[19.663,30.798],[19.663,31.939],[17.041,31.939],[17.041,33.08],[12.734,33.08],[12.734,34.221],[10.674,34.221],[10.674,35.361],[9.176,35.361],[9.176,36.502],[8.052,36.502],[8.052,37.643],[7.303,37.643],[7.303,38.783],[6.367,38.783],[6.367,39.924],[5.805,39.924],[5.805,41.065],[5.431,41.065],[5.431,42.205],[5.056,42.205],[5.056,43.346],[4.869,43.346],[4.869,44.487],[4.307,44.487],[4.307,45.627],[4.12,45.627],[4.12,46.768],[3.933,46.768],[3.933,47.909],[3.371,47.909],[3.371,49.049],[3.184,49.049],[3.184,50.19],[2.622,50.19],[2.622,51.331],[2.434,51.331],[2.434,52.471],[2.06,52.471],[2.06,53.612],[1.873,53.612],[1.873,57.034],[1.685,57.034],[1.685,58.175],[1.124,58.175],[1.124,59.316],[0.936,59.316],[0.936,60.456],[0.375,60.456],[0.375,61.597],[0.187,61.597],[0.187,62.738],[0,62.738],[0,66.16],[0.187,66.16],[0.187,67.3],[0.375,67.3],[0.375,69.582],[0.749,69.582],[0.749,70.722],[0.375,70.722],[0.375,71.863],[0.187,71.863],[0.187,75.285],[0.375,75.285],[0.375,76.426],[0.562,76.426],[0.562,77.567],[0.749,77.567],[0.749,78.707],[1.311,78.707],[1.311,79.848],[2.247,79.848],[2.247,80.989],[2.809,80.989],[2.809,82.129],[2.996,82.129],[2.996,86.692],[5.056,86.692],[5.056,88.973],[11.049,88.973],[11.049,91.255],[11.236,91.255],[11.236,92.395],[11.985,92.395],[11.985,93.536],[12.36,93.536],[12.36,94.677],[12.172,94.677],[12.172,98.099],[12.734,98.099],[12.734,99.24],[58.24,99.24],[58.24,100],[65.169,100],[65.169,99.24],[76.592,99.24],[76.592,98.099],[76.779,98.099],[76.779,96.958],[76.592,96.958],[76.592,95.817],[76.03,95.817],[76.03,94.677],[75.281,94.677],[75.281,93.536],[74.906,93.536],[74.906,92.395],[73.596,92.395],[73.596,91.255],[72.846,91.255],[72.846,90.114],[72.285,90.114],[72.285,88.973],[72.097,88.973],[72.097,87.833],[71.91,87.833],[71.91,86.692],[71.536,86.692],[71.536,84.411],[71.348,84.411],[71.348,80.989],[71.536,80.989],[71.536,79.848],[71.91,79.848],[71.91,78.707],[72.285,78.707],[72.285,77.567],[72.472,77.567],[72.472,76.426],[72.659,76.426],[72.659,75.285],[72.846,75.285],[72.846,71.863],[73.034,71.863],[73.034,70.722],[73.221,70.722],[73.221,69.582],[73.408,69.582],[73.408,68.441],[73.783,68.441],[73.783,67.3],[74.157,67.3],[74.157,66.16],[74.719,66.16],[74.719,65.019],[75.281,65.019],[75.281,63.878],[75.655,63.878],[75.655,62.738],[76.217,62.738],[76.217,61.597],[76.592,61.597],[76.592,60.456],[76.966,60.456],[76.966,58.175],[77.154,58.175],[77.154,57.034],[77.715,57.034],[77.715,55.894],[78.464,55.894],[78.464,54.753],[79.213,54.753],[79.213,53.612],[79.775,53.612],[79.775,52.471],[80.337,52.471],[80.337,51.331],[80.712,51.331],[80.712,50.19],[80.899,50.19],[80.899,49.049],[81.086,49.049],[81.086,45.627],[80.899,45.627],[80.899,44.487],[80.712,44.487],[80.712,43.346],[80.524,43.346],[80.524,42.205],[80.337,42.205],[80.337,41.065],[79.963,41.065],[79.963,39.924],[79.775,39.924],[79.775,38.783],[79.588,38.783],[79.588,37.643],[79.963,37.643],[79.963,36.502],[80.337,36.502],[80.337,35.361],[80.524,35.361],[80.524,34.221],[80.899,34.221],[80.899,33.08],[96.255,33.08],[96.255,31.939],[98.502,31.939],[98.502,30.798],[99.064,30.798],[99.064,29.658],[99.625,29.658],[99.625,28.517],[99.813,28.517],[99.813,27.376],[100,27.376],[100,26.236],[99.813,26.236],[99.813,23.954],[99.438,23.954],[99.438,22.814],[98.502,22.814],[98.502,21.673],[97.94,21.673],[97.94,20.532],[97.191,20.532],[97.191,19.392],[96.442,19.392],[96.442,18.251],[95.693,18.251],[95.693,17.11],[95.318,17.11],[95.318,15.97],[94.944,15.97],[94.944,14.829],[95.318,14.829],[95.318,12.548],[94.944,12.548],[94.944,11.407],[93.633,11.407],[93.633,10.266],[93.258,10.266],[93.258,9.125],[92.884,9.125],[92.884,7.985],[92.322,7.985],[92.322,6.844],[92.135,6.844],[92.135,5.703],[92.322,5.703],[92.322,1.141],[92.135,1.141],[92.135,0]],"1":[[84.053,0],[84.053,1.145],[83.114,1.145],[83.114,2.29],[82.364,2.29],[82.364,3.435],[80.863,3.435],[80.863,4.58],[75.985,4.58],[75.985,5.725],[74.109,5.725],[74.109,6.87],[71.482,6.87],[71.482,8.015],[69.606,8.015],[69.606,9.16],[68.48,9.16],[68.48,10.305],[66.979,10.305],[66.979,11.45],[65.854,11.45],[65.854,12.595],[64.728,12.595],[64.728,13.74],[63.227,13.74],[63.227,14.885],[62.664,14.885],[62.664,16.031],[61.914,16.031],[61.914,17.176],[60.788,17.176],[60.788,18.321],[60.225,18.321],[60.225,19.466],[59.475,19.466],[59.475,20.611],[58.537,20.611],[58.537,21.756],[57.974,21.756],[57.974,22.901],[56.66,22.901],[56.66,24.046],[55.535,24.046],[55.535,25.191],[54.034,25.191],[54.034,26.336],[28.893,26.336],[28.893,27.481],[24.953,27.481],[24.953,28.626],[22.702,28.626],[22.702,29.771],[20.826,29.771],[20.826,30.916],[15.76,30.916],[15.76,32.061],[13.508,32.061],[13.508,33.206],[12.195,33.206],[12.195,34.351],[10.882,34.351],[10.882,35.496],[9.944,35.496],[9.944,36.641],[9.193,36.641],[9.193,37.786],[8.63,37.786],[8.63,38.931],[7.88,38.931],[7.88,40.076],[7.317,40.076],[7.317,41.221],[7.129,41.221],[7.129,42.366],[6.567,42.366],[6.567,43.511],[6.191,43.511],[6.191,44.656],[6.004,44.656],[6.004,45.802],[5.629,45.802],[5.629,46.947],[5.253,46.947],[5.253,48.092],[4.878,48.092],[4.878,49.237],[4.69,49.237],[4.69,50.382],[4.315,50.382],[4.315,51.527],[3.94,51.527],[3.94,54.962],[3.377,54.962],[3.377,56.107],[2.627,56.107],[2.627,57.252],[2.064,57.252],[2.064,58.397],[1.689,58.397],[1.689,59.542],[1.501,59.542],[1.501,60.687],[1.313,60.687],[1.313,64.122],[1.501,64.122],[1.501,65.267],[1.689,65.267],[1.689,66.412],[1.876,66.412],[1.876,67.557],[1.313,67.557],[1.313,68.702],[0.75,68.702],[0.75,69.847],[0.563,69.847],[0.563,70.992],[0.188,70.992],[0.188,72.137],[0,72.137],[0,77.863],[0.188,77.863],[0.188,79.008],[0.75,79.008],[0.75,80.153],[1.501,80.153],[1.501,81.298],[1.313,81.298],[1.313,82.443],[0.938,82.443],[0.938,83.588],[0.75,83.588],[0.75,84.733],[0.563,84.733],[0.563,87.023],[0.75,87.023],[0.75,88.168],[2.814,88.168],[2.814,89.313],[3.002,89.313],[3.002,90.458],[3.94,90.458],[3.94,91.603],[4.69,91.603],[4.69,92.748],[12.008,92.748],[12.008,93.893],[11.632,93.893],[11.632,96.183],[11.82,96.183],[11.82,97.328],[12.195,97.328],[12.195,98.473],[14.071,98.473],[14.071,99.618],[0,99.618],[0,100],[100,100],[100,99.618],[75.047,99.618],[75.047,98.473],[76.923,98.473],[76.923,96.183],[76.548,96.183],[76.548,95.038],[75.797,95.038],[75.797,93.893],[75.235,93.893],[75.235,92.748],[74.672,92.748],[74.672,91.603],[73.546,91.603],[73.546,90.458],[72.795,90.458],[72.795,89.313],[72.42,89.313],[72.42,87.023],[72.233,87.023],[72.233,85.878],[71.857,85.878],[71.857,80.153],[72.045,80.153],[72.045,79.008],[72.42,79.008],[72.42,77.863],[72.795,77.863],[72.795,76.718],[72.983,76.718],[72.983,75.573],[73.171,75.573],[73.171,74.427],[73.358,74.427],[73.358,70.992],[73.546,70.992],[73.546,69.847],[73.734,69.847],[73.734,68.702],[74.109,68.702],[74.109,67.557],[74.484,67.557],[74.484,66.412],[74.859,66.412],[74.859,65.267],[75.422,65.267],[75.422,64.122],[75.985,64.122],[75.985,62.977],[76.548,62.977],[76.548,61.832],[76.923,61.832],[76.923,60.687],[77.298,60.687],[77.298,59.542],[77.486,59.542],[77.486,58.397],[77.674,58.397],[77.674,57.252],[77.861,57.252],[77.861,56.107],[78.799,56.107],[78.799,54.962],[79.55,54.962],[79.55,53.817],[80.113,53.817],[80.113,52.672],[80.675,52.672],[80.675,51.527],[81.051,51.527],[81.051,50.382],[81.238,50.382],[81.238,49.237],[81.426,49.237],[81.426,48.092],[81.614,48.092],[81.614,45.802],[81.426,45.802],[81.426,43.511],[81.051,43.511],[81.051,42.366],[80.863,42.366],[80.863,41.221],[80.675,41.221],[80.675,40.076],[80.3,40.076],[80.3,38.931],[79.925,38.931],[79.925,37.786],[80.113,37.786],[80.113,36.641],[80.3,36.641],[80.3,35.496],[80.675,35.496],[80.675,34.351],[80.863,34.351],[80.863,33.206],[96.623,33.206],[96.623,32.061],[98.499,32.061],[98.499,30.916],[99.062,30.916],[99.062,29.771],[99.625,29.771],[99.625,28.626],[100,28.626],[100,24.046],[99.437,24.046],[99.437,22.901],[98.311,22.901],[98.311,21.756],[97.749,21.756],[97.749,20.611],[97.186,20.611],[97.186,19.466],[96.623,19.466],[96.623,18.321],[96.06,18.321],[96.06,17.176],[95.497,17.176],[95.497,16.031],[95.685,16.031],[95.685,14.885],[96.06,14.885],[96.06,13.74],[95.872,13.74],[95.872,12.595],[95.685,12.595],[95.685,11.45],[94.559,11.45],[94.559,10.305],[94.371,10.305],[94.371,9.16],[93.996,9.16],[93.996,8.015],[93.246,8.015],[93.246,6.87],[93.058,6.87],[93.058,5.725],[93.246,5.725],[93.246,4.58],[93.433,4.58],[93.433,1.145],[93.058,1.145],[93.058,0]],"2":[[84.526,0],[84.526,1.145],[83.559,1.145],[83.559,2.29],[82.979,2.29],[82.979,3.435],[82.398,3.435],[82.398,4.58],[78.143,4.58],[78.143,5.725],[75.242,5.725],[75.242,6.87],[71.954,6.87],[71.954,8.015],[70.213,8.015],[70.213,9.16],[67.311,9.16],[67.311,10.305],[66.151,10.305],[66.151,11.45],[65.377,11.45],[65.377,12.595],[64.797,12.595],[64.797,13.74],[63.056,13.74],[63.056,14.885],[61.896,14.885],[61.896,16.031],[61.702,16.031],[61.702,17.176],[60.155,17.176],[60.155,18.321],[59.574,18.321],[59.574,19.466],[58.801,19.466],[58.801,20.611],[57.834,20.611],[57.834,21.756],[57.06,21.756],[57.06,22.901],[56.48,22.901],[56.48,24.046],[54.932,24.046],[54.932,25.191],[54.352,25.191],[54.352,26.336],[28.627,26.336],[28.627,27.481],[24.565,27.481],[24.565,28.626],[22.244,28.626],[22.244,29.771],[20.309,29.771],[20.309,30.916],[15.28,30.916],[15.28,32.061],[13.153,32.061],[13.153,33.206],[11.799,33.206],[11.799,34.351],[10.832,34.351],[10.832,35.496],[9.671,35.496],[9.671,36.641],[8.897,36.641],[8.897,37.786],[8.511,37.786],[8.511,38.931],[7.737,38.931],[7.737,40.076],[7.35,40.076],[7.35,41.221],[7.157,41.221],[7.157,42.366],[6.77,42.366],[6.77,43.511],[5.996,43.511],[5.996,44.656],[4.836,44.656],[4.836,45.802],[4.255,45.802],[4.255,46.947],[4.062,46.947],[4.062,48.092],[3.868,48.092],[3.868,49.237],[3.482,49.237],[3.482,50.382],[3.288,50.382],[3.288,52.672],[3.482,52.672],[3.482,54.962],[3.288,54.962],[3.288,56.107],[2.515,56.107],[2.515,57.252],[1.741,57.252],[1.741,58.397],[1.354,58.397],[1.354,59.542],[0.774,59.542],[0.774,61.832],[0.58,61.832],[0.58,62.977],[0.387,62.977],[0.387,65.267],[0.58,65.267],[0.58,67.557],[0.774,67.557],[0.774,68.702],[1.354,68.702],[1.354,70.992],[0.967,70.992],[0.967,72.137],[0.58,72.137],[0.58,73.282],[0.387,73.282],[0.387,74.427],[0.193,74.427],[0.193,75.573],[0,75.573],[0,77.863],[0.193,77.863],[0.193,79.008],[0.387,79.008],[0.387,80.153],[1.741,80.153],[1.741,81.298],[1.934,81.298],[1.934,82.443],[2.321,82.443],[2.321,83.588],[2.515,83.588],[2.515,84.733],[3.095,84.733],[3.095,85.878],[3.868,85.878],[3.868,87.023],[4.836,87.023],[4.836,88.168],[6.77,88.168],[6.77,89.313],[10.638,89.313],[10.638,90.458],[10.832,90.458],[10.832,91.603],[11.412,91.603],[11.412,92.748],[12.186,92.748],[12.186,93.893],[11.799,93.893],[11.799,97.328],[12.186,97.328],[12.186,98.473],[12.959,98.473],[12.959,99.618],[0,99.618],[0,100],[100,100],[100,99.618],[77.756,99.618],[77.756,98.473],[79.304,98.473],[79.304,96.183],[78.723,96.183],[78.723,95.038],[78.143,95.038],[78.143,93.893],[77.369,93.893],[77.369,92.748],[76.596,92.748],[76.596,91.603],[75.629,91.603],[75.629,90.458],[74.855,90.458],[74.855,89.313],[74.662,89.313],[74.662,88.168],[74.468,88.168],[74.468,87.023],[74.275,87.023],[74.275,85.878],[73.888,85.878],[73.888,83.588],[73.694,83.588],[73.694,80.153],[73.888,80.153],[73.888,79.008],[74.275,79.008],[74.275,77.863],[74.662,77.863],[74.662,75.573],[74.855,75.573],[74.855,74.427],[75.048,74.427],[75.048,72.137],[74.855,72.137],[74.855,70.992],[75.048,70.992],[75.048,69.847],[75.242,69.847],[75.242,68.702],[75.435,68.702],[75.435,67.557],[75.822,67.557],[75.822,66.412],[76.209,66.412],[76.209,65.267],[76.596,65.267],[76.596,64.122],[77.176,64.122],[77.176,62.977],[77.563,62.977],[77.563,61.832],[77.95,61.832],[77.95,60.687],[78.337,60.687],[78.337,59.542],[78.53,59.542],[78.53,58.397],[78.723,58.397],[78.723,56.107],[79.304,56.107],[79.304,54.962],[80.077,54.962],[80.077,53.817],[80.658,53.817],[80.658,52.672],[81.238,52.672],[81.238,51.527],[81.625,51.527],[81.625,50.382],[82.012,50.382],[82.012,49.237],[82.205,49.237],[82.205,48.092],[82.398,48.092],[82.398,44.656],[82.205,44.656],[82.205,43.511],[82.012,43.511],[82.012,42.366],[81.625,42.366],[81.625,41.221],[81.431,41.221],[81.431,40.076],[81.044,40.076],[81.044,38.931],[80.658,38.931],[80.658,36.641],[81.044,36.641],[81.044,35.496],[81.238,35.496],[81.238,34.351],[81.625,34.351],[81.625,33.206],[96.132,33.206],[96.132,32.061],[98.646,32.061],[98.646,30.916],[99.613,30.916],[99.613,29.771],[100,29.771],[100,22.901],[99.033,22.901],[99.033,21.756],[98.453,21.756],[98.453,20.611],[97.679,20.611],[97.679,19.466],[97.099,19.466],[97.099,18.321],[96.518,18.321],[96.518,17.176],[96.132,17.176],[96.132,16.031],[96.325,16.031],[96.325,14.885],[96.905,14.885],[96.905,13.74],[96.712,13.74],[96.712,12.595],[96.325,12.595],[96.325,11.45],[95.358,11.45],[95.358,10.305],[95.164,10.305],[95.164,9.16],[94.778,9.16],[94.778,8.015],[94.197,8.015],[94.197,6.87],[93.81,6.87],[93.81,5.725],[94.004,5.725],[94.004,1.145],[93.81,1.145],[93.81,0]]}},

 unicornHab:{"file":"pearlblossom-meadows.webp","w":1536,"h":1024,"rects":[[23,74,445,368],[509,31,500,418],[1030,3,497,445],[0,545,499,434],[509,502,520,485]]},
 pomacornHab:{"file":"petalhorn-gardens.webp","w":1536,"h":1024,"rects":[[57,42,314,373],[467,45,431,382],[952,25,552,406],[13,493,481,475],[508,480,586,497]]},
 pomacorns:{"file":"pomacorns.webp","w":1774,"h":887,"rects":[[2,12,441,422],[443,12,445,422],[890,12,439,422],[1334,12,440,422],[26,465,370,377],[469,488,399,341],[905,562,405,252],[1373,465,350,377]]},
 unicorns:{"file":"unicorns.webp","w":1774,"h":887,"rects":[[6,6,426,417],[446,6,431,417],[893,6,427,417],[1333,6,433,418],[37,466,327,386],[473,467,365,378],[922,462,354,381],[1362,464,350,387]]},
 narwhals:{file:'narwhals.webp',w:1536,h:1024,rects:[[13, 96, 499, 197], [512, 98, 497, 196], [1016, 98, 502, 194], [18, 428, 452, 207], [518, 428, 453, 207], [1023, 428, 452, 208], [88, 767, 324, 174], [588, 767, 323, 174], [1095, 767, 322, 174]]},
 eagleHab:{file:'mountain-eagle-aviaries.webp',w:1536,h:1024,rects:[[18, 6, 460, 439], [529, 7, 470, 434], [1039, 0, 487, 448], [9, 494, 495, 510], [510, 474, 611, 535]]},
 dachLong:{file:'dachshund-longhair.webp',w:1448,h:1086,rects:[[6,74,344,277],[368,73,343,278],[730,74,345,277],[1093,74,343,277],[21,419,318,289],[384,418,318,290],[745,418,319,291],[1109,418,319,290],[8,773,345,294],[369,773,347,294],[731,771,347,295],[1094,773,345,294]]},
  dachSmooth:{file:'dachshund-smooth.webp',w:1448,h:1086,rects:[[7, 25, 357, 328], [370, 25, 356, 328], [734, 25, 356, 328], [1095, 25, 353, 328], [15, 414, 319, 272], [378, 416, 320, 270], [741, 415, 322, 271], [1104, 416, 319, 270], [6, 750, 323, 307], [369, 749, 325, 309], [732, 751, 327, 308], [1094, 749, 326, 309]]},
 dachHab:{file:'dachshund-cottage-gardens.webp',w:1536,h:1024,rects:[[8, 45, 491, 389], [512, 38, 505, 397], [1025, 48, 511, 385], [12, 524, 516, 444], [528, 504, 536, 464]]},
 eagles:{file:'eagles.webp',w:1086,h:1448,rects:[[24,0,312,375],[374,0,320,378],[735,5,318,374],[47,389,249,315],[405,393,256,312],[762,383,256,322],[20,720,319,381],[370,722,327,382],[731,723,322,382],[47,1124,252,315],[406,1125,255,313],[758,1124,258,315]]},
 narwhalHab:{file:'arctic-narwhal-lagoons.webp',w:1536,h:1024,rects:[[55,130,378,284],[494,54,477,378],[1007,31,517,408],[19,488,508,444],[536,480,559,464]]},
 gemButterflies:{file:'gemstone-butterflies.png',w:1086,h:1448,rects:[[8,121,350,311],[363,121,354,316],[723,121,357,317],[8,457,350,232],[368,456,348,229],[729,460,351,224],[3,734,355,320],[363,736,353,318],[718,734,364,319],[6,1084,353,226],[365,1079,352,231],[721,1082,359,229]]},
 gemButterflyHab:{file:'moonpetal-butterfly-gardens.png',w:1536,h:1024,rects:[[24,82,457,364],[511,36,488,412],[1032,13,489,434],[22,465,490,487],[533,449,523,509]]},
 gemWolves:{file:'gemstone-wolves.png',w:1312,h:1199,rects:[[48,0,385,358],[465,0,397,358],[893,0,389,358],[83,358,299,230],[512,358,295,230],[929,358,298,230],[46,588,388,356],[467,588,397,356],[890,588,392,356],[85,944,290,241],[508,944,291,241],[930,944,286,241]]},
 gemWolfHab:{file:'moonshadow-wolf-groves.png',w:1536,h:1024,rects:[[26,7,482,445],[526,3,483,450],[1028,0,490,453],[12,479,511,513],[527,466,531,527]]},
 gemAxolotls:{file:'gemstone-axolotls.png',w:1448,h:1086,rects:[[6,2,469,321],[491,3,465,321],[969,4,468,320],[83,332,321,200],[568,333,318,200],[1051,333,318,199],[9,546,467,319],[491,546,467,320],[974,547,466,319],[86,876,318,201],[568,875,319,202],[1049,875,320,202]]},
 gemAxolotlHab:{file:'moonlit-crystal-aquariums.png',w:1536,h:1024,rects:[[49,128,390,296],[492,51,479,399],[1007,26,515,427],[18,482,510,470],[539,472,559,495]]},
 lionFamily:{file:'lion-family-hd.png',w:1536,h:1024,rects:[[16,5,545,481],[581,26,527,461],[1142,99,364,376],[16,510,550,491],[581,529,529,471],[1142,601,367,387]]},
 rabbitMeadowB:{file:'rabbit-meadow-hd-b.png',w:1950,h:807,rects:[[20,41,923,690],[996,10,935,723]]},
 rabbitMeadowA:{file:'rabbit-meadow-hd-a.png',w:2172,h:724,rects:[[8,125,697,530],[723,84,710,574],[1453,65,711,593]]},
 gemFoxes:{file:'gemstone-foxes.png',w:1086,h:1448,rects:[[7,4,356,397],[366,3,347,398],[721,3,348,398],[8,417,350,254],[366,417,342,254],[722,417,348,253],[8,684,355,394],[368,682,345,397],[713,683,362,396],[8,1108,349,247],[364,1103,347,252],[720,1103,353,252]]},
 gemFoxHab:{file:'starlit-fox-glades.png',w:1254,h:1254,rects:[[4,169,406,365],[417,164,416,370],[839,99,413,435],[5,647,407,441],[416,615,422,472]]},
 pomGarden:{file:"pom-gardens-open-lawn.png",w:1254,h:1254,rects:[[3,177,408,357],[418,166,414,368],[840,160,412,374],[2,703,407,389],[419,673,412,418]]},
 nerielle:{file:'nerielle-chibi.png',w:1254,h:1254,rects:[[0,0,1254,1254]]},
 lionheads:{file:'lionhead-rabbits.png',w:1536,h:1024,rects:[[46,42,458,526],[534,37,451,533],[1041,41,461,527],[63,664,406,316],[557,664,402,316],[1072,662,409,319]]},
 biomeProps:{file:'biome-props.png',w:1086,h:1448,rects:[[32,36,297,295],[375,48,330,280],[762,13,291,326],[19,377,326,313],[368,380,350,308],[735,392,338,295],[33,721,290,327],[380,742,328,300],[739,749,332,287],[11,1140,342,255],[379,1108,324,297],[743,1113,327,282]]},
 biomeFences:{file:'biome-fences.png',w:1536,h:1024,rects:[[25,128,463,289],[536,124,457,290],[1050,131,462,286],[26,626,461,304],[537,626,457,296],[1046,615,469,314]]},
 silkieBantam:{"file": "bantam-silkie-colours.png", "w": 1774, "h": 887, "rects": [[39, 14, 361, 432], [481, 12, 363, 434], [923, 13, 365, 433], [1368, 13, 363, 433], [59, 494, 311, 367], [495, 492, 322, 370], [939, 492, 324, 370], [1386, 494, 319, 368]]},
 orpingtonBantam:{"file": "bantam-orpington-colours.png", "w": 1774, "h": 887, "rects": [[21, 16, 403, 425], [467, 16, 399, 425], [911, 16, 399, 425], [1354, 16, 400, 425], [51, 480, 343, 390], [495, 485, 341, 385], [938, 484, 342, 386], [1382, 485, 345, 385]]},
 farmBantam:{"file": "bantam-farm-colours.png", "w": 1774, "h": 887, "rects": [[51, 24, 350, 399], [496, 24, 349, 399], [939, 24, 351, 399], [1384, 24, 350, 399], [63, 487, 312, 376], [506, 487, 314, 376], [952, 486, 312, 377], [1393, 488, 314, 375]]},
 araucanaBantam:{"file": "bantam-araucana-colours.png", "w": 1774, "h": 887, "rects": [[50, 20, 359, 414], [498, 23, 355, 409], [938, 18, 360, 415], [1382, 26, 359, 407], [64, 487, 320, 370], [510, 487, 319, 371], [952, 487, 321, 372], [1396, 491, 319, 367]]},
 newResidents:{"file": "hedgehogs-squid-bantams.png", "w": 1199, "h": 1312, "rects": [[14, 44, 299, 295], [313, 50, 287, 287], [604, 27, 294, 312], [899, 27, 291, 319], [25, 377, 257, 213], [318, 379, 256, 212], [613, 365, 261, 231], [903, 370, 265, 227], [11, 623, 280, 324], [305, 611, 295, 337], [600, 623, 294, 326], [905, 621, 283, 328], [33, 983, 243, 309], [316, 964, 256, 324], [605, 987, 253, 303], [905, 987, 268, 302]]},
 pigeonsB:{"file": "pigeons-cream-to-tpattern.png", "w": 1086, "h": 1448, "rects": [[20, 27, 322, 356], [370, 28, 320, 355], [731, 28, 325, 355], [16, 387, 330, 361], [368, 387, 328, 360], [730, 388, 329, 360], [33, 763, 298, 315], [391, 764, 292, 314], [757, 765, 292, 313], [33, 1100, 301, 329], [390, 1103, 299, 325], [754, 1105, 296, 323]]},
 pigeonHab:{"file": "new-resident-habitats.webp", "w": 1536, "h": 1024, "rects": [[812, 465, 675, 547], [812, 465, 675, 547], [812, 465, 675, 547], [812, 465, 675, 547], [812, 465, 675, 547]]},
 chickenHab:{"file": "new-resident-habitats.webp", "w": 1536, "h": 1024, "rects": [[47, 478, 678, 524], [47, 478, 678, 524], [47, 478, 678, 524], [47, 478, 678, 524], [47, 478, 678, 524]]},
 squidHab:{"file": "new-resident-habitats.webp", "w": 1536, "h": 1024, "rects": [[839, 11, 616, 452], [839, 11, 616, 452], [839, 11, 616, 452], [839, 11, 616, 452], [839, 11, 616, 452]]},
 hedgehogHab:{"file": "new-resident-habitats.webp", "w": 1536, "h": 1024, "rects": [[76, 33, 658, 432], [76, 33, 658, 432], [76, 33, 658, 432], [76, 33, 658, 432], [76, 33, 658, 432]]},
 pigeonsA:{"file": "pigeons-blue-to-silver.png", "w": 1086, "h": 1448, "rects": [[19, 32, 323, 357], [369, 33, 320, 356], [735, 33, 320, 356], [20, 415, 320, 369], [376, 415, 319, 369], [737, 415, 321, 369], [49, 829, 269, 275], [405, 831, 271, 273], [770, 830, 268, 275], [50, 1148, 267, 282], [406, 1147, 270, 282], [768, 1149, 265, 280]]},
 woodlandDecor:{file:'woodland-decorations.png',w:1774,h:887,rects:[[20,23,400,414],[501,50,321,361],[904,10,398,403],[1349,106,410,287],[14,548,408,248],[512,480,292,379],[904,452,394,426],[1350,518,409,314]]},
 petalveilDecor:{file:'petalveil-decorations.png',w:1774,h:887,rects:[[17,4,417,437],[524,19,282,408],[895,3,428,417],[1371,2,372,437],[20,443,411,435],[460,458,409,398],[893,451,420,413],[1335,518,432,309]]},

 gemRabbitHab:{file:'gemstone-rabbit-habitats.png',w:1536,h:1024,rects:[[72,113,322,305],[492,73,457,352],[1000,31,528,401],[0,498,462,432],[462,462,675,492]]},
coveArt:{"file":"moonpearl-cove.png","w":1774,"h":887,"rects":[[15,3,840,881],[1013,0,613,887]]},
gemIcons:{"file":"moonpearl-gems.png","w":1536,"h":1024,"rects":[[47,24,463,469],[556,34,424,444],[1084,24,379,469],[60,515,406,481],[559,514,388,482],[1027,520,468,454]]},
gemRabbits:{"file":"gemstone-lops.png","w":1086,"h":1448,"rects":[[7,3,374,388],[370,2,361,388],[727,2,359,389],[11,425,362,235],[373,425,359,242],[735,443,351,225],[0,695,379,412],[360,695,385,411],[726,690,360,415],[2,1147,369,233],[368,1153,364,232],[728,1156,358,218]]},

mouseRat:{"file":"small-mouserat.webp","w":1199,"h":1312,"rects":[[9,0,379,350],[400,0,386,351],[814,2,356,348],[49,381,288,224],[440,380,282,226],[829,381,292,226],[2,619,398,366],[400,622,400,363],[800,660,399,322],[26,985,374,297],[456,985,324,327],[841,1032,341,247]]},
gerbilChinchilla:{"file":"small-gerbilchinchilla.webp","w":1355,"h":1161,"rects":[[84,0,353,299],[507,1,355,300],[934,2,359,303],[101,310,265,215],[533,314,265,213],[966,314,262,212],[38,533,392,346],[472,537,394,344],[908,538,412,347],[63,892,327,263],[500,890,333,267],[941,891,337,268]]},
gliderHamster:{"file":"small-gliderhamster.webp","w":1327,"h":1186,"rects":[[4,4,431,359],[443,4,434,360],[889,3,432,361],[24,376,409,216],[463,377,403,214],[919,371,382,223],[25,594,399,327],[450,596,413,325],[898,594,411,327],[30,925,335,260],[489,961,341,215],[973,921,271,265]]},
peruvian:{"file":"small-peruvian.webp","w":1774,"h":887,"rects":[[6,35,422,424],[444,39,433,418],[888,38,436,422],[1334,38,434,420],[23,537,404,311],[464,534,398,314],[909,540,405,308],[1356,542,402,306]]},
teddy:{"file":"small-teddy.webp","w":1774,"h":887,"rects":[[7,47,431,399],[451,49,430,398],[894,50,430,396],[1335,50,434,396],[27,552,380,287],[471,549,382,290],[915,550,381,288],[1358,551,384,288]]},
shortcoat:{"file":"small-shortcoat.webp","w":1774,"h":887,"rects":[[0,38,441,408],[444,44,439,398],[887,42,444,403],[1331,44,443,400],[17,540,393,304],[461,542,397,303],[899,541,405,304],[1348,546,408,301]]},
chinchillaHab:{"file":"small-chinchillahab.webp","w":1536,"h":1024,"rects":[[62,146,291,259],[468,92,395,328],[968,44,529,413],[5,516,515,434],[543,490,634,494]]},
ratHab:{"file":"small-rathab.webp","w":1536,"h":1024,"rects":[[53,106,317,299],[469,60,403,358],[968,29,537,405],[15,480,534,445],[579,455,661,513]]},
guineaHab:{"file":"small-guineahab.webp","w":1536,"h":1024,"rects":[[42,150,347,274],[440,104,457,338],[941,70,568,405],[11,511,500,434],[521,485,657,518]]},
mouseHab:{"file":"small-mousehab.webp","w":1536,"h":1024,"rects":[[64,132,321,295],[467,87,430,347],[972,39,539,404],[7,497,482,430],[496,451,632,488]]},
gerbilHab:{"file":"small-gerbilhab.webp","w":1536,"h":1024,"rects":[[71,157,302,276],[489,122,415,326],[992,82,504,381],[19,529,500,391],[546,496,605,460]]},
gliderHab:{"file":"small-gliderhab.webp","w":1536,"h":1024,"rects":[[115,78,226,336],[521,40,298,385],[984,4,432,437],[20,478,427,486],[503,459,615,533]]},
hamsterHab:{"file":"small-hamsterhab.webp","w":1536,"h":1024,"rects":[[68,120,342,267],[469,93,434,311],[951,65,553,352],[31,465,485,401],[520,426,681,486]]},

polarPanda:{"file":"polar-pandas.png","w":1774,"h":887,"rects":[[28,32,390,391],[472,33,390,390],[916,37,400,386],[1360,37,400,386],[35,566,378,254],[467,538,396,289],[959,484,305,364],[1358,516,386,304]]},
huskies:{"file":"huskies.png","w":1619,"h":971,"rects":[[38,1,277,382],[359,1,279,380],[679,1,277,382],[1002,2,278,380],[1324,3,281,381],[19,393,298,267],[341,394,298,265],[664,394,294,265],[982,397,302,263],[1307,398,296,262],[33,675,289,289],[349,675,286,288],[661,676,290,288],[983,675,290,290],[1297,673,292,291]]},
forestKoala:{"file":"forest-bears-koalas.png","w":1983,"h":793,"rects":[[6,11,359,404],[405,20,359,395],[790,1,364,414],[1195,1,365,414],[1597,3,367,413],[42,440,310,341],[398,515,351,259],[774,532,419,241],[1221,428,346,350],[1575,485,404,286]]},
polarHab:{"file":"polar-lagoons.png","w":1536,"h":1024,"rects":[[13,97,408,342],[440,53,493,405],[949,34,582,443],[6,519,480,441],[490,477,698,537]]},
pandaHab:{"file":"panda-bamboo-groves.webp","w":1536,"h":1024,"rects":[[0,11,498,483],[504,5,498,484],[1006,1,530,488],[0,504,516,497],[519,494,613,511]]},
forestHab:{"file":"forest-bear-woodlands.webp","w":1536,"h":1024,"rects":[[2,19,463,432],[478,0,516,470],[997,13,539,457],[0,490,486,506],[487,470,675,546]]},
huskyHab:{"file":"husky-alpine-gardens.png","w":1536,"h":1024,"rects":[[4,0,490,487],[513,10,498,477],[1030,7,503,484],[2,532,491,467],[510,527,520,477]]},
bearFoods:{"file":"bear-foods.png","w":1920,"h":819,"rects":[[142,53,762,708],[1031,54,771,702]]},
koalaHab:{"file":"koala-eucalyptus-groves-clean.webp","w":1536,"h":1024,"rects":[[13,6,477,452],[515,6,484,452],[1014,7,518,451],[4,492,538,489],[550,490,596,499]]},

safariAnimals:{"file":"safari-animals.png","w":1774,"h":887,"rects":[[54,0,356,488],[498,0,355,488],[887,80,439,393],[1331,81,439,392],[49,499,339,343],[501,518,316,323],[910,516,361,315],[1354,523,364,308]]},
hippoChimp:{"file":"hippos-and-chimps.png","w":1774,"h":887,"rects":[[22,42,468,397],[496,41,468,399],[975,12,367,459],[1375,12,380,459],[16,556,412,274],[455,567,484,257],[999,491,288,363],[1367,543,375,291]]},
elephantHab:{"file":"elephant-savannah-dry.webp","w":1536,"h":1024,"rects":[[2,4,473,423],[484,5,509,423],[1012,5,519,424],[3,474,533,496],[546,454,603,519]]},
zebraHab:{"file":"zebra-savannah-dry.webp","w":1536,"h":1024,"rects":[[4,6,498,439],[513,0,508,446],[1035,6,500,437],[12,494,534,479],[552,479,592,494]]},
giraffeHab:{"file":"giraffe-savannah-dry.webp","w":1536,"h":1024,"rects":[[4,64,504,417],[507,37,516,445],[1025,5,507,482],[3,535,506,459],[511,503,637,505]]},
rhinoHab:{"file":"rhino-grasslands-clean.webp","w":1536,"h":1024,"rects":[[7,63,479,382],[501,49,486,405],[1003,34,529,431],[0,503,500,439],[501,475,625,498]]},
hippoHab:{"file":"hippo-rivers.png","w":1536,"h":1024,"rects":[[7,108,459,322],[481,85,516,357],[1010,43,517,399],[9,536,531,415],[540,506,734,477]]},
chimpHab:{"file":"chimp-rainforests.webp","w":1536,"h":1024,"rects":[[14,9,476,443],[525,18,483,433],[1034,7,498,449],[7,504,496,477],[514,510,511,464]]},
tortoises:{"file":"tortoises.png","w":1086,"h":1448,"rects":[[5,55,341,301],[368,68,344,286],[730,66,345,288],[6,420,346,323],[369,453,342,288],[731,449,346,292],[36,861,286,205],[399,867,283,199],[763,868,285,200],[32,1186,293,212],[397,1195,290,203],[761,1196,287,203]]},
ladybugs:{"file":"ladybugs.png","w":1774,"h":887,"rects":[[20,76,404,334],[464,81,392,327],[907,84,399,328],[1347,82,401,329],[22,537,395,276],[465,537,397,269],[909,538,397,274],[1350,537,399,275]]},
wolves:{"file":"wolves.png","w":1448,"h":1086,"rects":[[10,5,349,372],[370,5,352,372],[733,5,353,372],[1098,7,349,369],[20,405,330,295],[380,406,330,295],[743,406,334,294],[1107,403,329,297],[5,744,352,318],[366,744,352,318],[728,745,353,317],[1090,745,355,317]]},
tortoiseHab:{"file":"tortoise-gardens.png","w":1536,"h":1024,"rects":[[9,132,414,288],[460,78,473,350],[962,36,566,397],[8,547,492,387],[524,473,607,491]]},
ladybugHab:{"file":"ladybug-gardens.png","w":1536,"h":1024,"rects":[[7,121,467,333],[501,46,473,439],[1008,15,523,458],[3,520,497,449],[516,479,573,508]]},
wolfHab:{"file":"wolf-woodlands.png","w":1536,"h":1024,"rects":[[16,24,470,432],[511,6,510,465],[1049,20,479,449],[3,508,493,460],[510,510,520,469]]},
newFoods:{"file":"woodland-foods.png","w":2172,"h":724,"rects":[[71,92,578,566],[788,65,565,589],[1458,51,668,608]]},
deerAnimals:{"file":"deer.png","w":1199,"h":1312,"rects":[[27,0,330,419],[427,1,326,417],[825,0,326,418],[56,437,297,500],[453,437,294,500],[850,437,295,499],[31,973,331,315],[433,975,326,313],[834,973,324,315]]},
fawngiAnimals:{"file":"fawngis.png","w":1263,"h":1246,"rects":[[66,0,316,475],[466,0,315,471],[866,0,318,475],[57,475,324,440],[458,478,326,438],[861,475,325,449],[56,929,336,306],[460,929,335,305],[866,924,337,313]]},
deerHab:{"file":"deer-meadows.webp","w":1536,"h":1024,"rects":[[2,34,469,397],[494,13,503,420],[1018,5,518,440],[1,481,527,482],[537,479,661,498]]},
fawngiHab:{"file":"fawngi-groves.png","w":1536,"h":1024,"rects":[[15,36,461,426],[525,44,472,418],[1035,34,481,433],[8,531,478,443],[517,521,500,459],[1122,612,319,277]]},
budgieHab:{"file":"budgie-aviaries.png","w":1536,"h":1024,"rects":[[8,9,495,453],[520,8,494,454],[1033,8,494,454],[8,514,495,460],[520,480,495,495]]},
cockatooHab:{"file":"cockatoo-aviaries.png","w":1536,"h":1024,"rects":[[9,7,494,478],[521,7,494,478],[1033,7,494,478],[9,518,494,506],[519,508,496,516]]},
cockatielHab:{"file":"cockatiel-aviaries.png","w":1536,"h":1024,"rects":[[20,43,472,397],[529,25,472,414],[1036,26,491,415],[46,527,515,436],[587,459,545,503]]},

flutterRed:{"file":"flutterfox-red.png","w":1086,"h":1448,"rects":[[6,0,350,356],[369,0,349,355],[732,0,349,356],[5,362,350,355],[368,362,352,355],[732,362,347,355],[7,739,339,327],[362,772,362,267],[733,739,347,320],[14,1131,344,279],[371,1106,336,324],[727,1139,349,266]]},
flutterSnow:{"file":"flutterfox-snow.png","w":1086,"h":1448,"rects":[[14,0,331,357],[377,1,325,356],[735,0,332,357],[8,363,347,356],[366,363,349,356],[738,363,331,356],[16,749,340,302],[368,779,352,263],[745,730,326,320],[13,1114,338,305],[379,1110,343,297],[744,1103,321,314]]},
flutterHab:{"file":"flutterfox-glades.png","w":1536,"h":1024,"rects":[[58,110,364,278],[477,83,468,320],[967,44,561,378],[9,478,531,459],[540,456,611,506]]},

 butterflies:{file:'butterflies-clean.png',w:1086,h:1448,rects:[[3,143,358,287],[364,141,358,289],[723,140,362,288],[1,479,358,308],[361,479,361,288],[723,477,361,283],[17,849,329,226],[369,852,348,222],[736,854,336,220],[16,1186,330,200],[372,1153,342,233],[741,1183,332,201]]},
 butterflyHab:{file:'butterfly-gardens.webp',w:1536,h:1024,rects:[[21,112,461,334],[513,78,499,370],[1050,54,470,394],[13,523,489,428],[518,476,493,476]]},
 uprightRabbits:{file:'upright-rabbits.png',w:1448,h:1086,rects:[[123,0,342,338],[555,0,336,338],[989,0,340,338],[145,342,291,296],[573,342,293,297],[1019,342,291,297],[133,640,305,226],[558,640,315,227],[1000,640,318,229],[143,873,289,213],[574,874,291,212],[1018,874,294,212]]},
 uprightHab:{file:'clover-hollow.png',w:1536,h:1024,rects:[[20,96,481,333],[520,74,487,356],[1023,83,499,347],[18,538,485,399],[518,513,488,425]]},
 bunseals:{file:'bunseals.png',w:1536,h:1024,rects:[[26,8,499,534],[526,8,481,534],[1009,5,499,537],[25,598,507,359],[533,603,470,354],[1020,613,498,341]]},
 lampArt:{file:'lamp-posts.png',w:1254,h:1254,rects:[[173, 10, 340, 589], [746, 32, 352, 566], [175, 638, 326, 557], [725, 633, 323, 572]]},
 pearlHab:{file:'pearl-lagoon.png',w:1536,h:1024,rects:[[32,95,450,313],[519,42,471,373],[1019,44,503,370],[6,498,488,408],[502,459,511,446]]}
};
function cutout(key,i){
 const {file,w,h,rects,clips}=NEW_ATLASES[key],[x,y,rw,rh]=rects[i];const clip=clips?.[i]?';clip-path:polygon('+clips[i].map(([px,py])=>px+'% '+py+'%').join(',')+')':'';
 return '<span class="atlas-cutout" style="aspect-ratio:'+rw+'/'+rh+';width:'+Math.min(100,rw/rh*100)+'%;height:'+Math.min(100,rh/rw*100)+'%;background-image:var(--sprite-'+key+', url(assets/'+file+'));background-size:'+(w/rw*100)+'% '+(h/rh*100)+'%;background-position:'+(w===rw?0:x/(w-rw)*100)+'% '+(h===rh?0:y/(h-rh)*100)+'%'+clip+'"></span>';
}
function sprite(n,cl=''){
 if(WILDLIFE_REFS[n]){const [key,i]=WILDLIFE_REFS[n];return '<div class="sprite new-animal'+(WILDLIFE_BABY_IDS.has(n)?' baby-art':'')+' '+cl+'" data-sprite-id="'+n+'">'+cutout(key,i)+'</div>'}
 if(REPTILE_REFS[n]){const [key,i]=REPTILE_REFS[n];return '<div class="sprite new-animal'+(REPTILE_BABY_IDS.has(n)?' baby-art':'')+' '+cl+'" data-sprite-id="'+n+'">'+cutout(key,i)+'</div>'}
 if(DOG_REFS[n]){const [key,i]=DOG_REFS[n];return '<div class="sprite new-animal'+(DOG_BABY_IDS.has(n)?' baby-art':'')+' '+cl+'" data-sprite-id="'+n+'">'+cutout(key,i)+'</div>'}
 if(ELEPHANT_REFS[n]!==undefined){const i=ELEPHANT_REFS[n];return '<div class="sprite new-animal'+(ELEPHANT_BABY_IDS.has(n)?' baby-art':'')+' '+cl+'" data-sprite-id="'+n+'">'+cutout('elephantFamily',i)+'</div>'}
 if(TIGER_REFS[n]!==undefined){const i=TIGER_REFS[n];return '<div class="sprite new-animal'+(TIGER_BABY_IDS.has(n)?' baby-art':'')+' '+cl+'" data-sprite-id="'+n+'">'+cutout('tigerFamily',i)+'</div>'}
 if(ZEBRA_REFS[n]!==undefined){const i=ZEBRA_REFS[n];return '<div class="sprite new-animal'+(ZEBRA_BABY_IDS.has(n)?' baby-art':'')+' '+cl+'" data-sprite-id="'+n+'">'+cutout('zebraFamily',i)+'</div>'}
 if(LEOPARD_REFS[n]!==undefined){const i=LEOPARD_REFS[n];return '<div class="sprite new-animal'+(LEOPARD_BABY_IDS.has(n)?' baby-art':'')+' '+cl+'" data-sprite-id="'+n+'">'+cutout('leopardFamily',i)+'</div>'}
 if(HORSE_REFS[n]){const [key,i]=HORSE_REFS[n];return '<div class="sprite new-animal'+(HORSE_BABY_IDS.has(n)?' baby-art':'')+' '+cl+'" data-sprite-id="'+n+'">'+cutout(key,i)+'</div>'}
 if(n>=467&&n<=527){const [key,i]=animalRef(n),baby=n>=512?i>=4:n>=503?i>=6:n>=491?i%6>=3:i>=4;return '<div class="sprite new-animal'+(baby?' baby-art':'')+' '+cl+'" data-sprite-id="'+n+'">'+cutout(key,i)+'</div>'}
 if(n>=455&&n<=466){const i=n-455;return '<div class="sprite new-animal'+(i%6>=3?' baby-art':'')+' '+cl+'" data-sprite-id="'+n+'">'+cutout('gemButterflies',i)+'</div>'}
 if(n>=443&&n<=454){const i=n-443;return '<div class="sprite new-animal'+(i%6>=3?' baby-art':'')+' '+cl+'" data-sprite-id="'+n+'">'+cutout('gemWolves',i)+'</div>'}
 if(n>=431&&n<=442){const i=n-431;return '<div class="sprite new-animal'+(i%6>=3?' baby-art':'')+' '+cl+'" data-sprite-id="'+n+'">'+cutout('gemAxolotls',i)+'</div>'}
 if(LION_REFS[n]!==undefined){const i=LION_REFS[n];return '<div class="sprite new-animal'+(i%3===2?' baby-art':'')+' '+cl+'" data-sprite-id="'+n+'">'+cutout('lionFamily',i)+'</div>'}
 if(n>=419&&n<=430){const i=n-419;return '<div class="sprite new-animal'+(i%6>=3?' baby-art':'')+' '+cl+'" data-sprite-id="'+n+'">'+cutout('gemFoxes',i)+'</div>'}
 if(n>=387&&n<=418){const [key,i]=animalRef(n);return '<div class="sprite new-animal'+(i>=4?' baby-art':'')+' '+cl+'" data-sprite-id="'+n+'">'+cutout(key,i)+'</div>'}
 if(n>=347&&n<=386){const [key,i]=animalRef(n),baby=key==='newResidents'?i%8>=4:i>=6;return '<div class="sprite new-animal'+(baby?' baby-art':'')+' '+cl+'" data-sprite-id="'+n+'">'+cutout(key,i)+'</div>'}
 if(n>=335&&n<=346){const i=n-335;return '<div class="sprite new-animal'+(i%6>=3?' baby-art':'')+' '+cl+'" data-sprite-id="'+n+'">'+cutout('gemRabbits',i)+'</div>'}
 if(n>=275&&n<=334){const [key,i]=animalRef(n),baby=n>=311?i>=4:i%6>=3;return '<div class="sprite new-animal'+(baby?' baby-art':'')+' '+cl+'" data-sprite-id="'+n+'">'+cutout(key,i)+'</div>'}
 if(n>=242&&n<=274){const [key,i]=animalRef(n),baby=key==='polarPanda'?i>=4:i>=5;return '<div class="sprite new-animal'+(baby?' baby-art':'')+' '+cl+'" data-sprite-id="'+n+'">'+cutout(key,i)+'</div>'}
 if(n>=226&&n<=241){const [key,i]=animalRef(n);return '<div class="sprite new-animal'+(i>=4?' baby-art':'')+' '+cl+'" data-sprite-id="'+n+'">'+cutout(key,i)+'</div>'}
 if(n>=194&&n<=225){const [key,i]=animalRef(n),baby=key==='tortoises'?i>=6:i>=4;return '<div class="sprite new-animal'+(baby?' baby-art':'')+' '+cl+'" data-sprite-id="'+n+'">'+cutout(key,i)+'</div>'}
 if(n>=176&&n<=193){const [key,i]=animalRef(n);return '<div class="sprite new-animal'+(i>=6?' baby-art':'')+' '+cl+'" data-sprite-id="'+n+'">'+cutout(key,i)+'</div>'}
 if(n>=152&&n<=175){const [key,index]=animalRef(n);return '<div class="sprite new-animal'+(n>=164?' baby-art':'')+' '+cl+'" data-sprite-id="'+n+'">'+cutout(key,index)+'</div>'}
 if(n>=140&&n<=151)return '<div class="sprite new-animal'+(n>=146?' baby-art':'')+' '+cl+'" data-sprite-id="'+n+'">'+cutout('butterflies',n-140)+'</div>';
 if(n>=122&&n<=139){const upright=n<=133,i=upright?n-122:n-134,[key,index]=animalRef(n);return '<div class="sprite new-animal'+((upright?i>=6:i>=3)?' baby-art':'')+' '+cl+'" data-sprite-id="'+n+'">'+cutout(key,index)+'</div>'}
 if(n>=79&&n<=81){const [x,y,w,h]=SPONGLE_CSS_RECTS[n-79];return '<div class="sprite spongle-art'+(n===81?' baby-art':'')+' '+cl+'" data-sprite-id="'+n+'" style="background-size:'+(2172/w*100)+'% '+(724/h*100)+'%;background-position:'+(x/(2172-w)*100)+'% 0%"></div>'}

 const [key,index]=animalRef(n),baby=babyAtlas(n),extra=key==='spongles'?' spongle-art'+(n===81?' baby-art':''):baby?' baby-art '+baby.key:key==='coastAnimals'?' coast-animal':key==='meadowAnimals'?' meadow-animal':key==='wildlife'?' wild-animal':key==='lions'?' lion-animal':key==='axobun'?' axobun-base':key==='axobunvariants'?' axobun-variants':key==='goldax'?' gold-axolotl':key==='whitepom'?' white-pom':key==='axmorph1'?' axmorph1':key==='axmorph2'?' axmorph2':'';
 const cols=key==='spongles'?3:baby?baby.cols:key==='lions'||key==='axobunvariants'?2:4,rows=key==='spongles'?1:baby?baby.rows:key==='wildlife'||key==='lions'||key==='meadowAnimals'?2:key==='axobunvariants'?1:3;
 return '<div class="sprite'+extra+' '+cl+'" data-sprite-id="'+n+'" style="background-position:'+(cols===1?0:(index%cols)*100/(cols-1))+'% '+(rows===1?0:Math.floor(index/cols)*100/(rows-1))+'%"></div>';
}
const magicBuilding=n=>'<div class="magic-building" style="background-position:'+(n%3)*50+'% '+Math.floor(n/3)*100+'%"></div>';
const building=(n)=>n===12?magicBuilding(0):n===13?magicBuilding(1):n<0?'<span class="ui-icon ui-path path-icon" aria-hidden="true"></span>':'<div class="building-sprite" style="background-position:'+(n%4)*100/3+'% '+Math.floor(n/4)*50+'%"></div>';
const UPGRADE_ORDER=['rabbit','dog','axolotl','bird'];
const upgradeIndex=(type,level)=>UPGRADE_ORDER.indexOf(type)*4+Math.max(0,Math.min(3,level-2));
function wildHabRef(type,level){let i=EXTRA_HABS.indexOf(type);return [['wildhabA','wildhabB','meadowHabA','meadowHabB','catHabA','catHabB','sealHab'][Math.floor(i/2)],(i%2)*5+Math.max(0,Math.min(4,level-1))]}
const SPONGLE_HAB_RECTS=[[12,65,485,360],[513,19,493,408],[1027,19,498,408],[6,476,500,456],[511,449,529,483]];
function spongleHabArt(level){let [x,y,w,h]=SPONGLE_HAB_RECTS[Math.max(0,Math.min(4,level-1))];return '<div class="habitat-sprite spongle-habitat" style="aspect-ratio:'+w+'/'+h+';background-size:'+(1536/w*100)+'% '+(1024/h*100)+'%;background-position:'+(x/(1536-w)*100)+'% '+(y/(1024-h)*100)+'%"></div>'}
function sealHabArt(level){const n=Math.max(0,Math.min(4,level-1));return '<div class="habitat-sprite sealHab" style="background-position:'+(n%3)*50+'% '+Math.floor(n/3)*100+'%"></div>'}
const AVIARY_ART={bird:'cockatielHab',budgie:'budgieHab',cockatoo:'cockatooHab'};
const SMALL_HABS={siamese:"housecatGarden",persian:"housecatGarden",scottishFold:"housecatGarden",devonRex:"housecatGarden",housecat:"housecatGarden",emperorPenguin:"penguinIce",gentooPenguin:"penguinIce",africanPenguin:"penguinCoast",littlePenguin:"penguinCoast",squirrel:"wolfHab",raccoon:"wolfHab",lemur:"chimpHab",flamingo:"flamingoLagoon",peafowl:"deerHab",sloth:"chimpHab",kangaroo:"zebraHab",galapagosTortoise:"tortoiseHab",aldabraTortoise:"tortoiseHab",fennec:"desertBurrows",cheetah:"zebraHab",seaTurtle:"seaTurtleReef",redPanda:"pandaHab",lynx:"wolfHab",meerkat:"desertBurrows",ballPython:"reptileTropical",cornSnake:"reptileTropical",boaConstrictor:"reptileTropical",hognose:"reptileDesert",kingSnake:"reptileDesert",leopardGecko:"reptileDesert",crestedGecko:"reptileTropical",gargoyleGecko:"reptileTropical",tokayGecko:"reptileTropical",dayGecko:"reptileTropical",beardedDragon:"reptileDesert",nileCrocodile:"crocWetland",saltwaterCrocodile:"crocWetland",saintBernard:"pomGarden",newfoundland:"pomGarden",corgi:"dachHab",cardiganCorgi:"dachHab",lapphund:"pomGarden",dalmatian:"pomGarden",pug:"dachHab",staffy:"pomGarden",collie:"pomGarden",chihuahua:"dachHab",poodle:"pomGarden",germanShepherd:"pomGarden",goldenRetriever:"pomGarden",labrador:"pomGarden",cavalier:"dachHab",unicorn:'unicornHab',pomacorn:'pomacornHab',dachshund:'dachHab',eagle:'eagleHab',narwhal:'narwhalHab',hedgehog:'hedgehogHab',squid:'squidHab',chicken:'chickenHab',pigeon:'pigeonHab',gemrabbit:"gemRabbitHab",gemfox:"gemFoxHab",gemaxolotl:"gemAxolotlHab",gemwolf:"gemWolfHab",gembutterfly:"gemButterflyHab","mouse":"mouseHab","rat":"ratHab","gerbil":"gerbilHab","chinchilla":"chinchillaHab","sugarglider":"gliderHab","hamster":"hamsterHab","guineapig":"guineaHab"};
const newHabKey=type=>SMALL_HABS[type]||AVIARY_ART[type]||(type==='dog'?'pomGarden':type==='uprightRabbit'?'uprightHab':type==='butterfly'?'butterflyHab':type==='flutterfox'?'flutterHab':type==='deer'?'deerHab':type==='fawngi'?'fawngiHab':type==='tortoise'?'tortoiseHab':type==='ladybug'?'ladybugHab':type==='wolf'?'wolfHab':type==='elephant'?'elephantHab':type==='zebra'?'zebraHab':type==='giraffe'?'giraffeHab':type==='rhino'?'rhinoHab':type==='hippo'?'hippoHab':type==='chimp'?'chimpHab':type==='polar'?'polarHab':type==='panda'?'pandaHab':type==='koala'?'koalaHab':type==='forestbear'?'forestHab':type==='husky'?'huskyHab':'pearlHab');
function newHabArt(type,level){const n=Math.max(0,Math.min(4,level-1));return '<div class="habitat-sprite new-habitat">'+cutout(newHabKey(type),n)+'</div>'}
const rabbitHabRef=level=>level<=3?['rabbitMeadowA',Math.max(0,level-1)]:['rabbitMeadowB',Math.min(1,level-4)];
function habitatArt(type,level){if(type==='rabbit')return '<div class="habitat-sprite new-habitat">'+cutout(...rabbitHabRef(level))+'</div>';if((AVIARY_ART[type]||['unicorn','pomacorn','dog','uprightRabbit','bunseal','butterfly','flutterfox','deer','fawngi','tortoise','ladybug','wolf','elephant','zebra','giraffe','rhino','hippo','chimp','polar','panda','koala','forestbear','husky','gemrabbit','gemfox','gemaxolotl','gemwolf','gembutterfly',...SMALL_PETS,...NEW_RESIDENTS,...NEW_LARGE_RESIDENTS].includes(type)))return newHabArt(type,level);if(type==='seal')return sealHabArt(level);if(type==='spongleboop')return spongleHabArt(level);if(EXTRA_HABS.includes(type)){let [key,n]=wildHabRef(type,level);return '<div class="habitat-sprite '+key+'" style="background-position:'+(n%5)*25+'% '+Math.floor(n/5)*100+'%"></div>'}if(type==='axobun')return magicBuilding(level);if(level<=1)return building(SPECIES[type].art);let n=upgradeIndex(type,level);return '<div class="habitat-sprite" style="background-position:'+(n%4)*100/3+'% '+Math.floor(n/4)*100/3+'%"></div>'}
const UPGRADE_DESCS={siamese:["Cosy cottage catio","Sunny cat garden","Roomy climbing garden","Expanded cottage garden","Grand Siamese cat sanctuary"],persian:["Cosy cottage catio","Sunny cat garden","Roomy climbing garden","Expanded cottage garden","Grand Persian cat sanctuary"],scottishFold:["Cosy cottage catio","Sunny cat garden","Roomy climbing garden","Expanded cottage garden","Grand Scottish Fold sanctuary"],devonRex:["Cosy cottage catio","Sunny cat garden","Roomy climbing garden","Expanded cottage garden","Grand Devon Rex sanctuary"],housecat:["Cosy cottage catio","Sunny cat garden","Roomy climbing garden","Expanded cottage garden","Grand house cat sanctuary"],emperorPenguin:["Little emperor penguin habitat","Roomier retreat","Spacious natural haven","Expanded sanctuary","Grand emperor penguin sanctuary"],gentooPenguin:["Little gentoo penguin habitat","Roomier retreat","Spacious natural haven","Expanded sanctuary","Grand gentoo penguin sanctuary"],africanPenguin:["Little african penguin habitat","Roomier retreat","Spacious natural haven","Expanded sanctuary","Grand african penguin sanctuary"],littlePenguin:["Little little blue penguin habitat","Roomier retreat","Spacious natural haven","Expanded sanctuary","Grand little blue penguin sanctuary"],squirrel:["Little squirrel habitat","Roomier retreat","Spacious natural haven","Expanded sanctuary","Grand squirrel sanctuary"],raccoon:["Little raccoon habitat","Roomier retreat","Spacious natural haven","Expanded sanctuary","Grand raccoon sanctuary"],lemur:["Little ring-tailed lemur habitat","Roomier retreat","Spacious natural haven","Expanded sanctuary","Grand ring-tailed lemur sanctuary"],flamingo:["Little greater flamingo habitat","Roomier retreat","Spacious natural haven","Expanded sanctuary","Grand greater flamingo sanctuary"],peafowl:["Little indian peafowl (peacock) habitat","Roomier retreat","Spacious natural haven","Expanded sanctuary","Grand indian peafowl (peacock) sanctuary"],sloth:["Little three-toed sloth habitat","Roomier retreat","Spacious natural haven","Expanded sanctuary","Grand three-toed sloth sanctuary"],kangaroo:["Little red kangaroo habitat","Roomier retreat","Spacious natural haven","Expanded sanctuary","Grand red kangaroo sanctuary"],galapagosTortoise:["Little galápagos giant tortoise habitat","Roomier retreat","Spacious natural haven","Expanded sanctuary","Grand galápagos giant tortoise sanctuary"],aldabraTortoise:["Little aldabra giant tortoise habitat","Roomier retreat","Spacious natural haven","Expanded sanctuary","Grand aldabra giant tortoise sanctuary"],fennec:["Little fennec fox habitat","Roomier retreat","Spacious natural haven","Expanded sanctuary","Grand fennec fox sanctuary"],cheetah:["Little cheetah habitat","Roomier retreat","Spacious natural haven","Expanded sanctuary","Grand cheetah sanctuary"],seaTurtle:["Little green sea turtle habitat","Roomier retreat","Spacious natural haven","Expanded sanctuary","Grand green sea turtle sanctuary"],redPanda:["Little red panda habitat","Roomier retreat","Spacious natural haven","Expanded sanctuary","Grand red panda sanctuary"],lynx:["Little eurasian lynx habitat","Roomier retreat","Spacious natural haven","Expanded sanctuary","Grand eurasian lynx sanctuary"],meerkat:["Little meerkat habitat","Roomier retreat","Spacious natural haven","Expanded sanctuary","Grand meerkat sanctuary"],ballPython:["Little ball python habitat","Roomier basking and hiding space","Spacious natural retreat","Expanded sanctuary","Grand ball python sanctuary"],cornSnake:["Little corn snake habitat","Roomier basking and hiding space","Spacious natural retreat","Expanded sanctuary","Grand corn snake sanctuary"],boaConstrictor:["Little boa constrictor habitat","Roomier basking and hiding space","Spacious natural retreat","Expanded sanctuary","Grand boa constrictor sanctuary"],hognose:["Little western hognose snake habitat","Roomier basking and hiding space","Spacious natural retreat","Expanded sanctuary","Grand western hognose snake sanctuary"],kingSnake:["Little california kingsnake habitat","Roomier basking and hiding space","Spacious natural retreat","Expanded sanctuary","Grand california kingsnake sanctuary"],leopardGecko:["Little leopard gecko habitat","Roomier basking and hiding space","Spacious natural retreat","Expanded sanctuary","Grand leopard gecko sanctuary"],crestedGecko:["Little crested gecko habitat","Roomier basking and hiding space","Spacious natural retreat","Expanded sanctuary","Grand crested gecko sanctuary"],gargoyleGecko:["Little gargoyle gecko habitat","Roomier basking and hiding space","Spacious natural retreat","Expanded sanctuary","Grand gargoyle gecko sanctuary"],tokayGecko:["Little tokay gecko habitat","Roomier basking and hiding space","Spacious natural retreat","Expanded sanctuary","Grand tokay gecko sanctuary"],dayGecko:["Little madagascar giant day gecko habitat","Roomier basking and hiding space","Spacious natural retreat","Expanded sanctuary","Grand madagascar giant day gecko sanctuary"],beardedDragon:["Little bearded dragon habitat","Roomier basking and hiding space","Spacious natural retreat","Expanded sanctuary","Grand bearded dragon sanctuary"],nileCrocodile:["Little nile crocodile habitat","Roomier basking and hiding space","Spacious natural retreat","Expanded sanctuary","Grand nile crocodile sanctuary"],saltwaterCrocodile:["Little saltwater crocodile habitat","Roomier basking and hiding space","Spacious natural retreat","Expanded sanctuary","Grand saltwater crocodile sanctuary"],saintBernard:["Little Saint Bernard garden","Roomier cottage lawn","Spacious play garden","Country lodge and open lawn","Grand Saint Bernard sanctuary"],newfoundland:["Little Newfoundland garden","Roomier cottage lawn","Spacious play garden","Country lodge and open lawn","Grand Newfoundland sanctuary"],corgi:["Little Pembroke Welsh Corgi garden","Roomier cottage lawn","Spacious play garden","Country lodge and open lawn","Grand Pembroke Welsh Corgi sanctuary"],cardiganCorgi:["Little Cardigan Welsh Corgi garden","Roomier cottage lawn","Spacious play garden","Country lodge and open lawn","Grand Cardigan Welsh Corgi sanctuary"],lapphund:["Little Lapphund garden","Roomier woodland lawn","Spacious woodland play garden","Country lodge and open lawn","Grand Finnish Lapphund sanctuary"],dalmatian:["Little dalmatian garden","Roomier cottage lawn","Spacious play garden","Country lodge and open lawn","Grand dalmatian sanctuary"],pug:["Little pug garden","Roomier cottage lawn","Spacious play garden","Country lodge and open lawn","Grand pug sanctuary"],staffy:["Little staffordshire bull terrier garden","Roomier cottage lawn","Spacious play garden","Country lodge and open lawn","Grand staffordshire bull terrier sanctuary"],collie:["Little border collie garden","Roomier cottage lawn","Spacious play garden","Country lodge and open lawn","Grand border collie sanctuary"],chihuahua:["Little chihuahua garden","Roomier cottage lawn","Spacious play garden","Country lodge and open lawn","Grand chihuahua sanctuary"],poodle:["Little standard poodle garden","Roomier cottage lawn","Spacious play garden","Country lodge and open lawn","Grand standard poodle sanctuary"],germanShepherd:["Little german shepherd garden","Roomier cottage lawn","Spacious play garden","Country lodge and open lawn","Grand german shepherd sanctuary"],goldenRetriever:["Little golden retriever garden","Roomier cottage lawn","Spacious play garden","Country lodge and open lawn","Grand golden retriever sanctuary"],labrador:["Little labrador retriever garden","Roomier cottage lawn","Spacious play garden","Country lodge and open lawn","Grand labrador retriever sanctuary"],cavalier:["Little cavalier king charles spaniel garden","Roomier cottage lawn","Spacious play garden","Country lodge and open lawn","Grand cavalier king charles spaniel sanctuary"],unicorn:['Little pearl meadow','Crystal blossom meadow','Pearl stable meadow','Starlight paddock','Grand Pearlblossom sanctuary'],pomacorn:['Little Petalhorn garden','Roomier magical cottage lawn','Crystal cottage garden','Twin Petalhorn cottages','Grand Petalhorn garden'],dachshund:['Little dachshund cottage','Roomier cottage lawn','Twin cottage garden','Rose-roof lodge and lawn','Grand dachshund cottage garden'],eagle:['Alpine roost and flight clearing','Larger woodland aviary','Mountain nest and broad flight space','Alpine flight lodge','Grand mountain eagle sanctuary'],narwhal:['Arctic underwater lagoon','Wider ocean reserve','Deep marine viewing lagoon','Spacious Arctic bay','Grand Arctic narwhal ocean reserve'],gembutterfly:['Little moonpetal flower garden','Enchanted blossom arch','Crystal nectar conservatory','Starlit glasshouse clearing','Grand Moonpetal butterfly garden'],gemwolf:['Little moonlit den','Blooming pine clearing','Starlit crystal den','Enchanted woodland retreat','Grand Moonshadow wolf grove'],gemaxolotl:['Little crystal aquarium','Blooming freshwater tank','Crystal cave pool','Moonpearl underwater garden','Grand moonlit crystal aquarium'],gemfox:['Little crystal fox den','Blooming twin den clearing','Starlit root den and spacious lawn','Enchanted fox cottage and moon garden','Grand starlit fox glade'],hedgehog:['Little log hide','Larger woodland hide','Roomy leaf-litter clearing','Spacious woodland garden','Grand hedgehog sanctuary'],squid:['Small saltwater aquarium','Larger saltwater aquarium','Spacious marine tank','Deep marine aquarium','Grand ocean aquarium'],chicken:['Coop and outdoor run','Roomier bantam run','Large coop and garden','Spacious poultry garden','Grand bantam sanctuary'],pigeon:['Dovecote and perches','Larger aviary','Roomy dovecote garden','Spacious flight aviary','Grand pigeon sanctuary'],gemrabbit:['Crystal burrow and glowing mushrooms','Twin burrows and gemstone arch','Crystal pond and grassy clearing','Tiered burrows and magical pond','Grand crystal rabbit garden with waterfall'],mouse:["Little burrow and nesting hide","Extra tunnels and climbing branches","Timber hideouts and nesting shelves","Covered climbing playground","Spacious mouse burrow village"],rat:["Cosy shelter and ramp","Extra rope hammock and steps","Connected platforms and tunnels","Multi-level climbing lodge","Grand rat playground with hammock bridges"],gerbil:["Sand and nesting tunnel","Deep burrowing area and hide","Extra tunnels and driftwood","Connected sandy burrow garden","Deluxe burrow and play sanctuary"],chinchilla:["Rock perch and dust bath","Extra ledges and timber hide","Covered ramps and large dust bath","Multi-level rocky retreat","Grand sheltered climbing garden"],sugarglider:["Climbing branch and nest pouch","Extra branches and sleeping pouch","Tree platforms and rope bridge","Spacious canopy with connected ropeways","Grand leafy gliding sanctuary"],hamster:["Cosy hide and running wheel","Deep beds and sand bath","Multi-chamber hide and tunnels","Spacious cottage garden","Deluxe hamster burrow playground"],guineapig:["Meadow, hut and hay rack","Extra shelter and grassy space","Twin huts, tunnels and shade","Cottage village with covered hay station","Spacious guinea pig meadow retreat"],polar:['Snowy den and icy swimming pool','Larger snow banks and cool pool','Deluxe ice lagoon and cave','Arctic island and ice arch','Snowy paradise lagoon and waterfall'],panda:['Bamboo grove and climbing log','Shady bamboo shelter and feeder','Climbing platforms and sunny lawn','Twin shelters and bamboo stream','Spacious bamboo sanctuary and waterfall'],koala:['Eucalyptus tree and low perch','Twin trees and timber platform','Connected branch perches and shelter','Tranquil eucalyptus grove and footbridge','Tree sanctuary with waterfall creek'],forestbear:['Grassy clearing and rocky cave','Larger woodland and log shelter','Rocky den and shallow pool','Twin forest dens and flowing stream','Spacious deep forest with waterfall'],husky:['Cosy kennel and play toy','Larger kennel and shaded deck','Twin kennels and agility logs','Alpine play yard and stream','Snowy alpine lodge and pond'],giraffe:['Sandy clearing with shady acacia and elevated feeder','Tall giraffe shelter and feeding station','Large shelter and watering hole','Twin lofty shelters and leafy oasis','Spacious savannah lodge and waterfall pond'],rhino:['Grassy meadow and mud wallow','Shady timber shelter and mud bath','Rocky meadow with water hole','Twin shelters with a muddy watering spot','Expansive savannah lodge and stone pool'],hippo:['Shallow freshwater pool and sandy banks','Wider pool with reeds and shelter','Rocky lagoon with broad resting banks','Spacious river lagoon with cascading stream','Paradise lagoon with waterfall and shady banks'],chimp:['Climbing tree and play log','Wooden climbing frame and swing','Rainforest jungle gym with ropes','Multi-platform rope bridges and shade huts','Interconnected climbing grove and waterfall'],tortoise:['Basking rock and a shady hide','Roomy timber shelter and extra plants','Multiple hides and shallow watering dish','Sunny garden with a stone arch shelter','Spacious planted oasis and large shelter'],ladybug:['Leafy host plants and log hide','Lush leaves and sheltered flowers','Flowering garden with a wooden arch','Leafy trellis and insect hotel','Spacious clover garden with insect hotel'],wolf:['Pine trees and a rocky den','More room and a timber shelter','Rocky den and watering pond','Twin dens and a forest stream','Spacious forest clearing with waterfall and cave'],deer:['Shady tree and hay feeder','Cosy timber shelter','Large barn and drinking pond','Twin shelters and woodland waterfall','Spacious forest meadow with pond and lodge'],fawngi:['Glowing willow and mossy hollow','Mooncap shelter and shimmering pool','Twin mushroom cottages','Crystal stream and lantern bridge','Enchanted mushroom lodge and waterfall'],flutterfox:['Mossy den and gentle stream','Lantern-lit den and stepping stones','Twin dens and glowing mushrooms','Magical woodland with a stone bridge','Enchanted grove with waterfall and shady trees'],butterfly:['Nectar flowers and leafy host plants','Flowering arch and fine mesh canopy','Airy glasshouse and lush nectar beds','Spacious conservatory with a water dish','A grand domed butterfly paradise'],uprightRabbit:['Willow-fenced meadow and hollow log','Sage hutch, hay rack and willow tunnel','Twin hutches and clover garden','Woodland cottage and cosy burrows','A charming rabbit village with shaded runs'],bunseal:['Turquoise lagoon and sandy beach','Driftwood shelter and shell stepping stones','Pearl arch and waterfall grotto','Shell-roof pavilion and resting sandbank','Enchanted pearl lagoon and cascading waterfalls'],rabbit:['Grassy burrow','Two tunnels and a cosy hutch','Clover garden and more burrows','Cottage with ramp and digging area','A miniature rabbit village'],dog:['Grass and kennel','Pink-roof kennel and toys','Cottage kennel and play equipment','Agility garden and pavilion','A luxurious puppy village'],axolotl:['Rocky freshwater pool','Extra underwater caves','Waterfall and aquatic plants','Twin stone cascades and fern garden','A turquoise lagoon with lush plants'],bird:['Roomy aviary with perches','Extra perches and nesting spots','Glass pavilion and swings','Tall arched pavilion and hanging toys','Grand garden aviary with enrichment'],tiger:['Grassy forest and shady cave','Bamboo and a rocky hide','Dipping pool and waterfall','Jungle shelter and enrichment','Luxury jungle retreat'],
leopard:['Fallen tree and stone hide','Branch climbing frame','Layered climbing platforms','Elevated woodland shelter','A magnificent climbing grove'],
lion:['Grassland and sunbathing rock','Acacia shade and rocky shelter','Rock den and watering hole','Stone ledge and sun shelter','A luxurious savannah oasis'],
fox:['Hollow log and woodland den','Rocky burrow and ferns','Woodland hide with tunnels','Timber den and enrichment','A luxurious woodland fox lodge'],
budgie:['Open leafy aviary and branches','More perches and greenery','Cosy shelter and hanging swing','Garden pergola and enrichment swings','Grand aviary with nesting and drinking spots'],
elephant:['Sandy savannah with shade and drinking spot','Dust wallow and extra leafy shade','Rocky turquoise watering pool','Large sun shelter and enrichment logs','Teak pavilion with waterfall and shady trees'],
horse:['Paddock with rustic shelter and hay','Covered feeding rack and trough','Timber stable with grooming area','Spacious stable and jumping rails','Fairytale stable, shade tree and drinking pool'],
zebra:['Open dry savannah and acacia','Extra trees and dust bath','Shallow shaded watering hole','Rustic lodge and tall grasses','Grand savannah lodge with a rocky pool'],
bengal:['Shady climbing garden and cosy den','Extra scratching posts and branches','Rope hammock, tunnel and tiered perches','Elevated cat treehouse and hanging toys','Grand climbing pavilion, hammocks and ramps'],
cockatoo:['Spacious aviary and natural branches','Extra perches and wooden chew toys','Hanging swing and sheltered perch','Leafy pergola, ladder and swings','Tropical aviary pavilion and enrichment'],
ragdoll:['Sunny lawn and plush bed','Cosy cottage and scratching post','Pink-roof cottage and ramp','Veranda with beds and cat tower','Fairytale cottage and glass sunroom'],
mainecoon:['Woodland hide and hollow log','Sturdy elevated climbing platforms','Timber lodge and tall scratching posts','Treehouse with rope bridge and perches','Grand woodland lodge and climbing playground'],
seal:['Saltwater lagoon and sandy resting beach','Rock arch and sunbathing ledges','Sheltered beach and waterfall','Driftwood retreat and enrichment toys','Grand marine lodge and cascading waterfall'],
axobun:['Meadow and shallow turquoise pool','Stepping stones and a snug burrow','Little waterfall and shelter','Crystal lagoon and a fairy cottage','Enchanted paradise with cascades'],
spongleboop:['Soft moss and a cosy hollow','Honey sponge mushrooms and mossy log','A little dew pool and soft moss rocks','Mushroom-roof shelter and glowing lantern','Enchanted sponge grove and dew waterfall']};
function babySprite(type,color){
 const c=availableColors(type).includes(color)?color:(type==='axolotl'?AX_LEGACY_BASE[color]??0:0);
 if(WILDLIFE_TYPES.includes(type)||REDESIGNED_TYPES.includes(type)||(type==='uprightRabbit'&&WILDLIFE_BABIES[SPECIES[type].sprites[c]]!==undefined))return WILDLIFE_BABIES[SPECIES[type].sprites[c]];
 if(REPTILE_TYPES.includes(type))return REPTILE_BABIES[SPECIES[type].sprites[c]];
 if(DOG_BREEDS.includes(type))return DOG_BABIES[SPECIES[type].sprites[c]];
 if(type==='horse')return horseVariant(c).baby;
 if(['dachshund','unicorn','pomacorn'].includes(type))return SPECIES[type].sprites[c]+4;
 if(type==='eagle')return SPECIES[type].sprites[c]+3;
 if(type==='narwhal')return SPECIES[type].sprites[c]+6;
 if(NEW_RESIDENTS.includes(type))return SPECIES[type].sprites[c]+(type==='pigeon'?6:4);
 if(SMALL_PETS.includes(type))return SPECIES[type].sprites[c]+(type==='guineapig'?4:3);
 if(['polar','panda'].includes(type))return SPECIES[type].sprites[c]+4;
 if(['koala','forestbear','husky'].includes(type))return SPECIES[type].sprites[c]+5;
 if(['giraffe','rhino','hippo','chimp'].includes(type))return SPECIES[type].sprites[c]+4;
 if(type==='tortoise')return 200+c;
 if(type==='ladybug')return 210+c;
 if(type==='wolf')return 218+c;
 if(type==='deer'||type==='fawngi')return SPECIES[type].sprites[c]+6;
 if(type==='flutterfox')return 164+c;
 if(type==='butterfly')return 146+c;
 if(type==='uprightRabbit')return 128+c;
 if(type==='bunseal')return 137+c;
 if(type==='rabbit')return 53+c;
 if(type==='dog')return 56+c;
 if(type==='axolotl')return 59+Math.max(0,AX_AVAILABLE.indexOf(c));
 if(type==='bird')return 65+c;
 if(type==='axobun')return 68+c;
 if(type==='spongleboop')return 81;
 if(CAT_AND_SHORE.includes(type))return SPECIES[type].sprites[c]+12;
 const meadow=MEADOW.indexOf(type);if(meadow>=0)return 90+meadow+(c===1?4:0);
 const w=WILD.indexOf(type);return w>=0?71+w+(c===1?4:0):SPECIES[type].sprites[c];
}
function wolfPose(p){return Array.from(String(p.id||'')).reduce((sum,ch)=>sum+ch.charCodeAt(0),0)%2}
function dachPuppySprite(p,pose=wolfPose(p)){return babySprite('dachshund',p.color)+4*pose}
function petSprite(p){if(p.type==='peafowl')return (isBaby(p)?703:699)+(p.sex==='F'?1:0);if(p.type==='dachshund'&&isBaby(p))return dachPuppySprite(p);if(p.type==='narwhal'&&!isBaby(p))return (SPECIES.narwhal.sprites[p.color]??503)+(p.sex==='F'?3:0);if(SanctuaryCove.validForm(p))return SanctuaryCove.spriteId(p.gemForm,isBaby(p),p.type);const sprites=SPECIES[p.type].sprites;if(isBaby(p))return babySprite(p.type,p.color)+(p.type==='wolf'?4*wolfPose(p):p.type==='husky'?5*wolfPose(p):0);if(['deer','fawngi'].includes(p.type))return (sprites[p.color]??sprites[0])+(p.sex==='F'?3:0);if(p.type==='spongleboop')return p.sex==='F'?80:79;if(p.type==='lion'&&p.sex==='F')return 49+(p.color===1?1:0);return sprites[p.color]??sprites[0]}
function feedIcon(type){if(PENGUIN_TYPES.includes(type))return 'fish';if(type==='flamingo')return 'worm';if(type==='peafowl'||type==='squirrel')return 'seed';if(GIANT_TORTOISE_TYPES.includes(type)||['sloth','lemur','kangaroo'].includes(type))return 'lettuce';if(type==='seaTurtle'||type==='redPanda')return 'lettuce';if(type==='meerkat')return 'worm';if(WILDLIFE_TYPES.includes(type))return 'bone';if(CROCODILE_TYPES.includes(type))return 'fish';if(SNAKE_TYPES.includes(type))return 'bone';if(type==='beardedDragon')return 'lettuce';if(REPTILE_TYPES.includes(type))return 'worm';if(type==='squid'||type==='narwhal')return 'fish';if(type==='unicorn')return 'lettuce';if(DOG_BREEDS.includes(type)||type==='eagle'||type==='dachshund'||type==='pomacorn')return 'bone';if(type==='hedgehog')return 'worm';if(SMALL_PETS.includes(type))return ['guineapig','chinchilla'].includes(type)?'lettuce':type==='sugarglider'?'tulip':'seed';if(['butterfly','flutterfox','ladybug'].includes(type))return 'tulip';return ['seal','bunseal','polar'].includes(type)?'fish':isBird(type)?'seed':type==='rabbit'||type==='uprightRabbit'||type==='axobun'||type==='spongleboop'||['elephant','horse','zebra','deer','fawngi','tortoise','giraffe','rhino','hippo','chimp','panda','koala'].includes(type)?'lettuce':['dog','wolf','husky','forestbear'].includes(type)||WILD.includes(type)||CATS.includes(type)?'bone':'worm'}
function objName(o){return o.kind==='habitat'?SPECIES[o.type].habitat:o.kind==='decor'?DECOR[o.type].name:STRUCT[o.type].name}
function artFor(o){return o.kind==='habitat'?SPECIES[o.type].art:o.kind==='decor'?DECOR[o.type].art:STRUCT[o.type].art}
function animalsIn(id){return state.pets.filter(p=>p.home===id)}
function habitatFor(type){return state.objects.filter(o=>o.kind==='habitat'&&o.type===type&&!o.construction&&!o.stored)}
function capacity(o){return tier(plotLevel(o)).capacity}
function usedSpace(o){return animalsIn(o.id).length+state.births.filter(b=>b.home===o.id).length}
function canAdopt(o){return !o.stored&&!o.construction&&usedSpace(o)<capacity(o)&&animalsIn(o.id).filter(p=>!isBaby(p)).length<capacity(o)-1}
function isBaby(p){return SanctuaryCare.isBaby(p)}
function addPet(type,sex,color,home,name,parents=null){let p={id:uid(),type,sex,color,home,name:name.trim().slice(0,24)||['Mochi','Poppy','Peach','Pip','Clover','Bean'][Math.floor(Math.random()*6)],bond:0,parents,baby:!!parents,adultAt:0,health:null};state.pets.push(p);let key=type+':'+color;if(!state.discovered.includes(key))state.discovered.push(key);return p}
let sellConfirmId='',growConfirmId='',currentPanel='',selectedPet='',selectedHabitat='',adoptType='rabbit',adoptSex='F',adoptColor=0,adoptName='',adoptFocused=false,adoptOrigin='',adoptHomeId='',breedF='',breedM='',breedFocus='',hybridRabbit='',hybridAx='',hybridHome='',hybridType='axobun',lastClickPet=null,placement=null;
let albumTab='varieties',albumSpecies='all';
function albumPetCard(r){
 const resident=state.pets.find(p=>p.id===r.id);
 const appearances=r.appearances.filter(a=>albumSpecies==='all'||a.type===albumSpecies);
 if(!appearances.length)return '';
 const name=r.name||'Little one (earlier discovery)';
 return '<article class="album-memory"><div class="album-memory-head"><div><strong>'+esc(name)+'</strong><small>'+(r.firstSeen?'First collected '+new Date(r.firstSeen).toLocaleDateString():'From your earlier sanctuary')+'</small></div><span class="tag '+(resident?'pink':'')+'">'+(resident?'In sanctuary':'Keepsake')+'</span></div><div class="album-memories">'+appearances.map(a=>'<div class="album-polaroid"><div class="item-art">'+sprite(petSprite({...a,id:r.id,adultAt:0}))+'</div><small>'+esc(petSpeciesName(a))+'</small><span>'+esc(petColourName(a))+' · '+(a.baby?'Baby':'Adult')+'</span></div>').join('')+'</div></article>';
}
function gemDiscoveries(type){
 const found=(state.album||[]).flatMap(r=>r.appearances).filter(a=>a.type===type&&SanctuaryCove.validForm(a));
 return SanctuaryCove.GEMS.map(g=>({gem:g,adult:found.some(a=>a.gemForm===g.id&&!a.baby),baby:found.some(a=>a.gemForm===g.id&&a.baby)}));
}
function gemDiscoveryPage(type='rabbit'){
 const forms=gemDiscoveries(type),label=type==='fox'?'Fox':type==='axolotl'?'Axolotl':type==='wolf'?'Wolf':type==='butterfly'?'Butterfly':'Lop rabbit';
 return '<section class="album-page"><div class="row-between"><h3>'+label+' gemstone transformations</h3><span class="tag">'+forms.filter(x=>x.adult||x.baby).length+'/6</span></div><div class="morph-grid">'+forms.map(({gem:g,adult,baby})=>'<div class="morph-card album-polaroid '+(adult||baby?'':'unknown')+'"><div class="item-art">'+sprite(SanctuaryCove.spriteId(g.id,!adult&&baby,type))+'</div><small>'+SanctuaryCove.formName(g.id,type)+'</small><span class="morph-unlock">'+(adult||baby?(adult?'Adult ':'')+(baby?(type==='butterfly'?'Caterpillar':'Baby'):''):'Not discovered')+'</span>'+(adult&&baby?'<div class="album-baby-preview">'+sprite(SanctuaryCove.spriteId(g.id,true,type))+'</div>':'')+'</div>').join('')+'</div></section>';
}
function renderAlbum(){
 syncAlbum(state);
 const total=COLLECTION_TOTAL,discovered=Object.keys(SPECIES).reduce((n,k)=>n+availableColors(k).filter(i=>state.discovered.includes(k+':'+i)).length,0);
 const selector='<label class="select-row">Species<select id="albumSpecies" class="form-text"><option value="all">All animals</option>'+Object.entries(SPECIES).filter(([k])=>availableColors(k).length).map(([k,sp])=>'<option value="'+k+'" '+(albumSpecies===k?'selected':'')+'>'+esc(sp.name)+'</option>').join('')+'</select></label>';
 const tabs='<div class="album-tabs">'+[['varieties','Varieties'],['pets','My memories'],['magic','Magical finds']].map(([id,label])=>'<button class="soft-btn '+(albumTab===id?'selected':'')+'" data-act="albumTab" data-tab="'+id+'" aria-pressed="'+(albumTab===id)+'">'+label+'</button>').join('')+'</div>';
 let body='';
 if(albumTab==='pets'){
  const entries=(state.album||[]).filter(r=>r.appearances.some(a=>albumSpecies==='all'||a.type===albumSpecies)).slice().reverse();
  body=entries.length?entries.map(albumPetCard).join(''):'<div class="empty">Your first pet will become your first memory. Every baby and every adult you collect stays in this album, even after rehoming.</div>';
 }else{
  const filtered=Object.entries(SPECIES).filter(([k,sp])=>availableColors(k).length&&(albumSpecies==='all'||k===albumSpecies)&&(albumTab!=='magic'||sp.magical));
  body=filtered.map(([k,sp])=>{
   const ids=availableColors(k),found=ids.filter(i=>state.discovered.includes(k+':'+i)).length;
   return '<section class="album-page"><div class="row-between"><h3>'+esc(sp.name)+'</h3><span class="tag">'+found+'/'+ids.length+'</span></div><div class="morph-grid">'+ids.map(i=>{
    const unlocked=state.discovered.includes(k+':'+i),baby=albumStage(state,k,i,true),adult=albumStage(state,k,i,false);
    return '<div class="morph-card album-polaroid '+(unlocked?'':'unknown')+'"><div class="item-art">'+sprite(sp.sprites[i])+'</div><small>'+esc(sp.colors[i])+'</small><span class="morph-unlock">'+(unlocked?'Collected':'Not collected')+'</span>'+(unlocked?'<div class="album-stage">'+(adult?'Adult ':'')+(baby?'Baby':'')+(!adult&&!baby?'Earlier discovery':'')+'</div>':'')+(baby?'<div class="album-baby-preview">'+sprite(petSprite({id:'album-'+k+i,type:k,color:i,sex:'F',baby:true,adultAt:0}))+'</div>':'')+'</div>';
   }).join('')+'</div></section>';
  }).join('')||'<div class="empty">No magical species match this filter.</div>';
  if(albumTab==='magic'){
   const transformed=(state.album||[]).filter(r=>r.appearances.some(a=>(SPECIES[a.type].magical||a.gemForm))&&r.appearances.some(a=>!SPECIES[a.type].magical&&!a.gemForm));
   if(SanctuaryCove.compatible(albumSpecies))body='';
   body=(albumSpecies==='all'||albumSpecies==='rabbit'?gemDiscoveryPage('rabbit'):'')+(albumSpecies==='all'||albumSpecies==='fox'?gemDiscoveryPage('fox'):'')+(albumSpecies==='all'||albumSpecies==='axolotl'?gemDiscoveryPage('axolotl'):'')+(albumSpecies==='all'||albumSpecies==='wolf'?gemDiscoveryPage('wolf'):'')+(albumSpecies==='all'||albumSpecies==='butterfly'?gemDiscoveryPage('butterfly'):'')+'<button class="soft-btn wide" data-act="journalOpen">Open breeding discovery journal</button>'+(transformed.length?'<h3>Transformation memories</h3>'+transformed.map(albumPetCard).join(''):'')+body;
  }
 }
 open('Petal Paws scrapbook','<div class="album-cover"><span class="ui-icon ui-book" aria-hidden="true"></span><div><h3>Our little family</h3><p>'+discovered+' / '+total+' varieties collected · '+(state.album||[]).length+' individual memories</p></div></div><div class="pet-progress"><i style="width:'+discovered/total*100+'%"></i></div>'+tabs+selector+body,'collection');
}
function open(title,body,key){if(key!=='breed'&&key!=='journal')resetBreedFocus();if(key!=='pet'&&groomingSession)closeGrooming(false);if(currentPanel==='play'&&key!=='play')closePlay(false);if(key!=='adopt')resetAdoptFocus();if(key==='quest'||key==='settings')body=guideEntry()+body;body=guidePanelTip(key)+body;if(key!=='profile')ownerDraft=null;panel.classList.toggle('owner-editor',key==='profile');currentPanel=key;syncSoundscape();panel.hidden=false;panel.innerHTML='<div class="panel-header"><h2>'+esc(title)+'</h2><button class="close" data-act="close" aria-label="Close panel"><span class="control-icon control-close" aria-hidden="true"></span></button></div><div class="panel-body">'+body+'</div>';document.querySelectorAll('.dock button').forEach(b=>b.classList.toggle('active',b.dataset.panel===(key==='hybrid'?'breed':key)));}
function closePanel(){resetBreedFocus();resetAdoptFocus();sellConfirmId='';growConfirmId='';closePetting(false);closePlay(false);closeGrooming(false);closeCleaning(false);closeSyringe(false);closeFeeding(false);panel.hidden=true;panel.classList.remove('owner-editor');ownerDraft=null;currentPanel='';syncSoundscape();document.querySelectorAll('.dock button').forEach(b=>b.classList.remove('active'))}
// Independent appearance properties, migrated from the original profile's labels.
function ownerLook(s=state){return OwnerAvatar.normalise(s.ownerLook||{hair:s.hair,outfit:s.outfit})}
var ownerDraft=null,ownerTab='hair',ownerHudKey='';
function updateOwnerHud(){
 const portrait=$('ownerPortrait');if(!portrait)return;
 const look=ownerLook(),key=JSON.stringify(look);if(ownerHudKey!==key){ownerHudKey=key;OwnerAvatar.preview(portrait,look,true)}
 $('profileBtn').title='Customise '+(state.owner||'your sanctuary owner');
}
const OWNER_TABS=[['hair','Hair'],['face','Eyes & skin'],['clothes','Clothes'],['profile','Profile']];
function ownerVisualOptions(field,values,head){
 return '<div class="owner-option-grid">'+values.map(v=>'<button type="button" class="owner-option" data-act="ownerLook" data-field="'+field+'" data-value="'+esc(v)+'" aria-pressed="'+(ownerDraft.look[field]===v)+'"><canvas width="180" height="'+(head?150:210)+'" data-owner-preview="'+field+'" data-owner-value="'+esc(v)+'" data-head="'+(head?'1':'0')+'" aria-hidden="true"></canvas><span>'+esc(v)+'</span></button>').join('')+'</div>';
}
function ownerSwatches(field,values){
 return '<div class="owner-swatches">'+Object.entries(values).map(([name,colour])=>'<button type="button" class="owner-swatch" data-act="ownerLook" data-field="'+field+'" data-value="'+esc(name)+'" aria-pressed="'+(ownerDraft.look[field]===name)+'"><i style="--swatch:'+((Array.isArray(colour)?colour[0]:colour)||'#e9c5bb')+'" '+(colour?'':'class="signature-swatch"')+'></i><span>'+esc(name)+'</span></button>').join('')+'</div>';
}
function paintOwnerPreviews(){
 if(!ownerDraft||currentPanel!=='profile')return;
 const stage=$('ownerPreview');if(stage)OwnerAvatar.preview(stage,ownerDraft.look);
 if($('ownerPreviewName'))$('ownerPreviewName').textContent=ownerDraft.name.trim()||'Your owner';
 panel.querySelectorAll('canvas[data-owner-preview]').forEach(c=>OwnerAvatar.preview(c,{...ownerDraft.look,[c.dataset.ownerPreview]:c.dataset.ownerValue},c.dataset.head==='1'));
}
function renderOwnerControls(){
 const box=$('ownerControls');if(!ownerDraft||!box)return;
 panel.querySelectorAll('[data-act="ownerTab"]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.tab===ownerTab)));
 if(ownerTab==='hair')box.innerHTML='<h3>Owner style</h3><div class="owner-preset-row">'+['Feminine','Masculine'].map(v=>'<button type="button" class="soft-btn" data-act="ownerPreset" data-value="'+v+'" aria-pressed="'+(ownerDraft.look.presentation===v)+'">'+v+'</button>').join('')+'</div><h3>Hair colour</h3>'+ownerSwatches('hair',OwnerAvatar.HAIR)+'<h3>Hairstyle</h3>'+ownerVisualOptions('style',OwnerAvatar.choices('style',ownerDraft.look.presentation),true);
 else if(ownerTab==='face')box.innerHTML='<h3>Eye colour</h3>'+ownerSwatches('eyes',OwnerAvatar.EYES)+'<h3>Skin tone</h3>'+ownerSwatches('skin',OwnerAvatar.SKIN);
 else if(ownerTab==='clothes')box.innerHTML='<h3>Outfit style</h3>'+ownerVisualOptions('outfit',OwnerAvatar.choices('outfit',ownerDraft.look.presentation),false)+'<h3>Outfit colour</h3>'+ownerSwatches('colour',OwnerAvatar.COLOURS);
 else box.innerHTML='<div class="staff-summary"><div><strong>Sanctuary level '+level()+'</strong><br><small>'+(state.xp%100)+' / 100 XP towards level '+(level()+1)+'</small><br><small>Next level reward: '+SanctuaryLevels.bonusFor(level()+1).toLocaleString()+' coins</small></div></div><label class="owner-form-label" for="ownerName">Owner name</label><input id="ownerName" class="form-text" maxlength="24" value="'+esc(ownerDraft.name)+'"><label class="owner-form-label" for="sanctuaryName">Sanctuary name</label><input id="sanctuaryName" class="form-text" maxlength="32" value="'+esc(ownerDraft.sanctuary)+'"><div class="owner-companion">'+sprite(0)+'<div><strong>Kanna</strong><small>Your fluffy quest companion</small></div></div>';
 paintOwnerPreviews();
}
function renderOwnerProfile(){
 ownerDraft={look:ownerLook(),name:state.owner||'Lily',sanctuary:state.sanctuary||'Woodland Sanctuary'};ownerTab='hair';
 open('Customise your owner','<div class="owner-editor-layout"><div class="owner-preview-column"><div class="owner-preview-stage"><div class="owner-preview-pedestal"></div><canvas id="ownerPreview" width="352" height="420" role="img" aria-label="Live preview of your sanctuary owner"></canvas></div><strong id="ownerPreviewName" class="owner-preview-name"></strong><button class="soft-btn wide owner-find" data-act="findOwner"><span class="control-icon control-center" aria-hidden="true"></span> Save &amp; find owner</button></div><div class="owner-editor-choices"><nav class="owner-tabs" aria-label="Customisation categories">'+OWNER_TABS.map(([key,label])=>'<button type="button" data-act="ownerTab" data-tab="'+key+'" aria-pressed="'+(key===ownerTab)+'">'+label+'</button>').join('')+'</nav><div id="ownerControls" class="owner-controls"></div></div></div><div class="owner-editor-footer"><button class="soft-btn owner-reset" data-act="ownerDefaults">Reset look</button><button class="primary owner-save" data-act="profileSave">Save owner</button></div>','profile');
 renderOwnerControls();
}
function chooseOwnerLook(field,value){
 if(!ownerDraft||!Object.hasOwn(OwnerAvatar.DEFAULT,field))return;
 const next=OwnerAvatar.normalise({...ownerDraft.look,[field]:value});if(next[field]!==value)return;
 ownerDraft.look=next;panel.querySelectorAll('[data-act="ownerLook"]').forEach(b=>b.setAttribute('aria-pressed',String(ownerDraft.look[b.dataset.field]===b.dataset.value)));paintOwnerPreviews();
}
function saveOwnerDraft(){
 if(!ownerDraft)return;
 state.owner=ownerDraft.name.trim()||'Lily';state.sanctuary=ownerDraft.sanctuary.trim()||'Woodland Sanctuary';state.ownerLook=OwnerAvatar.normalise(ownerDraft.look);
 // Legacy readers can still recognise the previous two profile fields.
 state.hair=state.ownerLook.hair;state.outfit=state.ownerLook.outfit;commit();notify('Your owner’s look is saved!');closePanel();
}

function supplyArt(key){
 return key==='wood'?uiIcon('wood','supply-art','Wood'):'<span class="supply-art '+(['milk','vitamins'].includes(key)?'care-atlas ':'')+key+'-art" aria-hidden="true"></span>';
}
function supplyToken(key,n=SanctuaryCare.count(state,key),compact=false){
 return '<span class="supply-token" title="'+SanctuaryCare.SUPPLIES[key].label+'">'+supplyArt(key)+(compact?'':'<span>'+SanctuaryCare.SUPPLIES[key].label+'</span>')+'<b>'+n+'</b></span>';
}
function inventory(keys){return '<div class="care-inventory">'+keys.map(k=>supplyToken(k)).join('')+'</div>'}
function tripSupplies(t){return '<span class="trip-supplies">'+Object.entries(t.supplies||{}).map(([k,n])=>supplyToken(k,n,true)).join('')+'</span>'}
function boostButtons(keys,act,id){
 return '<div class="boost-grid">'+keys.map(k=>'<button class="soft-btn" data-act="'+act+'" data-id="'+id+'" data-supply="'+k+'" '+(SanctuaryCare.count(state,k)<1?'disabled':'')+'>'+supplyArt(k)+'<span>'+SanctuaryCare.SUPPLIES[k].label+' · −'+SanctuaryCare.SUPPLIES[k].seconds+'s<small>'+SanctuaryCare.count(state,k)+' available</small></span></button>').join('')+'</div>';
}
function nurseryOverview(){return '<div class="section"><h3>Nursery supplies</h3>'+inventory(SanctuaryCare.NURSERY)+'<p class="hint">Use bottles or vitamins on an expecting baby to shorten the delivery timer. Earn supplies on fundraisers.</p></div>'}
function healthBadge(p){return '<span class="health-badge '+(p.health?.status||'')+'">'+(p.health?.status==='unwell'?'Needs a vet':p.health?.status==='treating'?'At the vet':'Healthy')+'</span>'}
function updateVetHud(){
 const n=state.pets.filter(p=>p.health).length,el=$('vetCount');if(el){el.hidden=!n;el.textContent=n}
 $('vetBtn')?.setAttribute('aria-label','Vet clinic'+(n?', '+n+' patient'+(n===1?'':'s'):''));
}
function renderVet(){
 const clinic=state.objects.find(o=>o.type==='vet'), patients=state.pets.filter(p=>p.health);
 open('Petal Paws vet clinic','<div class="care-hero"><div class="care-atlas vet-art" role="img" aria-label="Dr. Clover"></div><div><h3>Dr. Clover</h3><p>I’m here for every little paw, fin and feather.</p><span class="tag green">On duty</span></div></div><div class="care-hero"><div class="care-atlas clinic-art" role="img" aria-label="Vet clinic"></div><div><strong>Veterinary cottage</strong><p>Free gentle check-ups for woodland and Petalveil residents.</p>'+(clinic?'<button class="soft-btn small" data-act="move" data-id="'+clinic.id+'">Move clinic</button>':'')+'</div></div><h3>Patients</h3>'+ (patients.length?patients.map(p=>'<article class="patient-card"><div class="item"><div class="item-art">'+sprite(petSprite(p))+'</div><div class="item-detail"><strong>'+esc(p.name)+'</strong><small>'+SPECIES[p.type].name+'</small>'+healthBadge(p)+'</div></div><p>'+esc(p.health.note||'A little extra care')+'</p>'+(p.health.status==='treating'?'<div class="row-between"><strong>Check-up in progress</strong><span class="countdown" data-care-due="'+p.health.due+'">'+tripCountText(p.health.due)+'</span></div><button class="primary wide staff-action" data-act="syringe" data-id="'+p.id+'">Prepare healing drops</button>':'<button class="primary wide" data-act="treat" data-id="'+p.id+'">Free check-up · 30 sec</button><button class="soft-btn wide staff-action" data-act="syringe" data-id="'+p.id+'">Syringe minigame · instant recovery</button><button class="soft-btn wide staff-action" data-act="treatInstant" data-id="'+p.id+'" '+(SanctuaryCare.count(state,'vitamins')<1?'disabled':'')+'>'+supplyArt('vitamins')+' Use vitamins for instant recovery ('+SanctuaryCare.count(state,'vitamins')+')</button>')+'</article>').join(''):'<div class="notice">All your animals are feeling well!</div>')+'<p class="hint">Animals occasionally need a check-up. They stay safe, and never get sicker while you are away.</p><button class="soft-btn wide" data-act="syringePractice">Practice syringe minigame</button>','vet')
}
function treatPatient(id,instant){
 const p=state.pets.find(p=>p.id===id);if(!SanctuaryCare.treat(state,p,instant)){notify('No treatment needed or vitamins unavailable.');return}
 commit();renderVet();notify(instant?p.name+' is feeling much better!':'Dr. Clover is caring for '+p.name+'.');
}
function growthCard(p){
 if(!isBaby(p))return '';
 if(p.type==='ladybug')return '<div class="grow-card"><strong>Little ladybug larva</strong><p>'+esc(p.name)+' can stay little until you choose to transform into an adult ladybug.</p>'+(growConfirmId===p.id?'<div class="choices"><button class="soft-btn" data-act="keepBaby">Keep larva</button><button class="primary" data-act="growConfirm" data-id="'+p.id+'">Transform now</button></div>':'<button class="soft-btn wide" data-act="askGrow" data-id="'+p.id+'">Transform into ladybug</button>')+'</div>';
 if(p.type==='butterfly')return '<div class="grow-card"><strong>Little caterpillar</strong><p>'+esc(p.name)+' can stay a caterpillar until you are ready for its transformation.</p>'+(growConfirmId===p.id?'<div class="choices"><button class="soft-btn" data-act="keepBaby">Keep caterpillar</button><button class="primary" data-act="growConfirm" data-id="'+p.id+'">Transform now</button></div>':'<button class="soft-btn wide" data-act="askGrow" data-id="'+p.id+'">Transform into butterfly</button>')+'</div>';
 return '<div class="grow-card"><strong>Forever little — until you choose</strong><p>'+esc(p.name)+' stays a baby as long as you like. Growing up is permanent.</p>'+(growConfirmId===p.id?'<div class="choices"><button class="soft-btn" data-act="keepBaby">Keep baby</button><button class="primary" data-act="growConfirm" data-id="'+p.id+'">Grow up now</button></div>':'<button class="soft-btn wide" data-act="askGrow" data-id="'+p.id+'">Raise to adulthood</button>')+'</div>';
}
function constructionRow(o){
 const j=o.construction;return '<article class="item"><div class="item-art">'+habitatArt(o.type,1)+'</div><div class="item-detail"><strong>'+SPECIES[o.type].habitat+'</strong><small>'+workersText(j.workers.length)+' building · '+(zoneOf(o)==='petalveil'?'Petalveil':'Woodland')+'</small><span class="countdown" data-care-due="'+j.due+'">'+tripCountText(j.due)+'</span><button class="primary small" data-act="construction" data-id="'+o.id+'">View build</button></div></article>';
}
function renderConstruction(id){
 const o=state.objects.find(o=>o.id===id);if(!o)return closePanel();if(!o.construction)return renderHabitat(id);
 selectedHabitat=id;const j=o.construction;
 open(SPECIES[o.type].habitat,'<div class="habitat-hero">'+habitatArt(o.type,1)+'<span class="hero-name">Under construction</span></div><div class="construction-card"><div class="row-between"><strong>Building your habitat</strong><span class="countdown" data-care-due="'+j.due+'">'+tripCountText(j.due)+'</span></div><div class="care-progress"><i data-build-start="'+j.started+'" data-build-end="'+j.due+'" style="width:'+Math.max(0,Math.min(100,(Date.now()-j.started)/Math.max(1,j.due-j.started)*100))+'%"></i></div><p class="hint">'+j.workers.map(id=>SanctuaryStaff.worker(id)?.name||'Worker').join(', ')+' '+(j.workers.length===1?'is':'are')+' building. The plot is reserved until construction finishes.</p><h3>Speed up construction</h3>'+inventory(SanctuaryCare.MATERIALS)+boostButtons(SanctuaryCare.MATERIALS,'boostBuild',id)+'<p class="hint">Materials come from fundraising. Workers are free to take their next job once the habitat is complete.</p></div><button class="soft-btn wide" data-act="panel" data-key="build">Other habitats</button>','construction');
}
function speedUp(id,key,build=false){
 const o=build?state.objects.find(o=>o.id===id):null;
 const job=build?o?.construction:state.births.find(b=>b.id===id);
 if(!SanctuaryCare.reduce(state,job,key,build?SanctuaryCare.MATERIALS:SanctuaryCare.NURSERY)){notify('No supply available or the timer is finished.');return}
 const done=job.due<=Date.now();tick(true);
 if(!done){if(build)renderConstruction(id);else if(['breed','nursery','hybrid'].includes(currentPanel))renderPanel(currentPanel);notify(SanctuaryCare.SUPPLIES[key].label+' used. Time shortened!')}
}
var selectedWorker='',teamPortraitPainted=false;
function updateTeamHud(){
 const total=SanctuaryStaff.roster(state.staff,level()).length,home=workerCount(),el=$('teamCount');if(el)el.textContent=home+'/'+total;
 $('teamBtn')?.setAttribute('aria-label','Team, '+home+' of '+total+' workers available');
 if(!teamPortraitPainted&&$('teamPortrait')){teamPortraitPainted=true;OwnerAvatar.preview($('teamPortrait'),SanctuaryStaff.TEAM[0].look,true)}
}
function durationText(minutes){return minutes===60?'1 hour':minutes+' min'}
function tripCountText(due){let secs=Math.max(0,Math.ceil((due-Date.now())/1000));return secs>=3600?Math.floor(secs/3600)+':'+fmt(secs%3600).padStart(5,'0'):fmt(secs)}
function renderTeam(id){
 if(id&&SanctuaryStaff.worker(id))selectedWorker=id;
 const scroll=currentPanel==='team'?panel.querySelector('.panel-body')?.scrollTop||0:0,unlocked=SanctuaryStaff.roster(state.staff,level()).length,home=workerCount(),next=SanctuaryStaff.TEAM.find(w=>level()<w.level),hireable=SanctuaryStaff.TEAM.filter(w=>w.cost&&level()>=w.level&&!state.staff[w.id].hired).length;
 open('Sanctuary team','<div class="staff-summary"><div><strong>'+home+' of '+unlocked+' available</strong><br><small>Sanctuary level '+level()+'</small></div><span class="tag green">'+(hireable?hireable+' ready to hire':next?'Next worker: Lv. '+next.level:'Team complete')+'</span></div><p>Workers wander around the sanctuary when home. Send them to fundraisers for coins and XP, but leave enough workers home for construction. Your first three workers join for free; from level 10, hire new permanent teammates with coins.</p><h3>Supplies</h3>'+inventory([...SanctuaryCare.NURSERY,...SanctuaryCare.MATERIALS])+' '+SanctuaryStaff.TEAM.map(w=>{
  const locked=level()<w.level,record=state.staff[w.id],needsHire=!!w.cost&&!record.hired,trip=record.trip,t=trip&&SanctuaryStaff.mission(trip.id),last=record.last&&SanctuaryStaff.mission(record.last.id);
  const active=selectedWorker===w.id,job=state.objects.find(o=>o.construction?.workers.includes(w.id)),cleanJob=state.objects.find(o=>o.autoClean?.worker===w.id);
  return (w.id==='maple'?'<h3>Recruit new teammates</h3>':'')+'<article class="staff-card '+(locked?'locked':'')+'" id="staff-'+w.id+'"><div class="staff-card-head"><canvas class="staff-portrait" width="176" height="208" data-staff-picture="'+w.id+'" role="img" aria-label="'+w.name+'"></canvas><div><strong class="staff-name">'+w.name+'</strong><span class="staff-role">'+w.role+'</span><span class="staff-status '+(locked?'locked':t?'away':job||cleanJob?'busy':'')+'">'+(locked?'Unlocks at level '+w.level:needsHire?'Available to hire':t?'Fundraising':job?'Building':cleanJob?'Cleaning':'At home')+'</span>'+(last&&!locked&&!needsHire&&!t?'<div class="staff-last">Last trip: +'+last.coins.toLocaleString()+' coins</div>':'')+'</div></div>'+
   (needsHire?'<div class="staff-recruit"><span>One-time hire: '+uiIcon('coin','inline-icon','Coins')+' '+w.cost.toLocaleString()+'</span>'+(locked?'<small>Available at Lv. '+w.level+'</small>':'<button class="primary wide staff-action" data-act="hireWorker" data-id="'+w.id+'">Hire '+w.name+' · '+w.cost.toLocaleString()+' coins</button>')+'</div>':locked?'':job?'<div class="staff-trip"><strong>'+SPECIES[job.type].habitat+'</strong><div class="row-between"><span class="countdown" data-care-due="'+job.construction.due+'">'+tripCountText(job.construction.due)+'</span><button class="soft-btn small" data-act="construction" data-id="'+job.id+'">View build</button></div></div>':cleanJob?'<div class="staff-trip"><strong>Cleaning '+esc(SPECIES[cleanJob.type].habitat)+'</strong><div class="row-between"><span class="countdown" data-care-due="'+cleanJob.autoClean.due+'">'+tripCountText(cleanJob.autoClean.due)+'</span><button class="soft-btn small" data-act="cleanChoice" data-id="'+cleanJob.id+'">View clean</button></div></div>':t?'<div class="staff-trip"><div class="row-between"><strong>'+t.name+'</strong><span class="countdown" data-staff-due="'+trip.due+'">'+tripCountText(trip.due)+'</span></div><small>Returning with '+uiIcon('coin','inline-icon','Coins')+' '+t.coins.toLocaleString()+' · '+t.xp+' XP</small>'+tripSupplies(t)+'</div>':'<button class="soft-btn wide staff-action" data-act="workerSelect" data-id="'+w.id+'">'+(active?'Hide fundraisers':'Choose fundraiser')+'</button>'+(active?'<div class="staff-mission-grid">'+SanctuaryStaff.TRIPS.map(t=>'<button class="primary" data-act="workerTrip" data-id="'+w.id+'" data-trip="'+t.id+'"><small>'+t.name+'</small><strong>'+durationText(t.minutes)+'</strong><span>'+uiIcon('coin','inline-icon','Coins')+' '+t.coins.toLocaleString()+' · '+t.xp+' XP</span>'+tripSupplies(t)+'</button>').join('')+'</div>'+(home===1?'<p class="hint">Sending your last worker means you cannot build until they return.</p>':''):''))+'</article>';
 }).join('')+'<p class="hint">Trips continue when you close the game. Rewards are added automatically when workers return.</p>','team');
 panel.querySelectorAll('[data-staff-picture]').forEach(c=>OwnerAvatar.preview(c,SanctuaryStaff.worker(c.dataset.staffPicture).look));
 if(scroll)panel.querySelector('.panel-body').scrollTop=scroll;
}
function hireWorker(id){
 const error=SanctuaryStaff.hire(state,level(),id);
 if(error){notify(error);return}
 const w=SanctuaryStaff.worker(id);commit();renderTeam(id);notify(w.name+' has joined your sanctuary team!');
}
function sendWorker(id,tripId){
 if(busyWorkers().has(id)||!SanctuaryStaff.start(state.staff,level(),id,tripId)){notify('That worker is not available.');return}
 const w=SanctuaryStaff.worker(id),trip=SanctuaryStaff.mission(tripId);
 if(staffWalks[id]){delete staffWalks[id]}
 commit();renderTeam(id);notify(w.name+' left for '+trip.name.toLowerCase()+'!');
}
function renderBuild(){
 const home=workerCount(),total=SanctuaryStaff.roster(state.staff,level()).length;
 const choices=sortedSpecies().filter(([k,s])=>!!s.magical===isMagic());
 const landmarks=zoneObjects().filter(o=>o.kind==='structure');
 const mainBuildings='<h3>Main buildings</h3>'+landmarks.map(o=>'<div class="row-between" style="margin:7px 0"><strong>'+esc(objName(o))+'</strong><button class="soft-btn small" data-act="move" data-id="'+o.id+'">'+(o.structureCompact?'Expand / move':'Move for free')+'</button></div>').join('')+'<h3>Animal habitats</h3>';
 open('Build habitats','<div class="staff-summary"><div><strong>'+home+' of '+total+' workers available</strong><br><small>Construction needs available workers at home.</small></div><button class="soft-btn small" data-act="panel" data-key="team">Team</button></div><p>Choose a home, then tap a clear plot of the size shown. Larger animals need extra space. Upgrade for more room and keep a gap between buildings.</p>'+storageButton()+mainBuildings+(state.objects.some(o=>o.construction)?'<h3>Construction in progress</h3>'+state.objects.filter(o=>o.construction).map(constructionRow).join(''):'')+choices.map(([k,s])=>{
  const locked=!speciesUnlocked(k),reason=buildBlock(k),poor=state.coins<s.buildCost||state.wood<2;
  return '<article class="item progress-card '+(locked?'locked':'')+'"><div class="item-art">'+habitatArt(k,1)+'</div><div class="item-detail"><strong>'+s.habitat+'</strong><small>'+s.desc+'</small><small>'+plotText({kind:'habitat',type:k,plotLevel:1,roomy:true,grand:true,scaleLayout:SCALE_LAYOUT_VERSION})+' plots</small><small>'+uiIcon('coin','inline-icon','Coins')+' '+s.buildCost+' · '+uiIcon('wood','inline-icon','Wood')+' 2</small>'+constructionNote(k)+'<small>Build time: '+(buildDuration(k)?(buildDuration(k)>=60?Math.round(buildDuration(k)/60)+' min':buildDuration(k)+' sec'):'Instant')+'</small><button class="primary small" data-act="place" data-kind="habitat" data-type="'+k+'" '+(reason||poor?'disabled':'')+'>'+(locked?'Level '+SanctuaryStaff.requiredLevel(k):reason?'Workers needed':'Place habitat')+'</button></div></article>';
 }).join(''),'build');
}
let coveTab='shop',coveGem='bloom',covePetId='',coveTalking=false;
function gemImage(id){const i=SanctuaryCove.GEMS.findIndex(g=>g.id===id);return i<0?'':'<span class="cove-gem">'+cutout('gemIcons',i)+'</span>'}
function shellIcon(){return '<span class="cove-shell" aria-hidden="true"></span>'}
function coveShellBalance(){return '<span class="cove-balance">'+shellIcon()+' <strong>'+state.cove.shells.toLocaleString()+'</strong> shells</span>'}
function coveWelcome(){
 if(!isMagic())return;
 const gift=SanctuaryCove.welcome(state.cove);
 if(gift){commit();notify('Nerielle gives you '+gift+' seashells to start!')}
}
function coveHeader(){
 return '<div class="cove-hero"><div class="nerielle-art">'+cutout('nerielle',0)+'</div><div><h3>Nerielle</h3><p>'+ (coveTalking?'Every shell holds a tiny wish. Collect shells with my scouts, then choose a stone to awaken your animal’s magic.':'Welcome to my little cove! What magic shall we discover today?')+'</p><button class="soft-btn small" data-act="coveTalk">'+(coveTalking?'Lovely, thank you!':'Talk to Nerielle')+'</button></div></div><div class="row-between cove-stock">'+coveShellBalance()+'<span class="tag">'+SanctuaryCove.GEMS.reduce((n,g)=>n+state.cove.gems[g.id],0)+' stones owned</span></div>';
}
function coveShop(){
 return '<p class="cove-help">Purchase stones with seashells from your collectors. Lop rabbits, foxes, axolotls, wolves and butterflies are ready for all six magical forms, including babies. More species will get their own designs.</p>'+SanctuaryCove.GEMS.map(g=>'<article class="item cove-shop-item"><div class="item-art">'+gemImage(g.id)+'</div><div class="item-detail"><strong>'+g.name+'</strong><small>'+g.theme+'</small><small>Owned: '+state.cove.gems[g.id]+'</small><div class="cove-item-actions"><button class="primary small" data-act="coveBuy" data-gem="'+g.id+'" '+(state.cove.shells<g.cost?'disabled':'')+'>Buy '+shellIcon()+' '+g.cost+'</button><button class="soft-btn small" data-act="coveUse" data-gem="'+g.id+'" '+(!state.cove.gems[g.id]?'disabled':'')+'>Use</button></div></div></article>').join('');
}
function coveExpeditions(){
 return '<p class="cove-help">Send Nerielle’s collectors to gather shells. Their trips run while you’re away and don’t take your sanctuary workers off duty.</p>'+SanctuaryCove.SCOUTS.map(sc=>{
  const r=state.cove.scouts[sc.id],job=r.job,t=SanctuaryCove.trip(job?.id),last=SanctuaryCove.trip(r.last?.id),locked=level()<sc.level;
  return '<article class="cove-scout"><div class="row-between"><div><h3>'+sc.name+'</h3><small>'+sc.role+'</small></div><span class="tag '+(!locked&&!job?'pink':'')+'">'+(locked?'Level '+sc.level:job?'Collecting':'Available')+'</span></div>'+(locked?'<p class="hint">Unlocks automatically at level '+sc.level+'.</p>':job?'<div class="cove-trip-running"><strong>'+t.name+'</strong><span data-staff-due="'+job.due+'">'+tripCountText(job.due)+'</span><small>Returns with '+t.shells+' shells'+(t.bonus?' and a gemstone':'')+'</small></div>':(last?'<p class="hint">Last trip: +'+last.shells+' shells'+(r.last.bonus?' and '+SanctuaryCove.gem(r.last.bonus).name:'')+'</p>':'')+SanctuaryCove.TRIPS.map(t=>'<div class="cove-trip"><div><strong>'+t.name+'</strong><small>'+(t.minutes<60?t.minutes+' min':t.minutes/60+' hr')+' · '+t.shells+' shells'+(t.bonus?' + mystery stone':'')+'</small></div><button class="soft-btn small" data-act="coveSend" data-scout="'+sc.id+'" data-trip="'+t.id+'">Send</button></div>').join(''))+'</article>';
 }).join('');
}
function coveTransform(){
 const g=SanctuaryCove.gem(coveGem)||SanctuaryCove.GEMS[0],owned=state.cove.gems[g.id];
 const pets=state.pets.filter(p=>SanctuaryCove.compatible(p.type)&&!SanctuaryCare.atVet(p)&&!isStoredPet(p)&&p.gemForm!==g.id);
 if(!pets.some(p=>p.id===covePetId))covePetId=pets[0]?.id||'';
 const p=pets.find(p=>p.id===covePetId),type=p&&SanctuaryCove.homeType(p.type),existing=p&&gemHome(state,p),first=p&&!state.objects.some(o=>o.type===type&&zoneKey(o)==='petalveil'),room=existing||first;
 const homeName=p?SPECIES[type].habitat:'magical home';
 return '<label class="select-row">Gemstone<select class="form-text" id="coveGemSel">'+SanctuaryCove.GEMS.map(x=>'<option value="'+x.id+'" '+(g.id===x.id?'selected':'')+'>'+x.name+' · '+state.cove.gems[x.id]+' owned</option>').join('')+'</select></label>'+
 (p?'<label class="select-row">Choose an animal<select class="form-text" id="covePetSel">'+pets.map(x=>'<option value="'+esc(x.id)+'" '+(x.id===p.id?'selected':'')+'>'+esc(x.name)+' · '+esc(petSpeciesName(x))+' · '+petAgeLabel(x)+' · '+esc(petColourName(x))+'</option>').join('')+'</select></label><div class="cove-preview"><div><div class="item-art">'+sprite(petSprite(p))+'</div><strong>Before</strong></div><div class="cove-preview-gem">'+gemImage(g.id)+'</div><div><div class="item-art">'+sprite(SanctuaryCove.spriteId(g.id,isBaby(p),p.type))+'</div><strong>'+SanctuaryCove.formName(g.id,p.type)+(p.type==='butterfly'&&isBaby(p)?' · caterpillar':'')+'</strong></div></div><p class="hint">Your pet keeps their name, age, bond and natural breeding colour, and moves to a '+homeName+' in Petalveil. All six gemstone forms of this species can live together. Magical forms stay in your scrapbook; babies born from these parents are ordinary '+(p.type==='fox'?'fox kits':p.type==='axolotl'?'axolotl hatchlings':p.type==='wolf'?'wolf pups':p.type==='butterfly'?'caterpillars':'rabbits')+'.</p><button class="primary wide" data-act="coveApply" data-gem="'+g.id+'" '+(!owned||!room?'disabled':'')+'>Transform '+esc(p.name)+' · use 1 '+g.name+'</button>'+(existing?'<p class="hint">Destination: '+homeName+' · '+(existing.x+1)+', '+(existing.y+1)+'</p>':first?'<p class="hint">Nerielle gifts you a starter '+homeName+' on your first transformation of this species.</p>':'<div class="notice">All '+homeName+' habitats are full or under construction. Upgrade or build another one first.</div><button class="soft-btn wide" data-act="panel" data-key="build">Build more magical homes</button>'):'<div class="notice">No compatible lop rabbit, fox, axolotl, wolf or butterfly is available for this stone. Adopt one or choose another gemstone.</div><button class="soft-btn wide" data-act="woodlandAdopt">Woodland adoption</button>');
}
function renderCove(){
 if(!isMagic()){if(!enterZone('petalveil'))return}
 if(!state.cove)state.cove=SanctuaryCove.normalise();coveWelcome();
 const tabs='<div class="album-tabs cove-tabs">'+[['shop','Gem shop'],['trips','Collectors'],['use','Transform']].map(([id,label])=>'<button class="soft-btn '+(coveTab===id?'selected':'')+'" data-act="coveTab" data-tab="'+id+'" aria-pressed="'+(coveTab===id)+'">'+label+'</button>').join('')+'</div>';
 open('Moonpearl Cove',coveHeader()+tabs+(coveTab==='trips'?coveExpeditions():coveTab==='use'?coveTransform():coveShop()),'cove');
}
let portalPulse=null,portalPreviewStart=0,portalTravelPending=null;
function portalQuiet(){return !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches}
function startPortalPulse(){
 const portal=zoneObjects().find(o=>o.kind==='structure'&&o.type==='portal'),start=performance.now();
 portalPulse=portal?{id:portal.id,zone:state.zone,start}:null;portalPreviewStart=start;
}
function portalTravel(zone,nursery=false){
 if(portalTravelPending)return;
 if(zone==='petalveil'&&!portalAvailable()){enterZone(zone,nursery);return}
 if(currentPanel!=='portal')renderPanel('portal');else startPortalPulse();
 const token={zone,from:state.zone};portalTravelPending=token;
 const button=panel.querySelector('[data-act="enterMagic"],[data-act="leaveMagic"]');if(button){button.disabled=true;button.textContent='Opening the portal…'}
 setTimeout(()=>{if(portalTravelPending!==token)return;portalTravelPending=null;if(state.zone===token.from)enterZone(zone,nursery);},portalQuiet()?450:1050);
}
function renderPanel(key){switch(key){
case 'cove':renderCove();break;
case 'forage':renderForage();break;case 'deerList':renderDeerList();break;
case 'guide':renderGuide();break;
case 'build':renderBuild();break;case 'storage':renderStorage();break;
case 'team':renderTeam();break;case 'housekeeping':renderCleaningChoice(selectedCleaningHabitat);break;case 'vet':renderVet();break;case 'construction':renderConstruction(selectedHabitat);break;
case 'decor':renderDecor();break;
case 'adopt':if(currentPanel==='adopt')renderAdopt();else browseAdoption();break;
case 'animals':open('Your animals','<div class="row-between"><span class="badge-count">'+state.pets.length+' residents</span><button class="soft-btn small" data-act="panel" data-key="vet">Vet clinic</button><button class="soft-btn small" data-act="panel" data-key="adopt">Adopt</button></div><div class="separator"></div>'+storageButton()+donationList()+cleaningList()+(state.pets.length?state.pets.map(p=>petRow(p)).join(''):'<div class="empty">Your sanctuary is waiting for its first little paws.<br>Build a habitat and adopt a friend!</div>'),'animals');break;
case 'pet':renderPet(selectedPet);break;
case 'habitat':renderHabitat(selectedHabitat);break;
case 'breed':renderBreed();break;
case 'journal':renderBreedingJournal();break;
case 'hybrid':renderHybrid();break;
case 'quest':{let q=quests[state.quest];open('Kanna’s quests',q?'<div class="quest-dialog">'+sprite(0)+'<p>'+esc(q.speech)+'</p></div><h3>'+q.title+'</h3><div class="notice">'+(q.test()?'Complete — ready to collect!':q.brief)+'</div><h3>Rewards</h3><div class="tags">'+q.reward.map((n,i)=>n?'<span class="tag">'+[uiIcon('coin','inline-icon','Coins'),'XP',uiIcon('star','inline-icon','Bonding stars'),uiIcon('wood','inline-icon','Wood')][i]+' '+n+'</span>':'').join('')+'</div><button class="primary wide" data-act="'+(q.test()?'claim':'panel')+'" data-key="'+q.go+'">'+(q.test()?'Collect reward':'Let’s go!')+'</button>':'<div class="quest-dialog">'+sprite(0)+'<p>Woof! Look at everything we have made together. Your sanctuary has blossomed!</p></div><div class="notice">All introductory quests complete. Make the sanctuary your own!</div>','quest');break}
case 'collection':renderAlbum();break;
case 'land':{let n=zoneSize(),cost=landCost();open(isMagic()?'Expand Petalveil':'Expand your sanctuary','<p>Unlock more grassland for larger habitats. Existing buildings stay where they are.</p><div class="item"><div class="item-art">'+building(8)+'</div><div class="item-detail"><strong>'+n+' × '+n+' plots</strong><small>'+('Next: '+(n+2)+' × '+(n+2)+' · keep expanding as you grow')+'</small><small>'+uiIcon('coin','inline-icon','Coins')+' '+cost+' · '+uiIcon('wood','inline-icon','Wood')+' 4</small></div></div><button class="primary wide" data-act="expand" '+(n>=MAX_ZONE_SIZE||state.coins<cost||state.wood<4?'disabled':'')+'>Expand land</button><button class="soft-btn wide" data-act="landEdge">View newest grassland</button>','land');break;}
case 'settings':open('Settings','<div class="row-between"><strong>Background music</strong><button class="soft-btn" data-act="music">'+(state.settings.music?'On':'Off')+'</button></div><p class="hint" id="musicStatus">'+(!state.settings.music?'Music off':soundtrack.paused?'Tap to start the soundtrack':'Playing')+'</p><label class="audio-label">Music volume <input type="range" min="0" max="100" id="musicVolume" value="'+state.settings.musicVolume+'"></label><div class="row-between"><strong>Animal & game sounds</strong><button class="soft-btn" data-act="sound">'+(state.settings.sound?'On':'Off')+'</button></div><label class="audio-label">Sound volume <input type="range" min="0" max="100" id="effectsVolume" value="'+state.settings.effectsVolume+'"></label><div class="row-between"><strong>Nature ambience</strong><button class="soft-btn" data-act="ambient">'+(state.settings.ambient?'On':'Off')+'</button></div><label class="audio-label">Ambience volume <input type="range" min="0" max="100" id="ambientVolume" value="'+state.settings.ambientVolume+'"></label><div class="section"><h3>Sanctuary lighting</h3><div class="row-between"><strong>Always daylight</strong><button class="soft-btn" data-act="daylightOnly">'+(state.daylightOnly?'On':'Off')+'</button></div><p class="hint">Eight minutes of sunshine, three minutes of gentle night. Skip night any time without changing breeding or worker timers.</p>'+(lightPhase(state).night?'<button class="soft-btn wide" data-act="skipNight">Skip to morning</button>':'')+'</div><div class="section"><h3>Opening cinematic</h3><button class="soft-btn wide" data-act="replayIntro">Replay opening cinematic</button></div><div class="section"><h3>Game saving</h3><p>Your progress saves automatically on this browser. Export a backup to keep your sanctuary safe or transfer it to another device.</p><p class="notice">'+(storageOK?'Local save is active':'Local storage unavailable — export a backup')+'</p><button class="primary wide" data-act="export">Export save</button><button class="soft-btn wide" style="margin-top:10px" data-act="import">Import save</button><input type="file" accept=".json,application/json" id="importFile" hidden/><p class="hint">Last saved: '+new Date(state.updated).toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'})+'</p></div><div class="section"><button class="soft-btn wide danger" data-act="reset">Reset sanctuary</button></div>','settings');break;
case 'profile':renderOwnerProfile();break;
case 'nursery':open('Nursery','<p>Little ones stay babies until you choose to raise them to adulthood. Breeding continues even when you’re away.</p>'+nurseryOverview()+state.births.filter(b=>!b.crossbreed).map(b=>birthRow(b)).join('')+state.pets.filter(p=>isBaby(p)&&!p.crossbreed).map(p=>petRow(p)).join('')+(!state.births.some(b=>!b.crossbreed)&&!state.pets.some(p=>isBaby(p)&&!p.crossbreed)?'<div class="empty">No babies yet. Your nursery is ready when you are.</div>':'')+'<button class="primary wide" data-act="panel" data-key="breed">Breeding centre</button>'+journalButton(),'nursery');break;
case 'portal':startPortalPulse();open('The Petal Portal','<div class="item-art portal-hero"><canvas id="portalPreview" class="portal-preview" width="724" height="724" role="img" aria-label="Petal Portal glowing with stardust"></canvas></div>'+(isMagic()?'<p>Step back through the glowing arch to the woodland.</p><button class="primary wide" data-act="leaveMagic">Return to woodland</button>':'<p>Kanna discovers a glowing woodland beyond the roots. Here, magical friendships create entirely new species!</p><button class="primary wide" data-act="enterMagic" '+(!portalAvailable()?'disabled':'')+'>'+(portalAvailable()?'Enter Petalveil':'Unlocks at level '+SanctuaryStaff.PORTAL_LEVEL)+'</button><p class="hint">'+(state.magicUnlocked?'Your magical sanctuary is waiting.':'Your first Axobun lagoon is a gift from Kanna.')+'</p>'),'portal');break;
case 'cottage':open('Your cottage','<div class="item-art" style="width:100%;height:155px;aspect-ratio:auto">'+building(0)+'</div><p>A peaceful home for '+esc(state.owner)+' and Kanna.</p><button class="primary wide" data-act="panel" data-key="profile">Owner profile</button>','cottage');break;
}}
function petRow(p,rehomable=false){return '<article class="item"><div class="item-art">'+sprite(petSprite(p))+'</div><div class="item-detail"><strong>'+esc(p.name)+' <span style="color:'+(p.sex==='F'?'#d27498':'#739cc6')+'">'+(p.sex==='F'?'Female':'Male')+'</span></strong><small>'+petSpeciesName(p)+' · '+petColourName(p)+'</small><small>'+petAgeLabel(p)+' · <span class="ui-icon ui-star inline-icon" role="img" aria-label="Bonding stars"></span> '+Math.floor(p.bond/20)+'</small>'+(p.health?healthBadge(p):'')+'<button class="primary small" data-act="pet" data-id="'+p.id+'">Visit</button>'+(rehomable&&!rehomeBlock(p)?'<button class="soft-btn small" data-act="askRehome" data-id="'+p.id+'">Rehome</button>':'')+'</div></article>'}
function adoptAppearanceChoices(s){
 if(adoptType==='horse'){
  const breed=horseVariant(adoptColor).breed,options=horseColours(breed);
  return '<h3>Horse breed</h3><div class="choices">'+HORSE_BREEDS.map(name=>'<button class="choice '+(breed===name?'selected':'')+'" data-act="color" data-index="'+(breed===name?adoptColor:horseColours(name)[0])+'">'+esc(name)+'</button>').join('')+'</div><h3>Colour</h3><div class="choices">'+options.map(i=>'<button class="choice '+(adoptColor===i?'selected':'')+'" data-act="color" data-index="'+i+'">'+esc(horseVariant(i).coat)+'</button>').join('')+'</div>';
 }

 if(adoptType==='dachshund'){
  const coat=Math.floor(adoptColor/4),col=adoptColor%4;
  return '<h3>Coat type</h3><div class="choices">'+['Smooth-haired','Long-haired'].map((name,i)=>'<button class="choice '+(coat===i?'selected':'')+'" data-act="color" data-index="'+(i*4+col)+'">'+name+'</button>').join('')+'</div><h3>Colour</h3><div class="choices">'+DACH_COATS[coat].map((name,i)=>'<button class="choice '+(col===i?'selected':'')+'" data-act="color" data-index="'+(coat*4+i)+'">'+name+'</button>').join('')+'</div>';
 }

 if(adoptType==='chicken'){
  const breed=chickenBreed(adoptColor),coat=chickenCoat(adoptColor);
  return '<h3>Bantam breed</h3><div class="choices">'+CHICKEN_BREEDS.map((name,i)=>'<button class="choice '+(breed===i?'selected':'')+'" data-act="color" data-index="'+chickenColor(i,coat)+'">'+esc(name)+'</button>').join('')+'</div><h3>Colour</h3><div class="choices">'+CHICKEN_PALETTES[breed].map((name,i)=>'<button class="choice '+(coat===i?'selected':'')+'" data-act="color" data-index="'+chickenColor(breed,i)+'">'+esc(name)+'</button>').join('')+'</div>';
 }
 if(adoptType==='guineapig'){
  const breed=guineaBreed(adoptColor);
  return '<h3>Breed</h3><div class="choices">'+GUINEA_BREEDS.map((name,i)=>'<button class="choice '+(breed===i?'selected':'')+'" data-act="color" data-index="'+(i*4+adoptColor%4)+'">'+name+'</button>').join('')+'</div><h3>Colour</h3><div class="choices">'+GUINEA_COATS.map((name,i)=>'<button class="choice '+(adoptColor===breed*4+i?'selected':'')+'" data-act="color" data-index="'+(breed*4+i)+'">'+name+'</button>').join('')+'</div>';
 }

 if(adoptType!=='uprightRabbit')return '<h3>'+(adoptType==='chihuahua'?'Coat type':adoptType==='axolotl'?'Morph':adoptType==='eagle'?'Species':['tortoise','chicken'].includes(adoptType)?'Breed': ['butterfly','ladybug'].includes(adoptType)?'Variety':'Colour')+'</h3><div class="choices">'+availableColors(adoptType).map(i=>'<button class="choice '+(adoptColor===i?'selected':'')+'" data-act="color" data-index="'+i+'">'+esc(s.colors[i])+'</button>').join('')+'</div>';
 const breed=uprightBreed(adoptColor);
 return '<h3>Breed</h3><div class="choices">'+UPRIGHT_BREEDS.map((name,i)=>'<button class="choice '+(breed===i?'selected':'')+'" data-act="color" data-index="'+(i*3+adoptColor%3)+'">'+name+'</button>').join('')+'</div><h3>Colour</h3><div class="choices">'+UPRIGHT_COATS.map((name,i)=>'<button class="choice '+(adoptColor===breed*3+i?'selected':'')+'" data-act="color" data-index="'+(breed*3+i)+'">'+name+'</button>').join('')+'</div>';
}
// The adoption catalogue and species form are separate screens. A habitat
// shortcut locks the target home, so a rerender can never redirect an adoption.
function resetAdoptFocus(){adoptFocused=false;adoptOrigin='';adoptHomeId='';adoptName=''}
function browseAdoption(){resetAdoptFocus();renderAdopt(false)}
function focusAdoption(type,homeId=''){
 if(!speciesAdoptable(type))return;
 const home=homeId&&state.objects.find(o=>o.id===homeId);
 if(homeId&&(!home||home.kind!=='habitat'||home.type!==type||zoneOf(home)!==state.zone))return;
 adoptFocused=true;adoptType=type;adoptColor=availableColors(type)[0]??0;adoptSex='F';adoptName='';adoptOrigin=homeId;adoptHomeId=homeId;
 renderAdopt(false);
}
function renderAdopt(preserveScroll=true){
 const oldScroll=preserveScroll&&currentPanel==='adopt'?(panel.querySelector('.panel-body')?.scrollTop||0):0;
 const catalogueTitle=isMagic()?'Petalveil adoption':'Adoption centre';
 const switchZone='<button class="soft-btn wide" data-act="'+(isMagic()?'woodlandAdopt':'magicAdopt')+'" '+(!isMagic()&&!portalAvailable()?'disabled':'')+'>'+(isMagic()?'Visit woodland adoption':portalAvailable()?'Visit Petalveil adoption':'Petalveil · Level '+SanctuaryStaff.PORTAL_LEVEL)+'</button>';
 if(!adoptFocused){
  const choices=sortedSpecies().filter(([k,v])=>adoptableHere(v));
  const hasAvailable=choices.some(([k])=>speciesAdoptable(k));
  open(catalogueTitle,'<p>Choose an animal to see its colours and adoption options.</p>'+switchZone+(hasAvailable?'<div class="choices">'+choices.map(([k,v])=>'<button class="choice '+(!speciesAdoptable(k)?'locked-choice':'')+'" data-act="species" data-type="'+k+'" '+(!speciesAdoptable(k)?'disabled':'')+'>'+esc(v.name)+(!speciesAdoptable(k)?' · Lv. '+SanctuaryStaff.requiredLevel(k):'')+'</button>').join('')+'</div>':'<div class="notice">Spongleboop adoption unlocks at level '+SanctuaryStaff.requiredLevel('spongleboop')+'.</div>'),'adopt');
  return;
 }
 if(!speciesAdoptable(adoptType)){browseAdoption();return}
 if(!availableColors(adoptType).includes(adoptColor))adoptColor=availableColors(adoptType)[0]??0;
 const sp=SPECIES[adoptType],origin=adoptOrigin&&state.objects.find(o=>o.id===adoptOrigin&&o.kind==='habitat'&&o.type===adoptType&&zoneOf(o)===state.zone);
 const allHomes=habitatFor(adoptType).filter(h=>zoneOf(h)===state.zone&&canAdopt(h));
 const homes=adoptOrigin?allHomes.filter(h=>h.id===adoptOrigin):allHomes;
 if(!homes.some(h=>h.id===adoptHomeId))adoptHomeId=homes[0]?.id||'';
 const returnButton=origin?'<button class="soft-btn small" data-act="habitat" data-id="'+esc(origin.id)+'">Back to habitat</button>':'<button class="soft-btn small" data-act="adoptBrowse">All animals</button>';
 const homeControls=homes.length?'<label class="select-row">Home<select class="form-text" id="homeSel">'+homes.map(h=>'<option value="'+esc(h.id)+'" '+(h.id===adoptHomeId?'selected':'')+'>'+esc(sp.habitat)+' · '+usedSpace(h)+'/'+capacity(h)+'</option>').join('')+'</select></label><button class="primary wide" data-act="adopt" '+(state.coins<sp.cost?'disabled':'')+'>Adopt · <span class="ui-icon ui-coin inline-icon" role="img" aria-label="Coins"></span> '+sp.cost+'</button>':adoptOrigin?'<div class="notice">This habitat no longer has an available adoption space.</div><button class="soft-btn wide" data-act="adoptBrowse">Choose another animal or home</button>':'<div class="notice">Build a '+esc(sp.habitat.toLowerCase())+' with space first.</div>'+constructionNote(adoptType)+'<button class="primary wide" data-act="place" data-kind="habitat" data-type="'+adoptType+'" '+(buildBlock(adoptType)||state.coins<sp.buildCost||state.wood<2?'disabled':'')+'>Build habitat · <span class="ui-icon ui-coin inline-icon" role="img" aria-label="Coins"></span> '+sp.buildCost+'</button>';
 open('Adopt '+(/^[aeiou]/i.test(sp.name)?'an ':'a ')+sp.name.toLowerCase(),returnButton+'<div class="hero-pet">'+sprite(petSprite({type:adoptType,color:adoptColor,sex:adoptSex}))+'<span class="hero-name">'+esc(sp.colors[adoptColor])+'</span></div>'+adoptAppearanceChoices(sp)+(adoptType==='axolotl'?'<p class="morph-note">'+esc(AX_MORPHS[adoptColor].desc)+'</p>':'')+'<h3>Sex</h3><div class="choices"><button class="choice '+(adoptSex==='F'?'selected':'')+'" data-act="sex" data-sex="F">Female</button><button class="choice '+(adoptSex==='M'?'selected':'')+'" data-act="sex" data-sex="M">Male</button></div><label class="select-row">Name (optional)<input class="form-text" id="adoptName" value="'+esc(adoptName)+'" placeholder="Choose a cute name" maxlength="24"></label>'+homeControls,'adopt');
 if(oldScroll)panel.querySelector('.panel-body').scrollTop=oldScroll;
}
function rehomePrice(p){const sp=SPECIES[p.type];return Math.floor((sp.cost??HYBRID_RECIPES[p.type]?.cost??90)*.5)}
function rehomeBlock(p){return !p?'Animal not found.':SanctuaryCare.atVet(p)?'Wait until treatment finishes.':state.births.some(b=>b.parents.includes(p.id))?'Wait until the expected baby arrives.':''}
function rehomeCard(p){const reason=rehomeBlock(p),price=rehomePrice(p);return '<div class="section"><h3>Rehome animal</h3><p class="hint">'+(reason?reason:'Find '+esc(p.name)+' a loving new home for '+price+' coins. Their discovered colour stays in your collection.')+'</p>'+(sellConfirmId===p.id&&!reason?'<div class="notice">Rehome '+esc(p.name)+' · '+esc(petColourName(p))+' for '+price+' coins? This cannot be undone.</div><div class="choices"><button class="soft-btn" data-act="cancelRehome" data-id="'+p.id+'">Keep animal</button><button class="primary" data-act="confirmRehome" data-id="'+p.id+'">Confirm rehome</button></div>':'<button class="soft-btn wide danger" data-act="askRehome" data-id="'+p.id+'" '+(reason?'disabled':'')+'>Rehome · '+uiIcon('coin','inline-icon','Coins')+' '+price+'</button>')+'</div>'}
function rehomePet(id){const p=state.pets.find(p=>p.id===id);if(sellConfirmId!==id||rehomeBlock(p))return;syncAlbum(state);const home=p.home,price=rehomePrice(p);for(const child of state.pets.filter(q=>q.parents?.includes(id))){child.parentNames=child.parents.map((pid,i)=>state.pets.find(q=>q.id===pid)?.name||child.parentNames?.[i]||'Unknown')}state.pets=state.pets.filter(q=>q.id!==id);state.coins+=price;sellConfirmId='';selectedPet='';commit();renderHabitat(home);notify(p.name+' found a loving home! +'+price+' coins')}
// Mooncaps are an independently persisted magical resource. Completing a dig
// is idempotent, including when the player returns after its due time.
const MOONCAP_LEVEL=20,MOONCAP_DIG_MS=10000,MOONCAP_COOLDOWN=300000;
function normaliseMooncaps(s){for(const k of ['mooncaps','mooncapDigDue','mooncapNextDig'])s[k]=Number.isSafeInteger(s[k])&&s[k]>=0?s[k]:0}
function completeMooncapDig(s,now){if(!s.mooncapDigDue||now<s.mooncapDigDue)return false;s.mooncaps++;s.mooncapDigDue=0;return true}
function mooncapArt(){return '<div class="mooncap-art" role="img" aria-label="Glowing purple Mooncap mushroom">'+cutout('fawngiHab',5)+'</div>'}
function renderForage(){
 const now=Date.now(),digging=state.mooncapDigDue>now,waiting=state.mooncapNextDig>now;
 open('Kanna’s Mooncap hunt','<div class="care-hero"><div class="item-art">'+sprite(0)+'</div><div><h3>Let’s go digging!</h3><p>Mooncaps grow only in Petalveil. Feed one to a deer to discover a magical Fawngi.</p></div></div><div class="mooncap-stock">'+mooncapArt()+'<div><strong>Mooncap mushrooms</strong><p>'+state.mooncaps+' in your collection</p></div></div>'+(level()<MOONCAP_LEVEL?'<div class="notice">Unlocks at sanctuary level 20.</div>':!isMagic()?'<button class="primary wide" data-act="mooncapGo">Visit Petalveil</button>':digging?'<div class="notice">Kanna is sniffing and digging! <span class="countdown" data-care-due="'+state.mooncapDigDue+'">'+tripCountText(state.mooncapDigDue)+'</span></div>':waiting?'<div class="notice">Kanna is resting. Next dig in <span class="countdown" data-care-due="'+state.mooncapNextDig+'">'+tripCountText(state.mooncapNextDig)+'</span>.</div>':'<button class="primary wide" data-act="mooncapDig">Send Kanna digging</button>')+'<p class="hint">A hunt takes 10 seconds; Kanna can find one Mooncap every five minutes.</p><button class="soft-btn wide" data-act="findDeer">Visit your deer</button><button class="soft-btn wide" data-act="panel" data-key="quest">Kanna’s quests</button>','forage');
}
function startMooncapDig(){
 const now=Date.now();if(!isMagic()||level()<MOONCAP_LEVEL||state.mooncapDigDue||state.mooncapNextDig>now)return;
 state.mooncapDigDue=now+MOONCAP_DIG_MS;state.mooncapNextDig=now+MOONCAP_COOLDOWN;commit();playSfx('dig');renderForage();notify('Kanna is looking for a Mooncap!');
}
function fawngiHomes(){return habitatFor('fawngi').filter(h=>zoneOf(h)==='petalveil'&&usedSpace(h)<capacity(h))}
function mooncapBlock(p){
 if(!p||p.type!=='deer')return 'Choose a deer first.';
 if(level()<MOONCAP_LEVEL)return 'Unlocks at sanctuary level 20.';
 if(p.health||SanctuaryCare.atVet(p))return 'Wait until your deer is feeling better.';
 if(state.births.some(b=>b.parents.includes(p.id)))return 'Wait until the expected baby arrives.';
 if(state.mooncaps<1)return 'Ask Kanna to dig up a Mooncap in Petalveil.';
 if(!fawngiHomes().length)return 'Build a Mooncap grove in Petalveil with a free space first.';
 return '';
}
function mooncapCard(p){
 if(p.type!=='deer')return '';
 const reason=mooncapBlock(p);
 return '<div class="section"><h3>Magical transformation</h3><div class="mooncap-stock">'+mooncapArt()+'<div><strong>Mooncap mushroom</strong><p>'+state.mooncaps+' available · permanently transforms your deer into a Fawngi.</p></div></div>'+(reason?'<p class="hint">'+esc(reason)+'</p>':'')+'<button class="primary wide" data-act="mooncapAsk" data-id="'+p.id+'" '+(reason?'disabled':'')+'>Feed Mooncap mushroom</button>'+(level()>=MOONCAP_LEVEL?(state.mooncaps<1?'<button class="soft-btn wide" data-act="mooncapGo">Ask Kanna to forage</button>':'')+(!fawngiHomes().length?'<button class="soft-btn wide" data-act="mooncapBuild">Build a Mooncap grove</button>':''):'')+'</div>';
}
function renderDeerList(){const deer=state.pets.filter(p=>p.type==='deer');open('Your deer','<p>Choose a deer and feed it a magical Mooncap mushroom from Kanna. Its name, age and bond will stay the same.</p>'+(deer.length?deer.map(p=>petRow(p)).join(''):'<div class="notice">No deer yet. Deer adoption unlocks at level 7 in the woodland.</div><button class="primary wide" data-act="woodlandAdopt">Woodland adoption</button>')+'<button class="soft-btn wide" data-act="mooncapGo">Kanna’s Mooncap hunt</button>','deerList')}
function renderMooncapConfirm(id){
 const p=state.pets.find(p=>p.id===id);if(mooncapBlock(p))return renderPet(id);
 const homes=fawngiHomes();open('Feed a Mooncap','<div class="hero-pet">'+sprite(petSprite(p))+'</div><div class="mooncap-stock">'+mooncapArt()+'<p>Feed '+esc(p.name)+' one Mooncap? This permanent transformation moves your deer to Petalveil and keeps its age, name and bond.</p></div><label class="select-row">New home<select id="mooncapHome" class="form-text">'+homes.map(h=>'<option value="'+h.id+'">Mooncap grove · '+(h.x+1)+', '+(h.y+1)+' · '+usedSpace(h)+'/'+capacity(h)+'</option>').join('')+'</select></label><div class="choices"><button class="soft-btn" data-act="mooncapCancel" data-id="'+id+'">Not yet</button><button class="primary" data-act="mooncapTransform" data-id="'+id+'">Feed &amp; transform</button></div>','mooncapConfirm');
}
function transformDeer(id,homeId){
 const p=state.pets.find(p=>p.id===id),reason=mooncapBlock(p),home=fawngiHomes().find(h=>h.id===homeId);
 if(reason||!home){notify(reason||'Choose a grove with free space.');if(p)renderPet(id);return false}
 syncAlbum(state);state.mooncaps--;p.type='fawngi';p.home=home.id;const key='fawngi:'+p.color;if(!state.discovered.includes(key))state.discovered.push(key);commit();enterZone('petalveil');playSfx('magic');renderPet(id);notify(p.name+' transformed into a Fawngi!');return true;
}
function renderPet(id){let p=state.pets.find(p=>p.id===id);if(!p){renderPanel('animals');return}if(SanctuaryCare.atVet(p)){renderVet();return}if(selectedPet!==id){growConfirmId='';sellConfirmId=''}selectedPet=id;let s=SPECIES[p.type],home=state.objects.find(o=>o.id===p.home),destinations=habitatFor(petHomeType(p)).filter(h=>h.id!==p.home&&usedSpace(h)<capacity(h)),expecting=state.births.some(b=>b.parents.includes(p.id));open(p.name,' <div class="hero-pet" id="petHero">'+sprite(petSprite(p))+'<span class="hero-name">'+(p.sex==='F'?'Female':'Male')+' · '+petAgeLabel(p)+'</span></div><div class="row-between" style="margin-top:8px"><strong>'+petSpeciesName(p)+'</strong><span class="tag pink">'+petColourName(p)+'</span></div>'+healthBadge(p)+(p.health?'<button class="soft-btn wide staff-action" data-act="panel" data-key="vet">Visit Dr. Clover</button>':'')+growthCard(p)+(p.type==='axolotl'&&!SanctuaryCove.validForm(p)?'<p class="morph-note">'+esc(AX_MORPHS[p.color]?.desc||'')+'</p>':'')+'<div class="row-between" style="margin-top:12px"><strong>Bonding</strong><span><span class="ui-icon ui-star inline-icon" role="img" aria-label="Bonding stars"></span> '+Math.floor(p.bond/20)+'</span></div><div class="pet-progress"><i style="width:'+(p.bond%20)*5+'%"></i></div><div class="hint">'+(20-p.bond%20)+' care points to your next bonding milestone</div><div class="care-grid"><button class="soft-btn" data-act="care" data-care="feed">'+uiIcon(feedIcon(p.type),'care-icon',s.food)+'Feed</button><button class="soft-btn" data-act="care" data-care="pet"><span class="ui-icon ui-heart care-icon" aria-hidden="true"></span>Pet &amp; bond</button><button class="soft-btn" data-act="care" data-care="play"><span class="ui-icon ui-teddy care-icon" aria-hidden="true"></span>Play</button><button class="soft-btn" data-act="care" data-care="groom"><span class="ui-icon ui-bubbles care-icon" aria-hidden="true"></span>Groom</button></div><p class="hint">Feeding, petting and grooming each reward a star on completion. Grooming and petting also earn 5 bond points and 12 coins.</p><label class="select-row">Name<input class="form-text" id="petName" value="'+esc(p.name)+'" maxlength="24"></label><button class="soft-btn wide" data-act="renamePet">Rename</button>'+ (breedableAdult(p)?'<button class="soft-btn wide" style="margin-top:8px" data-act="breedPet" data-id="'+esc(p.id)+'">Breed '+esc(p.name)+'</button>':'')+(home?'<button class="primary wide" style="margin-top:8px" data-act="habitat" data-id="'+home.id+'">Visit habitat</button>':'')+(destinations.length&&!expecting?'<div class="section"><h3>Relocate animal</h3><select id="petDestination" class="form-text" aria-label="New habitat">'+destinations.map(h=>'<option value="'+h.id+'">'+esc(SPECIES[h.type].habitat)+' · '+(h.x+1)+', '+(h.y+1)+' · '+usedSpace(h)+'/'+capacity(h)+'</option>').join('')+'</select><button class="soft-btn wide" data-act="relocatePet">Move to this habitat</button></div>':'')+(p.parents?'<div class="section"><strong>Family tree</strong><p>Parents: '+p.parents.map((id,i)=>esc(state.pets.find(a=>a.id===id)?.name||p.parentNames?.[i]||'Unknown')).join(' & ')+'</p></div>':'')+mooncapCard(p)+(SanctuaryCove.compatible(p.type)&&portalAvailable()?'<div class="section"><h3>Gemstone magic</h3><p class="hint">'+(SanctuaryCove.validForm(p)?'Magical form: '+SanctuaryCove.formName(p.gemForm,p.type):'Discover a magical appearance at Moonpearl Cove!')+'</p><button class="soft-btn wide" data-act="covePet" data-id="'+esc(p.id)+'">Visit Nerielle</button></div>':'')+rehomeCard(p),'pet')}
function renderStorage(){
 const homes=storedHabitats();
 open('Enclosure storage','<p>Temporarily keep enclosures here while you redesign. Their animals, upgrades and expected babies stay together. Return them to their original sanctuary for free whenever you like.</p>'+(homes.length?homes.map(o=>'<article class="item"><div class="item-art">'+habitatArt(o.type,o.level)+'</div><div class="item-detail"><strong>'+esc(SPECIES[o.type].habitat)+'</strong><small>Level '+o.level+' · '+usedSpace(o)+'/'+capacity(o)+' residents · '+(zoneOf(o)==='petalveil'?'Petalveil':'Woodland')+'</small><small>'+plotText({...o,roomy:true,grand:true,compact:false,plotLevel:o.level,scaleLayout:SCALE_LAYOUT_VERSION})+' plots</small><div class="choices"><button class="soft-btn small" data-act="habitat" data-id="'+esc(o.id)+'">Residents</button><button class="primary small" data-act="restoreStored" data-id="'+esc(o.id)+'">Place enclosure</button></div></div></article>').join(''):'<div class="empty">Nothing stored yet. Tap any completed habitat and choose Store enclosure.</div>')+'<button class="soft-btn wide" data-act="panel" data-key="build">Back to Build</button>','storage');
}
function renderStoredHabitat(o){
 const residents=animalsIn(o.id);
 open(SPECIES[o.type].habitat,'<div class="habitat-hero">'+habitatArt(o.type,o.level)+'<span class="hero-name">Level '+o.level+' · In storage</span></div><div class="notice">Your enclosure and residents are safe. Care for animals here or place this home back on the map.</div><button class="primary wide" data-act="restoreStored" data-id="'+esc(o.id)+'">Place enclosure for free</button><button class="soft-btn wide" data-act="panel" data-key="storage">Back to storage</button><h3>Residents</h3>'+residents.map(p=>petRow(p)).join('')+(residents.length?'':'<p>No residents yet.</p>'),'habitat');
}
function storeHabitat(o){
 if(!o||o.stored||o.kind!=='habitat'||o.construction||o.autoClean){notify('Wait until the enclosure is ready and any worker has finished.');return false}
 o.stored=true;commit();renderStorage();notify('Enclosure and residents moved safely into storage.');return true;
}
// Free land is only granted for existing homes that otherwise cannot fit.
function ensureOwnedLand(o,target){
 const original=zoneSize(),objects=zoneObjects();
 const site=scaleSite(objects,o,original,target);
 if(site.pos&&site.size>original){const key=isMagic()?'scaleFreePetalveil':'scaleFreeWoodland';state[key]=Math.max(0,Number.isSafeInteger(state[key])?state[key]:0)+site.size-original;if(isMagic())state.magicSize=site.size;else state.size=site.size;commit();notify('Extra grassland unlocked for free to fit your enclosure!')}
 return {...site,grew:site.size>original};
}
function renderHabitat(id){
 let o=state.objects.find(x=>x.id===id);if(!o)return closePanel();if(o.construction)return renderConstruction(id);selectedHabitat=id;if(o.stored)return renderStoredHabitat(o);
 let sp=SPECIES[o.type],residents=animalsIn(id),cost=2*o.level,coin=70*o.level,cap=capacity(o),occupied=usedSpace(o);
 let stage=['','Starter','Cosy','Deluxe','Luxury','Paradise'];
 let next={...o,plotLevel:Math.min(5,o.level+1),compact:false,roomy:true,grand:true,scaleLayout:SCALE_LAYOUT_VERSION};
 let needsSpace=o.compact||plotLevel(o)<o.level||!o.roomy||o.scaleLayout!==SCALE_LAYOUT_VERSION||(LARGE_HOMES.has(o.type)&&!o.grand),fullSize={...o,plotLevel:o.level,compact:false,roomy:true,grand:true,scaleLayout:SCALE_LAYOUT_VERSION};
 let pending=state.births.filter(b=>b.home===o.id).length;
 let inPlace=o.level<5&&nearestPlot(zoneObjects(),o,zoneSize(),next,true);
 let canBreed=residents.some(breedableAdult);
 open(sp.habitat,'<div class="habitat-hero">'+habitatArt(o.type,o.level)+'<span class="hero-name">Level '+o.level+' · '+stage[o.level]+'</span></div><div class="row-between" style="margin-top:8px"><strong>'+UPGRADE_DESCS[o.type][o.level-1]+'</strong><span class="tag green">'+occupied+'/'+cap+'</span></div><div class="habitat-stats"><div><small>Land area</small><strong>'+plotText(o)+' plots</strong></div><div><small>Capacity</small><strong>'+cap+' residents</strong></div></div><p class="hint">'+(pending?pending+' '+(pending===1?'baby expected':'babies expected')+' · ':'')+(['gemrabbit','gemfox','gemaxolotl','gemwolf','gembutterfly'].includes(o.type)?'All six gemstone forms and their baby versions can share this home.':'Adopt up to '+(cap-1)+' adults; keep one space for a baby. Grown residents can stay.')+'</p>'+
 donationNotice(o)+cleaningNotice(o)+
 (occupied>cap?'<div class="notice">Existing residents are safe. Expand this home or relocate an animal to free space.</div>':'')+
 (needsSpace?'<div class="notice">You already earned this level. Expand to '+plotText(fullSize)+' and '+tier(o.level).capacity+' spaces for free.<button class="primary wide" style="margin-top:8px" data-act="resizeHabitat">Expand existing habitat</button></div>':'')+
 (o.level<5?'<div class="item next-upgrade"><div class="item-art">'+habitatArt(o.type,o.level+1)+'</div><div class="item-detail"><strong>Next: '+stage[o.level+1]+'</strong><small>'+UPGRADE_DESCS[o.type][o.level]+'</small><small><b>'+plotText(next)+' plots · '+tier(o.level+1).capacity+' residents</b></small><small>'+(inPlace?'Expands in place':'Choose a larger clear plot to upgrade')+'</small>'+constructionNote(o.type,o.level+1,true)+'<button class="primary small" data-act="upgrade" '+(state.stars<cost||state.coins<coin||buildBlock(o.type,o.level+1,true)?'disabled':'')+'>Upgrade · '+uiIcon('star','inline-icon','Bonding stars')+' '+cost+' · '+uiIcon('coin','inline-icon','Coins')+' '+coin+'</button></div></div>':'<div class="notice">Paradise habitat complete!</div>')+
 '<div class="choices"><button class="soft-btn" data-act="move" data-id="'+o.id+'">Move</button><button class="soft-btn" data-act="storeHabitat" data-id="'+o.id+'" '+(o.autoClean?'disabled':'')+'>Store enclosure</button><button class="soft-btn" data-act="focusHabitat" data-id="'+o.id+'">Find on map</button><button class="soft-btn" data-act="rotateObj" data-id="'+o.id+'"><span class="control-icon control-rotate" aria-hidden="true"></span> Rotate</button></div><h3>Residents</h3>'+residents.map(p=>petRow(p,true)).join('')+(residents.length?'':'<div class="empty">This home is ready for an animal.</div>')+
 (['gemrabbit','gemfox','gemaxolotl','gemwolf','gembutterfly'].includes(o.type)?'<button class="primary wide" data-act="panel" data-key="cove">Visit Nerielle for gemstone magic</button>':o.type==='fawngi'?(occupied<cap?'<button class="primary wide" data-act="findDeer">Find a deer to transform</button>':'<p class="hint">This grove is full. Upgrade or move a resident to make space.</p>'):((HYBRID_TYPES.includes(o.type)?occupied<cap:canAdopt(o))?(HYBRID_TYPES.includes(o.type)?'<button class="primary wide" data-act="selectHybrid" data-type="'+o.type+'">Crossbreeding nursery</button>':'<button class="primary wide" data-act="adoptHere" data-type="'+o.type+'" data-id="'+esc(o.id)+'">Adopt '+(/^[aeiou]/i.test(sp.name)?'an ':'a ')+sp.name.toLowerCase()+'</button>'):'<p class="hint">'+(occupied>=cap?'This habitat is full. Upgrade or move a resident to make space.':'The remaining space is reserved for a baby.')+'</p>'))+
 (![...HYBRID_TYPES,'fawngi'].includes(o.type)&&canBreed?'<button class="soft-btn wide" style="margin-top:8px" data-act="breedHere" data-id="'+o.id+'">Breed '+sp.name.toLowerCase()+'</button>':''),'habitat')
}

let journalReturn='breed',journalSpecies='all';
function journalButton(){return '<button class="soft-btn wide journal-button" data-act="journalOpen">Breeding journal · '+historyGroups(state).length+' combinations</button>'}
function pairJournal(type,a,b){
 const parents=[breedingAppearance(a),breedingAppearance(b)];if(parents.some(p=>!p))return '';
 const key=combinationKey(type,parents),records=state.breedingHistory.filter(r=>combinationKey(r.type,r.parents)===key);
 return '<p class="notice journal-pair">'+(records.length?'Already tried · '+records.length+' '+(records.length===1?'baby':'babies')+' born. See your journal for recorded colours.':'New combination! Nothing has been discovered from this match yet.')+'</p>';
}
function journalAnimal(p,baby=false){
 return '<div class="journal-animal"><div class="item-art">'+sprite(petSprite({...p,baby}))+'</div><strong>'+esc(petSpeciesName(p))+'</strong><small>'+esc(petColourName(p))+'</small></div>';
}
function renderBreedingJournal(){
 const all=historyGroups(state),types=[...new Set(all.map(g=>g.type))].sort((a,b)=>SPECIES[a].name.localeCompare(SPECIES[b].name));
 if(journalSpecies!=='all'&&!types.includes(journalSpecies))journalSpecies='all';
 const groups=historyGroups(state,journalSpecies);
 open('Breeding journal','<button class="soft-btn wide" data-act="panel" data-key="'+journalReturn+'">Back to '+(journalReturn==='hybrid'?'crossbreeding nursery':journalReturn==='nursery'?'nursery':journalReturn==='collection'?'scrapbook':'breeding centre')+'</button><p>Completed matches are recorded here, even if parents or babies are rehomed. New varieties stay secret until birth. Earlier matches are included when both parent colours are still known.</p><div class="row-between"><strong>'+all.length+' '+(all.length===1?'combination':'combinations')+'</strong><span class="tag green">'+state.breedingHistory.length+' babies recorded</span></div><label class="select-row">Filter offspring<select id="journalSpecies" class="form-text"><option value="all">All species</option>'+types.map(t=>'<option value="'+t+'" '+(t===journalSpecies?'selected':'')+'>'+esc(SPECIES[t].name)+'</option>').join('')+'</select></label>'+ (groups.length?groups.map(g=>'<article class="journal-card"><div class="row-between"><strong>'+esc(SPECIES[g.type].name)+'</strong><span class="tag">'+g.count+' '+(g.count===1?'birth':'births')+'</span></div><div class="journal-parents">'+journalAnimal(g.parents[0])+'<span class="ui-icon ui-hearts match-icon" aria-hidden="true"></span>'+journalAnimal(g.parents[1])+'</div><h3>Discovered offspring</h3><div class="journal-outcomes">'+[...g.outcomes].map(([color,count])=>'<div>'+journalAnimal({type:g.type,color,sex:'F'},true)+'<small class="tag green">'+count+' born</small></div>').join('')+'</div></article>').join(''):'<div class="empty">Your first little surprise will be added when it arrives. Try different parent colours to discover new combinations!</div>'),'journal');
}
function birthRow(b){let left=Math.max(0,Math.ceil((b.due-Date.now())/1000));return '<article class="nursery-card"><div class="item"><div class="item-art mystery-baby"><span class="ui-icon ui-heart" aria-hidden="true"></span><b aria-label="Mystery baby">?</b></div><div class="item-detail"><strong>'+esc(SPECIES[b.type].name)+' · surprise '+(WILDLIFE_TYPES.includes(b.type)?WILDLIFE_AGES[b.type].toLowerCase():REPTILE_TYPES.includes(b.type)?(b.type==='boaConstrictor'?'baby':'hatchling'):['unicorn','horse','zebra'].includes(b.type)?'foal':(b.type==='pomacorn'||DOG_BREEDS.includes(b.type))?'puppy':NEW_LARGE_RESIDENTS.includes(b.type)?({dachshund:'puppy',eagle:'eaglet',narwhal:'calf'}[b.type]):NEW_RESIDENTS.includes(b.type)?({hedgehog:'hoglet',squid:'hatchling',chicken:'chick',pigeon:'squab'}[b.type]):b.type==='butterfly'?'caterpillar':b.type==='ladybug'?'larva':b.type==='tortoise'?'hatchling':['wolf','husky'].includes(b.type)?'puppy':['polar','panda','forestbear','leopard','tiger'].includes(b.type)?'cub':b.type==='koala'?'joey':['elephant','giraffe','rhino','hippo'].includes(b.type)?'calf':b.type==='chimp'?'infant':'baby')+'</strong><small>'+esc((b.parentNames||[]).join(' & '))+'</small><small>Colour and appearance revealed at birth.</small><span data-due="'+b.due+'" class="countdown">'+fmt(left)+'</span></div></div>'+boostButtons(SanctuaryCare.NURSERY,'boostBirth',b.id)+'</article>'}
const fmt=s=>Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
function sameSpeciesPair(f,m){return !!f&&!!m&&f.type===m.type&&!['bunseal','flutterfox','fawngi','unicorn','pomacorn'].includes(f.type)&&(!['butterfly','ladybug','tortoise','eagle'].includes(f.type)||f.color===m.color)}
function offspringColor(f,m){
 if(f.type==='horse'){const chosen=Math.random()<.5?f:m,options=horseColours(horseVariant(chosen.color).breed);return Math.random()<.13?options[Math.floor(Math.random()*options.length)]:chosen.color}
 if(f.type==='dachshund'){const parent=Math.random()<.5?f:m;return Math.random()<.12?Math.floor(parent.color/4)*4+Math.floor(Math.random()*4):parent.color}
 if(f.type==='chicken'){
  const chosen=Math.random()<.5?f:m,other=chosen===f?m:f,breed=chickenBreed(chosen.color),palette=CHICKEN_PALETTES[breed];
  if(Math.random()<.13)return chickenColor(breed,Math.floor(Math.random()*palette.length));
  const inherited=palette.indexOf(CHICKEN_PALETTES[chickenBreed(other.color)][chickenCoat(other.color)]);
  return chickenColor(breed,inherited>=0&&Math.random()<.5?inherited:chickenCoat(chosen.color));
 }
 if(f.type==='guineapig'){const breed=Math.random()<.5?guineaBreed(f.color):guineaBreed(m.color);const coat=Math.random()<.5?f.color%4:m.color%4;return breed*4+coat}

 if(['butterfly','ladybug','tortoise','eagle'].includes(f.type))return f.color;
 if(f.type==='uprightRabbit'){
  const breed=Math.random()<.5?uprightBreed(f.color):uprightBreed(m.color);
  const coat=Math.random()<.5?f.color%3:m.color%3;
  return breed*3+coat;
 }
 if(f.type!=='axolotl')return Math.random()<.13?Math.floor(Math.random()*SPECIES[f.type].colors.length):(Math.random()<.5?f.color:m.color);
 // Earlier, retired morphs keep their appearances but new babies use the six current colours.
 const ca=AX_LEGACY_BASE[f.color]??0,cb=AX_LEGACY_BASE[m.color]??0;
 if(Math.random()<.15)return AX_AVAILABLE[Math.floor(Math.random()*AX_AVAILABLE.length)];
 return Math.random()<.5?ca:cb;
}
function breedableAdult(p){return !!p&&!!SPECIES[p.type]&&!['bunseal','flutterfox','fawngi','unicorn','pomacorn'].includes(p.type)&&!isBaby(p)&&(p.sex==='F'||p.sex==='M')}
function breedingUnavailable(p){
 if(!p)return 'This animal is no longer at your sanctuary.';
 if(!breedableAdult(p))return 'This animal cannot breed yet.';
 if(SanctuaryCare.atVet(p))return 'This animal is receiving veterinary treatment.';
 if(isStoredPet(p))return 'Restore this animal’s habitat before breeding.';
 if(state.births.some(b=>b.parents.includes(p.id)))return 'This animal already has a baby on the way.';
 return '';
}
function breedingRoom(f){
 const home=breedingHomeFor(f);
 return !!home&&!home.stored&&!home.construction&&usedSpace(home)<capacity(home);
}
function breedingPartners(p){
 if(breedingUnavailable(p))return [];
 return state.pets.filter(m=>m.id!==p.id&&m.sex!==p.sex&&!breedingUnavailable(m)&&sameSpeciesPair(p,m)&&breedingRoom(p.sex==='F'?p:m));
}
function resetBreedFocus(){breedFocus='';breedF='';breedM=''}
function focusBreeding(p){
 if(!p||!breedableAdult(p))return;
 resetBreedFocus();breedFocus=p.id;
 if(p.sex==='F')breedF=p.id;else breedM=p.id;
 renderBreed();
}
function breedOption(p,selected){return '<option value="'+esc(p.id)+'" '+(p.id===selected?'selected':'')+'>'+esc(p.name)+' · '+esc(petSpeciesName(p))+' · '+esc(petColourName(p))+'</option>'}
function breedSelect(label,id,options,selected){return '<label class="select-row">'+label+'<select id="'+id+'" class="form-text">'+options.map(p=>breedOption(p,selected)).join('')+'</select></label>'}
function renderBreed(){
 const focused=state.pets.find(p=>p.id===breedFocus);
 let females=[],males=[],f,m,fields='',message='';
 if(breedFocus){
  if(!focused){
   fields='<div class="notice">This animal is no longer at your sanctuary.</div>';
   breedF=breedM='';
  }else{
   const partners=breedingPartners(focused),reason=breedingUnavailable(focused);
   const partnerSex=focused.sex==='F'?'Male':'Female';
   fields='<div class="item"><div class="item-art">'+sprite(petSprite(focused))+'</div><div class="item-detail"><strong>'+esc(focused.name)+' · '+(focused.sex==='F'?'Female':'Male')+'</strong><small>'+esc(petSpeciesName(focused))+' · '+esc(petColourName(focused))+'</small><small>Selected animal</small></div></div>';
   if(focused.sex==='F'){
    breedF=focused.id;if(!partners.some(p=>p.id===breedM))breedM=partners[0]?.id||'';
    f=focused;m=partners.find(p=>p.id===breedM);
   }else{
    breedM=focused.id;if(!partners.some(p=>p.id===breedF))breedF=partners[0]?.id||'';
    m=focused;f=partners.find(p=>p.id===breedF);
   }
   message=reason||(!partners.length?(focused.sex==='F'&&!breedingRoom(focused)?'A regular habitat with a free baby space is needed.':'No available compatible '+partnerSex.toLowerCase()+' partners. Adopt an eligible mate or wait until one is available with room for a baby.'):'');
   fields+=partners.length?breedSelect(partnerSex+' partner',focused.sex==='F'?'maleSel':'femaleSel',partners,focused.sex==='F'?breedM:breedF):'<div class="notice">'+esc(message)+'</div>';
  }
  fields+='<button class="soft-btn wide" data-act="breedAll">Browse all breeding animals</button>';
 }else{
  females=state.pets.filter(p=>p.sex==='F'&&!breedingUnavailable(p));
  if(!females.some(p=>p.id===breedF))breedF=females[0]?.id||'';
  f=females.find(p=>p.id===breedF);
  males=breedingPartners(f);
  if(!males.some(p=>p.id===breedM))breedM=males[0]?.id||'';
  m=males.find(p=>p.id===breedM);
  fields=females.length?breedSelect('Female','femaleSel',females,breedF):'<div class="notice">Adopt an available female adult first.</div>';
  message=f&&!breedingRoom(f)?'A regular habitat with a free baby space is needed.':'No available compatible male partners.';
  fields+=males.length?breedSelect('Male','maleSel',males,breedM):'<div class="notice">'+esc(message)+'</div>';
 }
 const ready=!!f&&!!m&&breedingPartners(f).some(p=>p.id===m.id);
 const upcoming=state.births.filter(b=>!b.crossbreed&&(!breedFocus||b.parents.includes(breedFocus)));
 const match=ready?'<div style="display:flex;justify-content:center;align-items:center;gap:6px"><div class="item-art">'+sprite(petSprite(f))+'</div><span class="ui-icon ui-hearts match-icon" aria-hidden="true"></span><div class="item-art">'+sprite(petSprite(m))+'</div></div>'+pairJournal(f.type,f,m)+'<p class="hint">Baby arrives in 45 seconds. The nursery will care for your new baby in its natural habitat.</p><button class="primary wide" data-act="breed" '+(state.coins<60?'disabled':'')+'>Start match · <span class="ui-icon ui-coin inline-icon" role="img" aria-label="Coins"></span> 60</button>':'<button class="soft-btn wide" data-act="panel" data-key="adopt">Visit adoption centre</button>';
 open('Breeding centre',(breedFocus?'<p>Select an available compatible partner. The baby’s appearance stays a surprise until birth.</p>':'<p>Choose compatible opposite-sex adults. The baby’s appearance stays a surprise until birth. Bantam chicken, guinea pig and upright-eared rabbit breeds can match, while butterflies, ladybugs, tortoises and eagles need a mate of the same variety.</p><button class="soft-btn wide" data-act="enterMagic" data-nursery="1" '+(!portalAvailable()?'disabled':'')+'><span class="ui-icon ui-portal inline-icon" aria-hidden="true"></span> '+(portalAvailable()?'Magical crossbreeding nursery':'Magical nursery · Level '+SanctuaryStaff.PORTAL_LEVEL)+'</button>')+fields+match+journalButton()+'<div class="section"><h3>Expecting</h3>'+(!breedFocus?nurseryOverview():'')+(upcoming.map(b=>birthRow(b)).join('')||'<p>No babies on the way yet.</p>')+'</div>','breed');
}
const CROSS_COST=90,CROSS_DELAY=45000;
function hybridLikely(rabbit,ax){
 if(!rabbit||!ax)return 0;
 const color=AX_LEGACY_BASE[ax.color]??ax.color;
 return color===4||color===24?1:(rabbit.color===2||color===6?2:0);
}
function hybridColour(rabbit,ax){const likely=hybridLikely(rabbit,ax),roll=Math.random();return roll<.7?likely:(likely+(roll<.85?1:2))%3}
function validHybridPair(rabbit,ax,type=hybridType){return !!HYBRID_RECIPES[type]&&rabbit?.type===HYBRID_RECIPES[type].first&&ax?.type===HYBRID_RECIPES[type].second&&rabbit.sex!==ax.sex&&!isBaby(rabbit)&&!isBaby(ax)&&!SanctuaryCare.atVet(rabbit)&&!SanctuaryCare.atVet(ax)&&!isStoredPet(rabbit)&&!isStoredPet(ax)}
function pairBusy(rabbit,ax){return !!rabbit&&!!ax&&state.births.some(b=>b.parents.includes(rabbit.id)||b.parents.includes(ax.id))}
function renderHybrid(){
 const previousScroll=currentPanel==='hybrid'?panel.querySelector('.panel-body')?.scrollTop||0:0;
 if(!isMagic()){enterZone('petalveil',true);return}
 const recipe=HYBRID_RECIPES[hybridType],sp=SPECIES[hybridType],other=recipe.second,rabbitType=recipe.first,cost=recipe.cost;
 const rabbits=state.pets.filter(p=>p.type===rabbitType&&!isBaby(p)&&!SanctuaryCare.atVet(p)&&!isStoredPet(p));
 if(!rabbits.some(p=>p.id===hybridRabbit))hybridRabbit=(rabbits.find(r=>state.pets.some(a=>a.type===other&&!isBaby(a)&&!SanctuaryCare.atVet(a)&&!isStoredPet(a)&&a.sex!==r.sex))||rabbits[0])?.id||'';
 const r=rabbits.find(p=>p.id===hybridRabbit);
 const axs=state.pets.filter(p=>p.type===other&&!isBaby(p)&&!SanctuaryCare.atVet(p)&&!isStoredPet(p)&&(!r||p.sex!==r.sex));
 if(!axs.some(p=>p.id===hybridAx))hybridAx=axs[0]?.id||'';
 const ax=axs.find(p=>p.id===hybridAx);
 const homes=habitatFor(hybridType).filter(h=>zoneOf(h)==='petalveil'&&usedSpace(h)<capacity(h));
 if(!homes.some(h=>h.id===hybridHome))hybridHome=homes[0]?.id||'';
 const home=homes.find(h=>h.id===hybridHome),busy=pairBusy(r,ax);
 const choice=(label,id,arr,selected,empty)=>'<label class="select-row">'+label+'<select class="form-text" id="'+id+'" '+(!arr.length?'disabled':'')+'>'+ (arr.length?arr.map(p=>'<option value="'+p.id+'" '+(p.id===selected?'selected':'')+'>'+esc(p.name)+' · '+(p.sex==='F'?'Female':'Male')+' '+esc(SPECIES[p.type].colors[p.color])+'</option>').join(''):'<option>'+empty+'</option>')+'</select></label>';
 const pending=state.births.filter(b=>b.crossbreed);
 const residents=state.pets.filter(p=>p.type===hybridType);
 let message=!speciesUnlocked(hybridType)?'Unlocks at sanctuary level '+SanctuaryStaff.requiredLevel(hybridType)+'.':!r||!ax?'You need an adult '+SPECIES[rabbitType].name.toLowerCase()+' and an opposite-sex adult '+other+' from the woodland.':busy?'One of these parents is already expecting a baby.':!home?'Build a '+sp.habitat+' to reserve room for the baby.':state.coins<cost?'Save '+cost+' coins to begin the match.':'Your '+sp.name+' arrives in 45 seconds. Both parents stay in their own homes.';
 open('Crossbreeding nursery','<button class="soft-btn wide" data-act="panel" data-key="breed">Same-species breeding centre</button><div class="magical-nursery-hero">'+magicBuilding(0)+'</div><div class="choices">'+HYBRID_TYPES.map(type=>'<button class="choice '+(type===hybridType?'selected':'')+'" data-act="selectHybrid" data-type="'+type+'">'+SPECIES[type].name+(!speciesUnlocked(type)?' · Lv. '+SanctuaryStaff.requiredLevel(type):'')+'</button>').join('')+'</div><div class="nursery-title"><strong>'+sp.name+'</strong><span class="tag pink">Magical species</span></div><p>Match '+recipe.match+' in Petalveil’s magical nursery.</p>'+
 choice(recipe.firstLabel+' parent','hybridRabbit',rabbits,hybridRabbit,'No adult '+SPECIES[rabbitType].name.toLowerCase())+choice(recipe.secondLabel+' parent','hybridAx',axs,hybridAx,'No opposite-sex adult '+SPECIES[other].name.toLowerCase())+
 '<div class="hybrid-match"><div class="parent-art">'+(r?sprite(petSprite(r)):sprite(SPECIES[rabbitType].sprites[0]))+'</div><span class="ui-icon ui-hearts match-icon" aria-hidden="true"></span><div class="parent-art">'+(ax?sprite(petSprite(ax)):sprite(SPECIES[other].sprites[0]))+'</div></div><div class="hybrid-preview"><div class="mystery-baby"><span class="ui-icon ui-heart" aria-hidden="true"></span><b aria-label="Mystery baby">?</b></div><div><strong>A little surprise</strong><small>Discover your baby when it arrives!</small></div></div>'+pairJournal(hybridType,r,ax)+journalButton()+
 (home?'<label class="select-row">Baby’s home<select class="form-text" id="hybridHome">'+homes.map(h=>'<option value="'+h.id+'" '+(h.id===hybridHome?'selected':'')+'>'+sp.habitat+' · '+(h.x+1)+', '+(h.y+1)+' · '+usedSpace(h)+'/'+capacity(h)+'</option>').join('')+'</select></label>':'<button class="soft-btn wide" data-act="place" data-kind="habitat" data-type="'+hybridType+'" '+(buildBlock(hybridType)||state.coins<sp.buildCost||state.wood<2?'disabled':'')+'>Build '+sp.habitat+' · <span class="ui-icon ui-coin inline-icon" aria-label="Coins"></span> '+sp.buildCost+'</button>')+
 '<p class="notice">'+message+'</p><button class="primary wide" data-act="crossbreed" '+(!speciesUnlocked(hybridType)||!validHybridPair(r,ax)||busy||!home||state.coins<cost?'disabled':'')+'>Start magical match · <span class="ui-icon ui-coin inline-icon" aria-label="Coins"></span> '+cost+'</button>'+
 (!r||!ax?'<button class="soft-btn wide" style="margin-top:6px" data-act="woodlandAdopt">Visit woodland adoption centre</button>':'')+
 '<div class="section" id="hybridBassinets"><h3>Nursery bassinets</h3>'+nurseryOverview()+(pending.length?pending.map(b=>birthRow(b)).join(''):'<div class="empty">The little bassinets are ready.</div>')+'</div><div class="section"><h3>Your '+sp.name+'s</h3>'+(residents.length?residents.map(p=>petRow(p,true)).join(''):'<p>No '+sp.name+'s yet.</p>')+'</div>','hybrid');
 if(previousScroll)panel.querySelector('.panel-body').scrollTop=previousScroll;
}
function flutterfoxColour(fox,butterfly){return (fox?.color===1?6:0)+(Number.isInteger(butterfly?.color)?butterfly.color:0)}
function bunsealLikely(r,a){if(!r||!a)return 0;return r.color%3===1?2:r.color%3===2||a.color===0?1:0}
// Inherit a common coat from the land parent and the narwhal’s pearly/grey tones;
 // rarer rose and lavender magic is discoverable even from the same pairing.
function hornedHybridColour(type,land,narwhal,roll=Math.random()){
 const primary=type==='unicorn'?(land.color===1?0:narwhal.color===2?3:0):(land.color===1?1:land.color===2?3:0);
 if(roll<.55)return primary;
 if(roll<.73)return 2;
 if(roll<.88)return type==='unicorn'?1:(primary===1?0:1);
 return primary===3?0:3;
}
function startHybrid(){
 const r=state.pets.find(p=>p.id===hybridRabbit),ax=state.pets.find(p=>p.id===hybridAx),home=state.objects.find(h=>h.id===hybridHome);
 const flutter=hybridType==='flutterfox',bun=hybridType==='bunseal',cost=HYBRID_RECIPES[hybridType].cost;
 if(!isMagic()||!speciesUnlocked(hybridType)||!validHybridPair(r,ax)||pairBusy(r,ax)||!home||home.stored||home.construction||home.type!==hybridType||zoneOf(home)!=='petalveil'||home.kind!=='habitat'||usedSpace(home)>=capacity(home)||state.coins<cost)return;
 state.coins-=cost;
 const roll=Math.random(),likely=bunsealLikely(r,ax);
 const color=['unicorn','pomacorn'].includes(hybridType)?hornedHybridColour(hybridType,r,ax,roll):flutter?flutterfoxColour(r,ax):bun?(roll<.7?likely:(likely+(roll<.85?1:2))%3):hybridColour(r,ax);const parents=r.sex==='F'?[r,ax]:[ax,r];
 state.births.push({id:uid(),type:hybridType,home:home.id,color,sex:Math.random()<.5?'F':'M',parents:parents.map(p=>p.id),parentNames:parents.map(p=>p.name),parentAppearances:parents.map(breedingAppearance),due:Date.now()+CROSS_DELAY,crossbreed:true});
 earn(0,15);commit();playSfx('magic');renderHybrid();$('hybridBassinets')?.scrollIntoView({block:'nearest',behavior:'smooth'});notify('A magical '+SPECIES[hybridType].name+' baby is on the way!');
}
let careStamp=0;
// Both regular care and the completed mini-game use the same saved reward path.
function awardCare(p,petting=false){
 const before=Math.floor(p.bond/20);p.bond+=5;
 const stars=petting?1:Math.floor(p.bond/20)-before;
 state.careCount++;earn(12,3,stars,0);careStamp=Date.now();commit();if(stars)playSfx('star',{channel:'reward'});return stars;
}
// Distance is measured only along the pet silhouette, not by taps or by waiting.
const PET_STROKE_STEPS=6;
function strokeDistance(a,b,isOnPet){
 const dx=b.x-a.x,dy=b.y-a.y,len=Math.hypot(dx,dy);
 if(len<2.5)return 0;
 const steps=Math.max(1,Math.ceil(len/7));
 let onPet=0;
 for(let i=0;i<steps;i++){const t=(i+.5)/steps;if(isOnPet(a.x+dx*t,a.y+dy*t))onPet++}
 return len*onPet/steps;
}
function pettingGoal(w,h){return Math.max(1100,3.8*(w+h)/2)}
let pettingSession=null;
const pettingDialog=$('pettingDialog'),pettingCanvas=$('pettingCanvas'),pettingStage=$('pettingStage');
const pettingContext=pettingCanvas.getContext('2d',{willReadFrequently:true});
function closePetting(returnToPet=true){
 const session=pettingSession;if(!session)return;
 pettingSession=null;
 if(pettingDialog.open)pettingDialog.close();
 $('pettingEffects').replaceChildren();
 if(returnToPet&&currentPanel==='pet'&&state.pets.some(p=>p.id===session.id))renderPet(session.id);
}
function startPetting(p){
 if(!p||pettingSession||groomingSession)return;
 const session={id:p.id,sprite:petSprite(p),ready:false,completed:false,pointer:null,last:null,distance:0,goal:1400,percent:0,mask:null,lastHeart:0,started:performance.now()};
 pettingSession=session;
 $('pettingTitle').textContent='Pet '+p.name;
 $('pettingSubtitle').textContent=petSpeciesName(p)+' · '+(isBaby(p)?'Baby':'Adult');
 $('pettingInstruction').textContent='Gently stroke '+p.name+' with your finger or mouse to earn a star.';
 $('pettingCanvas').setAttribute('aria-label','Stroke '+p.name);
 $('pettingMeter').setAttribute('aria-valuenow','0');$('pettingPercent').textContent='0%';$('pettingFill').style.width='0%';
 $('pettingResult').hidden=true;$('pettingResult').replaceChildren();$('pettingDone').hidden=true;$('pettingKeyboard').hidden=false;
 $('pettingLoading').hidden=false;$('pettingLoading').textContent='Getting ready…';
 $('pettingEffects').replaceChildren();
 pettingStage.dataset.biome=['seal','axolotl','axobun','bunseal','hippo','polar','squid','seaTurtle','flamingo',...PENGUIN_TYPES].includes(p.type)?'water':SPECIES[p.type].magical?'magic':'garden';
 pettingStage.classList.remove('petting-complete');
 const home=state.objects.find(o=>o.id===p.home);
 $('pettingHabitat').innerHTML=home?habitatArt(home.type,home.level):'';
 pettingContext.clearRect(0,0,pettingCanvas.width,pettingCanvas.height);
 pettingDialog.showModal();
 // Only the image from the game atlas is redrawn, at its original proportions.
 function prepare(){
  if(pettingSession!==session)return;
  const [key,index]=animalRef(session.sprite),rect=atlasRect(key,index);
  if(!rect||!atlasBounds[key]){
   if(performance.now()-session.started>9000){$('pettingLoading').textContent='Your pet could not load. Close this view and try again.';return}
   requestAnimationFrame(prepare);return;
  }
  const W=pettingCanvas.width,H=pettingCanvas.height,ratio=Math.min((W-60)/rect[2],(H-48)/rect[3]),w=rect[2]*ratio,h=rect[3]*ratio;
  pettingContext.clearRect(0,0,W,H);
  if(!animalArt(pettingContext,session.sprite,W/2,H*.51+h/2,W-60,H-48)){requestAnimationFrame(prepare);return}
  session.mask=pettingContext.getImageData(0,0,W,H).data;
  session.goal=pettingGoal(w,h);session.ready=true;
  $('pettingLoading').hidden=true;
 }
 prepare();
}
function pettingPoint(event){
 const r=pettingCanvas.getBoundingClientRect();
 return {x:(event.clientX-r.left)*pettingCanvas.width/r.width,y:(event.clientY-r.top)*pettingCanvas.height/r.height};
}
function pettingHit(session,x,y){
 if(!session?.mask)return false;const W=pettingCanvas.width,H=pettingCanvas.height;
 // A little tolerance near furry/feathery edges makes touch strokes feel natural.
 for(const [ox,oy] of [[0,0],[-10,0],[10,0],[0,-10],[0,10]]){
  const px=Math.round(x+ox),py=Math.round(y+oy);
  if(px>=0&&px<W&&py>=0&&py<H&&session.mask[(py*W+px)*4+3]>100)return true;
 }
 return false;
}
function pettingHeart(point,big=false){
 const fx=$('pettingEffects'),h=document.createElement('span');
 h.className='ui-icon ui-heart petting-heart'+(big?' petting-heart-big':'');
 h.style.left=Math.max(8,Math.min(92,point.x/pettingCanvas.width*100))+'%';
 h.style.top=Math.max(10,Math.min(91,point.y/pettingCanvas.height*100))+'%';
 h.style.setProperty('--heart-sway',((Math.random()-.5)*42)+'px');fx.append(h);
 h.addEventListener('animationend',()=>h.remove(),{once:true});setTimeout(()=>h.remove(),1400);
}
function completePetting(session){
 if(pettingSession!==session||session.completed)return;
 session.completed=true;session.pointer=null;session.last=null;
 const p=state.pets.find(x=>x.id===session.id);
 if(!p){closePetting(false);return}
 const stars=awardCare(p,true);
 if(pettingSession!==session)return;
 $('pettingInstruction').textContent=p.name+' loved that!';
 $('pettingKeyboard').hidden=true;pettingStage.classList.add('petting-complete');
 $('pettingResult').innerHTML='<strong>Bonding time complete!</strong><div class="petting-rewards"><span>'+uiIcon('heart','inline-icon','Bond')+' +5 bond</span><span>'+uiIcon('coin','inline-icon','Coins')+' +12 coins</span>'+(stars?'<span>'+uiIcon('star','inline-icon','Bonding stars')+' +'+stars+' star'+(stars>1?'s':'')+'</span>':'')+'</div>';
 $('pettingResult').hidden=false;$('pettingDone').hidden=false;
 playAnimal(p.type);
 for(let i=0;i<4;i++)setTimeout(()=>{if(pettingSession===session)pettingHeart({x:pettingCanvas.width*(.26+i*.16),y:pettingCanvas.height*(.42+(i%2)*.15)},true)},i*100);
}
function advancePetting(session,distance,point){
 if(pettingSession!==session||!session.ready||session.completed||distance<=0)return;
 playSfx('brush',{channel:'care',gap:700,volume:.7});session.distance=Math.min(session.goal,session.distance+distance);
 const percent=session.distance>=session.goal?100:Math.floor(session.distance/session.goal*100);
 if(percent!==session.percent){session.percent=percent;$('pettingFill').style.width=percent+'%';$('pettingMeter').setAttribute('aria-valuenow',percent);$('pettingPercent').textContent=percent+'%'}
 const now=performance.now();
 if(now-session.lastHeart>115){session.lastHeart=now;pettingHeart(point)}
 if(percent===100)completePetting(session);
}
pettingCanvas.addEventListener('pointerdown',e=>{
 const s=pettingSession;if(!s?.ready||s.completed||s.pointer!==null||e.button!==0)return;
 e.preventDefault();s.pointer=e.pointerId;s.last=pettingPoint(e);pettingCanvas.setPointerCapture(e.pointerId);pettingCanvas.focus({preventScroll:true});
});
pettingCanvas.addEventListener('pointermove',e=>{
 const s=pettingSession;if(!s?.ready||s.completed||s.pointer!==e.pointerId||!s.last)return;
 e.preventDefault();
 const events=e.getCoalescedEvents?.();for(const ev of events?.length?events:[e]){
  if(s.completed)break;
  const p=pettingPoint(ev);if(Math.hypot(p.x-s.last.x,p.y-s.last.y)<2.5)continue;
  const distance=strokeDistance(s.last,p,(x,y)=>pettingHit(s,x,y));
  s.last=p;advancePetting(s,distance,p);
 }
});
function endPettingStroke(e){const s=pettingSession;if(s&&s.pointer===e.pointerId){s.pointer=null;s.last=null}}
for(const name of ['pointerup','pointercancel','lostpointercapture'])pettingCanvas.addEventListener(name,endPettingStroke);
pettingCanvas.addEventListener('keydown',e=>{
 if(![' ','Enter'].includes(e.key))return;e.preventDefault();
 const s=pettingSession;if(e.repeat||!s?.ready||s.completed)return;
 advancePetting(s,Math.ceil(s.goal/PET_STROKE_STEPS),{x:pettingCanvas.width*.5,y:pettingCanvas.height*.48});
});
$('pettingClose').onclick=()=>closePetting();$('pettingDone').onclick=()=>closePetting();
pettingDialog.addEventListener('cancel',e=>{e.preventDefault();closePetting()});
pettingDialog.addEventListener('close',()=>{if(pettingSession)closePetting()});
// A separate, optional hands-on grooming session. It never edits the pet's
// appearance or health; finishing awards care exactly once.
let groomingSession=null;
const groomingDialog=$('groomingDialog'),groomingCanvas=$('groomingCanvas'),groomingStage=$('groomingStage'),groomingContext=groomingCanvas.getContext('2d');
function closeGrooming(returnToPet=true){
 const s=groomingSession;if(!s)return;groomingSession=null;
 if(s.pointer!==null&&groomingCanvas.hasPointerCapture?.(s.pointer))groomingCanvas.releasePointerCapture(s.pointer);
 if(groomingDialog.open)groomingDialog.close();$('groomingEffects').replaceChildren();
 if(returnToPet&&currentPanel==='pet'&&state.pets.some(p=>p.id===s.id))renderPet(s.id);
}
function groomingPoint(e){const r=groomingCanvas.getBoundingClientRect();return {x:(e.clientX-r.left)*groomingCanvas.width/r.width,y:(e.clientY-r.top)*groomingCanvas.height/r.height}}
function groomSparkle(point,big=false){
 const el=document.createElement('span');el.className='grooming-sparkle';el.style.left=Math.max(4,Math.min(96,point.x/groomingCanvas.width*100))+'%';el.style.top=Math.max(4,Math.min(96,point.y/groomingCanvas.height*100))+'%';if(big){el.style.width='34px';el.style.height='34px'}
 $('groomingEffects').append(el);el.addEventListener('animationend',()=>el.remove(),{once:true});setTimeout(()=>el.remove(),850);
}
function drawGroomTool(g,point,tool,angle=-.45){
 g.save();g.translate(point.x,point.y);g.rotate(angle);g.shadowColor='#60412c55';g.shadowBlur=4;g.shadowOffsetY=3;
 if(tool==='sponge'){
  const grad=g.createLinearGradient(0,-25,0,25);grad.addColorStop(0,'#fff1be');grad.addColorStop(1,'#eaba68');
  g.fillStyle=grad;g.strokeStyle='#b78b53';g.lineWidth=2;g.beginPath();g.roundRect(-33,-23,66,46,12);g.fill();g.stroke();
  g.shadowBlur=0;g.fillStyle='#ad915d88';for(let i=0;i<10;i++){g.beginPath();g.ellipse(-23+(i%5)*11,-10+Math.floor(i/5)*18,2.8,1.8,0,0,Math.PI*2);g.fill()}
 }else{
  const handle=g.createLinearGradient(-12,0,12,0);handle.addColorStop(0,'#ba795b');handle.addColorStop(.55,'#f4c1a0');handle.addColorStop(1,'#b7775a');
  g.fillStyle=handle;g.strokeStyle='#a56955';g.lineWidth=2;g.beginPath();g.roundRect(-10,8,20,61,10);g.fill();g.stroke();
  g.fillStyle=tool==='soft'?'#e3c3a8':'#c18962';g.beginPath();g.ellipse(0,0,29,24,0,0,Math.PI*2);g.fill();g.stroke();
  g.shadowBlur=0;g.shadowOffsetY=0;g.fillStyle=tool==='soft'?'#fff2d4':'#f1d6aa';g.beginPath();g.ellipse(0,-3,25,20,0,0,Math.PI*2);g.fill();
  g.strokeStyle=tool==='soft'?'#d7ad91':'#986d4a';g.lineWidth=tool==='soft'?1.4:2;g.lineCap='round';
  for(let j=0;j<5;j++)for(let i=0;i<6;i++){const x=(i-2.5)*7,y=(j-2)*7;if(Math.hypot(x/25,y/20)>.91)continue;g.beginPath();g.moveTo(x,y);g.lineTo(x+2,y-5);g.stroke()}
  g.fillStyle='#ffdfc0';g.beginPath();g.ellipse(0,52,4,7,0,0,Math.PI*2);g.fill();
 }
 g.restore();
}
function drawGroomSpot(g,p,tool){
 if(p.remaining<=0)return;
 const a=Math.max(.18,p.remaining),r=p.r;
 g.save();g.translate(p.x,p.y);g.globalAlpha=a;
 // A soft, clearly visible spot with little loose strands and a dashed rim.
 // It is a game overlay, not a change to the source sprite.
 const grad=g.createRadialGradient(0,0,0,0,0,r*1.13);grad.addColorStop(0,tool==='sponge'?'rgba(224,246,249,.47)':'rgba(154,106,65,.34)');grad.addColorStop(1,'rgba(255,244,221,0)');
 g.fillStyle=grad;g.beginPath();g.arc(0,0,r*1.13,0,Math.PI*2);g.fill();
 g.setLineDash([4,6]);g.lineWidth=2.4;g.strokeStyle='#fff5d8dd';g.beginPath();g.arc(0,0,r*.92,0,Math.PI*2);g.stroke();g.setLineDash([]);
 for(let i=0;i<8;i++){
  const x=Math.cos(i*2.39)*r*(.25+(i%3)*.19),y=Math.sin(i*2.39)*r*(.25+(i%3)*.18);
  if(tool==='sponge'){g.strokeStyle='#e9fbff';g.lineWidth=2;g.beginPath();g.arc(x,y,2.5+i%3,0,Math.PI*2);g.stroke()}
  else {g.strokeStyle=i%2?'#f3e4bf':'#8f6849';g.lineWidth=2;g.lineCap='round';g.beginPath();g.moveTo(x-5,y+5);g.quadraticCurveTo(x+2,y-8,x+6,y-2);g.stroke()}
 }
 g.restore();
}
function paintGrooming(s){
 const g=groomingContext,W=groomingCanvas.width,H=groomingCanvas.height;g.clearRect(0,0,W,H);g.drawImage(s.scene,0,0);
 for(const p of s.spots)drawGroomSpot(g,p,s.profile.tool);
 if(!s.completed&&s.brush)drawGroomTool(g,s.brush,s.profile.tool,s.angle);
}
function startGrooming(p){
 if(!p||SanctuaryCare.atVet(p)||groomingSession||pettingSession||playSession||cleaningSession||feedingSession||syringeSession)return;
 const scene=document.createElement('canvas');scene.width=groomingCanvas.width;scene.height=groomingCanvas.height;
 const s={id:p.id,sprite:petSprite(p),profile:SanctuaryGrooming.profile(p.type),scene,spots:[],mask:null,pointer:null,last:null,brush:null,angle:-.45,ready:false,completed:false,percent:0,started:performance.now(),lastSparkle:0};
 groomingSession=s;$('groomingTitle').textContent='Groom '+p.name;$('groomingSubtitle').textContent=petSpeciesName(p)+' · '+s.profile.label;
 $('groomingInstruction').textContent='Drag the '+(s.profile.tool==='sponge'?'soft sponge':s.profile.tool==='soft'?'soft grooming brush':'brush')+' over each marked spot until it sparkles.';
 groomingCanvas.setAttribute('aria-label','Groom '+p.name);$('groomingPercent').textContent='0%';$('groomingFill').style.width='0%';$('groomingMeter').setAttribute('aria-valuenow','0');
 $('groomingResult').hidden=true;$('groomingResult').replaceChildren();$('groomingDone').hidden=true;$('groomingKeyboard').hidden=false;
 $('groomingLoading').hidden=false;$('groomingLoading').textContent='Getting the grooming kit ready…';$('groomingEffects').replaceChildren();groomingStage.classList.remove('grooming-complete');
 const home=state.objects.find(o=>o.id===p.home);groomingStage.dataset.biome=s.profile.tool==='sponge'?'water':SanctuaryCove.validForm(p)||SPECIES[p.type].magical?'magic':'garden';
 $('groomingHabitat').innerHTML=home?habitatArt(home.type,home.level):'';groomingContext.clearRect(0,0,scene.width,scene.height);groomingDialog.showModal();
 function prepare(){
  if(groomingSession!==s)return;
  const [key,index]=animalRef(s.sprite),rect=atlasRect(key,index);
  if(!rect||!atlasBounds[key]){
   if(performance.now()-s.started>8000){$('groomingLoading').textContent='Your pet could not load. Close this view and try again.';return}
   requestAnimationFrame(prepare);return;
  }
  const W=scene.width,H=scene.height,g=scene.getContext('2d',{willReadFrequently:true}),ratio=Math.min((W-100)/rect[2],(H-90)/rect[3]),h=rect[3]*ratio;
  g.clearRect(0,0,W,H);
  if(!animalArt(g,s.sprite,W/2,H*.49+h/2,W-100,H-90)){requestAnimationFrame(prepare);return}
  s.mask=g.getImageData(0,0,W,H).data;s.spots=SanctuaryGrooming.targets(s.mask,W,H);
  if(!s.spots.length){$('groomingLoading').textContent='Your pet could not load. Close this view and try again.';return}
  s.ready=true;s.brush={x:W*.84,y:H*.78};$('groomingLoading').hidden=true;paintGrooming(s);groomingCanvas.focus({preventScroll:true});
 }
 prepare();
}
function finishGrooming(s){
 if(groomingSession!==s||s.completed)return;s.completed=true;s.pointer=null;s.last=null;
 const p=state.pets.find(x=>x.id===s.id);if(!p||SanctuaryCare.atVet(p)){closeGrooming(false);return}
 const stars=awardCare(p,true);if(groomingSession!==s)return;
 $('groomingInstruction').textContent=p.name+' looks beautifully groomed!';$('groomingKeyboard').hidden=true;groomingStage.classList.add('grooming-complete');
 $('groomingResult').innerHTML='<strong>Grooming complete!</strong><div class="petting-rewards"><span>'+uiIcon('heart','inline-icon','Bond')+' +5 bond</span><span>'+uiIcon('coin','inline-icon','Coins')+' +12 coins</span><span>'+uiIcon('star','inline-icon','Bonding stars')+' +'+stars+' star</span></div>';
 $('groomingResult').hidden=false;$('groomingDone').hidden=false;playAnimal(p.type);
 s.spots.forEach((p,i)=>setTimeout(()=>{if(groomingSession===s)groomSparkle(p,true)},i*85));
}
function groomingChanged(s,point,changed,before){
 if(groomingSession!==s||s.completed)return;
 if(changed){
  playSfx(s.profile.tool==='sponge'?'scrub':'groom-stroke',{channel:'care',gap:620,volume:.85,rate:.98+Math.random()*.09});
  const now=performance.now();if(now-s.lastSparkle>140){s.lastSparkle=now;groomSparkle(point)}
  s.spots.forEach((p,i)=>{if(before[i]>0&&p.remaining<=0)groomSparkle(p,true)});
 }
 const pct=SanctuaryGrooming.progress(s.spots);if(s.percent!==pct){s.percent=pct;$('groomingFill').style.width=pct+'%';$('groomingMeter').setAttribute('aria-valuenow',pct);$('groomingPercent').textContent=pct+'%'}
 if(pct===100)finishGrooming(s);paintGrooming(s);
}
groomingCanvas.addEventListener('pointerdown',e=>{
 const s=groomingSession;if(!s?.ready||s.completed||s.pointer!==null||e.button!==0)return;e.preventDefault();
 s.pointer=e.pointerId;s.last=groomingPoint(e);s.brush=s.last;groomingCanvas.setPointerCapture(e.pointerId);groomingCanvas.focus({preventScroll:true});paintGrooming(s);
});
groomingCanvas.addEventListener('pointermove',e=>{
 const s=groomingSession;if(!s?.ready||s.completed||s.pointer!==e.pointerId||!s.last)return;e.preventDefault();
 let changed=false,point=s.last;const before=s.spots.map(p=>p.remaining),events=e.getCoalescedEvents?.();
 for(const ev of events?.length?events:[e]){
  const next=groomingPoint(ev);if(Math.hypot(next.x-point.x,next.y-point.y)>=1.5){changed=SanctuaryGrooming.stroke(s.spots,point,next,(x,y)=>SanctuaryGrooming.hit(s.mask,groomingCanvas.width,groomingCanvas.height,x,y,160))||changed;point=next}
 }
 s.last=point;s.brush=point;groomingChanged(s,point,changed,before);
});
function endGroomStroke(e){const s=groomingSession;if(s&&s.pointer===e.pointerId){s.pointer=null;s.last=null}}
for(const name of ['pointerup','pointercancel','lostpointercapture'])groomingCanvas.addEventListener(name,endGroomStroke);
groomingCanvas.addEventListener('keydown',e=>{
 if(![' ','Enter'].includes(e.key))return;e.preventDefault();const s=groomingSession;if(e.repeat||!s?.ready||s.completed)return;
 const p=s.spots.find(q=>q.remaining>0);if(!p)return;const before=s.spots.map(q=>q.remaining);p.remaining=0;s.brush={x:p.x,y:p.y};groomingChanged(s,s.brush,true,before);
});
$('groomingClose').onclick=()=>closeGrooming();$('groomingDone').onclick=()=>closeGrooming();
groomingDialog.addEventListener('cancel',e=>{e.preventDefault();closeGrooming()});groomingDialog.addEventListener('close',()=>{if(groomingSession)closeGrooming()});

// Playtime animates the same visible DOM sprite used by the animal cards.
// No canvas loading, atlas scan, modal, or world-frame dependency.
let playSession=null;
function closePlay(returnToPet=true){
 const s=playSession;if(!s)return;playSession=null;clearTimeout(s.timer);clearTimeout(s.auto);
 if(returnToPet&&currentPanel==='play'&&state.pets.some(p=>p.id===s.id))renderPet(s.id);
}
function startPlay(p){
 if(!p||SanctuaryCare.atVet(p)||playSession||pettingSession||cleaningSession||feedingSession||syringeSession||groomingSession)return;
 const baby=isBaby(p),magic=!!SPECIES[p.type].magical||SanctuaryCove.validForm(p),profile=typeof SanctuaryPlaytime!=='undefined'?SanctuaryPlaytime.profile(p.type,baby,magic):{motion:'hop',toy:'ball',action:'Roll the ball',response:'Happy little hops!'};
 const spriteId=p.type==='dachshund'&&baby?dachPuppySprite(p,0):petSprite(p),facing=typeof SanctuaryPlaytime!=='undefined'&&SanctuaryPlaytime.facing?SanctuaryPlaytime.facing(spriteId):'right';
 const s=playSession={id:p.id,profile,rewarded:false,reaction:false,timer:null,auto:null};
 const biome=profile.motion==='swim'?'water':magic?'magic':'garden',home=state.objects.find(o=>o.id===p.home);
 const toySymbols={ball:'',feather:'🪶',flower:'🌸',bubble:'',leaf:'🍃'};
 open('Play with '+p.name,'<div class="play-inline"><p class="petting-subtitle">'+esc(petSpeciesName(p))+' · '+(baby?'Baby':'Adult')+'</p><p class="petting-instruction" id="playInstruction" aria-live="polite">Tap your animal or try a toy.</p><div class="petting-stage play-stage" id="playStage" data-biome="'+biome+'" data-motion="'+profile.motion+'"><div class="petting-habitat" aria-hidden="true">'+(home?habitatArt(home.type,home.level):'')+'</div><div class="petting-ground" aria-hidden="true"></div><div class="play-shadow" aria-hidden="true"></div><button type="button" id="playAnimalSprite" class="play-animal" data-facing="'+facing+'" aria-label="Play with '+esc(p.name)+'">'+sprite(spriteId)+'</button><div class="play-toy" data-toy="'+profile.toy+'" aria-hidden="true">'+(toySymbols[profile.toy]||'')+'</div><div class="play-hearts" aria-hidden="true"><span>♥</span><span>✦</span><span>♥</span><span>✧</span></div></div><div class="play-actions"><button type="button" class="primary" id="playToy">'+esc(profile.action)+'</button><button type="button" class="soft-btn" id="playHello">Say hello</button></div><div class="petting-result play-result" id="playResult" hidden role="status"></div><button type="button" class="soft-btn wide" id="playDone">Back to animal</button></div>','play');
 $('playDone').onclick=()=>closePlay();$('playToy').onclick=()=>playReaction(false);$('playHello').onclick=()=>playReaction(true);$('playAnimalSprite').onclick=()=>playReaction(false);
 preparePlayCutout(s,spriteId);
 // Let the new panel paint before automatically starting the first reaction.
 s.auto=setTimeout(()=>{if(playSession===s&&currentPanel==='play')playReaction(false)},450);
}
// Only the handful of source atlases with a translucent matte need this
// one-time static cutout. The wrapper still uses the tested CSS animation.
function preparePlayCutout(s,spriteId){
 const [key,index]=animalRef(spriteId);
 const levels=key==='polarPanda'?[170,250]:key==='araucanaBantam'?[190,245]:key==='fawngiAnimals'?[115,245]:null;
 if(!levels)return;
 const atlas=NEW_ATLASES[key],rect=atlas?.rects[index];if(!rect)return;
 const img=new Image();
 img.onload=()=>{
  if(playSession!==s||currentPanel!=='play')return;
  try{
   const button=$('playAnimalSprite'),original=button?.querySelector('.sprite');if(!original)return;
   const cv=document.createElement('canvas');cv.width=rect[2];cv.height=rect[3];cv.className='play-clean-art';cv.setAttribute('aria-hidden','true');
   const g=cv.getContext('2d',{willReadFrequently:true});if(!g)return;
   g.drawImage(img,...rect,0,0,cv.width,cv.height);const frame=g.getImageData(0,0,cv.width,cv.height),d=frame.data;
   const remap=typeof SanctuaryPlaytime!=='undefined'&&SanctuaryPlaytime.matteAlpha?SanctuaryPlaytime.matteAlpha:(a,lo,hi)=>Math.max(0,Math.min(255,Math.round((a-lo)*255/(hi-lo))));
   for(let i=3;i<d.length;i+=4)d[i]=remap(d[i],levels[0],levels[1]);
   g.putImageData(frame,0,0);button.append(cv);original.hidden=true;
  }catch(e){console.warn('Play cutout unavailable',e)}
 };
 img.src='assets/'+atlas.file;
}
function playReaction(hello=false){
 const s=playSession;if(!s||s.reaction||currentPanel!=='play')return false;const p=state.pets.find(p=>p.id===s.id);if(!p||SanctuaryCare.atVet(p)){closePlay();return false}
 clearTimeout(s.auto);s.reaction=true;const stage=$('playStage'),animal=$('playAnimalSprite');
 if(p.type==='dachshund'&&isBaby(p)){const pose=dachPuppySprite(p,hello?1:0);animal.innerHTML=sprite(pose);animal.dataset.facing=SanctuaryPlaytime.facing(pose)}
 const duration=hello?2300:3000;stage.style.setProperty('--play-duration',duration+'ms');
 stage.classList.remove('playing','hello');void stage.offsetWidth;stage.classList.toggle('hello',hello);stage.classList.add('playing');
 $('playToy').disabled=true;$('playHello').disabled=true;$('playInstruction').textContent=hello?p.name+' says hello!':s.profile.response;
 try{playAnimal(p.type)}catch(e){console.warn('Play sound unavailable',e)}
 // Reward after the full visible reaction; a timer still works on browsers
 // that reduce or suppress CSS animation events.
 s.timer=setTimeout(()=>finishPlayReaction(s),duration+100);return true;
}
function finishPlayReaction(s){
 if(playSession!==s||!s.reaction||currentPanel!=='play')return;s.reaction=false;const p=state.pets.find(p=>p.id===s.id);if(!p||SanctuaryCare.atVet(p)){closePlay();return}
 $('playStage').classList.remove('playing','hello');$('playToy').disabled=false;$('playHello').disabled=false;
 if(!s.rewarded){s.rewarded=true;const stars=awardCare(p);$('playResult').innerHTML='<strong>Playtime complete!</strong><div class="petting-rewards"><span>'+uiIcon('heart','inline-icon','Bond')+' +5 bond</span><span>'+uiIcon('coin','inline-icon','Coins')+' +12 coins</span>'+(stars?'<span>'+uiIcon('star','inline-icon','Bonding stars')+' +'+stars+' star'+(stars>1?'s':'')+'</span>':'')+'</div>';$('playResult').hidden=false}
 $('playInstruction').textContent=p.name+' loved that! Tap your animal to play again.';
}
// Housekeeping uses the same close-up interaction as petting, without moving any saved residents.
let cleaningSession=null;
const cleaningDialog=$('cleaningDialog'),cleaningCanvas=$('cleaningCanvas'),cleaningStage=$('cleaningStage'),cleaningContext=cleaningCanvas.getContext('2d');
function drawSponge(g,x,y,w,angle=-.17){
 g.save();g.translate(x,y);g.rotate(angle);const h=w*.62;
 g.shadowColor='#654c3040';g.shadowBlur=w*.07;g.shadowOffsetY=w*.055;
 g.fillStyle='#a4c38a';g.strokeStyle='#779961';g.lineWidth=Math.max(1,w*.025);
 g.beginPath();g.roundRect(-w/2,-h*.30,w,h*.83,w*.15);g.fill();g.stroke();
 g.shadowBlur=0;g.shadowOffsetY=0;
 const grad=g.createLinearGradient(0,-h*.55,0,h*.38);grad.addColorStop(0,'#fff7b9');grad.addColorStop(.57,'#f3d581');grad.addColorStop(1,'#d9a650');
 g.fillStyle=grad;g.strokeStyle='#bd9456';g.beginPath();g.roundRect(-w/2,-h*.5,w,h*.76,w*.15);g.fill();g.stroke();
 g.fillStyle='#b98d4b88';
 for(const [px,py,rx] of [[-.31,-.27,.028],[-.1,-.13,.041],[.12,-.32,.025],[.31,-.12,.034],[.23,.08,.022],[-.34,.04,.024],[.02,.11,.023]]){g.beginPath();g.ellipse(w*px,h*py,w*rx,w*rx*.7,-.3,0,Math.PI*2);g.fill()}
 g.strokeStyle='#fff9d9ad';g.lineWidth=w*.035;g.beginPath();g.moveTo(-w*.33,-h*.34);g.quadraticCurveTo(-w*.11,-h*.45,w*.18,-h*.37);g.stroke();g.restore();
}
let selectedCleaningHabitat='';
function cleaningNotice(o,list=false){
 if(!SanctuaryCleaning.isDirty(o))return '';
 const job=o.autoClean,where=list?(zoneOf(o)==='petalveil'?'Petalveil':'Woodland')+' · ':'';
 return '<div class="cleaning-notice"><span class="clean-sponge" aria-hidden="true"></span><div><strong>'+(list?esc(SPECIES[o.type].habitat):job?'Being cleaned':'Needs a little clean')+'</strong><small>'+where+(job?esc(SanctuaryStaff.worker(job.worker)?.name||'Worker')+' is cleaning · <span data-care-due="'+job.due+'">'+tripCountText(job.due)+'</span>':list?'Needs a clean':'Manual: 25 coins + 1 star')+'</small></div><button class="primary small" data-act="cleanChoice" data-id="'+esc(o.id)+'">'+(job?'View':'Clean')+'</button></div>';
}
function cleaningList(){const dirty=state.objects.filter(SanctuaryCleaning.isDirty);return dirty.length?'<h3>Habitat housekeeping</h3>'+dirty.map(o=>cleaningNotice(o,true)).join(''):''}
function renderCleaningChoice(id){
 const o=state.objects.find(o=>o.id===id);if(!o)return closePanel();
 selectedCleaningHabitat=id;const job=o.autoClean,workers=availableWorkers();
 const content=!SanctuaryCleaning.isDirty(o)?'<div class="notice">Lovely and clean! Your residents are comfortable.</div>':
 job?'<div class="staff-trip"><strong>'+esc(SanctuaryStaff.worker(job.worker)?.name||'Your worker')+' is tidying up.</strong><div class="row-between"><span>No coin or star reward</span><span class="countdown" data-care-due="'+job.due+'">'+tripCountText(job.due)+'</span></div></div><button class="soft-btn wide staff-action" data-act="cancelAutoClean" data-id="'+esc(id)+'">Cancel worker assignment</button>':
 '<h3>Clean it yourself</h3><p>Scrub the dirty patches for 25 coins and 1 star.</p><button class="primary wide" data-act="cleanHabitat" data-id="'+esc(id)+'">Play cleaning game</button><h3>Ask a worker</h3><p>They’ll clean for 30 seconds with no reward. They’ll be unavailable for building or fundraising until finished.</p>'+
 (workers.length?'<div class="auto-clean-workers">'+workers.map(w=>'<button class="soft-btn auto-clean-worker" data-act="assignClean" data-id="'+esc(id)+'" data-worker="'+w.id+'"><canvas width="100" height="110" data-clean-worker="'+w.id+'" aria-hidden="true"></canvas><span>Send '+esc(w.name)+'</span></button>').join('')+'</div>':'<div class="notice">No workers available right now.</div>');
 open('Habitat housekeeping','<div class="habitat-hero">'+habitatArt(o.type,o.level)+'<span class="hero-name">'+esc(SPECIES[o.type].habitat)+'</span></div>'+content+'<button class="soft-btn wide staff-action" data-act="habitat" data-id="'+esc(id)+'">Visit habitat</button>','housekeeping');
 panel.querySelectorAll('[data-clean-worker]').forEach(c=>OwnerAvatar.preview(c,SanctuaryStaff.worker(c.dataset.cleanWorker).look));
}
function assignClean(id,workerId){
 if(cleaningSession||!SanctuaryCleaning.startAuto(state,id,workerId,level())){notify('That worker or habitat is not available.');return}
 commit();renderCleaningChoice(id);notify(SanctuaryStaff.worker(workerId).name+' is cleaning the habitat!');
}
function donationNotice(o,list=false){
 const coins=SanctuaryDonations.amount(o);if(!coins)return '';
 return '<div class="cleaning-notice donation-notice">'+uiIcon('coin','donation-icon','Coins')+'<div><strong>'+(list?esc(SPECIES[o.type].habitat):'A gift from visitors!')+'</strong><small>'+(list?(zoneOf(o)==='petalveil'?'Petalveil':'Woodland')+' · ':'')+coins+' coins + '+SanctuaryDonations.xpAmount(o)+' XP ready to collect</small></div><button class="primary small" data-act="collectDonation" data-id="'+esc(o.id)+'" aria-label="Collect '+coins+' coins from '+esc(SPECIES[o.type].habitat)+'">Collect</button></div>';
}
function donationList(){const ready=state.objects.filter(o=>SanctuaryDonations.amount(o));return ready.length?'<h3>Visitor donations</h3>'+ready.map(o=>donationNotice(o,true)).join(''):''}
let donationEffects=[];
function collectDonation(id){
 const o=state.objects.find(o=>o.id===id),xp=SanctuaryDonations.xpAmount(o),coins=SanctuaryDonations.collect(state,id);
 if(!coins)return;
 commit();playSfx('coin',{channel:'reward'});
 if(zoneOf(o)===state.zone)donationEffects.push({id,coins,xp,at:performance.now()});
 notify('Visitor donation! +'+coins+' coins · +'+xp+' XP');
 if(currentPanel==='habitat'||currentPanel==='animals')renderPanel(currentPanel);
}
function closeCleaning(returnToPanel=true){
 const s=cleaningSession;if(!s)return;
 cleaningSession=null;if(cleaningDialog.open)cleaningDialog.close();$('cleaningEffects').replaceChildren();
 if(returnToPanel){
  if(currentPanel==='habitat'&&state.objects.some(o=>o.id===s.id))renderHabitat(s.id);
  else if(currentPanel==='animals')renderPanel('animals');
  else if(currentPanel==='housekeeping')renderCleaningChoice(s.id);
 }
}
function habitatImageRef(o){
 if(o.type==='rabbit'&&atlasRect(...rabbitHabRef(o.level)))return rabbitHabRef(o.level);
 if(o.type==='dog'&&!atlasRect('pomGarden',o.level-1))return o.level>1?['upgrades',upgradeIndex('dog',o.level)]:['buildings',SPECIES.dog.art];
 if((AVIARY_ART[o.type]||['unicorn','pomacorn','dog','uprightRabbit','bunseal','butterfly','flutterfox','deer','fawngi','tortoise','ladybug','wolf','elephant','zebra','giraffe','rhino','hippo','chimp','polar','panda','koala','forestbear','husky','gemrabbit','gemfox','gemaxolotl','gemwolf','gembutterfly',...SMALL_PETS,...NEW_RESIDENTS,...NEW_LARGE_RESIDENTS].includes(o.type)))return [newHabKey(o.type),o.level-1];
 if(o.type==='spongleboop')return ['sponglehab',o.level-1];
 if(EXTRA_HABS.includes(o.type))return wildHabRef(o.type,o.level);
 if(o.type==='axobun')return ['magicbuild',o.level];
 return o.level>1?['upgrades',upgradeIndex(o.type,o.level)]:['buildings',SPECIES[o.type].art];
}
function cleaningScene(s,o){
 const [key,index]=habitatImageRef(o),rect=key==='sponglehab'?SPONGLE_HAB_RECTS[index]:atlasRect(key,index);
 if(!rect||!images[key]?.complete||!images[key].naturalWidth)return false;
 const W=cleaningCanvas.width,H=cleaningCanvas.height;
 const g=s.scene.getContext('2d',{willReadFrequently:true}),ratio=Math.min((W-54)/rect[2],(H-72)/rect[3]),w=rect[2]*ratio,h=rect[3]*ratio,left=(W-w)/2,top=(H-h)/2-4;
 g.clearRect(0,0,W,H);g.save();if(o.rot){g.translate(W,0);g.scale(-1,1)}g.drawImage(images[key],...rect,left,top,w,h);g.restore();
 const data=g.getImageData(0,0,W,H).data;
 const solid=(x,y)=>{x=Math.round(x);y=Math.round(y);return x>=0&&x<W&&y>=0&&y<H&&data[(y*W+x)*4+3]>155};
 // Place visible smudges around the floor, away from the habitat's transparent border.
 const wanted=[[.24,.60],[.49,.53],[.73,.62],[.36,.79],[.65,.81]],patches=[];
 for(const [fx,fy] of wanted){
  const tx=left+w*fx,ty=top+h*fy;let best=null;
  for(let y=Math.max(top+18,ty-75);y<Math.min(top+h-15,ty+75);y+=7)for(let x=Math.max(left+18,tx-85);x<Math.min(left+w-15,tx+85);x+=7){
   if(!solid(x,y)||!solid(x-14,y)||!solid(x+14,y)||!solid(x,y-10)||!solid(x,y+10)||patches.some(p=>Math.hypot(p.x-x,p.y-y)<70))continue;
   const distance=Math.hypot(x-tx,y-ty);
   if(!best||distance<best.distance)best={x,y,distance};
  }
  if(best)patches.push({x:best.x,y:best.y,r:23+(patches.length%3)*3,remaining:1,tilt:patches.length*.6-.5});
 }
 // Even an unusual silhouette will have a playable set of spots.
 if(!patches.length){for(const [fx,fy] of wanted)patches.push({x:left+w*fx,y:top+h*fy,r:25,remaining:1,tilt:0})}
 s.patches=patches;s.sponge={x:W*.84,y:H*.88};return true;
}
// Render a stable granular soil smear, rather than a solid painted blob.
// The texture is generated once per patch and subsequently faded by scrubbing.
function dirtTexture(p,water){
 const r=p.r*1.16,w=Math.ceil(r*3.2),h=Math.ceil(r*2.15),c=document.createElement('canvas');
 c.width=w*2;c.height=h*2;const g=c.getContext('2d');g.scale(2,2);g.translate(w/2,h/2);
 let seed=(Math.round(p.x*73)^Math.round(p.y*137)^Math.round(p.tilt*727))>>>0;
 const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
 const scatter=()=>rand()+rand()+rand()-1.5;
 const palette=water?['#352c1f','#52442d','#6c593e','#8b734c']:['#35231b','#543425','#754f39','#9a7052'];
 // Several off-centre concentrations imitate tracked-in dirt and dusty scuffs.
 const clumps=Array.from({length:5},(_,i)=>({x:(i-2)*r*.42+(rand()-.5)*r*.25,y:(rand()-.5)*r*.82,s:r*(.16+rand()*.13),strength:.78+rand()*.22}));
 for(const clump of clumps){
  const fade=g.createRadialGradient(clump.x,clump.y,0,clump.x,clump.y,clump.s*1.95);
  fade.addColorStop(0,water?'rgba(58,44,27,.49)':'rgba(68,43,28,.49)');fade.addColorStop(.45,water?'rgba(82,65,38,.24)':'rgba(103,67,42,.25)');fade.addColorStop(1,'rgba(97,69,48,0)');
  g.fillStyle=fade;g.fillRect(clump.x-clump.s*2,clump.y-clump.s*2,clump.s*4,clump.s*4);
 }
 // Fine irregular dots, varied opacity and colour. Density thins out at
 // the edges, leaving grass or aquarium ground visible between grains.
 const grains=Math.round(r*r*2.1);
 for(let i=0;i<grains;i++){
  const k=clumps[Math.floor(rand()*clumps.length)],dense=rand()<.74;
  const x=dense?k.x+scatter()*k.s*1.8:scatter()*r*1.22;
  const y=dense?k.y+scatter()*k.s*1.5:scatter()*r*.83;
  const edge=Math.hypot(x/(r*1.52),y/(r*.99));if(edge>=1)continue;
  const strength=Math.max(0,1-edge*edge),size=(.30+Math.pow(rand(),1.75)*1.43)*(r/25);
  g.globalAlpha=(dense?.44+rand()*.50:.22+rand()*.43)*strength*(dense?k.strength:1);
  g.fillStyle=palette[Math.floor(rand()*palette.length)];g.beginPath();g.ellipse(x,y,size,size*(.45+rand()*.6),rand()*Math.PI,0,Math.PI*2);g.fill();
 }
 g.globalAlpha=1;return {canvas:c,w,h};
}
function drawDirt(g,p,water){
 if(p.remaining<=0)return;
 if(!p.texture)p.texture=dirtTexture(p,water);
 const t=p.texture;g.save();g.translate(p.x,p.y);g.rotate(p.tilt);
 g.globalAlpha=Math.min(1,p.remaining*1.12);g.drawImage(t.canvas,-t.w/2,-t.h/2,t.w,t.h);g.restore();
}
function paintCleaning(s){
 const g=cleaningContext,W=cleaningCanvas.width,H=cleaningCanvas.height;g.clearRect(0,0,W,H);g.drawImage(s.scene,0,0);
 for(const p of s.patches)drawDirt(g,p,s.water);
 if(!s.completed&&s.sponge)drawSponge(g,s.sponge.x,s.sponge.y,65,-.16);
}
function startCleaning(o){
 if(!SanctuaryCleaning.isDirty(o)||o.autoClean||cleaningSession||pettingSession||groomingSession)return;
 const session={id:o.id,stamp:o.dirtySince,scene:document.createElement('canvas'),water:['axolotl','gemaxolotl','seal','axobun','bunseal','squid','narwhal','seaTurtle'].includes(o.type),patches:[],pointer:null,last:null,lastBubble:0,ready:false,completed:false,started:performance.now()};
 session.scene.width=cleaningCanvas.width;session.scene.height=cleaningCanvas.height;cleaningSession=session;
 $('cleaningTitle').textContent='Clean habitat';$('cleaningSubtitle').textContent=SPECIES[o.type].habitat+' · Level '+o.level;
 $('cleaningInstruction').textContent='Drag the sponge over the dirty patches to scrub them away.';
 cleaningCanvas.setAttribute('aria-label','Scrub '+SPECIES[o.type].habitat);
 cleaningStage.dataset.biome=session.water?'water':SPECIES[o.type].magical?'magic':'garden';
 $('cleaningPercent').textContent='0%';$('cleaningFill').style.width='0%';$('cleaningMeter').setAttribute('aria-valuenow','0');
 $('cleaningLoading').hidden=false;$('cleaningLoading').textContent='Getting the habitat ready…';
 $('cleaningResult').hidden=true;$('cleaningResult').replaceChildren();$('cleaningDone').hidden=true;$('cleaningKeyboard').hidden=false;
 $('cleaningEffects').replaceChildren();cleaningContext.clearRect(0,0,cleaningCanvas.width,cleaningCanvas.height);
 cleaningDialog.showModal();
 function prepare(){
  if(cleaningSession!==session)return;
  if(!cleaningScene(session,o)){if(performance.now()-session.started>9000){$('cleaningLoading').textContent='This habitat could not load. Close the game and try again.';return}requestAnimationFrame(prepare);return}
  session.ready=true;paintCleaning(session);$('cleaningLoading').hidden=true;cleaningCanvas.focus({preventScroll:true});
 }
 requestAnimationFrame(prepare);
}
function cleaningPoint(e){const r=cleaningCanvas.getBoundingClientRect();return {x:(e.clientX-r.left)*cleaningCanvas.width/r.width,y:(e.clientY-r.top)*cleaningCanvas.height/r.height}}
function cleaningBubble(point){
 const el=document.createElement('span');el.className='cleaning-bubble';el.style.left=Math.max(4,Math.min(96,point.x/cleaningCanvas.width*100))+'%';el.style.top=Math.max(8,Math.min(94,point.y/cleaningCanvas.height*100))+'%';
 el.style.setProperty('--bubble-drift',(Math.random()*24-12)+'px');$('cleaningEffects').append(el);setTimeout(()=>el.remove(),800);
}
function updateCleaning(s,point,changed){
 if(cleaningSession!==s||s.completed)return;
 s.sponge=point;if(changed)playSfx('scrub',{channel:'care',gap:650,volume:.75});
 const progress=SanctuaryCleaning.progress(s.patches);
 $('cleaningFill').style.width=progress+'%';$('cleaningPercent').textContent=progress+'%';$('cleaningMeter').setAttribute('aria-valuenow',progress);
 if(changed&&performance.now()-s.lastBubble>90){s.lastBubble=performance.now();cleaningBubble(point)}
 if(progress===100){
  s.completed=true;s.pointer=null;s.last=null;
  if(!SanctuaryCleaning.finish(state,s.id,s.stamp)){closeCleaning(false);return}
  commit();playSfx('star',{channel:'reward'});if(cleaningSession!==s)return;
  $('cleaningInstruction').textContent='All sparkling clean!';
  $('cleaningKeyboard').hidden=true;
  $('cleaningResult').innerHTML='<strong>Lovely and clean!</strong><div class="petting-rewards"><span>'+uiIcon('coin','inline-icon','Coins')+' +'+SanctuaryCleaning.COINS+' coins</span><span>'+uiIcon('star','inline-icon','Bonding stars')+' +'+SanctuaryCleaning.STARS+' star</span></div>';
  $('cleaningResult').hidden=false;$('cleaningDone').hidden=false;
  for(let i=0;i<6;i++)setTimeout(()=>{if(cleaningSession===s)cleaningBubble({x:cleaningCanvas.width*(.2+i*.12),y:cleaningCanvas.height*(.4+(i%2)*.2)})},i*80);
 }
 paintCleaning(s);
}
cleaningCanvas.addEventListener('pointerdown',e=>{
 const s=cleaningSession;if(!s?.ready||s.completed||s.pointer!==null||e.button!==0)return;
 e.preventDefault();s.pointer=e.pointerId;s.last=cleaningPoint(e);s.sponge=s.last;cleaningCanvas.setPointerCapture(e.pointerId);cleaningCanvas.focus({preventScroll:true});paintCleaning(s);
});
cleaningCanvas.addEventListener('pointermove',e=>{
 const s=cleaningSession;if(!s?.ready||s.completed||s.pointer!==e.pointerId||!s.last)return;
 e.preventDefault();let changed=false,point=s.last;const events=e.getCoalescedEvents?.();
 for(const ev of events?.length?events:[e]){const p=cleaningPoint(ev);changed=SanctuaryCleaning.scrub(s.patches,point,p)||changed;point=p}
 s.last=point;updateCleaning(s,point,changed);
});
function endCleaningStroke(e){const s=cleaningSession;if(s&&s.pointer===e.pointerId){s.pointer=null;s.last=null}}
for(const name of ['pointerup','pointercancel','lostpointercapture'])cleaningCanvas.addEventListener(name,endCleaningStroke);
cleaningCanvas.addEventListener('keydown',e=>{
 if(![' ','Enter'].includes(e.key))return;e.preventDefault();const s=cleaningSession;if(e.repeat||!s?.ready||s.completed)return;
 const p=s.patches.find(p=>p.remaining>0);if(p){p.remaining=Math.max(0,p.remaining-.5);updateCleaning(s,{x:p.x,y:p.y},true)}
});
$('cleaningClose').onclick=()=>closeCleaning();$('cleaningDone').onclick=()=>closeCleaning();
cleaningDialog.addEventListener('cancel',e=>{e.preventDefault();closeCleaning()});
cleaningDialog.addEventListener('close',()=>{if(cleaningSession)closeCleaning()});
function drawCleaningBubble(o,now){
 if(!SanctuaryCleaning.isDirty(o))return;
 const [fw,fh]=footprint(o),scale=(fw+fh)/4,p=iso(o.x+(fw-1)/2,o.y+(fh-1)/2),base=p.y+(o.compact?TH*.37:TH*.86*scale),height=o.compact?110:172*scale,k=Math.max(1,.78/cam.z),y=base-height*.75-22-24*k+Math.sin(now/850)*1.7;
 const x=p.x-(SanctuaryDonations.amount(o)?29*k:0),r=24*k;ctx.save();ctx.translate(x,y);ctx.scale(k,k);
 ctx.shadowColor='#6b583444';ctx.shadowBlur=5;ctx.shadowOffsetY=2;
 ctx.fillStyle=o.autoClean?'#e7f1d8':'#fff8e7';ctx.strokeStyle=o.autoClean?'#83a06e':'#bd926c';ctx.lineWidth=1.7;ctx.beginPath();ctx.moveTo(-8,17);ctx.lineTo(0,27);ctx.lineTo(8,17);ctx.closePath();ctx.fill();ctx.stroke();
 ctx.shadowBlur=0;ctx.shadowOffsetY=0;ctx.beginPath();ctx.arc(0,0,24,0,Math.PI*2);ctx.fill();ctx.stroke();
 drawSponge(ctx,0,0,34,-.2);if(o.autoClean){const j=o.autoClean,frac=Math.max(0,Math.min(1,(Date.now()-j.started)/(j.due-j.started)));ctx.strokeStyle='#8aaf6d';ctx.lineWidth=3;ctx.beginPath();ctx.arc(0,0,21,-Math.PI/2,-Math.PI/2+Math.PI*2*frac);ctx.stroke()}ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(12,-13,3.3,0,Math.PI*2);ctx.fill();ctx.restore();
 hit.push({kind:'clean',id:o.id,x:x-r-4,y:y-r-4,w:r*2+8,h:r*2+10});
}


function drawDonationBubble(o,now){
 if(!SanctuaryDonations.amount(o))return;
 const [fw,fh]=footprint(o),scale=(fw+fh)/4,p=iso(o.x+(fw-1)/2,o.y+(fh-1)/2),base=p.y+(o.compact?TH*.37:TH*.86*scale),height=o.compact?110:172*scale,k=Math.max(1,.78/cam.z),y=base-height*.75-22-24*k+Math.sin(now/850)*1.7,x=p.x+(SanctuaryCleaning.isDirty(o)?29*k:0),r=24*k;
 ctx.save();ctx.translate(x,y);ctx.scale(k,k);ctx.shadowColor='#8b5a2838';ctx.shadowBlur=5;ctx.shadowOffsetY=2;
 ctx.fillStyle='#fff5cf';ctx.strokeStyle='#c69847';ctx.lineWidth=1.7;ctx.beginPath();ctx.moveTo(-8,17);ctx.lineTo(0,27);ctx.lineTo(8,17);ctx.closePath();ctx.fill();ctx.stroke();
 ctx.shadowBlur=0;ctx.shadowOffsetY=0;ctx.beginPath();ctx.arc(0,0,24,0,Math.PI*2);ctx.fill();ctx.stroke();ctx.restore();
 if(!art('ui',0,x,y+17*k,34*k,34*k)){ctx.save();ctx.fillStyle='#e9bb54';ctx.strokeStyle='#ba8440';ctx.lineWidth=2;ctx.beginPath();ctx.arc(x,y,13*k,0,Math.PI*2);ctx.fill();ctx.stroke();ctx.restore()}
 hit.push({kind:'donation',id:o.id,x:x-r-4,y:y-r-4,w:r*2+8,h:r*2+10});
}
function drawDonationEffects(now){
 donationEffects=donationEffects.filter(e=>now-e.at<1200);
 for(const e of donationEffects){
  const o=zoneObjects().find(o=>o.id===e.id);if(!o)continue;
  const [fw,fh]=footprint(o),p=iso(o.x+(fw-1)/2,o.y+(fh-1)/2),k=Math.max(1,.78/cam.z),progress=Math.max(0,(now-e.at)/1200),x=p.x,y=p.y-65*k-progress*60*k;
  ctx.save();ctx.globalAlpha=1-progress;ctx.font='bold '+(20*k)+'px Trebuchet MS, sans-serif';ctx.textAlign='center';ctx.lineWidth=3*k;ctx.strokeStyle='#fff7df';ctx.strokeText('+'+e.coins,x,y);ctx.fillStyle='#a97527';ctx.fillText('+'+e.coins,x,y);ctx.font='bold '+(15*k)+'px Trebuchet MS, sans-serif';ctx.strokeText('+'+e.xp+' XP',x,y+19*k);ctx.fillStyle='#97618f';ctx.fillText('+'+e.xp+' XP',x,y+19*k);ctx.restore();
 }
}
// Fictional, no-unit medicine puzzle: no real veterinary dosing information.
let syringeSession=null;
const syringeDialog=$('syringeDialog'),syringeTrack=$('syringeTrack'),syringeRange=$('syringeRange');
function closeSyringe(returnToVet=true){
 if(!syringeSession)return;syringeSession=null;if(syringeDialog.open)syringeDialog.close();
 if(returnToVet&&currentPanel==='vet')renderVet();
}
function syringeLevel(value){
 const s=syringeSession;if(!s||s.done)return;const previous=s.fill;s.fill=Math.max(0,Math.min(100,Math.round(value)));
 if(previous!==s.fill)playSfx('liquid',{channel:'care',gap:500,volume:.7});syringeRange.value=s.fill;syringeTrack.style.setProperty('--fill',s.fill+'%');$('syringeValue').textContent=s.fill+'%';
 $('syringeFeedback').textContent='';$('syringeCheck').disabled=false;
}
function syringeResult(text){
 const s=syringeSession;if(!s||s.done)return;s.done=true;
 $('syringeFeedback').textContent=text;$('syringeFeedback').className='notice syringe-success';
 syringeRange.disabled=true;$('syringeCheck').hidden=true;$('syringeDone').hidden=false;
 $('syringeInstruction').textContent=s.practice?'Beautifully done!':'All better!';
}
function openSyringe(id=null){
 if(syringeSession||cleaningSession||pettingSession||groomingSession)return;
 const p=id?state.pets.find(p=>p.id===id):null;
 if(id&&!p?.health){notify('This animal is already feeling well.');return}
 if(p?.health.status==='unwell'){if(!SanctuaryCare.treat(state,p))return;commit();renderVet()}
 const target=[38,55,70][Math.floor(Math.random()*3)];syringeSession={id,practice:!id,target,fill:0,done:false,pointer:null};
 $('syringeSubtitle').textContent=p?p.name+' · '+SPECIES[p.type].name:'Practice with Dr. Clover';
 $('syringePatient').innerHTML=p?sprite(petSprite(p)):'<span class="care-atlas vet-art" role="img" aria-label="Dr. Clover"></span>';
 $('syringePatientText').textContent=p?'Prepare Clover’s magical healing drops for '+p.name+'.':'Learn the puzzle before a patient needs you.';
 $('syringeInstruction').textContent='Pull the plunger until the pink liquid reaches the green target band.';
 syringeTrack.style.setProperty('--target',target+'%');syringeTrack.style.setProperty('--band','10%');
 syringeRange.setAttribute('aria-label','Fill level, target '+target+' percent');syringeRange.disabled=false;$('syringeCheck').hidden=false;$('syringeDone').hidden=true;$('syringeFeedback').className='syringe-feedback';syringeLevel(0);
 syringeDialog.showModal();
}
function checkSyringe(){
 const s=syringeSession;if(!s||s.done)return;
 if(!s.practice){const p=state.pets.find(p=>p.id===s.id);if(!p?.health){syringeResult('Dr. Clover has finished the check-up. Your little friend is back home!');return}}
 if(!SanctuaryCare.matchesSyringe(s.fill,s.target)){playSfx('oops',{channel:'reward'});
  $('syringeFeedback').className='syringe-feedback';
  $('syringeFeedback').textContent=s.fill<s.target?'A little more, please!':'A little less, please!';return
 }
 if(s.practice){playSfx('success',{channel:'reward'});syringeResult('Perfect! You reached the target band. Practice has no effect on your animals.');return}
 const p=state.pets.find(p=>p.id===s.id);
 if(SanctuaryCare.finishSyringe(p,s.fill,s.target)){earn(0,0,1);commit();playSfx('star',{channel:'reward'});if(syringeSession===s)syringeResult(p.name+' is feeling much better and has returned home! +1 star')}
}
syringeRange.addEventListener('input',()=>syringeLevel(Number(syringeRange.value)));
function dragSyringe(e){
 const b=syringeTrack.getBoundingClientRect();syringeLevel((e.clientX-b.left)/b.width*100);
}
syringeTrack.addEventListener('pointerdown',e=>{let s=syringeSession;if(!s||s.done||e.button!==0)return;e.preventDefault();s.pointer=e.pointerId;syringeTrack.setPointerCapture(e.pointerId);dragSyringe(e)});
syringeTrack.addEventListener('pointermove',e=>{if(syringeSession?.pointer===e.pointerId)dragSyringe(e)});
for(const evt of ['pointerup','pointercancel','lostpointercapture'])syringeTrack.addEventListener(evt,e=>{if(syringeSession?.pointer===e.pointerId)syringeSession.pointer=null});
$('syringeClose').onclick=()=>closeSyringe();$('syringeDone').onclick=()=>closeSyringe();$('syringeCheck').onclick=checkSyringe;
syringeDialog.addEventListener('cancel',e=>{e.preventDefault();closeSyringe()});
syringeDialog.addEventListener('close',()=>{if(syringeSession)closeSyringe()});

// Feeding puzzle. A wrong answer only ends this round, with no change to saved progress.
let feedingSession=null;
const feedingDialog=$('feedingDialog');
function foodArt(id){
 if(id==='nectar')return uiIcon('tulip','nectar-food','');
 if(['bamboo','eucalyptus'].includes(id))return '<div class="new-food-icon">'+cutout('bearFoods',['bamboo','eucalyptus'].indexOf(id))+'</div>';
 if(['aphids','mildew','wildflowers'].includes(id))return '<div class="new-food-icon">'+cutout('newFoods',['aphids','mildew','wildflowers'].indexOf(id))+'</div>';
 const item=SanctuaryFeeding.food(id);if(!item)return '';
 return '<span class="food-icon" aria-hidden="true" style="--fx:'+(item.index%4)*100/3+'%;--fy:'+Math.floor(item.index/4)*100/3+'%"></span>';
}
function closeFeeding(returnToPet=true){
 const session=feedingSession;if(!session)return;
 feedingSession=null;clearTimeout(session.timer);clearInterval(session.clock);
 if(feedingDialog.open)feedingDialog.close();
 if(returnToPet&&currentPanel==='pet'&&state.pets.some(p=>p.id===session.id))renderPet(session.id);
}
function feedingProgress(){
 const s=feedingSession;
 $('feedingScore').textContent=s.puzzle.correct+' of 3 correct';
 $('feedingSteps').innerHTML=Array.from({length:3},(_,i)=>'<span class="feed-step '+(i<s.puzzle.correct?'earned':'')+'">'+uiIcon('star','inline-icon','')+'</span>').join('');
}
function feedingRound(){
 const s=feedingSession;if(!s||s.puzzle.status!=='playing')return;
 const round=s.puzzle.rounds[s.puzzle.correct],target=SanctuaryFeeding.food(round.target);
 $('feedingRequest').innerHTML='<span>I’d like…</span>'+foodArt(target.id)+'<strong>'+esc(target.label)+'</strong>';
 $('feedingOptions').innerHTML=round.choices.map(id=>'<button type="button" class="feeding-option" data-food="'+id+'">'+foodArt(id)+'<strong>'+esc(SanctuaryFeeding.food(id).label)+'</strong></button>').join('');
 s.waiting=false;feedingProgress();
}
function startFeeding(p){
 if(!p||SanctuaryCare.atVet(p)||feedingSession||pettingSession||cleaningSession||syringeSession||groomingSession)return;
 const puzzle=SanctuaryFeeding.start(p.type==='butterfly'&&isBaby(p)?'caterpillar':p.type==='ladybug'&&[1,3].includes(p.color)?'mildewLadybug':p.type);if(!puzzle)return;
 feedingSession={id:p.id,puzzle,waiting:false,timer:null,clock:null,deadline:0};
 $('feedingTitle').textContent='Feed '+p.name;
 $('feedingSubtitle').textContent=petSpeciesName(p)+' · Feeding time';
 $('feedingStage').dataset.biome=['seal','axolotl','axobun','bunseal','hippo','polar','squid','seaTurtle','flamingo',...PENGUIN_TYPES].includes(p.type)?'water':SPECIES[p.type].magical?'magic':'garden';
 $('feedingPet').innerHTML=sprite(petSprite(p));$('feedingFeedback').textContent='';
 $('feedingInstruction').textContent='Match three requested foods before time runs out.';
 $('feedingDone').hidden=true;$('feedingOptions').hidden=false;
 feedingRound();feedingDialog.showModal();feedingSession.deadline=Date.now()+SanctuaryFeeding.TIME_MS;feedingClock();feedingSession.clock=setInterval(feedingClock,100);
}
function feedingChoice(id){
 const s=feedingSession;if(!s||s.waiting||s.puzzle.status!=='playing')return;
 if(Date.now()>=s.deadline){feedingClock();return}
 const p=state.pets.find(x=>x.id===s.id);
 if(!p||SanctuaryCare.atVet(p)){closeFeeding();return}
 const result=SanctuaryFeeding.choose(s.puzzle,id);if(result==='ignored')return;
 if(result==='correct'||result==='won')playSfx(SanctuarySound.feedCue(p.type,id),{channel:'feed',rate:(isBaby(p)?1.10:1)*(0.97+Math.random()*.06)});
 s.waiting=true;$('feedingOptions').querySelectorAll('button').forEach(b=>b.disabled=true);feedingProgress();
 if(result==='correct'){
  $('feedingFeedback').textContent='Yum! Well done!';
  s.timer=setTimeout(()=>{if(feedingSession!==s)return;$('feedingFeedback').textContent='';feedingRound()},420);return;
 }
 finishFeeding(s,p,result);
}
function feedingClock(){
 const s=feedingSession;if(!s||s.puzzle.status!=='playing')return;
 const left=Math.max(0,s.deadline-Date.now()),frac=left/SanctuaryFeeding.TIME_MS;
 $('feedingClockFill').style.width=frac*100+'%';$('feedingClockFill').classList.toggle('urgent',left<4000);$('feedingClockText').textContent=Math.ceil(left/1000)+'s';
 if(!left&&SanctuaryFeeding.timeout(s.puzzle)){finishFeeding(s,null,'lost',true)}
}
function finishFeeding(s,p,result,timedOut=false){
 clearInterval(s.clock);clearTimeout(s.timer);s.waiting=true;
 $('feedingOptions').hidden=true;$('feedingDone').hidden=false;
 if(result==='won'&&p){
  p.bond+=20;state.careCount++;earn(0,3,1);careStamp=Date.now();commit();setTimeout(()=>playSfx('star',{channel:'reward'}),480);
  $('feedingRequest').innerHTML=uiIcon('heart','feeding-reward-icon','')+'<strong>Delicious!</strong>';
  $('feedingInstruction').textContent='All three foods matched!';
  $('feedingFeedback').innerHTML=uiIcon('star','inline-icon','')+' +1 bonding star';
 }else{
  playSfx('oops',{channel:'reward'});$('feedingRequest').innerHTML=uiIcon('heart','feeding-reward-icon','')+'<strong>Oops, next time!</strong>';
  $('feedingInstruction').textContent=timedOut?'Time’s up! Your little friend is still happy.':'No worries. Your little friend is still happy.';
  $('feedingFeedback').textContent='Try again whenever you like.';
 }
}
$('feedingOptions').addEventListener('click',e=>{const b=e.target.closest('[data-food]');if(b&&!b.disabled)feedingChoice(b.dataset.food)});
$('feedingClose').onclick=()=>closeFeeding();$('feedingDone').onclick=()=>closeFeeding();
feedingDialog.addEventListener('cancel',e=>{e.preventDefault();closeFeeding()});
feedingDialog.addEventListener('close',()=>{if(feedingSession)closeFeeding()});

// Kanna's optional, revisitable walkthrough. It never blocks play or grants duplicate rewards.
const GUIDE=[
 {title:'Welcome to our sanctuary!',text:'Woof! I’m Kanna, your fluffy little helper. Drag the grass to explore, tap a building or animal to visit it, and use the zoom buttons to see more. The big buttons at the bottom are your main tools.',tip:'Tap your owner portrait to change her look whenever you like.',key:'profile',action:'Customise your owner'},
 {title:'Build our first home',text:'Let’s start with a rabbit meadow! Tap Build, choose an unlocked habitat, then tap clear grass to place it. Buildings need a little space between them. Coins buy habitats and wood is used for building.',tip:'Choose a rabbit meadow, then tap a clear 3 × 2 area. The starter meadow is ready immediately.',key:'build',action:'Open Build'},
 {title:'Welcome your first animal',text:'Now we need a little friend! Tap Adopt, choose a species, colour, male or female and a name, then select a matching habitat. You need an available home before you can adopt.',tip:'Select a rabbit, choose a colour and sex, and pick your meadow.',key:'adopt',action:'Visit adoption centre'},
 {title:'Make friends with your animals',text:'Tap any resident or open Animals to find their profile. Feed, play, pet and clean them to earn coins and bonding points. In Feed, match three requested foods in 12 seconds to earn a star. If you choose the wrong food, nothing bad happens. In Pet & bond, stroke the animal until the pink bar fills to earn one star. Other care gives a star at each 20-point bonding milestone.',tip:'Visit an animal, then choose Pet & bond. Drag your finger across its fur or scales.',key:'animals',also:['pet'],action:'Meet your residents'},
 {title:'Quests, coins and levels',text:'My quest bubble tells you what to try next. When it says Reward ready, tap it to collect your reward. Every 100 XP raises your sanctuary by one level. Earn XP from quests, care, adoption, construction, breeding, fundraisers and visitor donations. The pink bar on your profile shows progress towards the next level. You also receive occasional passive coins and wood. Visitors sometimes leave gold coin bubbles above occupied habitats; tap them to collect coins and XP! Animals unlocked at higher levels attract bigger gifts, and larger families and upgraded habitats earn extra coins.',tip:'Collect quest rewards and tap gold coin bubbles above habitats for visitor gifts. Stars are used for habitat upgrades.',key:'quest',action:'Read Kanna’s quests'},
 {title:'More space for every family',text:'Tap a habitat to view its residents, land area, capacity and upgrade. Upgrades cost coins and bonding stars, make the building physically bigger and add more spaces. If it won’t fit, move it to a larger clear plot or expand your land.',tip:'Tap a habitat on the map, or visit one from an animal’s profile.',key:'land',also:['habitat','construction'],action:'Explore land expansion'},
 {title:'Little paws on the way',text:'Open Breed and choose an adult female and compatible adult male. Leave one free space in the mother’s habitat for the baby. Milk bottles and vitamins speed up delivery. Their appearance stays a surprise until birth; check the breeding journal for completed combinations. Babies stay tiny until you choose Raise to adulthood in their profile!',tip:'Choose two adults of the same species and opposite sexes, with room for a baby.',key:'breed',also:['nursery'],action:'Visit the nursery'},
 {title:'Meet the team',text:'Your first three workers unlock for free as the sanctuary levels up. Starting at level 10, you can hire six additional teammates for a one-time coin cost. Send them on fundraisers for coins, milk, vitamins, wood, clay, stone and metal. Longer trips bring more rewards. Keep enough workers home to build habitats; advanced builds take time, and construction materials can hurry them along.',tip:'Choose a worker and a fundraiser duration. They’ll return automatically when their trip ends.',key:'team',action:'Meet your workers'},
 {title:'Sparkling clean homes',text:'Sometimes an occupied habitat will get a sponge bubble. Tap it and choose to scrub the dirty patches yourself for 25 coins and one star, or send an available worker to clean in 30 seconds with no reward. It’s entirely optional and nothing bad happens if you leave it.',tip:'Look for a sponge bubble on the map, or open Animals to see which homes need cleaning.',key:'animals',action:'Check your habitats'},
 {title:'Dr. Clover’s little clinic',text:'If an animal needs a check-up, a small alert appears. Open the Vet clinic and choose a free 30-second check-up or the healing drops minigame. Drag the syringe plunger to the green band for instant recovery and one star when treating a patient. Your patient comes home when well; their space is reserved.',tip:'There’s a practice syringe puzzle at the clinic even when everyone is healthy.',key:'vet',action:'Visit Dr. Clover'},
 {title:'A world of magic',text:'As your sanctuary grows, the Petal Portal unlocks a magical woodland called Petalveil! Its nursery lets you match a rabbit and axolotl to discover an Axobun. At level 6, match a fox and butterfly for a Flutterfox. At level 9, match an upright-eared rabbit and a seal for a Bunseal. Special magical residents live there too. From level 20, tap Kanna in Petalveil to dig for Mooncap mushrooms and transform deer into Fawngis.',tip:'Check the portal for its unlock level. You can travel between both areas freely once unlocked.',key:'portal',also:['hybrid'],action:'See the Petal Portal'},
 {title:'Make it yours!',text:'Decorate with trees and paths, discover new colours in Collection, and customise your owner through her portrait. Your sanctuary saves automatically in this browser. Settings lets you export a backup or import one on another device.',tip:'Keep playing at your own pace. Tap Kanna’s quests or Settings to revisit this guide whenever you need it.',key:'collection',also:['decor','settings'],action:'View your collection'}
];
function guideIndex(){return Math.min(GUIDE.length-1,Math.max(0,Number.isInteger(state.guideStep)?state.guideStep:0))}
function guideEntry(){return '<button class="soft-btn wide guide-entry" data-act="guideOpen">'+(state.guideActive?'Continue Kanna’s guide':'Kanna’s sanctuary guide')+'</button>'}
function guidePanelTip(key){
 if(!state.guideActive||key==='profile'||key==='guide'||(key==='adopt'&&adoptFocused))return '';
 const current=GUIDE[guideIndex()],g=(current.key===key||current.also?.includes(key))?current:GUIDE.find(x=>x.key===key||x.also?.includes(key));
 if(!g)return '';
 return '<div class="guide-tip"><div class="guide-kanna">'+sprite(0)+'</div><div><strong>Kanna says…</strong><p>'+esc(g.tip)+'</p><button class="soft-btn small" data-act="guideOpen">Back to guide</button></div></div>';
}
function renderGuide(){
 const i=guideIndex(),g=GUIDE[i],active=!!state.guideActive;
 const chapters=GUIDE.map((x,j)=>'<option value="'+j+'" '+(i===j?'selected':'')+'>'+ (j+1)+'. '+esc(x.title)+'</option>').join('');
 open('Kanna’s sanctuary guide','<div class="guide-progress"><strong>Step '+(i+1)+' of '+GUIDE.length+'</strong><div class="pet-progress"><i style="width:'+((i+1)/GUIDE.length*100)+'%"></i></div></div><div class="guide-story"><div class="guide-kanna">'+sprite(0)+'</div><div><h3>'+esc(g.title)+'</h3><p>'+esc(g.text)+'</p></div></div><button class="primary wide" data-act="guideTry" data-key="'+g.key+'">'+esc(g.action)+'</button><div class="choices guide-nav"><button class="soft-btn" data-act="guideBack" '+(i===0?'disabled':'')+'>Back</button><button class="primary" data-act="'+(i===GUIDE.length-1?'guideFinish':'guideNext')+'">'+(i===GUIDE.length-1?'Finish guide':'Next tip')+'</button></div><label class="select-row">Jump to a topic<select id="guideTopic" class="form-text">'+chapters+'</select></label><button class="soft-btn wide" data-act="guideHide">'+(active?'Hide tutorial tips':'Close guide')+'</button><p class="hint">Your guide is optional. Play freely and come back whenever you need help.</p>','guide');
}
function guideChange(index){state.guideActive=true;state.guideStep=Math.max(0,Math.min(GUIDE.length-1,index));commit();renderGuide()}

panel.addEventListener('input',e=>{if(ownerDraft&&['ownerName','sanctuaryName'].includes(e.target.id)){if(e.target.id==='ownerName')ownerDraft.name=e.target.value;else ownerDraft.sanctuary=e.target.value;paintOwnerPreviews()}if(e.target.id==='adoptName')adoptName=e.target.value;if(['musicVolume','effectsVolume','ambientVolume'].includes(e.target.id)){state.settings[e.target.id]=Number(e.target.value);updateAudio()}});
panel.addEventListener('change',e=>{if(e.target.id==='homeSel'){adoptHomeId=e.target.value;return}if(e.target.id==='coveGemSel'){coveGem=e.target.value;renderCove();return}if(e.target.id==='covePetSel'){covePetId=e.target.value;renderCove();return}if(e.target.id==='albumSpecies'){albumSpecies=e.target.value;renderAlbum();return}if(e.target.id==='journalSpecies'){journalSpecies=e.target.value;renderBreedingJournal();return}if(e.target.id==='guideTopic'){guideChange(Number(e.target.value));return}if(['musicVolume','effectsVolume','ambientVolume'].includes(e.target.id)){save();if(e.target.id==='effectsVolume')playAnimal('rabbit')}if(e.target.id==='hybridRabbit'){hybridRabbit=e.target.value;hybridAx='';renderHybrid()}if(e.target.id==='hybridAx'){hybridAx=e.target.value;renderHybrid()}if(e.target.id==='hybridHome'){hybridHome=e.target.value}if(e.target.id==='femaleSel'){breedF=e.target.value;if(!breedFocus)breedM='';renderBreed()}if(e.target.id==='maleSel'){breedM=e.target.value;renderBreed()}if(e.target.id==='importFile'){let file=e.target.files[0];if(file)file.text().then(t=>{try{let s=JSON.parse(t);if(!validSave(s))throw Error();if(confirm('Replace your current sanctuary with this save?')){state=migrateSave(s);state.introSeen=true;updateAudio();save(true);refresh();centerCamera();closePanel();notify('Sanctuary restored!')}}catch(e){notify('That file is not a valid sanctuary save.')}})}});
panel.addEventListener('click',e=>{let b=e.target.closest('[data-act]');if(!b||b.disabled)return;let d=b.dataset,a=d.act;switch(a){
case 'covePet':if(enterZone('petalveil')){coveTab='use';covePetId=d.id;renderCove()}break;
case 'coveTalk':coveTalking=!coveTalking;renderCove();break;
case 'coveTab':if(['shop','trips','use'].includes(d.tab)){coveTab=d.tab;renderCove()}break;
case 'coveBuy':if(isMagic()&&SanctuaryCove.buy(state.cove,d.gem)){commit();playSfx('coin',{channel:'reward'});renderCove();notify('Nerielle: '+SanctuaryCove.gem(d.gem).name+' is yours!')}break;
case 'coveSend':if(isMagic()&&SanctuaryCove.start(state.cove,level(),d.scout,d.trip)){commit();playSfx('shell');renderCove();notify(SanctuaryCove.scout(d.scout).name+' is off to collect shells!')}break;
case 'coveUse':if(isMagic()&&SanctuaryCove.gem(d.gem)){coveGem=d.gem;coveTab='use';renderCove()}break;
case 'coveApply':{const p=state.pets.find(p=>p.id===covePetId),id=d.gem;if(isMagic()&&SanctuaryCove.canApply(state.cove,p,id)&&!SanctuaryCare.atVet(p)&&!isStoredPet(p)){const home=gemHome(state,p,true);if(!home){notify('A '+SPECIES[SanctuaryCove.homeType(p.type)].habitat+' with a free space is needed.');renderCove();break}syncAlbum(state);if(SanctuaryCove.apply(state.cove,p,id)){p.home=home.id;commit();playSfx('magic');coveTab='shop';renderHabitat(home.id);notify(p.name+' awakened as a '+SanctuaryCove.formName(id,p.type)+' and moved to Petalveil!')}}break}
case 'albumTab':if(['varieties','pets','magic'].includes(d.tab)){albumTab=d.tab;albumSpecies='all';renderAlbum()}break;
case 'skipNight':if(lightPhase(state).night){state.dayStarted=Date.now();commit();notify('Good morning, sanctuary!');updateClock();if(currentPanel==='settings')renderPanel('settings')}break;
case 'daylightOnly':state.daylightOnly=!state.daylightOnly;if(!state.daylightOnly)state.dayStarted=Date.now();commit();updateClock();renderPanel('settings');break;
case 'collectDonation':collectDonation(d.id);break;
case 'cleanChoice':renderCleaningChoice(d.id);break;case 'assignClean':assignClean(d.id,d.worker);break;case 'cancelAutoClean':if(SanctuaryCleaning.cancelAuto(state,d.id)){commit();renderCleaningChoice(d.id);notify('Worker is available again.')}break;
case 'cleanHabitat':{let o=state.objects.find(o=>o.id===d.id);if(o)startCleaning(o);break}
case 'boostBirth':speedUp(d.id,d.supply,false);break;case 'boostBuild':speedUp(d.id,d.supply,true);break;
case 'guideOpen':state.guideActive=true;commit();renderGuide();break;
case 'guideNext':guideChange(guideIndex()+1);break;case 'guideBack':guideChange(guideIndex()-1);break;
case 'guideTry':renderPanel(d.key);break;
case 'mooncapDig':startMooncapDig();break;
case 'findDeer':renderDeerList();break;
case 'mooncapGo':if(enterZone('petalveil'))renderForage();break;
case 'mooncapBuild':if(enterZone('petalveil'))renderBuild();break;
case 'mooncapAsk':renderMooncapConfirm(d.id);break;
case 'mooncapCancel':renderPet(d.id);break;
case 'mooncapTransform':transformDeer(d.id,$('mooncapHome')?.value);break;
case 'guideFinish':state.guideActive=false;state.guideStep=0;commit();closePanel();notify('Kanna: You’re ready to look after your sanctuary!');break;
case 'guideHide':state.guideActive=false;commit();closePanel();break;
case 'syringe':openSyringe(d.id);break;case 'syringePractice':openSyringe();break;
case 'construction':renderConstruction(d.id);break;case 'treat':treatPatient(d.id,false);break;case 'treatInstant':treatPatient(d.id,true);break;
case 'journalOpen':journalReturn=['breed','hybrid','nursery','collection'].includes(currentPanel)?currentPanel:'breed';journalSpecies='all';renderBreedingJournal();break;
case 'askRehome':{const p=state.pets.find(p=>p.id===d.id);if(rehomeBlock(p))break;selectedPet=d.id;sellConfirmId=d.id;renderPet(d.id);panel.querySelector('[data-act=confirmRehome]')?.scrollIntoView({block:'center'});break}case 'cancelRehome':sellConfirmId='';renderPet(d.id);break;case 'confirmRehome':rehomePet(d.id);break;
case 'askGrow':growConfirmId=d.id;renderPet(d.id);break;case 'keepBaby':growConfirmId='';renderPet(selectedPet);break;
case 'growConfirm':{let p=state.pets.find(p=>p.id===d.id);if(growConfirmId===d.id&&(syncAlbum(state),SanctuaryCare.grow(p))){growConfirmId='';commit();renderPet(p.id);notify(p.name+' is all grown up!')}break}
case 'hireWorker':hireWorker(d.id);break;case 'workerSelect':selectedWorker=selectedWorker===d.id?'':d.id;renderTeam();break;case 'workerTrip':sendWorker(d.id,d.trip);break;case 'close':closePanel();break;case 'panel':if(['build','adopt'].includes(d.key)&&currentPanel==='quest'&&isMagic())enterZone('woodland');renderPanel(d.key);break;case 'enterMagic':if(currentPanel==='portal')portalTravel('petalveil',d.nursery==='1');else enterZone('petalveil',d.nursery==='1');break;case 'leaveMagic':if(currentPanel==='portal')portalTravel('woodland');else enterZone('woodland');break;case 'woodlandAdopt':enterZone('woodland');browseAdoption();break;case 'magicAdopt':if(enterZone('petalveil'))browseAdoption();break;case 'adoptBrowse':browseAdoption();break;case 'selectHybrid':if(HYBRID_TYPES.includes(d.type)){if(hybridType!==d.type){hybridType=d.type;hybridRabbit=hybridAx=hybridHome=''}renderHybrid()}break;case 'crossbreed':startHybrid();break;case 'species':focusAdoption(d.type);break;case 'color':if(availableColors(adoptType).includes(+d.index)){adoptColor=+d.index;renderAdopt()}break;case 'sex':adoptSex=d.sex;renderAdopt();break;case 'adoptHere':{const home=state.objects.find(o=>o.id===d.id&&o.kind==='habitat'&&o.type===d.type);if(!home||!canAdopt(home))break;const target=zoneOf(home);if(target!==state.zone&&!enterZone(target))break;focusAdoption(home.type,home.id);break}case 'breedPet':focusBreeding(state.pets.find(p=>p.id===d.id));break;case 'breedAll':resetBreedFocus();renderBreed();break;case 'breedHere':{const home=state.objects.find(o=>o.id===d.id);if(!home)break;const residents=animalsIn(home.id).filter(breedableAdult);const chosen=residents.find(p=>p.sex==='F'&&breedingPartners(p).length)||residents.find(p=>breedingPartners(p).length)||residents.find(p=>!breedingUnavailable(p))||residents[0];focusBreeding(chosen);break}
case 'adopt':{let home=state.objects.find(o=>o.id===$('homeSel')?.value),s=SPECIES[adoptType];if(!adoptFocused||!home||(adoptOrigin&&home.id!==adoptOrigin)||!speciesAdoptable(adoptType)||zoneOf(home)!==state.zone||!availableColors(adoptType).includes(adoptColor)||home.kind!=='habitat'||home.type!==adoptType||!canAdopt(home)||state.coins<s.cost)return;state.coins-=s.cost;let p=addPet(adoptType,adoptSex,adoptColor,home.id,adoptName);adoptName='';earn(0,15);commit();notify(p.name+' has joined the sanctuary!');renderPet(p.id);break}
case 'pet':{let p=state.pets.find(p=>p.id===d.id);if(p)playAnimal(p.type);renderPet(d.id);break}case 'habitat':{let h=state.objects.find(o=>o.id===d.id);if(h){if(zoneOf(h)!==state.zone)enterZone(zoneOf(h));playAnimal(h.type);renderHabitat(d.id)}break}
case 'relocatePet':{let p=state.pets.find(p=>p.id===selectedPet),h=state.objects.find(o=>o.id===$('petDestination')?.value);if(!p||SanctuaryCare.atVet(p)||!h||h.stored||h.construction||h.kind!=='habitat'||h.type!==petHomeType(p)||usedSpace(h)>=capacity(h)||state.births.some(b=>b.parents.includes(p.id)))break;p.home=h.id;commit();renderPet(p.id);notify('Animal moved safely!');break}case 'decorTheme':decorTheme=d.theme;renderDecor();break;case 'place':startPlacement(d.kind,d.type);break;case 'move':{let o=state.objects.find(o=>o.id===d.id);if(o)startPlacement(o.kind,o.type,o.id);break}
case 'storeHabitat':storeHabitat(state.objects.find(o=>o.id===d.id));break;case 'restoreStored':{const o=state.objects.find(o=>o.id===d.id&&o.stored);if(o)startPlacement('habitat',o.type,o.id,{restore:true});break}case 'focusHabitat':{const o=state.objects.find(o=>o.id===d.id&&!o.stored);if(o){if(zoneOf(o)!==state.zone)enterZone(zoneOf(o));closePanel();focusPlot(o.x,o.y,o)}break}case 'rotateObj':{let o=state.objects.find(x=>x.id===d.id);if(o&&!o.construction&&!o.stored){let rotated={...o,rot:(o.rot+1)%2};if(!freeRegion(zoneObjects(),o.x,o.y,zoneSize(),rotated,o.id)){notify('Not enough clear room to rotate. Move the habitat first.');break}o.rot=rotated.rot;commit();renderHabitat(o.id)}break}
case 'care':{let p=state.pets.find(x=>x.id===selectedPet);if(!p)return;if(SanctuaryCare.atVet(p)){renderVet();return}if(d.care==='pet'){startPetting(p);break}if(d.care==='feed'){startFeeding(p);break}if(d.care==='play'){startPlay(p);break}if(d.care==='groom'||d.care==='clean'){startGrooming(p);break}if(Date.now()-careStamp<350)return;awardCare(p);renderPet(p.id);let h=document.createElement('span');h.className='hearts ui-icon ui-'+(d.care==='clean'?'bubbles':'heart');h.setAttribute('aria-hidden','true');$('petHero')?.append(h);setTimeout(()=>h.remove(),1000);notify(['So happy!','A little extra love!','Look at those happy paws!'][Math.floor(Math.random()*3)]+' +12 coins');break}
case 'renamePet':{let p=state.pets.find(x=>x.id===selectedPet);if(p&&$('petName').value.trim()){p.name=$('petName').value.trim().slice(0,24);commit();renderPet(p.id)}break}
case 'upgrade':{let o=state.objects.find(x=>x.id===selectedHabitat);if(o&&!o.stored&&o.level<5&&state.stars>=2*o.level&&state.coins>=70*o.level)beginExpansion(o,o.level+1,true);break}
case 'resizeHabitat':{let o=state.objects.find(x=>x.id===selectedHabitat);if(o&&!o.stored&&(o.compact||plotLevel(o)<o.level||!o.roomy||(LARGE_HOMES.has(o.type)&&!o.grand)))beginExpansion(o,o.level,false);break}
case 'breed':{let f=state.pets.find(p=>p.id===breedF),m=state.pets.find(p=>p.id===breedM),home=breedingHomeFor(f);if(!f||!m||f.sex!=='F'||m.sex!=='M'||!breedingPartners(f).some(p=>p.id===m.id)||state.coins<60)return;state.coins-=60;state.births.push({id:uid(),type:f.type,home:home.id,color:offspringColor(f,m),sex:Math.random()<.5?'F':'M',parents:[f.id,m.id],parentNames:[f.name,m.name],parentAppearances:[f,m].map(breedingAppearance),due:Date.now()+45000});earn(0,12);commit();playSfx('success');renderBreed();notify('A little baby is on the way!');break}
case 'landEdge':closePanel();focusPlot(zoneSize()-2,Math.min(zoneSize()-2,6));break;case 'claim':claimQuest();break;case 'expand':{let cost=landCost(),n=zoneSize();if(n<MAX_ZONE_SIZE&&state.coins>=cost&&state.wood>=4){state.coins-=cost;state.wood-=4;if(isMagic())state.magicSize=Math.min(MAX_ZONE_SIZE,n+2);else state.size=Math.min(MAX_ZONE_SIZE,n+2);commit();focusPlot(n,Math.min(n-1,6));notify('New grassland unlocked!');if(placement)closePanel();else renderPanel('land')}break}
case 'sound':state.settings.sound=!state.settings.sound;updateAudio();commit();renderPanel('settings');if(state.settings.sound)playAnimal('dog');break;
case 'ambient':state.settings.ambient=!state.settings.ambient;updateAudio();commit();renderPanel('settings');break;
case 'music':state.settings.music=!state.settings.music;updateAudio();commit();renderPanel('settings');break;
case 'replayIntro':startSanctuaryIntro(()=>{});break;
 case 'export':{save();let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(state,null,2)],{type:'application/json'}));a.download='petal-paws-save.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);notify('Save exported');break}
case 'import':$('importFile').click();break;case 'reset':if(confirm('Reset your sanctuary? This deletes your current progress. Export a backup first if you want to keep it.')){clearLevelReward();state=defaultState();state.introSeen=true;updateAudio();save(true);refresh();centerCamera();closePanel();notify('A fresh beginning!')}break;
case 'ownerTab':if(ownerDraft&&OWNER_TABS.some(([key])=>key===d.tab)){ownerTab=d.tab;renderOwnerControls()}break;
case 'ownerPreset':if(ownerDraft&&ownerDraft.look.presentation!==d.value){ownerDraft.look=OwnerAvatar.preset(ownerDraft.look,d.value);renderOwnerControls()}break;
case 'ownerLook':chooseOwnerLook(d.field,d.value);break;
case 'ownerDefaults':if(ownerDraft){ownerDraft.look=ownerDraft.look.presentation==='Masculine'?OwnerAvatar.preset(OwnerAvatar.DEFAULT,'Masculine'):{...OwnerAvatar.DEFAULT};renderOwnerControls()}break;
case 'findOwner':saveOwnerDraft();findOwner();break;
case 'profileSave':saveOwnerDraft();break;
case 'remove':{let o=state.objects.find(x=>x.id===d.id);if(o?.kind==='decor'){state.objects=state.objects.filter(x=>x.id!==o.id);state.coins+=Math.floor(DECOR[o.type].cost*.5);commit();closePanel();notify('Decoration sold')}break}
case 'grant':earn(50,0,0,2);state.lastGrant=Date.now();commit();notify('Collected 50 coins and 2 wood!');closePanel();break;
}});
document.querySelectorAll('.dock button').forEach(b=>b.onclick=()=>{cancelPlacement();let key=isMagic()&&b.dataset.panel==='breed'?'hybrid':b.dataset.panel;if(!panel.hidden&&currentPanel===key)closePanel();else renderPanel(key)});
$('portalBtn').onclick=()=>{cancelPlacement();if(isMagic())portalTravel('woodland');else renderPanel('portal')};
$('forageBtn').onclick=()=>{cancelPlacement();renderForage()};$('vetBtn').onclick=()=>{cancelPlacement();renderVet()};$('questBtn').onclick=()=>{playAnimal('dog');renderPanel('quest')};$('collectionBtn').onclick=()=>renderPanel('collection');$('landBtn').onclick=()=>renderPanel('land');$('settingsBtn').onclick=()=>renderPanel('settings');$('profileBtn').onclick=()=>renderPanel('profile');
function tick(forceChanged=false){
 const now=Date.now();let changed=forceChanged,important=forceChanged;
 if(completeMooncapDig(state,now)){playSfx('discovery');changed=important=true;notify('Kanna found a Mooncap mushroom!');if(currentPanel==='forage')renderForage()}
 else if(currentPanel==='forage'&&state.mooncapNextDig&&now>=state.mooncapNextDig){state.mooncapNextDig=0;changed=true;renderForage()}
 const coveReturns=SanctuaryCove.complete(state.cove,now);
 if(coveReturns.length)playSfx('shell',{channel:'reward'});for(const r of coveReturns){notify(r.scout.name+' is back! +'+r.trip.shells+' seashells'+(r.bonus?' · '+SanctuaryCove.gem(r.bonus).name:''));changed=important=true}
 const returned=SanctuaryStaff.complete(state.staff,now);
 if(returned.length)playSfx('coin',{channel:'reward'});for(const r of returned){earn(r.mission.coins,r.mission.xp);SanctuaryCare.add(state,r.mission.supplies);notify(r.worker.name+' is home! +'+r.mission.coins.toLocaleString()+' coins · +'+r.mission.xp+' XP and supplies');changed=important=true}
 const built=SanctuaryCare.completeBuilds(state,now);
 if(built.length)playSfx('build-done');for(const o of built){earn(0,14);notify(SPECIES[o.type].habitat+' is ready!');changed=important=true}
 const completed=state.births.filter(b=>now>=b.due);
 for(const b of completed){const p=addPet(b.type,b.sex,b.color,b.home,'Baby '+['Petal','Mochi','Peach','Pip','Clover'][Math.floor(Math.random()*5)],b.parents);p.parentNames=b.parentNames;p.parentAppearances=b.parentAppearances;if(b.crossbreed)p.crossbreed=true;recordBreeding(state,b,p,b.due);earn(0,20);notify(p.name+' arrived! '+petSpeciesName(p)+' · '+petColourName(p)+' — journal updated.');changed=important=true}
 if(completed.length)playSfx('baby',{channel:'arrival'});if(completed.length)state.births=state.births.filter(b=>!completed.includes(b));
 const donation=SanctuaryDonations.tick(state,now);if(donation.changed)changed=true;
 const cleaning=SanctuaryCleaning.tick(state,now);
 if(cleaning.changed)changed=true;
 if(cleaning.dirty)important=true;
 const autoDone=SanctuaryCleaning.completeAuto(state,now);for(const r of autoDone){notify((r.worker?.name||'Your worker')+' finished cleaning '+SPECIES[r.habitat.type].habitat.toLowerCase()+'.');changed=important=true}
 const health=SanctuaryCare.healthTick(state,now);
 if(syringeSession&&!syringeSession.practice&&!syringeSession.done&&health.recovered.some(p=>p.id===syringeSession.id))syringeResult('Dr. Clover has finished the check-up. Your little friend is back home!');
 if(health.changed)changed=true;
 if(health.ill){notify(health.ill.name+' could use a gentle check-up with Dr. Clover.');important=true}
 for(const p of health.recovered){notify(p.name+' is feeling better!');important=true}
 if(now-state.lastGrant>=60000){let n=Math.min(30,Math.floor((now-state.lastGrant)/60000));earn(15*n,0,0,n);state.lastGrant+=n*60000;changed=true}
 document.querySelectorAll('[data-staff-due],[data-care-due]').forEach(el=>el.textContent=tripCountText(+(el.dataset.staffDue||el.dataset.careDue)));
 document.querySelectorAll('[data-due]').forEach(el=>el.textContent=fmt(Math.max(0,Math.ceil((+el.dataset.due-now)/1000))));
 document.querySelectorAll('[data-build-start]').forEach(el=>el.style.width=Math.max(0,Math.min(100,(now-+el.dataset.buildStart)/Math.max(1,+el.dataset.buildEnd-+el.dataset.buildStart)*100))+'%');
 if(changed){
  commit();
  // Don't interrupt active petting or rename/profile editing during unrelated passive grants.
  if((important||donation.ready.length&&['animals','habitat'].includes(currentPanel))&&!pettingSession&&!playSession&&!cleaningSession&&!syringeSession&&!feedingSession&&['team','build','storage','adopt','breed','nursery','animals','hybrid','habitat','construction','vet','housekeeping','journal','collection','cove'].includes(currentPanel))renderPanel(currentPanel);
  else if(important&&!pettingSession&&!playSession&&!cleaningSession&&!syringeSession&&!feedingSession&&currentPanel==='pet'&&(health.ill?.id===selectedPet||health.recovered.some(p=>p.id===selectedPet)))renderPet(selectedPet);
 }
}
setInterval(tick,1000);
const TW=TILE_WIDTH,TH=TILE_HEIGHT;let W=0,H=0,dpr=1,cam={x:0,y:0,z:1},hover=null,frame=0,hit=[];let images={},atlasBounds={},atlasSize={};let pointerMap=new Map(),dragged=false,down=null,pinch=null;
const rand=(x,y,k=0)=>{let n=Math.sin(x*127.1+y*311.7+k*41.11)*43758.5453;return n-Math.floor(n)};
const iso=(x,y)=>({x:(x-y)*TW/2,y:(x+y)*TH/2});
// Walk only along adjacent passable tiles, with a preference for all path materials.
// The route is transient; appearance is saved independently with the sanctuary.
const makeWalker=(offset=0)=>({zone:null,signature:'',dirty:true,grid:null,x:0,y:0,waypoints:[],last:0,nextAt:0,walking:false,flip:false,step:0,offset});
var ownerWalk=makeWalker(),staffWalks={},vetWalk=makeWalker(4);
const walkKey=(x,y)=>x+','+y;
function ownerWalkGrid(objects,n){
 const blocked=new Set(),paths=new Set();
 for(const o of objects){if(o.stored)continue;if(isPath(o.type)){paths.add(walkKey(o.x,o.y));continue}const [w,h]=footprint(o);
  for(let y=Math.max(0,o.y);y<Math.min(n,o.y+h);y++)for(let x=Math.max(0,o.x);x<Math.min(n,o.x+w);x++)blocked.add(walkKey(x,y));
 }
 return {n,blocked,paths};
}
function ownerPassable(grid,x,y){return Number.isInteger(x)&&Number.isInteger(y)&&x>=0&&y>=0&&x<grid.n&&y<grid.n&&!grid.blocked.has(walkKey(x,y))}
function ownerNearest(grid,x,y,preferPath=false){
 const cx=Math.max(0,Math.min(grid.n-1,Math.round(x))),cy=Math.max(0,Math.min(grid.n-1,Math.round(y)));let best=null,cost=Infinity;
 if(ownerPassable(grid,cx,cy)&&!preferPath)return {x:cx,y:cy};
 for(let d=0;d<=2*grid.n&&(!best||d<=cost+4);d++)for(let dx=-d;dx<=d;dx++){
  const xx=cx+dx,dy=d-Math.abs(dx);for(const yy of dy?[cy-dy,cy+dy]:[cy]){if(!ownerPassable(grid,xx,yy))continue;const v=Math.abs(xx-x)+Math.abs(yy-y)-(preferPath&&grid.paths.has(walkKey(xx,yy))?1.7:0);if(v<cost){cost=v;best={x:xx,y:yy}}}
 }
 return best;
}
function ownerRoute(grid,start,random=Math.random){
 if(!ownerPassable(grid,start.x,start.y))return [];
 const first={...start,d:0,prev:null},queue=[first],seen=new Set([walkKey(start.x,start.y)]),candidates=[],paths=[];
 for(let head=0;head<queue.length;head++){const a=queue[head];if(a.d>1&&a.d<=9){candidates.push(a);if(grid.paths.has(walkKey(a.x,a.y)))paths.push(a)}if(a.d>=10)continue;
  const next=[[a.x+1,a.y],[a.x-1,a.y],[a.x,a.y+1],[a.x,a.y-1]].filter(([x,y])=>ownerPassable(grid,x,y));next.sort((a,b)=>Number(grid.paths.has(walkKey(...b)))-Number(grid.paths.has(walkKey(...a))));
  for(const [x,y] of next){const k=walkKey(x,y);if(seen.has(k))continue;seen.add(k);queue.push({x,y,d:a.d+1,prev:a})}
 }
 const pool=paths.length&&random()<.72?paths:candidates.length?candidates:queue.slice(1);if(!pool.length)return [];
 let goal=pool[Math.min(pool.length-1,Math.floor(random()*pool.length))],route=[];while(goal.prev){route.push({x:goal.x,y:goal.y});goal=goal.prev}return route.reverse();
}
function updateOwnerWalk(now,objects,n,w=ownerWalk){
 const zone=state.zone;
 if(w.dirty||!w.grid||w.zone!==zone||w.grid.n!==n||now>w.checkAt){
  w.dirty=false;w.checkAt=now+700;const sig=zone+':'+n+':'+objects.map(o=>[o.id,o.x,o.y,o.type,o.plotLevel,o.level,o.roomy,o.grand,o.scaleLayout,o.compact,o.structureCompact,o.rot].join(',')).join(';');
  if(w.signature!==sig){const newZone=w.zone!==zone||!w.grid;const grid=ownerWalkGrid(objects,n),cottage=objects.find(o=>o.type===(isMagic()?'portal':'cottage'));let oldX=newZone?(cottage?.x??2)+w.offset:w.x,oldY=newZone?(cottage?.y??2)+1+(w.offset?1:0):w.y;w.grid=grid;w.signature=sig;w.zone=zone;
   // Re-anchor only when the current interpolated step is no longer safe,
   // otherwise stay where she is and reroute along free tiles.
   const a=w.waypoints[0],occupied=!ownerPassable(grid,Math.round(w.x),Math.round(w.y))||a&&!ownerPassable(grid,a.x,a.y);
   if(newZone||occupied){let pos=ownerNearest(grid,oldX,oldY,newZone);w.visible=!!pos;if(pos){w.x=pos.x;w.y=pos.y;w.waypoints=[];w.nextAt=now+700}}
   else{w.visible=true;if(w.waypoints.some(p=>!ownerPassable(grid,p.x,p.y))){const pos=ownerNearest(grid,w.x,w.y);w.waypoints=[];if(pos){w.x=pos.x;w.y=pos.y}}}
  }
 }
 const dt=Math.min(.1,Math.max(0,(now-(w.last||now))/1000));w.last=now;w.walking=false;if(!w.visible||!w.grid)return null;
 if(!w.waypoints.length&&now>=w.nextAt){const from=ownerNearest(w.grid,w.x,w.y);if(from){w.x=from.x;w.y=from.y;w.waypoints=ownerRoute(w.grid,from)}if(!w.waypoints.length)w.nextAt=now+1800}
 const target=w.waypoints[0];if(target){let dx=target.x-w.x,dy=target.y-w.y,len=Math.hypot(dx,dy),move=dt*.80;
  if(len<=move){w.x=target.x;w.y=target.y;w.waypoints.shift();if(!w.waypoints.length)w.nextAt=now+1000+Math.random()*1700}
  else {w.x+=dx*move/len;w.y+=dy*move/len}
  w.walking=true;w.step+=dt*8.8;w.flip=dx-dy<0;
 }
 return w;
}
// Ground contact normally determines depth, but an expanded habitat's far
// corner alone cannot decide which side of the fence a walker is on.
// Compare the actual rotated footprint and projected overlap first, keeping
// front-side walkers above the artwork without pulling rear walkers forward.
function objectDepth(o){const [fw,fh]=footprint(o);return o.x+o.y+fw+fh-2}
function characterDepth(w,objects=[],groundOffset=2){
 const ground=w.x+w.y+groundOffset/(TH/2),p=iso(w.x,w.y);
 const spriteBounds={l:p.x-42,r:p.x+42,t:p.y-115,b:p.y+groundOffset+12};
 let front=ground,behind=Infinity;
 for(const o of objects){
  if(!solidBuilding(o)||!boundsTouch(spriteBounds,buildingBounds(o),0))continue;
  const [fw,fh]=footprint(o),left=o.x-.5,right=o.x+fw-.5,back=o.y-.5,near=o.y+fh-.5;
  const depth=objectDepth(o),margin=.015;
  const inFront=(w.x>=right&&w.y>=back)||(w.y>=near&&w.x>=left);
  const atBack=(w.x<left&&w.y<near)||(w.y<back&&w.x<right);
  if(inFront)front=Math.max(front,depth+margin);
  else if(atBack)behind=Math.min(behind,depth-margin);
 }
 // If narrow adjacent buildings impose conflicting orders, retain foreground
 // visibility rather than making a walker disappear under a front fence.
 return front>ground?front:Math.min(ground,behind);
}
function kannaPosition(now,objects,n,magic=isMagic()){
 const x=magic?4.1:2.35,y=magic?2.2:2.75,grid=ownerWalk.grid;
 let anchor={x,y};
 if(grid&&grid.n===n&&!ownerPassable(grid,Math.round(x),Math.round(y)))anchor=ownerNearest(grid,x,y);
 if(!anchor)return null;
 return {x:anchor.x+Math.sin(now/3900)*.1,y:anchor.y+Math.sin(now/5700)*.12,flip:Math.sin(now/3900)<0};
}
function drawKanna(w){
 const p=iso(w.x,w.y);shade(p.x,p.y+9,16,6);animalArt(ctx,0,p.x,p.y+13,56,56,w.flip);
 label('Kanna',p.x,p.y-32,'pink');hit.push({kind:'kanna',x:p.x-30,y:p.y-45,w:60,h:65});
}
function topCharacterHit(hits,x,y){
 for(let i=hits.length-1;i>=0;i--){const h=hits[i];if(['kanna','worker','vet','owner'].includes(h.kind)&&x>=h.x&&x<=h.x+h.w&&y>=h.y&&y<=h.y+h.h)return h}
 return null;
}
function drawOwner(w,now){
 if(!w?.visible)return;const p=iso(w.x,w.y),h=91;
 shade(p.x,p.y+2,16,5.7,.24);
 OwnerAvatar.draw(ctx,ownerLook(),p.x,p.y+4,h,w.step,w.walking,w.flip);
 label((state.owner||'Lily').slice(0,24),p.x,p.y-h-4,'cream');hit.push({kind:'owner',x:p.x-32,y:p.y-h-24,w:64,h:h+28});
}
function drawWorker(staff,w){
 if(!w?.visible)return;const p=iso(w.x,w.y),h=85;
 shade(p.x,p.y+2,15,5.5,.24);OwnerAvatar.draw(ctx,staff.look,p.x,p.y+4,h,w.step,w.walking,w.flip);
 label(staff.name,p.x,p.y-h-4,'cream');hit.push({kind:'worker',id:staff.id,x:p.x-30,y:p.y-h-24,w:60,h:h+28});
}
function drawVet(w){
 if(!w?.visible)return;const p=iso(w.x,w.y),h=86,bob=w.walking?Math.sin(w.step)*1.8:0;
 shade(p.x,p.y+2,15,5.5,.24);art('clover',0,p.x,p.y+4-bob,100,h,w.flip);
 label('Dr. Clover',p.x,p.y-h-4,'cream');hit.push({kind:'vet',x:p.x-30,y:p.y-h-24,w:60,h:h+28});
}
function findOwner(){
 const w=updateOwnerWalk(performance.now(),zoneObjects(),zoneSize());if(!w){notify('Your owner is waiting for a free path.');return}
 closePanel();const p=iso(w.x,w.y);cam.z=Math.max(cam.z,1.10);cam.x=W*.5-p.x*cam.z;cam.y=H*.56-p.y*cam.z;notify('Here’s '+(state.owner||'your owner')+'!');
}

const inverse=(px,py)=>{let x=(px-cam.x)/cam.z,y=(py-cam.y)/cam.z;return {x:(x/TW+y/TH),y:(y/TH-x/TW)}};
const screen=(x,y)=>{let p=iso(x,y);return {x:p.x*cam.z+cam.x,y:p.y*cam.z+cam.y}};
function focusPlot(x,y,o={}){const [w,h]=footprint(o),p=iso(x+(w-1)/2,y+(h-1)/2);
 if(o.kind==='habitat'){const scale=(w+h)/4,aw=o.compact?139:225*scale,ah=o.compact?110:172*scale;cam.z=Math.max(.20,Math.min(1.1,(W-54)/aw,(H-116)/ah));cam.x=W/2-p.x*cam.z;cam.y=H*.5-(p.y+(o.compact?TH*.37:TH*.86*scale)-ah*.5)*cam.z;return}
 cam.z=Math.max(.7,Math.min(1.1,cam.z));cam.x=W/2-p.x*cam.z;cam.y=H*.58-p.y*cam.z}
function centerCamera(){let n=zoneSize();if(n>35){const home=zoneObjects().find(o=>o.type===(isMagic()?'portal':'cottage'));if(home){focusPlot(home.x,home.y,home);return}}let p=iso((n-1)/2,(n-1)/2);cam.z=W<650?Math.max(.62,Math.min(.85,W/600)):Math.min(1.12,Math.max(.38,(W-120)/(n*TW)));cam.x=W/2-p.x*cam.z;cam.y=H*.52-p.y*cam.z}
function resize(){let r=canvas.getBoundingClientRect();let oldW=W,oldH=H;W=r.width;H=r.height;dpr=Math.min(2,window.devicePixelRatio||1);canvas.width=Math.round(W*dpr);canvas.height=Math.round(H*dpr);if(!oldW)centerCamera();else{cam.x+=(W-oldW)/2;cam.y+=(H-oldH)/2}}window.addEventListener('resize',resize);resize();
function loadAtlas(key,src,cols=4,rows=3){let img=new Image();images[key]=img;atlasSize[key]={cols,rows};img.onload=()=>{if(NEW_ATLASES[key]){atlasBounds[key]=NEW_ATLASES[key].rects;
 if(['rhinoHab','koalaHab','elephantHab','zebraHab','giraffeHab','elephantFamily','tigerFamily','zebraFamily','leopardFamily','horseFamily','horseBreedsA','horseBreedsB','horseBreedsC','dogsA','dogsB','dogsC','dogsD','dogsE','dogsF','dogsG','dogsH','dogsI','dogsJ','dogsK','reptilesL','reptilesM','reptilesN','reptilesO','reptileDesert','reptileTropical','crocWetland','wildlifeA','wildlifeB','desertBurrows','seaTurtleReef','faunaA','faunaB','faunaC','faunaD','penguinIce','penguinCoast','flamingoLagoon','moggyA','moggyB','moggyC','housecatGarden','pedigreeA','pedigreeB','pedigreeC','pedigreeD','giraffeRedo','bengalRedo','maineRedo','cockatooRedo','cockatielRedo','rhinoRedo','deerRedo','foxRedo','ragdollRedo','lionheadRedo','dwarfRedo','chimpRedo','hippoRedo','sealRedo'].includes(key)){try{const c=document.createElement('canvas');c.width=img.naturalWidth;c.height=img.naturalHeight;const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(img,0,0);const frame=g.getImageData(0,0,c.width,c.height),d=frame.data;const low=key==="rhinoRedo"?205:key==="deerRedo"?205:key==="foxRedo"?48:key==="ragdollRedo"?48:key==="lionheadRedo"?48:key==="dwarfRedo"?48:key==="chimpRedo"?12:key==="hippoRedo"?48:key==="sealRedo"?12:key==="giraffeRedo"?48:key==="bengalRedo"?205:key==="maineRedo"?12:key==="cockatooRedo"?48:key==="cockatielRedo"?12:key==="pedigreeA"?12:key==="pedigreeB"?64:key==="pedigreeC"?48:key==="pedigreeD"?12:key==="moggyA"?150:key==="moggyB"?12:key==="moggyC"?12:key==="housecatGarden"?12:key==="faunaA"?12:key==="faunaB"?12:key==="faunaC"?12:key==="faunaD"?12:key==="penguinIce"?12:key==="penguinCoast"?12:key==="flamingoLagoon"?12:key==="wildlifeA"?12:key==="wildlifeB"?12:key==="desertBurrows"?12:key==="seaTurtleReef"?12:key==="reptilesL"?205:key==="reptilesM"?12:key==="reptilesN"?240:key==="reptilesO"?12:key==="reptileDesert"?12:key==="reptileTropical"?12:key==="crocWetland"?12:key==="dogsI"?12:key==="dogsJ"?12:key==="dogsK"?12:key==='dogsG'?12:key==='dogsH'?12:key==='dogsF'?190:key==='zebraHab'||key.startsWith('horse')?24:12,high=245;for(let j=3;j<d.length;j+=4)d[j]=Math.max(0,Math.min(255,Math.round((d[j]-low)*255/(high-low))));g.putImageData(frame,0,0);c.complete=true;c.naturalWidth=c.width;c.naturalHeight=c.height;images[key]=c;document.documentElement.style.setProperty('--sprite-'+key,'url("'+c.toDataURL('image/png')+'")')}catch(e){}return;}

 if(key==='biomeFences'||key==='biomeProps'){try{const c=document.createElement('canvas');c.width=img.naturalWidth;c.height=img.naturalHeight;const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(img,0,0);const frame=g.getImageData(0,0,c.width,c.height),d=frame.data;const low=key==='biomeFences'?224:12,high=key==='biomeFences'?248:250;for(let j=3;j<d.length;j+=4)d[j]=Math.max(0,Math.min(255,Math.round((d[j]-low)*255/(high-low))));g.putImageData(frame,0,0);c.complete=true;c.naturalWidth=c.width;c.naturalHeight=c.height;images[key]=c;document.documentElement.style.setProperty('--sprite-'+key,'url(\"'+c.toDataURL('image/png')+'\")')}catch(e){}return;}
 if(['polarPanda','chinchillaHab','woodlandDecor','araucanaBantam','fawngiAnimals'].includes(key)){try{const c=document.createElement('canvas');c.width=img.naturalWidth;c.height=img.naturalHeight;const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(img,0,0);const frame=g.getImageData(0,0,c.width,c.height),d=frame.data;for(let j=3;j<d.length;j+=4)d[j]=Math.max(0,Math.min(255,Math.round((d[j]-(key==='fawngiAnimals'?115:key==='araucanaBantam'?190:key==='woodlandDecor'?48:key==='chinchillaHab'?230:170))*255/(key==='fawngiAnimals'?130:key==='araucanaBantam'?55:key==='woodlandDecor'?202:key==='chinchillaHab'?18:80))));g.putImageData(frame,0,0);c.complete=true;c.naturalWidth=c.width;c.naturalHeight=c.height;images[key]=c;document.documentElement.style.setProperty('--sprite-'+key,'url("'+c.toDataURL('image/png')+'")')}catch(e){}}
 return}try{let c=document.createElement('canvas');c.width=img.naturalWidth;c.height=img.naturalHeight;let g=c.getContext('2d',{willReadFrequently:true});g.drawImage(img,0,0);let frame=g.getImageData(0,0,c.width,c.height),d=frame.data,cw=c.width/cols,ch=c.height/rows;
 // Treat the connected pale matte as transparent during marine sprite rendering.
 if(key==='sealHab'){
  const w=c.width,h=c.height,seen=new Uint8Array(w*h),queue=new Int32Array(w*h);let head=0,tail=0;
  const visit=i=>{if(i<0||i>=w*h||seen[i])return;seen[i]=1;let j=i*4,m=Math.min(d[j],d[j+1],d[j+2]),mx=Math.max(d[j],d[j+1],d[j+2]);if(m>216&&mx-m<27){d[j+3]=0;queue[tail++]=i}};
  for(let x=0;x<w;x++){visit(x);visit((h-1)*w+x)}for(let y=0;y<h;y++){visit(y*w);visit(y*w+w-1)}
  while(head<tail){let i=queue[head++];if(i%w)visit(i-1);if(i%w<w-1)visit(i+1);visit(i-w);visit(i+w)}
  for(let j=3;j<d.length;j+=4)if(d[j])d[j]=Math.min(255,Math.round(d[j]*1.18));
  g.putImageData(frame,0,0);c.complete=true;c.naturalWidth=w;c.naturalHeight=h;images[key]=c;
  const marineStyles=document.createElement('style');marineStyles.textContent='.sealHab{background-image:url("'+c.toDataURL('image/png')+'")}';document.head.append(marineStyles);
 }atlasBounds[key]=Array.from({length:cols*rows},(_,i)=>{let x0=Math.floor(i%cols*cw),y0=Math.floor(Math.floor(i/cols)*ch),x1=Math.floor((i%cols+1)*cw),y1=Math.floor((Math.floor(i/cols)+1)*ch),l=x1,r=x0,t=y1,b=y0;for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++){if(d[(y*c.width+x)*4+3]>40){l=Math.min(l,x);r=Math.max(r,x);t=Math.min(t,y);b=Math.max(b,y)}}return r>l&&b>t?[Math.max(x0,l-3),Math.max(y0,t-3),Math.min(x1,r+4)-Math.max(x0,l-3),Math.min(y1,b+4)-Math.max(y0,t-3)]:[x0,y0,x1-x0,y1-y0]})}catch(e){}};img.src=src}
loadAtlas("dogsA",'assets/dog-breeds-a.webp',4,2);loadAtlas("dogsB",'assets/dog-breeds-b.webp',4,2);loadAtlas("dogsC",'assets/dog-breeds-c.webp',3,2);loadAtlas("dogsD",'assets/dog-breeds-d.webp',3,2);loadAtlas("dogsE",'assets/dog-breeds-e.webp',4,2);loadAtlas("dogsF",'assets/dog-breeds-f.webp',4,2);loadAtlas("dogsG",'assets/dog-breeds-g.webp',3,2);loadAtlas("dogsH",'assets/dog-breeds-h.webp',2,2);loadAtlas("dogsI",'assets/dog-breeds-i.webp',4,2);loadAtlas("dogsJ",'assets/dog-breeds-j.webp',4,2);loadAtlas("dogsK",'assets/dog-breeds-k.webp',4,2);loadAtlas("reptilesL",'assets/reptile-sprites-l.webp',4,2);loadAtlas("reptilesM",'assets/reptile-sprites-m.webp',4,2);loadAtlas("reptilesN",'assets/reptile-sprites-n.webp',4,2);loadAtlas("reptilesO",'assets/reptile-sprites-o.webp',4,2);loadAtlas("reptileDesert",'assets/desert-vivariums.webp',3,2);loadAtlas("reptileTropical",'assets/tropical-vivariums.webp',3,2);loadAtlas("crocWetland",'assets/crocodile-wetlands.webp',3,2);loadAtlas("wildlifeA",'assets/wildlife-sprites-a.webp',3,2);loadAtlas("wildlifeB",'assets/wildlife-sprites-b.webp',3,2);loadAtlas("desertBurrows",'assets/desert-burrow-habitats.webp',3,2);loadAtlas("seaTurtleReef",'assets/sea-turtle-reefs.webp',3,2);loadAtlas("faunaA",'assets/fauna-sprites-a.webp',4,2);loadAtlas("faunaB",'assets/fauna-sprites-b.webp',4,2);loadAtlas("faunaC",'assets/fauna-sprites-c.webp',4,2);loadAtlas("faunaD",'assets/fauna-sprites-d.webp',3,2);loadAtlas("penguinIce",'assets/penguin-ice-coasts.webp',3,2);loadAtlas("penguinCoast",'assets/penguin-temperate-coasts.webp',3,2);loadAtlas("flamingoLagoon",'assets/flamingo-wetlands.webp',3,2);loadAtlas("moggyA",'assets/moggy-sprites-a.webp',4,2);loadAtlas("moggyB",'assets/moggy-sprites-b.webp',4,2);loadAtlas("moggyC",'assets/moggy-sprites-c.webp',4,2);loadAtlas("housecatGarden",'assets/housecat-cottage-gardens.webp',3,2);loadAtlas("pedigreeA",'assets/pedigree-cats-a.webp',4,2);loadAtlas("pedigreeB",'assets/pedigree-cats-b.webp',4,2);loadAtlas("pedigreeC",'assets/pedigree-cats-c.webp',4,2);loadAtlas("pedigreeD",'assets/pedigree-cats-d.webp',4,2);loadAtlas("giraffeRedo",'assets/giraffeRedo-family.webp',2,2);loadAtlas("bengalRedo",'assets/bengalRedo-family.webp',4,2);loadAtlas("maineRedo",'assets/maineRedo-family.webp',2,2);loadAtlas("cockatooRedo",'assets/cockatooRedo-family.webp',2,2);loadAtlas("cockatielRedo",'assets/cockatielRedo-family.webp',3,2);loadAtlas("rhinoRedo",'assets/rhinoRedo-family.webp',2,2);loadAtlas("deerRedo",'assets/deerRedo-family.webp',3,3);loadAtlas("foxRedo",'assets/foxRedo-family.webp',2,2);loadAtlas("ragdollRedo",'assets/ragdollRedo-family.webp',2,2);loadAtlas("lionheadRedo",'assets/lionheadRedo-family.webp',3,2);loadAtlas("dwarfRedo",'assets/dwarfRedo-family.webp',3,2);loadAtlas("chimpRedo",'assets/chimpRedo-family.webp',2,2);loadAtlas("hippoRedo",'assets/hippoRedo-family.webp',2,2);loadAtlas("sealRedo",'assets/sealRedo-family.webp',2,2);loadAtlas('elephantFamily','assets/elephant-family-hd.webp',3,2);loadAtlas('tigerFamily','assets/tiger-family-hd.webp',3,2);loadAtlas('zebraFamily','assets/zebra-family-hd.webp',3,2);loadAtlas('leopardFamily','assets/leopard-family-hd.webp',3,2);loadAtlas('horseFamily','assets/horse-family.webp',3,2);loadAtlas('horseBreedsA','assets/horse-breeds-a.webp',4,2);loadAtlas('horseBreedsB','assets/horse-breeds-b.webp',4,2);loadAtlas('horseBreedsC','assets/horse-breeds-c.webp',3,2);loadAtlas('unicorns','assets/unicorns.webp',4,2);loadAtlas('pomacorns','assets/pomacorns.webp',4,2);loadAtlas('unicornHab','assets/pearlblossom-meadows.webp',3,2);loadAtlas('pomacornHab','assets/petalhorn-gardens.webp',3,2);loadAtlas('dachSmooth','assets/dachshund-smooth.webp',4,3);loadAtlas('dachLong','assets/dachshund-longhair.webp',4,3);loadAtlas('eagles','assets/eagles.webp',3,4);loadAtlas('narwhals','assets/narwhals.webp',3,3);loadAtlas('dachHab','assets/dachshund-cottage-gardens.webp',3,2);loadAtlas('eagleHab','assets/mountain-eagle-aviaries.webp',3,2);loadAtlas('narwhalHab','assets/arctic-narwhal-lagoons.webp',3,2);loadAtlas('gemButterflies','assets/gemstone-butterflies.png',3,4);loadAtlas('gemButterflyHab','assets/moonpetal-butterfly-gardens.png',3,2);loadAtlas('gemWolves','assets/gemstone-wolves.png',3,4);loadAtlas('gemWolfHab','assets/moonshadow-wolf-groves.png',3,2);loadAtlas('gemAxolotls','assets/gemstone-axolotls.png',3,4);loadAtlas('gemAxolotlHab','assets/moonlit-crystal-aquariums.png',3,2);loadAtlas('lionFamily','assets/lion-family-hd.png',3,2);loadAtlas('rabbitMeadowA','assets/rabbit-meadow-hd-a.png',3,1);loadAtlas('rabbitMeadowB','assets/rabbit-meadow-hd-b.png',2,1);loadAtlas('gemFoxes','assets/gemstone-foxes.png',3,4);loadAtlas('gemFoxHab','assets/starlit-fox-glades.png',3,2);loadAtlas('pomGarden','assets/pom-gardens-open-lawn.png',3,2);loadAtlas('pigeonsA','assets/pigeons-blue-to-silver.png',3,4);loadAtlas('hedgehogHab','assets/new-resident-habitats.webp',2,2);loadAtlas('squidHab','assets/new-resident-habitats.webp',2,2);loadAtlas('chickenHab','assets/new-resident-habitats.webp',2,2);loadAtlas('pigeonHab','assets/new-resident-habitats.webp',2,2);loadAtlas('pigeonsB','assets/pigeons-cream-to-tpattern.png',3,4);loadAtlas('newResidents','assets/hedgehogs-squid-bantams.png',4,4);loadAtlas('araucanaBantam','assets/bantam-araucana-colours.png',4,2);loadAtlas('farmBantam','assets/bantam-farm-colours.png',4,2);loadAtlas('orpingtonBantam','assets/bantam-orpington-colours.png',4,2);loadAtlas('silkieBantam','assets/bantam-silkie-colours.png',4,2);loadAtlas('woodlandDecor','assets/woodland-decorations.png',4,2);loadAtlas('biomeFences','assets/biome-fences.png',3,2);loadAtlas('biomeProps','assets/biome-props.png',3,4);loadAtlas('petalveilDecor','assets/petalveil-decorations.png',4,2);loadAtlas('gemRabbitHab','assets/gemstone-rabbit-habitats.png',3,2);loadAtlas('coveArt','assets/moonpearl-cove.png',2,1);loadAtlas('nerielle','assets/nerielle-chibi.png',1,1);loadAtlas('lionheads','assets/lionhead-rabbits.png',3,2);loadAtlas('gemIcons','assets/moonpearl-gems.png',3,2);loadAtlas('gemRabbits','assets/gemstone-lops.png',3,4);loadAtlas('lampArt','assets/lamp-posts.png',2,2);loadAtlas('mouseRat','assets/small-mouserat.webp',3,4);loadAtlas('gerbilChinchilla','assets/small-gerbilchinchilla.webp',3,4);loadAtlas('gliderHamster','assets/small-gliderhamster.webp',3,4);loadAtlas('peruvian','assets/small-peruvian.webp',4,2);loadAtlas('teddy','assets/small-teddy.webp',4,2);loadAtlas('shortcoat','assets/small-shortcoat.webp',4,2);loadAtlas('chinchillaHab','assets/small-chinchillahab.webp',3,2);loadAtlas('ratHab','assets/small-rathab.webp',3,2);loadAtlas('guineaHab','assets/small-guineahab.webp',3,2);loadAtlas('mouseHab','assets/small-mousehab.webp',3,2);loadAtlas('gerbilHab','assets/small-gerbilhab.webp',3,2);loadAtlas('gliderHab','assets/small-gliderhab.webp',3,2);loadAtlas('hamsterHab','assets/small-hamsterhab.webp',3,2);loadAtlas('polarPanda','assets/polar-pandas.png',4,2);loadAtlas('huskies','assets/huskies.png',5,3);loadAtlas('forestKoala','assets/forest-bears-koalas.png',5,2);loadAtlas('polarHab','assets/polar-lagoons.png',3,2);loadAtlas('pandaHab','assets/panda-bamboo-groves.webp',3,2);loadAtlas('forestHab','assets/forest-bear-woodlands.webp',3,2);loadAtlas('huskyHab','assets/husky-alpine-gardens.png',3,2);loadAtlas('koalaHab','assets/koala-eucalyptus-groves-clean.webp',3,2);loadAtlas('safariAnimals','assets/safari-animals.png',4,2);loadAtlas('hippoChimp','assets/hippos-and-chimps.png',4,2);loadAtlas('elephantHab','assets/elephant-savannah-dry.webp',3,2);loadAtlas('zebraHab','assets/zebra-savannah-dry.webp',3,2);loadAtlas('giraffeHab','assets/giraffe-savannah-dry.webp',3,2);loadAtlas('rhinoHab','assets/rhino-grasslands-clean.webp',3,2);loadAtlas('hippoHab','assets/hippo-rivers.png',3,2);loadAtlas('chimpHab','assets/chimp-rainforests.webp',3,2);loadAtlas('tortoises','assets/tortoises.png',3,4);loadAtlas('ladybugs','assets/ladybugs.png',4,2);loadAtlas('wolves','assets/wolves.png',4,3);loadAtlas('tortoiseHab','assets/tortoise-gardens.png',3,2);loadAtlas('ladybugHab','assets/ladybug-gardens.png',3,2);loadAtlas('wolfHab','assets/wolf-woodlands.png',3,2);loadAtlas('deerAnimals','assets/deer.png',3,3);loadAtlas('fawngiAnimals','assets/fawngis.png',3,3);loadAtlas('deerHab','assets/deer-meadows.webp',3,2);loadAtlas('fawngiHab','assets/fawngi-groves.png',3,2);loadAtlas('animals','assets/animals.png');loadAtlas('buildings','assets/buildings.png');loadAtlas('upgrades','assets/habitat-upgrades.webp',4,4);loadAtlas('whitepom','assets/white-pom.png',1,1);loadAtlas('axmorph1','assets/axolotl-morphs-1.png',4,3);loadAtlas('axmorph2','assets/axolotl-morphs-2.png',4,3);loadAtlas('goldax','assets/gold-axolotl.png',1,1);loadAtlas('axobun','assets/axobun-strawberry.png',1,1);loadAtlas('axobunvariants','assets/axobun-variants.png',2,1);loadAtlas('magicbuild','assets/petalveil-buildings.png',3,2);loadAtlas('ui','assets/game-icons.png',5,4);loadAtlas('wildlife','assets/wildlife.png',4,2);loadAtlas('lions','assets/lions.png',2,2);loadAtlas('wildhabA','assets/wild-habitats-a.png',5,2);loadAtlas('wildhabB','assets/wild-habitats-b.png',5,2);loadAtlas('babyPets','assets/babies-pets.png',3,2);loadAtlas('babyAxolotl','assets/babies-axolotl.png',3,2);loadAtlas('babyBirdAxobun','assets/babies-birds-axobun.png',3,2);loadAtlas('babyWild','assets/babies-wildlife.png',4,2);loadAtlas('spongles','assets/spongleboops.png',3,1);loadAtlas('sponglehab','assets/spongleboop-groves.png',3,2);loadAtlas('meadowAnimals','assets/meadow-animals.png',4,2);loadAtlas('babyMeadow','assets/meadow-babies.png',4,2);loadAtlas('meadowHabA','assets/meadow-habitats-a.webp',5,2);loadAtlas('meadowHabB','assets/meadow-habitats-b.png',5,2);loadAtlas('coastAnimals','assets/coast-animals.png',4,3);loadAtlas('babyCoast','assets/coast-babies.png',4,3);loadAtlas('catHabA','assets/cat-habitats-a.webp',5,2);loadAtlas('catHabB','assets/cat-habitats-b.png',5,2);loadAtlas('sealHab','assets/seal-coves.png',3,2);loadAtlas('care','assets/sanctuary-care.png',2,2);loadAtlas('clover','assets/dr-clover-chibi.png',1,1);loadAtlas('uprightRabbits','assets/upright-rabbits.png',3,4);loadAtlas('uprightHab','assets/clover-hollow.png',3,2);loadAtlas('bunseals','assets/bunseals.png',3,2);loadAtlas('pearlHab','assets/pearl-lagoon.png',3,2);loadAtlas('butterflies','assets/butterflies-clean.png',3,4);loadAtlas('butterflyHab','assets/butterfly-gardens.webp',3,2);loadAtlas('flutterRed','assets/flutterfox-red.png',3,4);loadAtlas('flutterSnow','assets/flutterfox-snow.png',3,4);loadAtlas('flutterHab','assets/flutterfox-glades.png',3,2);loadAtlas('cockatielHab','assets/cockatiel-aviaries.png',3,2);loadAtlas('budgieHab','assets/budgie-aviaries.png',3,2);loadAtlas('cockatooHab','assets/cockatoo-aviaries.png',3,2);
// Clip only the few new horse atlas rectangles whose bounding boxes overlap.
// Paths use the same percent coordinates in canvas and menu CSS. No per-frame
// pixel reads, atlas repacking, or changes to the original artwork.
const atlasClipCache=new Map();
function drawAtlasCutout(g,key,n,img,rect,dw,dh){
 const points=NEW_ATLASES[key]?.clips?.[n];
 if(!points){g.drawImage(img,...rect,-dw/2,-dh,dw,dh);return}
 g.save();g.translate(-dw/2,-dh);g.scale(dw,dh);
 const cacheKey=key+':'+n;let path=atlasClipCache.get(cacheKey);
 if(!path){path=new Path2D();points.forEach(([x,y],i)=>i?path.lineTo(x/100,y/100):path.moveTo(x/100,y/100));path.closePath();atlasClipCache.set(cacheKey,path)}
 g.clip(path);g.drawImage(img,...rect,0,0,1,1);g.restore();
}
function art(key,n,x,y,w,h,flip=false,alpha=1){if(key==='animals'){[key,n]=animalRef(n)}let img=images[key];if(!img?.complete||!img.naturalWidth){return false}let {cols,rows}=atlasSize[key];let rect=(key==='sponglehab'?SPONGLE_HAB_RECTS[n]:atlasBounds[key]?.[n])||[n%cols*img.naturalWidth/cols,Math.floor(n/cols)*img.naturalHeight/rows,img.naturalWidth/cols,img.naturalHeight/rows];let ratio=Math.min(w/rect[2],h/rect[3]),dw=rect[2]*ratio,dh=rect[3]*ratio;ctx.save();ctx.globalAlpha=alpha;if(Object.values(AVIARY_ART).includes(key)){ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high'}ctx.translate(x,y);if(flip)ctx.scale(-1,1);drawAtlasCutout(ctx,key,n,img,rect,dw,dh);ctx.restore();return true}
// Draw the original sprite without any deformation, including during gentle idle movement.
function atlasRect(key,n){let img=images[key];if(!img?.complete||!img.naturalWidth)return null;let {cols,rows}=atlasSize[key];return (key==='spongles'?SPONGLE_RECTS[n]:atlasBounds[key]?.[n])||[n%cols*img.naturalWidth/cols,Math.floor(n/cols)*img.naturalHeight/rows,img.naturalWidth/cols,img.naturalHeight/rows]}
function animalArt(g,n,x,y,w,h,flip=false){
 const [key,index]=animalRef(n),rect=atlasRect(key,index);if(!rect)return false;
 let ratio=Math.min(w/rect[2],h/rect[3]),dw=rect[2]*ratio,dh=rect[3]*ratio;
 g.save();g.translate(x,y);if(flip)g.scale(-1,1);drawAtlasCutout(g,key,index,images[key],rect,dw,dh);g.restore();return true;
}
let heroNode=null,heroCanvas=null,heroContext=null,heroDrawn=false;
function animateHero(){
 const el=document.querySelector('.hero-pet .sprite[data-sprite-id]');if(!el){heroNode=null;heroCanvas=null;heroDrawn=false;return}
 if(el!==heroNode){heroNode=el;heroDrawn=false;heroCanvas=document.createElement('canvas');heroCanvas.width=220;heroCanvas.height=220;heroCanvas.className='hero-animal-canvas';heroCanvas.setAttribute('aria-hidden','true');heroContext=heroCanvas.getContext('2d');el.append(heroCanvas)}
 if(heroDrawn)return;
 const n=Number(el.dataset.spriteId),[key]=animalRef(n);
 if(!atlasBounds[key])return;
 heroContext.clearRect(0,0,220,220);
 const rect=atlasRect(key,animalRef(n)[1]),bottom=(babyAtlas(n)||WILDLIFE_BABY_IDS.has(n)||REPTILE_BABY_IDS.has(n)||DOG_BABY_IDS.has(n)||HORSE_BABY_IDS.has(n)||LEOPARD_BABY_IDS.has(n)||ZEBRA_BABY_IDS.has(n)||TIGER_BABY_IDS.has(n)||ELEPHANT_BABY_IDS.has(n)||n===81||(n>=128&&n<=133)||(n>=146&&n<=151))&&rect?110+Math.min(205/rect[2],202/rect[3])*rect[3]/2:208;
 if(animalArt(heroContext,n,110,bottom,205,202)){el.style.backgroundImage='none';const cutout=el.querySelector('.atlas-cutout');if(cutout)cutout.hidden=true;heroDrawn=true}
}
function poly(points,fill,stroke,line=1){ctx.beginPath();points.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(...p));ctx.closePath();if(fill){ctx.fillStyle=fill;ctx.fill()}if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=line;ctx.stroke()}}
function diamond(x,y,fill,stroke){let p=iso(x,y);poly([[p.x,p.y-TH/2],[p.x+TW/2,p.y],[p.x,p.y+TH/2],[p.x-TW/2,p.y]],fill,stroke)}
function shade(x,y,w,h,a=.17){ctx.fillStyle='rgba(44,67,33,'+a+')';ctx.beginPath();ctx.ellipse(x,y,w,h,0,0,Math.PI*2);ctx.fill()}
function tile(x,y,inner){let p=iso(x,y),v=rand(x,y);let colors=isMagic()?(inner?['#a5be9f','#a8c2a5','#acc4a8','#b1c7ab','#afc3a5']:['#918fa7','#9c9bb0','#9599ad','#9295aa','#9698ad']):(inner?['#99b963','#9aba64','#99ba65','#98b962','#9bbb65']:['#7da052','#7fa253','#7ea154','#7da151','#80a254']);diamond(x,y,colors[Math.floor(v*5)]);for(let i=0;i<9;i++){let a=(rand(x,y,i+4)-.5)*.8,b=(rand(x,y,i+19)-.5)*.8,px=p.x+(a-b)*TW/2,py=p.y+(a+b)*TH/2;ctx.fillStyle=i%3===0?'#dde5a72d':'#426e3924';ctx.beginPath();ctx.ellipse(px,py,3+rand(x,y,i+42)*5,1.2+rand(x,y,i+28)*2,0,0,7);ctx.fill();if(i%3===0){ctx.strokeStyle='#527e3d77';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(px,py);ctx.lineTo(px-2,py-5);ctx.moveTo(px,py);ctx.lineTo(px+2,py-6);ctx.stroke()}}}
function flower(x,y,k=0){ctx.strokeStyle='#537f42';ctx.lineWidth=1.3;ctx.beginPath();ctx.moveTo(x,y+3);ctx.lineTo(x,y-3);ctx.stroke();ctx.fillStyle=k%3===0?'#f6c0cf':k%3===1?'#fff6d3':'#f1de8e';for(let i=0;i<5;i++){let a=i*Math.PI*2/5;ctx.beginPath();ctx.arc(x+Math.cos(a)*2.3,y-4+Math.sin(a)*2.3,2.1,0,7);ctx.fill()}ctx.fillStyle='#d3a54e';ctx.beginPath();ctx.arc(x,y-4,1.2,0,7);ctx.fill()}
function pathTile(o,ghost=false){const p=iso(o.x,o.y),texture=SanctuaryPaths.texture(o.type,SanctuaryPaths.variant(o.x,o.y));ctx.save();if(ghost)ctx.globalAlpha=.8;ctx.drawImage(texture,p.x-TW/2,p.y-TH/2,TW,TH);ctx.restore()}
function river(x,y){let p=iso(x,y);diamond(x,y,'#69a9b5','#8ac9c1');ctx.strokeStyle='#b1ede0a0';ctx.lineWidth=2;for(let j=0;j<3;j++){let a=(rand(x,y,j+7)-.5)*.7,b=(rand(x,y,j+92)-.5)*.7;let px=p.x+(a-b)*TW/2,py=p.y+(a+b)*TH/2;ctx.beginPath();ctx.moveTo(px-8,py);ctx.quadraticCurveTo(px,py-3,px+10,py);ctx.stroke()}}
function drawRiver(n,bounds){
 if(bounds.minX>0||bounds.maxX< -5)return;const pts=[];for(let i=3*Math.max(-4,bounds.minY-3);i<=3*Math.min(n+12,bounds.maxY+3);i++){let y=i/3;let x=-2.55+Math.sin(y*.67)*.42+Math.sin(y*1.45)*.15;pts.push(iso(x,y))}
 ctx.lineCap='round';ctx.lineJoin='round';
 function riverLine(color,width,dx=0,dy=0){ctx.beginPath();pts.forEach((p,i)=>i?ctx.lineTo(p.x+dx,p.y+dy):ctx.moveTo(p.x+dx,p.y+dy));ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke()}
 riverLine(isMagic()?'#8c88a9':'#6d9054',108);riverLine(isMagic()?'#c1a5c4':'#a6a77a',88);riverLine('#75b3b0',78);riverLine('#62a6b7',64);riverLine('#7dbec9',36);
 for(let i=2;i<pts.length-2;i+=2){let p=pts[i],v=rand(i,4),ox=(v-.5)*47;ctx.strokeStyle='#d0f0d99c';ctx.lineWidth=1.7;ctx.beginPath();ctx.moveTo(p.x+ox-7,p.y-3);ctx.quadraticCurveTo(p.x+ox,p.y-5,p.x+ox+8,p.y-1);ctx.stroke();if(i%6===0){ctx.fillStyle='#80907b';ctx.beginPath();ctx.ellipse(p.x+42,p.y+9,7,5,-.35,0,7);ctx.fill();ctx.fillStyle='#a6b19a';ctx.beginPath();ctx.ellipse(p.x+41,p.y+7,5,3,-.35,0,7);ctx.fill()}}
 ctx.lineCap='butt';ctx.lineJoin='miter';
}
function label(text,x,y,t='cream'){ctx.font='700 12px Trebuchet MS, sans-serif';let w=ctx.measureText(text).width+16;ctx.fillStyle=t==='pink'?'#f9d7e5':'#fff3d9';ctx.strokeStyle='#b78867';ctx.lineWidth=1.2;ctx.beginPath();ctx.roundRect(x-w/2,y-20,w,19,8);ctx.fill();ctx.stroke();ctx.fillStyle='#70483d';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(text,x,y-10);ctx.textBaseline='alphabetic'}
function fallback(o,p){
 const n=o.kind==='habitat'?({rabbit:7,dog:7,axolotl:18,bird:14,axobun:18}[o.type]??10):o.kind==='decor'?({tree:5,sakura:9,fountain:18,bridge:19,path:19}[o.type]??5):({cottage:7,adoption:10,nursery:11,portal:6,crossnursery:11}[o.type]??7);
 if(!art('ui',n,p.x,p.y+13,52,52)){ctx.fillStyle='#d8c3a6';ctx.beginPath();ctx.ellipse(p.x,p.y,17,8,0,0,Math.PI*2);ctx.fill()}
}
function paintWorldPortal(o,p,y,sizes,now,foreground){
 if(!portalPulse||portalPulse.id!==o.id||portalPulse.zone!==state.zone)return;
 const t=(now-portalPulse.start)/SanctuaryPortalFX.DURATION;if(t<=0||t>=1)return;
 const rect=atlasRect('buildings',3);if(!rect)return;const fit=SanctuaryHabitatLayout.dimensions(rect,...sizes),ratio=fit.width/rect[2],cell=images.buildings.naturalWidth/4;
 ctx.save();ctx.translate(p.x,y);if(o.rot)ctx.scale(-1,1);
 ctx.translate(-fit.width/2-(rect[0]-3*cell)*ratio,-fit.height-rect[1]*ratio);ctx.scale(cell*ratio,cell*ratio);
 (foreground?SanctuaryPortalFX.front:SanctuaryPortalFX.behind)(ctx,t,portalQuiet());ctx.restore();
}
function drawPortalPreview(now){
 const c=$('portalPreview'),img=images.buildings;if(!c||!img?.complete||!img.naturalWidth)return;
 const t=(now-portalPreviewStart)/SanctuaryPortalFX.DURATION;if(t>=1&&c.dataset.finished===String(portalPreviewStart))return;
 const g=c.getContext('2d'),cell=img.naturalWidth/4,h=img.naturalHeight/3;g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,c.width,c.height);
 g.save();g.scale(c.width,c.height);SanctuaryPortalFX.behind(g,t,portalQuiet());g.restore();
 g.drawImage(img,cell*3,0,cell,h,0,0,c.width,c.height);
 g.save();g.scale(c.width,c.height);SanctuaryPortalFX.front(g,t,portalQuiet());g.restore();if(t>=1)c.dataset.finished=String(portalPreviewStart);
}
function drawObject(o,now,ghost=false){
 const [fw,fh]=footprint(o),scale=(fw+fh)/4;
 let p=iso(o.x+(fw-1)/2,o.y+(fh-1)/2),isHab=o.kind==='habitat',y=p.y+(isHab?(o.compact?TH*.37:TH*.86*scale):o.kind==='structure'?structureBaseOffset(o):TH*.37),sizes=o.kind==='structure'?structureArtSize(o):isHab?(o.compact?[139,110]:[225*scale,172*scale]):o.type==='tree'||o.type==='sakura'?[112,142]:[97,100];
 const themed=THEMED_DECOR[o.type];
 if(themed){
  const opacity=ghost?.7:1,rect=atlasRect(themed.atlas,themed.index),fit=SanctuaryHabitatLayout.dimensions(rect,...themed.size);
  if(themed.fence){
   // The fence posts are aligned to the two projected tile edges. Mirroring
   // rotates the section, and a mild shear matches the isometric path slope.
   const base=p.y+TH*.11,dir=o.rot?-1:1;ctx.save();ctx.transform(1,.25*dir,0,1,p.x,base);const ok=art(themed.atlas,themed.index,0,0,...themed.size,!!o.rot,opacity);ctx.restore();if(!ok)fallback(o,p);
   if(!ghost)hit.push({kind:'object',id:o.id,x:p.x-fit.width/2,y:base-fit.height-10,w:fit.width,h:fit.height+20});return;
  }
  const bottom=p.y+TH*.37;
  if(!ghost)shade(p.x,p.y+12,Math.min(fit.width*.32,34),Math.min(fit.width*.13,13),.15);
  if(!art(themed.atlas,themed.index,p.x,bottom,...themed.size,!!o.rot,opacity))fallback(o,p);
  if(!ghost)hit.push({kind:'object',id:o.id,x:p.x-fit.width/2,y:bottom-fit.height,w:fit.width,h:fit.height});
  return;
 }
 if(!ghost)shade(p.x,p.y+(isHab?24*scale:o.kind==='structure'&&!o.structureCompact?27:13),sizes[0]*.37,isHab?24*scale:o.kind==='structure'&&!o.structureCompact?32:17);
 const opacity=ghost?.7:o.construction?.48:1;
 if(o.type==='cove'){art('coveArt',0,p.x,y,...sizes,false,opacity);if(!ghost){const mx=p.x+(o.structureCompact?39:100),my=y-(o.structureCompact?10:45)+Math.sin(now/1400)*1.6;art('nerielle',0,mx,my,100,85,false,1);label('Moonpearl Cove',p.x,y-sizes[1]*.79,'pink');label('Nerielle',mx,my-89,'cream');const b=buildingBounds(o);hit.push({kind:'object',id:o.id,x:b.l,y:b.t,w:b.r-b.l,h:b.b-b.t})}return}
 if(LAMPS[o.type]){art('lampArt',LAMPS[o.type].index,p.x,p.y+13,72,86,!!o.rot,opacity);if(!ghost)hit.push({kind:'object',id:o.id,x:p.x-35,y:p.y-76,w:70,h:89});return}
 if(o.type==='portal'&&!ghost)paintWorldPortal(o,p,y,sizes,now,false);
 let drawn=isHab&&o.type==='rabbit'?art(...rabbitHabRef(o.level),p.x,y,...sizes,!!o.rot,opacity):(AVIARY_ART[o.type]||['unicorn','pomacorn','dog','uprightRabbit','bunseal','butterfly','flutterfox','deer','fawngi','tortoise','ladybug','wolf','elephant','zebra','giraffe','rhino','hippo','chimp','polar','panda','koala','forestbear','husky','gemrabbit','gemfox','gemaxolotl','gemwolf','gembutterfly',...SMALL_PETS,...NEW_RESIDENTS,...NEW_LARGE_RESIDENTS].includes(o.type))?art(newHabKey(o.type),o.level-1,p.x,y,...sizes,!!o.rot,opacity):o.type==='vet'?art('care',0,p.x,y,...sizes,!!o.rot,opacity):o.type==='spongleboop'?art('sponglehab',o.level-1,p.x,y,...sizes,!!o.rot,opacity):isHab&&EXTRA_HABS.includes(o.type)?art(...wildHabRef(o.type,o.level),p.x,y,...sizes,!!o.rot,opacity):o.type==='crossnursery'?art('magicbuild',0,p.x,y,...sizes,!!o.rot,opacity):o.type==='axobun'?art('magicbuild',o.level,p.x,y,...sizes,!!o.rot,opacity):isHab&&o.level>1?art('upgrades',upgradeIndex(o.type,o.level),p.x,y,...sizes,!!o.rot,opacity):false;
 if(!drawn&&isHab&&['dog','rabbit'].includes(o.type))drawn=o.level>1?art('upgrades',upgradeIndex(o.type,o.level),p.x,y,...sizes,!!o.rot,opacity):art('buildings',artFor(o),p.x,y,...sizes,!!o.rot,opacity);
 if(!drawn&&((isHab&&(EXTRA_HABS.includes(o.type)||o.type==='spongleboop'||o.type==='uprightRabbit'||o.type==='bunseal'||o.type==='butterfly'||o.type==='flutterfox'||o.type==='unicorn'||o.type==='pomacorn'||o.type==='deer'||o.type==='fawngi'||['tortoise','ladybug','wolf','elephant','zebra','giraffe','rhino','hippo','chimp','polar','panda','koala','forestbear','husky','gemrabbit','gemfox','gemaxolotl','gemwolf','gembutterfly',...SMALL_PETS,...NEW_RESIDENTS,...NEW_LARGE_RESIDENTS].includes(o.type)||AVIARY_ART[o.type]))||!art('buildings',artFor(o),p.x,y,...sizes,!!o.rot,opacity)))fallback(o,p);if(ghost)return;
 if(o.type==='portal')paintWorldPortal(o,p,y,sizes,now,true);
 if(o.construction){const left=tripCountText(o.construction.due);ctx.save();ctx.fillStyle='#ffefd9e8';ctx.strokeStyle='#c09164';ctx.lineWidth=2;ctx.beginPath();ctx.roundRect(p.x-47,p.y-40,94,44,12);ctx.fill();ctx.stroke();ctx.restore();art('ui',8,p.x,p.y-17,32,32);label('Building · '+left,p.x,p.y-58,'cream');hit.push({kind:'object',id:o.id,x:p.x-sizes[0]*.48,y:y-sizes[1]*.87,w:sizes[0]*.96,h:sizes[1]*.87});return}
 if(isHab){
   const pets=animalsIn(o.id).filter(p=>!SanctuaryCare.atVet(p));
   // Use the same trimmed sprite rectangle and aspect-ratio fit as art().
   // Plot coordinates alone don't describe the visible floor or fences.
   const [habKey,habIndex]=habitatImageRef(o);
   const habRect=habKey==='sponglehab'?SPONGLE_HAB_RECTS[habIndex]:atlasRect(habKey,habIndex);
   const room=SanctuaryHabitatLayout.dimensions(habRect,...sizes);
   const layoutType=WILDLIFE_LAYOUTS[o.type]|| (REPTILE_TYPES.includes(o.type)?newHabKey(o.type):DOG_BREEDS.includes(o.type)?(newHabKey(o.type)==='dachHab'?'dachshund':'dog'):o.type);
   const arranged=[...pets].sort((a,b)=>Number(isBaby(a))-Number(isBaby(b))||String(a.id).localeCompare(String(b.id)));
   const placements=[];
   for(let j=0;j<arranged.length;j++){
     let pet=arranged[j],baby=isBaby(pet);
     let driftX=Math.sin(now/2000+j*2)*(['seal','bunseal','hippo','polar'].includes(o.type)?(baby?1.5:3.5):baby?.6:2.6);
     let lift=Math.abs(Math.sin(now/1350+j*2))*(baby?.35:(pet.type==='rabbit'||pet.type==='uprightRabbit')?3:1.5);
     if(o.type==='bird'&&!baby)lift+=10;
     if(['wolf','husky','gemwolf','dachshund',...DOG_BREEDS].includes(o.type)&&baby){const bounce=Math.max(0,Math.sin(now/650+j*3));driftX+=Math.sin(now/1250+j*3)*6;lift+=bounce*3}
     if(o.type==='sugarglider'&&!baby){driftX+=Math.sin(now/2100+j*2)*4;lift+=13+Math.sin(now/1700+j*2)*3}
     if(['butterfly','gembutterfly'].includes(o.type)&&!baby){driftX+=Math.sin(now/780+j*2)*7;lift+=23+Math.sin(now/960+j*2)*6}
     if(REPTILE_TYPES.includes(pet.type)||GIANT_TORTOISE_TYPES.includes(pet.type)||PENGUIN_TYPES.includes(pet.type)||pet.type==='flamingo'||pet.type==='sloth'){lift=0;driftX*=.55}
     let size=animalWorldSize(pet,baby);
     const spriteId=SanctuaryCove.validForm(pet)?petSprite(pet):pet.type==='wolf'&&baby?218+pet.color+4*((Math.floor(now/9000+j*.71)+wolfPose(pet))%2):pet.type==='husky'&&baby?265+pet.color+5*((Math.floor(now/9000+j*.71)+wolfPose(pet))%2):pet.type==='dachshund'&&baby?dachPuppySprite(pet,(Math.floor(now/7000+j*.71)+wolfPose(pet))%2):pet.type==='horse'&&baby&&pet.color<2&&wolfPose(pet)?528+pet.color:pet.type==='leopard'&&baby&&wolfPose(pet)?552+Math.min(1,pet.color):pet.type==='zebra'&&baby&&wolfPose(pet)?554+Math.min(1,pet.color):pet.type==='tiger'&&baby&&wolfPose(pet)?556+Math.min(1,pet.color):pet.type==='elephant'&&baby&&wolfPose(pet)?558+Math.min(1,pet.color):petSprite(pet);
     const [animalKey,animalIndex]=animalRef(spriteId),animalRect=atlasRect(animalKey,animalIndex);
     let body=SanctuaryHabitatLayout.dimensions(animalRect,size,size);
     // Only exceptionally broad sprites (e.g. older compact habitats) need a
     // slight proportional size correction; normal sprites keep their scale.
     const maxBody=room.width*.40;
     // Only a legacy habitat awaiting a free expansion may need a safety fit.
     if(o.scaleLayout!==SCALE_LAYOUT_VERSION&&body.width>maxBody){size*=maxBody/body.width;body=SanctuaryHabitatLayout.dimensions(animalRect,size,size)}
     placements.push({pet,baby,j,size,spriteId,body,driftX,lift});
   }
   const positions=SanctuaryHabitatLayout.arrange({type:layoutType,level:o.level,width:room.width,height:room.height,centerX:p.x,baseY:y,rot:o.rot,residents:placements.map(q=>({id:q.pet.id,width:q.body.width,height:q.body.height,baby:q.baby}))});
   for(const q of placements){
     const {j,body,driftX,lift}=q,l=positions[j];
     let spot=SanctuaryHabitatLayout.position({type:layoutType,level:o.level,width:room.width,height:room.height,centerX:p.x,baseY:y,spriteWidth:body.width,slotX:l[0],slotY:l[1],driftX:driftX*.45,lift});
     if(['gemaxolotl','narwhal','seaTurtle'].includes(o.type)){
       spot=SanctuaryHabitatLayout.aquariumPosition({type:o.type,level:o.level,width:room.width,height:room.height,centerX:p.x,baseY:y,rot:o.rot,spriteWidth:body.width,spriteHeight:body.height,slotX:l[0],slotY:l[1],swimX:Math.sin(now/2600+j*2.3)*.011,swimY:Math.sin(now/3100+j*1.7)*.008});
     }else if(o.type==='squid'){
       spot=SanctuaryHabitatLayout.squidPosition({width:room.width,height:room.height,centerX:p.x,baseY:y,spriteWidth:body.width,spriteHeight:body.height,slotX:l[0],slotY:l[1],swimX:Math.sin(now/2050+j*2.3)*room.width*.018,swimY:Math.sin(now/2600+j*2.1)*room.height*.022});
     }
     q.px=spot.x;q.py=spot.y;
   }
   // Sort by the corrected feet positions so the front animals draw in front.
   placements.sort((a,b)=>a.py-b.py);
   for(const {pet,baby,j,size,spriteId,body,px,py} of placements){
     if(['seal','bunseal','hippo','polar'].includes(o.type)){ctx.save();ctx.strokeStyle='rgba(212,247,249,'+(.20+.08*Math.sin(now/1250+j))+')';ctx.lineWidth=1.3;for(let k=0;k<2;k++){ctx.beginPath();ctx.ellipse(px,py-1,size*(.34+k*.13),3+k*2,0,0,Math.PI*2);ctx.stroke()}ctx.restore()}else if(!['squid','gemaxolotl','narwhal','seaTurtle'].includes(o.type))shade(px,py-2,size*.30,3.5,.15);if(!animalArt(ctx,spriteId,px,py,size,size,!!(j%2))){if(!art('ui',10,px,py,size,size)){ctx.fillStyle='#f2d4de';ctx.beginPath();ctx.ellipse(px,py-size*.35,size*.3,size*.28,0,0,Math.PI*2);ctx.fill()}}
     if(['gemaxolotl','narwhal','seaTurtle'].includes(o.type)){
       ctx.save();ctx.strokeStyle='rgba(229,249,255,.65)';ctx.lineWidth=.8;for(let k=0;k<2;k++){const f=(now/2500+k*.49+j*.15)%1,bx=px+body.width*.15+Math.sin(f*5+j)*2,by=py-body.height*.30-f*body.height*.46;ctx.beginPath();ctx.arc(bx,by,1.3+k*.45,0,Math.PI*2);ctx.stroke()}ctx.restore();
     }else if(o.type==='squid'){
       ctx.save();ctx.beginPath();ctx.ellipse(px,py-body.height*.5,body.width*.53,body.height*.55,0,0,Math.PI*2);ctx.clip();ctx.fillStyle='rgba(97,206,228,.10)';ctx.fillRect(px-body.width/2,py-body.height,body.width,body.height);ctx.restore();
       ctx.save();ctx.strokeStyle='rgba(220,251,255,.75)';ctx.lineWidth=.85;for(let k=0;k<3;k++){const f=(now/1800+k*.33+j*.12)%1,bx=px+body.width*.28+Math.sin(f*5+j)*3,by=Math.max(y-room.height*.64,py-body.height*.52-f*room.height*.25);ctx.beginPath();ctx.arc(bx,by,1.2+k*.55,0,Math.PI*2);ctx.stroke()}ctx.restore();
     }
     if(pet.health){const bx=px+size*.24,by=py-size*.9;ctx.fillStyle=pet.health.status==='treating'?'#e6ebf4':'#ffe4df';ctx.strokeStyle='#bb8790';ctx.lineWidth=1;ctx.beginPath();ctx.arc(bx,by,8,0,Math.PI*2);ctx.fill();ctx.stroke();ctx.fillStyle='#a65d77';ctx.font='bold 11px sans-serif';ctx.textAlign='center';ctx.fillText('+',bx,by+4)}
     hit.push({kind:'pet',id:pet.id,x:px-body.width/2,y:py-body.height,w:body.width,h:body.height});
   }
   const labelScale=Math.max(1,.65/cam.z);ctx.save();ctx.translate(p.x,y-sizes[1]*.75);ctx.scale(labelScale,labelScale);label(SPECIES[o.type].habitat+' · Lv '+o.level,0,0,pets.some(p=>p.health)?'pink':pets.length?'pink':'cream');ctx.restore();
 }else if(o.kind==='structure'){label(o.type==='cottage'?'Cottage':o.type==='adoption'?'Adoption centre':o.type==='nursery'?'Nursery':o.type==='crossnursery'?'Crossbreeding nursery':o.type==='vet'?'Vet clinic':isMagic()?'Woodland Portal':'Petal Portal',p.x,y-sizes[1]*.54)}
 if(o.kind==='structure'){const b=buildingBounds(o);hit.push({kind:'object',id:o.id,x:b.l,y:b.t,w:b.r-b.l,h:b.b-b.t})}
 else hit.push({kind:'object',id:o.id,x:p.x-sizes[0]*.48,y:y-sizes[1]*.87,w:sizes[0]*.96,h:sizes[1]*.87})
}
function updateClock(){
 const el=$('clockBtn'),ph=lightPhase(state);
 if(!el)return;
 el.classList.toggle('night',ph.night);
 el.querySelector('span').textContent=state.daylightOnly?'Daylight':ph.night?'Skip night':'Daytime';
 el.title=state.daylightOnly?'Always daylight (change in Settings)':ph.night?'Skip to morning':('Night in '+Math.ceil(ph.left/60)+' min · change in Settings');
 el.setAttribute('aria-label',el.title);
}
function glowAt(x,y,r,color,strength=.45){
 const grad=ctx.createRadialGradient(x,y,0,x,y,r);grad.addColorStop(0,color);
 grad.addColorStop(.23,color);grad.addColorStop(1,'transparent');
 ctx.save();ctx.globalAlpha=strength;ctx.globalCompositeOperation='screen';ctx.fillStyle=grad;
 ctx.fillRect(x-r,y-r,r*2,r*2);ctx.restore();
}
function drawLights(objects,now,phase){
 // Ambient tint is drawn behind the actionable bubbles & UI.
 if(phase.shade){ctx.save();ctx.setTransform(dpr,0,0,dpr,0,0);ctx.fillStyle='rgba(38,46,100,'+(phase.shade*.38)+')';ctx.fillRect(0,0,W,H);ctx.restore()}
 for(const o of objects){
  const p=iso(o.x,o.y),l=LAMPS[o.type],d=THEMED_DECOR[o.type];
  const floor=SanctuaryPaths.styles[o.type];
  if(floor?.glow&&phase.shade&&Math.abs(p.x*cam.z+cam.x-W/2)<W/2+65&&Math.abs(p.y*cam.z+cam.y-H/2)<H/2+40){
   // Tiny, low intensity light pools make the luminous inlay visible at dusk.
   glowAt(p.x-13,p.y-3,13,floor.glow,phase.shade*.15);glowAt(p.x+12,p.y+4,12,floor.glow,phase.shade*.14);
  }
  if(d?.glow){
   const [fw,fh]=footprint(o),c=iso(o.x+(fw-1)/2,o.y+(fh-1)/2),fit=SanctuaryHabitatLayout.dimensions(atlasRect(d.atlas,d.index),...d.size),bottom=c.y+TH*.37;
   const pulse=.04*Math.sin(now/1300+o.x*.68+o.y*.41),flip=o.rot?-1:1;
   for(const [nx,ny,r] of d.glow.points)glowAt(c.x+nx*fit.width*flip,bottom-ny*fit.height,r,d.glow.color,.20+phase.shade*.36+pulse);
   if(d.glow.sparkles)for(let i=0;i<3;i++){
    const x=c.x+(rand(o.x,o.y,i+34)-.5)*fit.width*.63+Math.sin(now/1400+i)*3,y=bottom-fit.height*(.36+.18*i)-Math.sin(now/1200+i*2)*5,alpha=.3+.22*Math.sin(now/1000+i*2.7);
    glowAt(x,y,10,d.glow.color,alpha*.45+phase.shade*.13);
    ctx.save();ctx.globalAlpha=alpha;ctx.fillStyle='#fff2fb';ctx.beginPath();ctx.arc(x,y,1.45,0,Math.PI*2);ctx.fill();ctx.restore();
   }
  }
  if(l){const x=p.x+(o.rot?-1:1)*([11,10,0,12][l.index]),y=p.y-([40,40,35,42][l.index]);glowAt(x,y,52,l.tint,.23+phase.shade*.52);glowAt(x,y,9,'#fff9d7',.40+phase.shade*.43)}
  if(isMagic()&&['sakura','fountain','portal','crossnursery','cove'].includes(o.type)){
   glowAt(p.x,p.y-30,64,o.type==='portal'?'#b6eeff':'#edbafe',.16+phase.shade*.18);
  }
 }
 if(isMagic()){
  // Stable stars and gently drifting fireflies; visible even by day.
  const n=zoneSize(),colors=['#a2ffec','#ffc6f0','#fff2bb','#c6b2ff'];
  for(let i=0;i<Math.min(45,n*5);i++){
   let x=rand(i,21,5)*(n+1)-.5,y=rand(12,i,37)*(n+1)-.5,p=iso(x,y);
   const sx=p.x+Math.sin(now/1800+i)*8,sy=p.y-9-Math.sin(now/2200+i*2)*6;
   const alpha=.3+.2*Math.sin(now/1300+i);
   glowAt(sx,sy,13,colors[i%4],alpha+.10+phase.shade*.16);
   ctx.fillStyle=colors[i%4];ctx.globalAlpha=.65+alpha*.3;ctx.beginPath();ctx.arc(sx,sy,1.9,0,Math.PI*2);ctx.fill();ctx.globalAlpha=1;
  }
 }
}
function draw(now){if(!W||!H)return requestAnimationFrame(draw);ctx.setTransform(dpr,0,0,dpr,0,0);let grad=ctx.createLinearGradient(0,0,0,H);grad.addColorStop(0,isMagic()?'#8b80ad':'#698d4d');grad.addColorStop(.6,isMagic()?'#afc3be':'#8bab62');grad.addColorStop(1,isMagic()?'#847f9f':'#597e49');ctx.fillStyle=grad;ctx.fillRect(0,0,W,H);ctx.translate(cam.x,cam.y);ctx.scale(cam.z,cam.z);hit=[];let n=zoneSize(),objects=zoneObjects();
 // Camera-local tile ranges, independent of the total unlocked area.
 const corners=[inverse(-240,-260),inverse(W+240,-260),inverse(-240,H+260),inverse(W+240,H+260)];
 const bounds={minX:Math.max(-5,Math.floor(Math.min(...corners.map(p=>p.x)))),maxX:Math.min(n+4,Math.ceil(Math.max(...corners.map(p=>p.x)))),minY:Math.max(-5,Math.floor(Math.min(...corners.map(p=>p.y)))),maxY:Math.min(n+4,Math.ceil(Math.max(...corners.map(p=>p.y))))};
 const x0=Math.max(0,bounds.minX),x1=Math.min(n-1,bounds.maxX),y0=Math.max(0,bounds.minY),y1=Math.min(n-1,bounds.maxY);
 // Woodland meadow beyond the unlockable grassland.
 for(let d=bounds.minX+bounds.minY;d<=bounds.maxX+bounds.maxY;d++)for(let x=Math.max(bounds.minX,d-bounds.maxY);x<=Math.min(bounds.maxX,d-bounds.minY);x++){let y=d-x;let p=iso(x,y);let px=p.x*cam.z+cam.x,py=p.y*cam.z+cam.y;if(px<-150||px>W+150||py<-180||py>H+180)continue;let inside=x>=0&&y>=0&&x<n&&y<n;tile(x,y,inside)}
 drawRiver(n,bounds);
 // Delicate border around the available land.
 let A=iso(-.5,-.5),B=iso(n-.5,-.5),C=iso(n-.5,n-.5),D=iso(-.5,n-.5);poly([[A.x,A.y],[B.x,B.y],[C.x,C.y],[D.x,D.y]],null,'#678e5599',2.3);
 for(let o of objects.filter(o=>isPath(o.type)&&placement?.move!==o.id))pathTile(o);
 for(let x=x0;x<=x1;x++)for(let y=y0;y<=y1;y++)if(rand(x,y,18)>.79&&!objects.some(o=>occupies(o,x,y))){let p=iso(x,y);flower(p.x-20,p.y+9,x+y);if(rand(x,y,9)>.65)flower(p.x-26,p.y+12,x+y+1)}
 if(placement){for(let x=x0;x<=x1;x++)for(let y=y0;y<=y1;y++)diamond(x,y,null,'#e8f0c76f');if(hover){let good=validPlot(hover.x,hover.y),[fw,fh]=footprint(placement);for(let x=hover.x;x<hover.x+fw;x++)for(let y=hover.y;y<hover.y+fh;y++)diamond(x,y,good?'#fff2ab80':'#ef77948a',good?'#fff1cd':'#b14e72')}}
 let drawList=objects.filter(o=>!isPath(o.type)).map(o=>({o,depth:objectDepth(o)})),buildingRects=objects.filter(solidBuilding).map(o=>buildingBounds(o));for(let x=bounds.minX;x<=bounds.maxX;x++)for(let y=bounds.minY;y<=bounds.maxY;y++){if(x>=0&&x<n&&y>=0&&y<n||x===-2||x===-3)continue;let r=rand(x,y,3);if(r>.67&&(x<0||x>=n||y<0||y>=n)){let p=iso(x,y),sx=p.x*cam.z+cam.x,sy=p.y*cam.z+cam.y;if(sx> -170&&sx<W+170&&sy> -70&&sy<H+210&&!buildingRects.some(b=>boundsTouch(b,{l:p.x-70,r:p.x+70,t:p.y-145,b:p.y+16},0)))drawList.push({tree:true,x,y,depth:x+y,art:isMagic()?(rand(x,y,83)>.48?9:8):r>.965?9:8})}}
 const walker=updateOwnerWalk(now,objects,n);if(walker)drawList.push({owner:walker,depth:characterDepth(walker,objects)});
 const vet=updateOwnerWalk(now,objects,n,vetWalk);if(vet)drawList.push({vet,depth:characterDepth(vet,objects)});
 const home=SanctuaryStaff.home(state.staff,level());
 for(const [i,staff] of SanctuaryStaff.TEAM.entries()){
  if(!home.includes(staff)){delete staffWalks[staff.id];continue}
  const cleaningHome=state.objects.find(o=>o.autoClean?.worker===staff.id);
  if(cleaningHome){delete staffWalks[staff.id];if(zoneOf(cleaningHome)===state.zone){const [fw,fh]=footprint(cleaningHome),walk={visible:true,x:cleaningHome.x+fw-.38,y:cleaningHome.y+fh-.38,step:0,walking:false,flip:false};drawList.push({staff,walker:walk,depth:characterDepth(walk,objects)})}continue}
  const w=staffWalks[staff.id]||(staffWalks[staff.id]=makeWalker(i+1));
  const walk=updateOwnerWalk(now,objects,n,w);if(walk)drawList.push({staff,walker:walk,depth:characterDepth(walk,objects)});
 }
 const kanna=kannaPosition(now,objects,n);if(kanna)drawList.push({kanna,depth:characterDepth(kanna,objects,9)});
 drawList.sort((a,b)=>a.depth-b.depth);for(let item of drawList){if(item.kanna){drawKanna(item.kanna)}else if(item.owner){drawOwner(item.owner,now)}else if(item.staff){drawWorker(item.staff,item.walker)}else if(item.vet){drawVet(item.vet)}else if(item.tree){let p=iso(item.x,item.y);shade(p.x,p.y+12,32,12,.18);if(!art('buildings',item.art,p.x,p.y+16,100+rand(item.x,item.y)*40,130+rand(item.y,item.x)*30)){} }else if(!placement||placement.move!==item.o.id){const o=item.o,[fw,fh]=footprint(o);if(o.x<=bounds.maxX+fw&&o.x+fw>=bounds.minX-fw&&o.y<=bounds.maxY+fh&&o.y+fh>=bounds.minY-fh)drawObject(o,now)}}
 if(placement&&hover&&isPath(placement.type)&&validPlot(hover.x,hover.y))pathTile({...hover,type:placement.type},true);
 if(placement&&hover&&!isPath(placement.type))drawObject({x:hover.x,y:hover.y,kind:placement.kind,type:placement.type,rot:placement.rot,level:placement.level||1,plotLevel:placement.plotLevel,roomy:placement.roomy,grand:placement.grand,scaleLayout:placement.scaleLayout},now,true)
 drawLights(objects,now,lightPhase(state));
 if(!placement){for(const o of objects){drawCleaningBubble(o,now);drawDonationBubble(o,now)}drawDonationEffects(now)}
 // Floating petals, drawn in world space.
 for(let i=0;i<10;i++){let x=((now*.009+i*143)%((n+6)*TW))-(n+6)*TW/2,y=((now*.013+i*83)%((n+4)*TH))-100;ctx.save();ctx.translate(x,y);ctx.rotate(now*.001+i);ctx.fillStyle='#ffe1e8ae';ctx.beginPath();ctx.ellipse(0,0,3.8,1.8,0,0,7);ctx.fill();ctx.restore()}
 animateHero();drawPortalPreview(now);requestAnimationFrame(draw)}
function pathAt(x,y){return zoneObjects().find(o=>o.kind==='decor'&&isPath(o.type)&&o.x===x&&o.y===y)}
function layingPath(p=placement){return !!p&&p.kind==='decor'&&isPath(p.type)&&!p.move}
function layingFence(p=placement){return !!p&&p.kind==='decor'&&isFence(p.type)&&!p.move}
function validPlot(x,y){if(!placement||(placement.kind==='decor'&&!placement.move&&!decorAvailable(placement.type,state.zone)))return false;const old=layingPath()?pathAt(x,y):null;return freeRegion(zoneObjects(),x,y,zoneSize(),placement,placement.move||old?.id)}
function placementLabel(){
 if(!placement)return;let p=placement;
 $('rotateBtn').hidden=isPath(p.type);$('cancelPlace').textContent=layingPath(p)||layingFence(p)?'Done':'Cancel';
 if(layingFence(p)){$('placementText').textContent=DECOR[p.type].name+' · '+DECOR[p.type].cost+' coins/section · rotate or tap more grass';return}
 if(layingPath(p)){$('placementText').textContent=DECOR[p.type].name+' · '+DECOR[p.type].cost+' coins/tile · tap grass or an old path';return}
 $('placementText').textContent=(p.restore?'Restore: ':p.expansion?'Expand: ':p.move?'Move: ':'Place: ')+(p.kind==='habitat'?SPECIES[p.type].habitat:p.kind==='decor'?DECOR[p.type].name:STRUCT[p.type].name)+(p.kind==='habitat'||p.kind==='structure'||(p.kind==='decor'&&THEMED_DECOR[p.type]?.tiles)?' · '+plotText(p)+' clear plot':' · tap grass');
}
function startPlacement(kind,type,move=null,options={}){
 let o=move?state.objects.find(o=>o.id===move):null;
 if(move&&(!o||o.construction||o.stored&&!options.restore)){notify('This habitat is still being built.');return;}
 if(!move&&kind==='habitat'&&!tryConstruction(type))return;
 if(!move&&kind==='decor'&&!decorAvailable(type,state.zone)){notify('This decoration belongs in the other sanctuary.');return;}
 if(options.expansion&&options.paid&&!tryConstruction(type,options.level,true))return;
 let target=o?zoneOf(o):kind==='habitat'?(SPECIES[type]?.magical?'petalveil':'woodland'):state.zone;
 if(target!==state.zone&&!enterZone(target))return;
 let cost=kind==='habitat'?SPECIES[type]?.buildCost:kind==='decor'?DECOR[type]?.cost:0;
 if(!move&&(state.coins<cost||(kind==='habitat'&&state.wood<2))){notify('Not enough building resources yet.');return}
 const restoring=!!options.restore&&o?.stored===true;
 let owned=null;if(restoring){const target={...o,roomy:true,grand:true,compact:false,plotLevel:o.level,scaleLayout:SCALE_LAYOUT_VERSION};owned=ensureOwnedLand(o,target);if(!owned.pos){notify('No clear plot yet. Your enclosure remains safe in storage.');return}}
 placement={kind,type,move,rot:owned?.rot??o?.rot??0,level:options.level||o?.level||1,plotLevel:options.plotLevel||o?.level||1,roomy:kind==='habitat'?(restoring||options.expansion||!o||o.roomy===true):undefined,grand:kind==='habitat'?(restoring||options.expansion||!o||o.grand===true):undefined,scaleLayout:kind==='habitat'?(restoring||options.expansion||!o?SCALE_LAYOUT_VERSION:o.scaleLayout):undefined,restore:restoring,expansion:options.expansion||false,paid:options.paid||false,baseLevel:o?.level};
 // Grant land for a newly supersized enclosure or expansion only if no site fits.
 if(kind==='habitat'&&!owned&&(!move||options.expansion)){
  const legacy=footprint({...placement,scaleLayout:0}),scaled=footprint(placement);
  if(scaled[0]>legacy[0]||scaled[1]>legacy[1]||options.expansion&&!options.paid){
   const anchor=o||{...placement,id:null,x:Math.max(0,Math.floor(zoneSize()/2)),y:Math.max(0,Math.floor(zoneSize()/2))};
   owned=ensureOwnedLand(anchor,placement);if(!owned.pos){placement=null;notify('No clear plot found yet. Your animals remain safe.');return}
  }
 }
 hover=null;closePanel();$('placement').hidden=false;placementLabel();if(owned?.pos)focusPlot(owned.pos.x,owned.pos.y,placement);
 notify(layingFence()?'Tap grass to place fence sections. Rotate for the other direction; tap Done when finished.':layingPath()?'Tap grass or an existing path. Tap Done when finished.':kind==='habitat'?'Choose a clear '+plotText(placement)+' plot with space between buildings.':THEMED_DECOR[type]?.tiles?'Choose a clear '+plotText(placement)+' area.':'Choose an empty grass tile');
}
function finishExpansion(o,next,x,y,rot,paid){
 if(!o||o.construction||o.kind!=='habitat'||next<1||next>5)return false;
 if(paid&&!tryConstruction(o.type,next,true))return false;
 if(paid&&(next!==o.level+1||state.stars<2*o.level||state.coins<70*o.level)){notify('Not enough resources to upgrade.');return false}
 if(!paid&&next!==o.level)return false;
 const target={...o,rot,plotLevel:next,compact:false,roomy:true,grand:true,scaleLayout:SCALE_LAYOUT_VERSION};
 if(!freeRegion(zoneObjects(),x,y,zoneSize(),target,o.id)){notify('Choose a clear plot with a gap around buildings.');return false}
 if(paid){state.stars-=2*o.level;state.coins-=70*o.level;o.level=next;state.upgrades++;earn(0,15)}
 o.x=x;o.y=y;o.rot=rot;o.plotLevel=next;o.roomy=true;o.grand=true;o.scaleLayout=SCALE_LAYOUT_VERSION;delete o.compact;
 return true;
}
function beginExpansion(o,next,paid){
 if(o.construction)return;
 if(paid&&!tryConstruction(o.type,next,true))return;
 if(zoneOf(o)!==state.zone)enterZone(zoneOf(o));
 let target={...o,plotLevel:next,compact:false,roomy:true,grand:true,scaleLayout:SCALE_LAYOUT_VERSION};
 let fit=nearestPlot(zoneObjects(),o,zoneSize(),target,true);
 if(fit&&finishExpansion(o,next,fit.x,fit.y,o.rot,paid)){commit();playSfx('build-done');notify('Habitat expanded to '+capacity(o)+' spaces!');renderHabitat(o.id);return}
 startPlacement(o.kind,o.type,o.id,{level:next,plotLevel:next,expansion:true,paid});
 if(!nearestPlot(zoneObjects(),o,zoneSize(),target,false,Math.max(30,2*Math.max(...footprint(target))+8))&&!nearestPlot(zoneObjects(),o,zoneSize(),{...target,rot:(o.rot+1)%2},false,Math.max(30,2*Math.max(...footprint(target))+8))){notify('Not enough open land yet. Expand land or rearrange nearby buildings.')}
}
function cancelPlacement(){placement=null;hover=null;$('placement').hidden=true;$('rotateBtn').hidden=false;$('cancelPlace').textContent='Cancel'}
$('rotateBtn').onclick=()=>{if(placement){placement.rot=(placement.rot+1)%2;placementLabel()}};$('cancelPlace').onclick=cancelPlacement;
function place(x,y){
 if(!validPlot(x,y)){notify(placement?.kind==='habitat'?'Choose a clear '+plotText(placement)+' plot; buildings need a one-tile gap.':THEMED_DECOR[placement?.type]?.tiles?'Choose a clear '+plotText(placement)+' area.':'Choose an unoccupied grass tile.');return}
 let p=placement,o=p.move?state.objects.find(o=>o.id===p.move):null;
 if(layingPath(p)){
  const old=pathAt(x,y),cost=DECOR[p.type].cost;
  if(old?.type===p.type)return;
  if(state.coins<cost){cancelPlacement();notify('Not enough coins for another path tile.');return}
  state.coins-=cost;
  if(old){old.type=p.type;old.rot=0}else{state.objects.push(createObj('decor',p.type,x,y,{zone:state.zone}));earn(0,2)}
  commit();notify(old?'Path replaced!':'Path laid! Tap another tile or Done.');
  if(state.coins<cost)cancelPlacement();
  return;
 }
 if(layingFence(p)){
  const cost=DECOR[p.type].cost;if(state.coins<cost){cancelPlacement();notify('Not enough coins for another fence section.');return}
  state.coins-=cost;state.objects.push(createObj('decor',p.type,x,y,{rot:p.rot,zone:state.zone}));earn(0,2);commit();notify('Fence placed! Tap another tile or Done.');if(state.coins<cost)cancelPlacement();return;
 }
 if(p.move){
  if(!o||o.construction||o.level!==p.baseLevel||!!p.restore!==!!o.stored){cancelPlacement();notify('The habitat changed. Try again.');return}
  if(p.expansion){if(!finishExpansion(o,p.level,x,y,p.rot,p.paid))return}
  else{o.x=x;o.y=y;o.rot=p.rot;if(o.kind==='habitat'){o.plotLevel=p.plotLevel;o.roomy=p.roomy===true;o.grand=p.grand===true;o.scaleLayout=p.scaleLayout;delete o.compact;if(p.restore)delete o.stored}else if(o.kind==='structure')delete o.structureCompact}
 }else{
  if(p.kind==='habitat'&&!tryConstruction(p.type))return;
  let cost=p.kind==='habitat'?SPECIES[p.type].buildCost:DECOR[p.type].cost;
  if(state.coins<cost||(p.kind==='habitat'&&state.wood<2))return notify('Not enough resources');
  state.coins-=cost;
  if(p.kind==='habitat')state.wood-=2;
  o=createObj(p.kind,p.type,x,y,{rot:p.rot,zone:state.zone});
  if(p.kind==='habitat'&&buildDuration(p.type)){
   let workers=availableWorkers().slice(0,SanctuaryStaff.needed(p.type)).map(w=>w.id);
   SanctuaryCare.startBuild(o,buildDuration(p.type),workers);
  }else earn(0,p.kind==='habitat'?14:2);
  state.objects.push(o);
 }
 cancelPlacement();commit();
 if(o?.construction){playSfx('build-start');notify('Construction started!');renderConstruction(o.id)}
 else if(p.restore&&o){playSfx('build-done');notify('Enclosure restored with every resident!');renderHabitat(o.id)}
 else if(p.expansion&&o){playSfx('build-done');notify('Habitat expanded to '+capacity(o)+' spaces!');renderHabitat(o.id)}
 else{if(p.kind==='habitat'&&!p.move)playSfx('build-done');notify('Placed successfully!');}
}
function renderDecor(){
 const items=Object.entries(DECOR).filter(([k])=>decorAvailable(k,state.zone));
 const row=([k,d])=>'<article class="item"><div class="item-art">'+decorArt(k)+'</div><div class="item-detail"><strong>'+esc(d.name)+'</strong><small>'+uiIcon('coin','inline-icon','Coins')+' '+d.cost+(d.fence?' / section':d.tiles?' · '+d.tiles.join(' × ')+' tiles':'')+'</small><button class="primary small" data-act="place" data-kind="decor" data-type="'+k+'" '+(state.coins<d.cost?'disabled':'')+'>Place</button></div></article>';
 const groups=[['paths','Pathways',items.filter(([k])=>isPath(k))],['garden','Garden decorations',items.filter(([k,d])=>d.zone&&!d.biome&&!isPath(k))],['shared','Shared garden favourites',items.filter(([k,d])=>!d.zone&&!d.biome&&!isPath(k))],...BIOME_GROUPS.map(([key,name])=>[key,name,items.filter(([k,d])=>d.biome===key)])];
 const options=[['all','All'],...groups.map(([key,name])=>[key,key==='garden'?'Garden':key==='shared'?'Shared':key==='paths'?'Paths':name])];
 const tabs='<div class="choices decor-themes">'+options.map(([key,name])=>'<button class="choice '+(decorTheme===key?'selected':'')+'" data-act="decorTheme" data-theme="'+key+'">'+esc(name)+'</button>').join('')+'</div>';
 const content=groups.filter(([key])=>decorTheme==='all'||decorTheme===key).map(([key,name,rows])=>'<h3 class="section">'+esc(name)+'</h3>'+rows.map(row).join('')).join('');
 open(isMagic()?'Petalveil decorations':'Woodland decorations','<p>Decorate clear land, or place matching fence sections to frame each animal area.</p>'+tabs+content,'decor');
}
function decorArt(type){if(isPath(type))return '<img class="path-preview" alt="" src="'+SanctuaryPaths.preview(type)+'">';const d=THEMED_DECOR[type];if(d)return '<div class="lamp-preview">'+cutout(d.atlas,d.index)+'</div>';return LAMPS[type]?'<div class="lamp-preview">'+cutout('lampArt',LAMPS[type].index)+'</div>':building(DECOR[type].art)}
function openObject(o){if(o.kind==='habitat'){playAnimal(o.type);renderHabitat(o.id);return}if(o.kind==='structure'){renderPanel(({adoption:'adopt',nursery:'nursery',portal:'portal',cottage:'cottage',crossnursery:'hybrid',vet:'vet',cove:'cove'})[o.type]);return}open(objName(o),'<div class="item-art" style="width:100%;height:130px;aspect-ratio:auto">'+decorArt(o.type)+'</div><div class="choices"><button class="primary" data-act="move" data-id="'+o.id+'">Move for free</button><button class="soft-btn danger" data-act="remove" data-id="'+o.id+'">Sell · <span class="ui-icon ui-coin inline-icon" role="img" aria-label="Coins"></span> '+Math.floor(DECOR[o.type].cost/2)+'</button></div>','decorObj')}
function tap(x,y){let world=inverse(x,y),tx=Math.round(world.x),ty=Math.round(world.y);if(placement){const [fw,fh]=footprint(placement);place(Math.round(world.x-(fw-1)/2),Math.round(world.y-(fh-1)/2));return}
 let wx=(x-cam.x)/cam.z,wy=(y-cam.y)/cam.z;
 let target=[...hit].reverse().find(h=>h.kind==='donation'&&wx>=h.x&&wx<=h.x+h.w&&wy>=h.y&&wy<=h.y+h.h);if(target){collectDonation(target.id);return}
 target=[...hit].reverse().find(h=>h.kind==='clean'&&wx>=h.x&&wx<=h.x+h.w&&wy>=h.y&&wy<=h.y+h.h);if(target){const o=state.objects.find(o=>o.id===target.id);if(o){renderCleaningChoice(o.id)}return}
 // The visible foreground character receives the tap rather than Kanna
 // always winning when their bounds overlap.
 target=topCharacterHit(hit,wx,wy);
 if(target){if(target.kind==='kanna'){playAnimal('dog');renderPanel(isMagic()?'forage':'quest')}else if(target.kind==='vet')renderVet();else if(target.kind==='worker')renderTeam(target.id);else renderPanel('profile');return}
 target=[...hit].reverse().find(h=>h.kind==='pet'&&wx>=h.x&&wx<=h.x+h.w&&wy>=h.y&&wy<=h.y+h.h);if(target){let p=state.pets.find(p=>p.id===target.id);if(p)playAnimal(p.type);renderPet(target.id);return}
 let o=zoneObjects().find(o=>occupies(o,tx,ty));if(o&&!isPath(o.type)){openObject(o);return}
 target=[...hit].reverse().find(h=>h.kind==='object'&&wx>=h.x&&wx<=h.x+h.w&&wy>=h.y&&wy<=h.y+h.h);if(target){o=state.objects.find(x=>x.id===target.id);if(o)openObject(o);return}
 if(o)openObject(o);else if(!panel.hidden)closePanel()}
function zoomAt(f,x,y){let z=Math.max(.20,Math.min(2.4,cam.z*f));cam.x=x-(x-cam.x)*z/cam.z;cam.y=y-(y-cam.y)*z/cam.z;cam.z=z}
function coords(e){let r=canvas.getBoundingClientRect();return{x:e.clientX-r.left,y:e.clientY-r.top}}
canvas.addEventListener('pointerdown',e=>{let p=coords(e);pointerMap.set(e.pointerId,p);canvas.setPointerCapture(e.pointerId);if(pointerMap.size===1){down=p;dragged=false;pinch=null}else if(pointerMap.size===2){let [a,b]=pointerMap.values();pinch={d:Math.hypot(a.x-b.x,a.y-b.y),x:(a.x+b.x)/2,y:(a.y+b.y)/2};dragged=true}});
canvas.addEventListener('pointermove',e=>{let p=coords(e),prev=pointerMap.get(e.pointerId);if(prev){pointerMap.set(e.pointerId,p);if(pointerMap.size===2){let [a,b]=pointerMap.values();let next={d:Math.hypot(a.x-b.x,a.y-b.y),x:(a.x+b.x)/2,y:(a.y+b.y)/2};if(pinch&&pinch.d>0){zoomAt(next.d/pinch.d,pinch.x,pinch.y);cam.x+=next.x-pinch.x;cam.y+=next.y-pinch.y}pinch=next;dragged=true}else if(pointerMap.size===1){if(down&&Math.hypot(p.x-down.x,p.y-down.y)>6)dragged=true;if(dragged){cam.x+=p.x-prev.x;cam.y+=p.y-prev.y}}}
 let w=inverse(p.x,p.y);if(placement){const [fw,fh]=footprint(placement);hover={x:Math.round(w.x-(fw-1)/2),y:Math.round(w.y-(fh-1)/2)}}});
canvas.addEventListener('pointerup',e=>{let p=coords(e);if(pointerMap.size===1&&!dragged)tap(p.x,p.y);pointerMap.delete(e.pointerId);if(!pointerMap.size){pinch=null;down=null;dragged=false}});canvas.addEventListener('pointercancel',e=>{pointerMap.delete(e.pointerId);dragged=true;pinch=null});canvas.addEventListener('wheel',e=>{e.preventDefault();let p=coords(e);zoomAt(e.deltaY<0?1.12:.89,p.x,p.y)},{passive:false});
$('zoomIn').onclick=()=>zoomAt(1.2,W/2,H/2);$('zoomOut').onclick=()=>zoomAt(1/1.2,W/2,H/2);$('recenter').onclick=centerCamera;
function startSanctuaryIntro(onComplete){if(typeof SanctuaryIntro==='undefined'){onComplete();return}SanctuaryIntro.start(()=>{syncSoundscape();onComplete()},{sound:state.settings.sound,volume:state.settings.effectsVolume});syncSoundscape()}
 function showIntro(){if(state.introSeen)return;$('intro').hidden=false;$('intro').innerHTML='<div class="intro-card">'+sprite(0)+'<h1>Petal Paws Sanctuary</h1><p>Woof! I’m Kanna. We’ve inherited a beautiful little woodland sanctuary. Together, let’s make it a home for the sweetest animals.</p><button class="primary wide" id="startGame">Let’s begin!</button><p class="hint">Drag to explore · tap to interact · progress saves automatically</p></div>';$('startGame').onclick=()=>startSanctuaryIntro(()=>{state.introSeen=true;state.guideActive=true;state.guideStep=0;save();$('intro').hidden=true;renderGuide()})}
$('coveBtn').onclick=()=>{cancelPlacement();if(isMagic()){coveTab='shop';renderCove()}};
$('clockBtn').onclick=()=>{if(lightPhase(state).night){state.dayStarted=Date.now();commit();updateClock();notify('Good morning, sanctuary!')}else renderPanel('settings')};updateClock();setInterval(updateClock,1000);
refresh();checkQuest();tick();showIntro();if(state.layoutNotice){let message=state.layoutNotice;delete state.layoutNotice;setTimeout(()=>{notify(message);save()},1500)}requestAnimationFrame(draw);
