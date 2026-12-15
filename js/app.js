/* search boxes: "a, b" finds either; a name chosen from the suggestions matches that item only */
var bbExact=new Set();
function bbNorm(s){return String(s).toLowerCase().replace(/:/g,"").trim()}
function bbMatch(name,q){const t=String(q||"").split(",").map(x=>x.trim()).filter(x=>bbNorm(x)),n=bbNorm(name);
  return !t.length||t.some(x=>bbExact.has(x)?name===x:n.includes(bbNorm(x)))} // exact only when written as the chosen name
function bbFind(name,q){return bbNorm(name).includes(bbNorm(q))} // item board searches: one plain term
// name, tab, colour, recipes [{label,out,in}]. No recipes = raw material.
const TABS=["Building Blocks","Colored Blocks","Natural Blocks","Functional Blocks","Redstone Blocks","Tools & Utilities","Combat","Food & Drinks","Ingredients","Spawn Eggs","Operator Utilities"];
const I={};const T=[[],[],[],[],[],[],[],[],[],[],[]];var BOARD=[];const PAGE=(document.body&&document.body.dataset.page)||"board";
function d(id,name,tab,col,rec){I[id]={id,name,tab,col,rec:rec||[]};T[tab].push(id)}
const R=(label,out,inp,t,tool)=>({label,out,in:inp,t,tool}); // t: c2 | c3 | s (stonecutter) | f (smelting). Omitted = auto
// 0 Building (Oak set first, in game order)
d("oak_wood","Oak Wood",0,"#6b5233",[R("4 Oak Logs",3,{oak_log:4})]);
d("stripped_oak_log","Stripped Oak Log",0,"#b8945f",[R("Strip an Oak Log",1,{oak_log:1})]);
d("stripped_oak_wood","Stripped Oak Wood",0,"#b8945f",[R("4 Stripped Logs",3,{stripped_oak_log:4}),R("Strip Oak Wood",1,{oak_wood:1})]);
d("oak_planks","Oak Planks",0,"#b8945f",[R("From Oak Log",4,{oak_log:1})]);
d("oak_stairs","Oak Stairs",0,"#a98450",[R("6 Planks",4,{oak_planks:6})]);
d("oak_slab","Oak Slab",0,"#c0a06a",[R("3 Planks",6,{oak_planks:3})]);
d("oak_fence","Oak Fence",0,"#a98450",[R("4 Planks, 2 Sticks",3,{oak_planks:4,stick:2})]);
d("oak_fence_gate","Oak Fence Gate",0,"#a98450",[R("2 Planks, 4 Sticks",1,{oak_planks:2,stick:4})]);
d("oak_door","Oak Door",0,"#a98450",[R("6 Planks",3,{oak_planks:6})]);
d("oak_trapdoor","Oak Trapdoor",0,"#a98450",[R("6 Planks",2,{oak_planks:6})]);
d("oak_pressure_plate","Oak Pressure Plate",0,"#c0a06a",[R("2 Planks",1,{oak_planks:2})]);
d("oak_button","Oak Button",0,"#c0a06a",[R("1 Plank",1,{oak_planks:1})]);
d("spruce_log","Spruce Log",2,"#3b2a17");
d("spruce_wood","Spruce Wood",0,"#3b2a17",[R("4 Spruce Logs",3,{spruce_log:4})]);
d("stripped_spruce_log","Stripped Spruce Log",0,"#7a5a36",[R("Strip a Spruce Log",1,{spruce_log:1})]);
d("stripped_spruce_wood","Stripped Spruce Wood",0,"#7a5a36",[R("4 Stripped Logs",3,{stripped_spruce_log:4}),R("Strip Spruce Wood",1,{spruce_wood:1})]);
d("spruce_planks","Spruce Planks",0,"#7a5a36",[R("From Spruce Log",4,{spruce_log:1})]);
d("spruce_stairs","Spruce Stairs",0,"#7a5a36",[R("6 Planks",4,{spruce_planks:6})]);
d("spruce_slab","Spruce Slab",0,"#7a5a36",[R("3 Planks",6,{spruce_planks:3})]);
d("spruce_fence","Spruce Fence",0,"#7a5a36",[R("4 Planks, 2 Sticks",3,{spruce_planks:4,stick:2})]);
d("spruce_fence_gate","Spruce Fence Gate",0,"#7a5a36",[R("2 Planks, 4 Sticks",1,{spruce_planks:2,stick:4})]);
d("spruce_door","Spruce Door",0,"#7a5a36",[R("6 Planks",3,{spruce_planks:6})]);
d("spruce_trapdoor","Spruce Trapdoor",0,"#7a5a36",[R("6 Planks",2,{spruce_planks:6})]);
d("spruce_pressure_plate","Spruce Pressure Plate",0,"#7a5a36",[R("2 Planks",1,{spruce_planks:2})]);
d("spruce_button","Spruce Button",0,"#7a5a36",[R("1 Plank",1,{spruce_planks:1})]);
d("birch_log","Birch Log",2,"#d8d4c8");
d("birch_wood","Birch Wood",0,"#d8d4c8",[R("4 Birch Logs",3,{birch_log:4})]);
d("stripped_birch_log","Stripped Birch Log",0,"#c8b777",[R("Strip a Birch Log",1,{birch_log:1})]);
d("stripped_birch_wood","Stripped Birch Wood",0,"#c8b777",[R("4 Stripped Logs",3,{stripped_birch_log:4}),R("Strip Birch Wood",1,{birch_wood:1})]);
d("birch_planks","Birch Planks",0,"#c8b777",[R("From Birch Log",4,{birch_log:1})]);
d("birch_stairs","Birch Stairs",0,"#c8b777",[R("6 Planks",4,{birch_planks:6})]);
d("birch_slab","Birch Slab",0,"#c8b777",[R("3 Planks",6,{birch_planks:3})]);
d("birch_fence","Birch Fence",0,"#c8b777",[R("4 Planks, 2 Sticks",3,{birch_planks:4,stick:2})]);
d("birch_fence_gate","Birch Fence Gate",0,"#c8b777",[R("2 Planks, 4 Sticks",1,{birch_planks:2,stick:4})]);
d("birch_door","Birch Door",0,"#c8b777",[R("6 Planks",3,{birch_planks:6})]);
d("birch_trapdoor","Birch Trapdoor",0,"#c8b777",[R("6 Planks",2,{birch_planks:6})]);
d("birch_pressure_plate","Birch Pressure Plate",0,"#c8b777",[R("2 Planks",1,{birch_planks:2})]);
d("birch_button","Birch Button",0,"#c8b777",[R("1 Plank",1,{birch_planks:1})]);
d("jungle_log","Jungle Log",2,"#58461f");
d("jungle_wood","Jungle Wood",0,"#58461f",[R("4 Jungle Logs",3,{jungle_log:4})]);
d("stripped_jungle_log","Stripped Jungle Log",0,"#a8774f",[R("Strip a Jungle Log",1,{jungle_log:1})]);
d("stripped_jungle_wood","Stripped Jungle Wood",0,"#a8774f",[R("4 Stripped Logs",3,{stripped_jungle_log:4}),R("Strip Jungle Wood",1,{jungle_wood:1})]);
d("jungle_planks","Jungle Planks",0,"#a8774f",[R("From Jungle Log",4,{jungle_log:1})]);
d("jungle_stairs","Jungle Stairs",0,"#a8774f",[R("6 Planks",4,{jungle_planks:6})]);
d("jungle_slab","Jungle Slab",0,"#a8774f",[R("3 Planks",6,{jungle_planks:3})]);
d("jungle_fence","Jungle Fence",0,"#a8774f",[R("4 Planks, 2 Sticks",3,{jungle_planks:4,stick:2})]);
d("jungle_fence_gate","Jungle Fence Gate",0,"#a8774f",[R("2 Planks, 4 Sticks",1,{jungle_planks:2,stick:4})]);
d("jungle_door","Jungle Door",0,"#a8774f",[R("6 Planks",3,{jungle_planks:6})]);
d("jungle_trapdoor","Jungle Trapdoor",0,"#a8774f",[R("6 Planks",2,{jungle_planks:6})]);
d("jungle_pressure_plate","Jungle Pressure Plate",0,"#a8774f",[R("2 Planks",1,{jungle_planks:2})]);
d("jungle_button","Jungle Button",0,"#a8774f",[R("1 Plank",1,{jungle_planks:1})]);
d("acacia_log","Acacia Log",2,"#4e4a45");
d("acacia_wood","Acacia Wood",0,"#4e4a45",[R("4 Acacia Logs",3,{acacia_log:4})]);
d("stripped_acacia_log","Stripped Acacia Log",0,"#a8532f",[R("Strip an Acacia Log",1,{acacia_log:1})]);
d("stripped_acacia_wood","Stripped Acacia Wood",0,"#a8532f",[R("4 Stripped Logs",3,{stripped_acacia_log:4}),R("Strip Acacia Wood",1,{acacia_wood:1})]);
d("acacia_planks","Acacia Planks",0,"#a8532f",[R("From Acacia Log",4,{acacia_log:1})]);
d("acacia_stairs","Acacia Stairs",0,"#a8532f",[R("6 Planks",4,{acacia_planks:6})]);
d("acacia_slab","Acacia Slab",0,"#a8532f",[R("3 Planks",6,{acacia_planks:3})]);
d("acacia_fence","Acacia Fence",0,"#a8532f",[R("4 Planks, 2 Sticks",3,{acacia_planks:4,stick:2})]);
d("acacia_fence_gate","Acacia Fence Gate",0,"#a8532f",[R("2 Planks, 4 Sticks",1,{acacia_planks:2,stick:4})]);
d("acacia_door","Acacia Door",0,"#a8532f",[R("6 Planks",3,{acacia_planks:6})]);
d("acacia_trapdoor","Acacia Trapdoor",0,"#a8532f",[R("6 Planks",2,{acacia_planks:6})]);
d("acacia_pressure_plate","Acacia Pressure Plate",0,"#a8532f",[R("2 Planks",1,{acacia_planks:2})]);
d("acacia_button","Acacia Button",0,"#a8532f",[R("1 Plank",1,{acacia_planks:1})]);
d("dark_oak_log","Dark Oak Log",2,"#2f2315");
d("dark_oak_wood","Dark Oak Wood",0,"#2f2315",[R("4 Dark Oak Logs",3,{dark_oak_log:4})]);
d("stripped_dark_oak_log","Stripped Dark Oak Log",0,"#4b3621",[R("Strip a Dark Oak Log",1,{dark_oak_log:1})]);
d("stripped_dark_oak_wood","Stripped Dark Oak Wood",0,"#4b3621",[R("4 Stripped Logs",3,{stripped_dark_oak_log:4}),R("Strip Dark Oak Wood",1,{dark_oak_wood:1})]);
d("dark_oak_planks","Dark Oak Planks",0,"#4b3621",[R("From Dark Oak Log",4,{dark_oak_log:1})]);
d("dark_oak_stairs","Dark Oak Stairs",0,"#4b3621",[R("6 Planks",4,{dark_oak_planks:6})]);
d("dark_oak_slab","Dark Oak Slab",0,"#4b3621",[R("3 Planks",6,{dark_oak_planks:3})]);
d("dark_oak_fence","Dark Oak Fence",0,"#4b3621",[R("4 Planks, 2 Sticks",3,{dark_oak_planks:4,stick:2})]);
d("dark_oak_fence_gate","Dark Oak Fence Gate",0,"#4b3621",[R("2 Planks, 4 Sticks",1,{dark_oak_planks:2,stick:4})]);
d("dark_oak_door","Dark Oak Door",0,"#4b3621",[R("6 Planks",3,{dark_oak_planks:6})]);
d("dark_oak_trapdoor","Dark Oak Trapdoor",0,"#4b3621",[R("6 Planks",2,{dark_oak_planks:6})]);
d("dark_oak_pressure_plate","Dark Oak Pressure Plate",0,"#4b3621",[R("2 Planks",1,{dark_oak_planks:2})]);
d("dark_oak_button","Dark Oak Button",0,"#4b3621",[R("1 Plank",1,{dark_oak_planks:1})]);
d("mangrove_log","Mangrove Log",2,"#4a3d22");
d("mangrove_wood","Mangrove Wood",0,"#4a3d22",[R("4 Mangrove Logs",3,{mangrove_log:4})]);
d("stripped_mangrove_log","Stripped Mangrove Log",0,"#8a3a35",[R("Strip a Mangrove Log",1,{mangrove_log:1})]);
d("stripped_mangrove_wood","Stripped Mangrove Wood",0,"#8a3a35",[R("4 Stripped Logs",3,{stripped_mangrove_log:4}),R("Strip Mangrove Wood",1,{mangrove_wood:1})]);
d("mangrove_planks","Mangrove Planks",0,"#8a3a35",[R("From Mangrove Log",4,{mangrove_log:1})]);
d("mangrove_stairs","Mangrove Stairs",0,"#8a3a35",[R("6 Planks",4,{mangrove_planks:6})]);
d("mangrove_slab","Mangrove Slab",0,"#8a3a35",[R("3 Planks",6,{mangrove_planks:3})]);
d("mangrove_fence","Mangrove Fence",0,"#8a3a35",[R("4 Planks, 2 Sticks",3,{mangrove_planks:4,stick:2})]);
d("mangrove_fence_gate","Mangrove Fence Gate",0,"#8a3a35",[R("2 Planks, 4 Sticks",1,{mangrove_planks:2,stick:4})]);
d("mangrove_door","Mangrove Door",0,"#8a3a35",[R("6 Planks",3,{mangrove_planks:6})]);
d("mangrove_trapdoor","Mangrove Trapdoor",0,"#8a3a35",[R("6 Planks",2,{mangrove_planks:6})]);
d("mangrove_pressure_plate","Mangrove Pressure Plate",0,"#8a3a35",[R("2 Planks",1,{mangrove_planks:2})]);
d("mangrove_button","Mangrove Button",0,"#8a3a35",[R("1 Plank",1,{mangrove_planks:1})]);
d("stone_bricks","Stone Bricks",0,"#7d7d7d",[R("4 Stone",4,{stone:4}),R("1 Stone",1,{stone:1},"s")]);
d("glass","Glass",0,"#a9d9e8",[R("Smelt Sand",1,{sand:1}),R("Raw Material",1,{},"r")]);
d("bricks","Bricks",0,"#9b4a3c",[R("From Brick items",1,{brick:4})]);
d("stone_slab","Stone Slab",0,"#8a8a8a",[R("3 Stone",6,{stone:3}),R("1 Stone",2,{stone:1},"s")]);
// 1 Colored
d("white_wool","White Wool",1,"#ececec",[R("4 String",1,{string:4})]);
d("red_wool","Red Wool",1,"#b02e26",[R("Wool + Red Dye",1,{white_wool:1,red_dye:1})]);
d("white_carpet","White Carpet",1,"#f4f4f4",[R("2 Wool",3,{white_wool:2})]);
d("red_dye","Red Dye",1,"#d6402f",[R("Poppy",1,{poppy:1}),R("Beetroot",1,{beetroot:1})]);
d("terracotta","Terracotta",1,"#9a5b3f",[R("Smelt Clay Block",1,{clay_ball:4})]);
// 2 Natural
[["oak_log","Oak Log","#6b5233"],["cobblestone","Cobblestone","#767676"],["sand","Sand","#e0d49a"],["clay_ball","Clay Ball","#9fa6b5"],["poppy","Poppy","#d03030"],["beetroot","Beetroot","#8c1c2b"],["sugar_cane","Sugar Cane","#8cc060"],["pumpkin","Pumpkin","#d98324"],["bamboo","Bamboo","#7da83a"],["raw_iron","Raw Iron","#c9a58c"],["raw_gold","Raw Gold","#e6c040"]].forEach(a=>d(a[0],a[1],2,a[2]));
d("stone","Stone",2,"#8c8c8c",[R("Smelt Cobblestone",1,{cobblestone:1}),R("Raw Material",1,{},"r")]);
// 3 Functional
d("carved_pumpkin","Carved Pumpkin",3,"#d98324",[R("Shears on Pumpkin",1,{pumpkin:1},"i","Shears")]);
d("crafting_table","Crafting Table",3,"#8a5a2b",[R("4 Planks",1,{oak_planks:4})]);
d("chest","Chest",3,"#a8741f",[R("8 Planks",1,{oak_planks:8})]);
d("furnace","Furnace",3,"#6e6e6e",[R("8 Cobblestone",1,{cobblestone:8})]);
d("barrel","Barrel",3,"#7a5a33",[R("6 Planks + 2 Slabs",1,{oak_planks:6,oak_slab:2})]);
d("torch","Torch",3,"#e8a417",[R("Coal + Stick",4,{coal:1,stick:1}),R("Charcoal + Stick",4,{charcoal:1,stick:1})]);
// 4 Redstone
d("redstone","Redstone Dust",4,"#c4130f");
d("redstone_torch","Redstone Torch",4,"#d1291f",[R("Redstone + Stick",1,{redstone:1,stick:1})]);
d("lever","Lever",4,"#8a8a8a",[R("Stick + Cobblestone",1,{stick:1,cobblestone:1})]);
d("repeater","Repeater",4,"#a09890",[R("Torch ×2, Redstone, 3 Stone",1,{redstone_torch:2,redstone:1,stone:3})]);
d("piston","Piston",4,"#a08a60",[R("Standard",1,{oak_planks:3,cobblestone:4,iron_ingot:1,redstone:1})]);
d("hopper","Hopper",4,"#4a4a4a",[R("5 Iron + Chest",1,{iron_ingot:5,chest:1})]);
// 5 Tools
d("stick","Stick",5,"#8a6a3a",[R("2 Planks",4,{oak_planks:2}),R("2 Bamboo",1,{bamboo:2}),R("2 Spruce Planks",4,{spruce_planks:2}),R("2 Birch Planks",4,{birch_planks:2}),R("2 Jungle Planks",4,{jungle_planks:2}),R("2 Acacia Planks",4,{acacia_planks:2}),R("2 Dark Oak Planks",4,{dark_oak_planks:2}),R("2 Mangrove Planks",4,{mangrove_planks:2})]);
d("wood_pickaxe","Wooden Pickaxe",5,"#a98450",[R("3 Planks, 2 Sticks",1,{oak_planks:3,stick:2})]);
d("iron_pickaxe","Iron Pickaxe",5,"#d8d8d8",[R("3 Iron, 2 Sticks",1,{iron_ingot:3,stick:2})]);
d("diamond_pickaxe","Diamond Pickaxe",5,"#3fd0c8",[R("3 Diamond, 2 Sticks",1,{diamond:3,stick:2})]);
d("bucket","Bucket",5,"#c8c8c8",[R("3 Iron",1,{iron_ingot:3})]);
d("shears","Shears",5,"#bcbcbc",[R("2 Iron",1,{iron_ingot:2})]);
// 6 Combat
d("iron_sword","Iron Sword",6,"#d8d8d8",[R("2 Iron, 1 Stick",1,{iron_ingot:2,stick:1})]);
d("diamond_sword","Diamond Sword",6,"#3fd0c8",[R("2 Diamond, 1 Stick",1,{diamond:2,stick:1})]);
d("bow","Bow",6,"#a47a3a",[R("3 Sticks, 3 String",1,{stick:3,string:3})]);
d("arrow","Arrow",6,"#9a9a9a",[R("Flint, Stick, Feather",4,{flint:1,stick:1,feather:1})]);
d("shield","Shield",6,"#8f6a3a",[R("6 Planks, 1 Iron",1,{oak_planks:6,iron_ingot:1})]);
// 7 Food
d("bread","Bread",7,"#c9923a",[R("3 Wheat",1,{wheat:3})]);
d("cookie","Cookie",7,"#c07a2e",[R("2 Wheat, 1 Cocoa",8,{wheat:2,cocoa:1})]);
d("cake","Cake",7,"#f0e0d0",[R("3 Milk, 2 Sugar, Egg, 3 Wheat",1,{milk_bucket:3,sugar:2,egg:1,wheat:3})]);
d("apple","Apple",7,"#d3322a");
d("golden_apple","Golden Apple",7,"#f2c431",[R("8 Gold + Apple",1,{gold_ingot:8,apple:1})]);
d("pumpkin_pie","Pumpkin Pie",7,"#d4802a",[R("Pumpkin, Sugar, Egg",1,{pumpkin:1,sugar:1,egg:1})]);
d("milk_bucket","Milk Bucket",7,"#e8e8f0");
d("egg","Egg",7,"#e8d8b0");
// 8 Ingredients
d("iron_ingot","Iron Ingot",8,"#d0d0d0",[R("Smelt Raw Iron",1,{raw_iron:1})]);
d("gold_ingot","Gold Ingot",8,"#f0c93a",[R("Smelt Raw Gold",1,{raw_gold:1})]);
d("diamond","Diamond",8,"#3fd0c8");
d("coal","Coal",8,"#2e2e2e");
d("charcoal","Charcoal",8,"#3d3a36",[R("Smelt Oak Log",1,{oak_log:1})]);
d("string","String",8,"#e8e8e8");d("feather","Feather",8,"#f0f0f0");d("flint","Flint",8,"#505050");
d("wheat","Wheat",8,"#d4b64a");d("cocoa","Cocoa Beans",8,"#6b3f1d");
d("sugar","Sugar",8,"#f6f6f6",[R("Sugar Cane",1,{sugar_cane:1})]);
d("brick","Brick",8,"#b0553f",[R("Smelt Clay Ball",1,{clay_ball:1})]);
// dirt-type blocks + tool interactions (right-click with a tool; the tool is not used up)
[["dirt","Dirt","#86603b"],["grass_block","Grass Block","#5f9a3c"],["coarse_dirt","Coarse Dirt","#79553a"],["podzol","Podzol","#6b4a2a"],["mycelium","Mycelium","#6f6275"]].forEach(a=>d(a[0],a[1],2,a[2]));
d("dirt_path","Dirt Path",2,"#a88b4a",["dirt","grass_block","coarse_dirt","podzol","mycelium"].map(k=>R("Shovel on "+I[k].name,1,{[k]:1},"i","Shovel")).concat([R("Raw Material",1,{},"r")]));
d("farmland","Farmland",2,"#6a4325",[R("Hoe on Dirt",1,{dirt:1},"i","Hoe"),R("Hoe on Grass Block",1,{grass_block:1},"i","Hoe"),R("Hoe on Dirt Path",1,{dirt_path:1},"i","Hoe")]);
d("coal_block","Block of Coal",8,"#1c1c1c",[R("9 Coal",1,{coal:9})]);d("blaze_rod","Blaze Rod",8,"#e9a21a");d("lava_bucket","Lava Bucket",8,"#d9561a");

const TEX={"oak_log": "textures/building/oak_log.png", "oak_wood": "textures/building/oak_wood.png", "stripped_oak_log": "textures/building/stripped_oak_log.png", "stripped_oak_wood": "textures/building/stripped_oak_wood.png", "oak_planks": "textures/building/oak_planks.png", "oak_stairs": "textures/building/oak_stairs.png", "oak_slab": "textures/building/oak_slab.png", "oak_fence": "textures/building/oak_fence.png", "oak_fence_gate": "textures/building/oak_fence_gate.png", "oak_door": "textures/building/oak_door.png", "oak_trapdoor": "textures/building/oak_trapdoor.png", "oak_pressure_plate": "textures/building/oak_pressure_plate.png", "oak_button": "textures/building/oak_button.png"};
Object.assign(TEX,{"spruce_log": "textures/building/spruce_log.png", "spruce_wood": "textures/building/spruce_wood.png", "stripped_spruce_log": "textures/building/stripped_spruce_log.png", "stripped_spruce_wood": "textures/building/stripped_spruce_wood.png", "spruce_planks": "textures/building/spruce_planks.png", "spruce_stairs": "textures/building/spruce_stairs.png", "spruce_slab": "textures/building/spruce_slab.png", "spruce_fence": "textures/building/spruce_fence.png", "spruce_fence_gate": "textures/building/spruce_fence_gate.png", "spruce_door": "textures/building/spruce_door.png", "spruce_trapdoor": "textures/building/spruce_trapdoor.png", "spruce_pressure_plate": "textures/building/spruce_pressure_plate.png", "spruce_button": "textures/building/spruce_button.png"});
for(const k in TEX)I[k].img=TEX[k];
Object.assign(TEX,{"birch_log": "textures/building/birch_log.png", "birch_wood": "textures/building/birch_wood.png", "stripped_birch_log": "textures/building/stripped_birch_log.png", "stripped_birch_wood": "textures/building/stripped_birch_wood.png", "birch_planks": "textures/building/birch_planks.png", "birch_stairs": "textures/building/birch_stairs.png", "birch_slab": "textures/building/birch_slab.png", "birch_fence": "textures/building/birch_fence.png", "birch_fence_gate": "textures/building/birch_fence_gate.png", "birch_door": "textures/building/birch_door.png", "birch_trapdoor": "textures/building/birch_trapdoor.png", "birch_pressure_plate": "textures/building/birch_pressure_plate.png", "birch_button": "textures/building/birch_button.png"});
for(const k in TEX)I[k].img=TEX[k];
Object.assign(TEX,{"jungle_log": "textures/building/jungle_log.png", "jungle_wood": "textures/building/jungle_wood.png", "stripped_jungle_log": "textures/building/stripped_jungle_log.png", "stripped_jungle_wood": "textures/building/stripped_jungle_wood.png", "jungle_planks": "textures/building/jungle_planks.png", "jungle_stairs": "textures/building/jungle_stairs.png", "jungle_slab": "textures/building/jungle_slab.png", "jungle_fence": "textures/building/jungle_fence.png", "jungle_fence_gate": "textures/building/jungle_fence_gate.png", "jungle_door": "textures/building/jungle_door.png", "jungle_trapdoor": "textures/building/jungle_trapdoor.png", "jungle_pressure_plate": "textures/building/jungle_pressure_plate.png", "jungle_button": "textures/building/jungle_button.png"});
for(const k in TEX)I[k].img=TEX[k];
Object.assign(TEX,{"acacia_log": "textures/building/acacia_log.png", "acacia_wood": "textures/building/acacia_wood.png", "stripped_acacia_log": "textures/building/stripped_acacia_log.png", "stripped_acacia_wood": "textures/building/stripped_acacia_wood.png", "acacia_planks": "textures/building/acacia_planks.png", "acacia_stairs": "textures/building/acacia_stairs.png", "acacia_slab": "textures/building/acacia_slab.png", "acacia_fence": "textures/building/acacia_fence.png", "acacia_fence_gate": "textures/building/acacia_fence_gate.png", "acacia_door": "textures/building/acacia_door.png", "acacia_trapdoor": "textures/building/acacia_trapdoor.png", "acacia_pressure_plate": "textures/building/acacia_pressure_plate.png", "acacia_button": "textures/building/acacia_button.png"});
for(const k in TEX)I[k].img=TEX[k];
Object.assign(TEX,{"dark_oak_log": "textures/building/dark_oak_log.png", "dark_oak_wood": "textures/building/dark_oak_wood.png", "stripped_dark_oak_log": "textures/building/stripped_dark_oak_log.png", "stripped_dark_oak_wood": "textures/building/stripped_dark_oak_wood.png", "dark_oak_planks": "textures/building/dark_oak_planks.png", "dark_oak_stairs": "textures/building/dark_oak_stairs.png", "dark_oak_slab": "textures/building/dark_oak_slab.png", "dark_oak_fence": "textures/building/dark_oak_fence.png", "dark_oak_fence_gate": "textures/building/dark_oak_fence_gate.png", "dark_oak_door": "textures/building/dark_oak_door.png", "dark_oak_trapdoor": "textures/building/dark_oak_trapdoor.png", "dark_oak_pressure_plate": "textures/building/dark_oak_pressure_plate.png", "dark_oak_button": "textures/building/dark_oak_button.png"});
for(const k in TEX)I[k].img=TEX[k];
Object.assign(TEX,{"mangrove_log": "textures/building/mangrove_log.png", "mangrove_wood": "textures/building/mangrove_wood.png", "stripped_mangrove_log": "textures/building/stripped_mangrove_log.png", "stripped_mangrove_wood": "textures/building/stripped_mangrove_wood.png", "mangrove_planks": "textures/building/mangrove_planks.png", "mangrove_stairs": "textures/building/mangrove_stairs.png", "mangrove_slab": "textures/building/mangrove_slab.png", "mangrove_fence": "textures/building/mangrove_fence.png", "mangrove_fence_gate": "textures/building/mangrove_fence_gate.png", "mangrove_door": "textures/building/mangrove_door.png", "mangrove_trapdoor": "textures/building/mangrove_trapdoor.png", "mangrove_pressure_plate": "textures/building/mangrove_pressure_plate.png", "mangrove_button": "textures/building/mangrove_button.png"});
for(const k in TEX)I[k].img=TEX[k];
Object.assign(TEX,{"apple":"textures/items/apple.png","arrow":"textures/items/arrow.png","bamboo":"textures/items/bamboo.png","barrel":"textures/items/barrel.png","beetroot":"textures/items/beetroot.png","blaze_rod":"textures/items/blaze_rod.png","bow":"textures/items/bow.png","bread":"textures/items/bread.png","brick":"textures/items/brick.png","bricks":"textures/items/bricks.png","bucket":"textures/items/bucket.png","cake":"textures/items/cake.png","carved_pumpkin":"textures/items/carved_pumpkin.png","charcoal":"textures/items/charcoal.png","chest":"textures/items/chest.png","clay_ball":"textures/items/clay_ball.png","coal":"textures/items/coal.png","coal_block":"textures/items/coal_block.png","coarse_dirt":"textures/items/coarse_dirt.png","cobblestone":"textures/items/cobblestone.png","cocoa":"textures/items/cocoa.png","cookie":"textures/items/cookie.png","crafting_table":"textures/items/crafting_table.png","diamond":"textures/items/diamond.png","diamond_pickaxe":"textures/items/diamond_pickaxe.png","diamond_sword":"textures/items/diamond_sword.png","dirt":"textures/items/dirt.png","dirt_path":"textures/items/dirt_path.png","egg":"textures/items/egg.png","farmland":"textures/items/farmland.png","feather":"textures/items/feather.png","flint":"textures/items/flint.png","furnace":"textures/items/furnace.png","glass":"textures/items/glass.png","gold_ingot":"textures/items/gold_ingot.png","golden_apple":"textures/items/golden_apple.png","grass_block":"textures/items/grass_block.png","hopper":"textures/items/hopper.png","iron_ingot":"textures/items/iron_ingot.png","iron_pickaxe":"textures/items/iron_pickaxe.png","iron_sword":"textures/items/iron_sword.png","lava_bucket":"textures/items/lava_bucket.png","lever":"textures/items/lever.png","milk_bucket":"textures/items/milk_bucket.png","mycelium":"textures/items/mycelium.png","piston":"textures/items/piston.png","podzol":"textures/items/podzol.png","poppy":"textures/items/poppy.png","pumpkin":"textures/items/pumpkin.png","pumpkin_pie":"textures/items/pumpkin_pie.png","raw_gold":"textures/items/raw_gold.png","raw_iron":"textures/items/raw_iron.png","red_dye":"textures/items/red_dye.png","red_wool":"textures/items/red_wool.png","redstone":"textures/items/redstone.png","redstone_torch":"textures/items/redstone_torch.png","repeater":"textures/items/repeater.png","sand":"textures/items/sand.png","shears":"textures/items/shears.png","shield":"textures/items/shield.png","stick":"textures/items/stick.png","stone":"textures/items/stone.png","stone_bricks":"textures/items/stone_bricks.png","stone_slab":"textures/items/stone_slab.png","string":"textures/items/string.png","sugar":"textures/items/sugar.png","sugar_cane":"textures/items/sugar_cane.png","terracotta":"textures/items/terracotta.png","torch":"textures/items/torch.png","wheat":"textures/items/wheat.png","white_carpet":"textures/items/white_carpet.png","white_wool":"textures/items/white_wool.png","wood_pickaxe":"textures/items/wood_pickaxe.png"});for(const k in TEX)if(I[k])I[k].img=TEX[k];
const MANGROVE=["mangrove_log", "mangrove_wood", "stripped_mangrove_log", "stripped_mangrove_wood", "mangrove_planks", "mangrove_stairs", "mangrove_slab", "mangrove_fence", "mangrove_fence_gate", "mangrove_door", "mangrove_trapdoor", "mangrove_pressure_plate", "mangrove_button"];
const DARK_OAK=["dark_oak_log", "dark_oak_wood", "stripped_dark_oak_log", "stripped_dark_oak_wood", "dark_oak_planks", "dark_oak_stairs", "dark_oak_slab", "dark_oak_fence", "dark_oak_fence_gate", "dark_oak_door", "dark_oak_trapdoor", "dark_oak_pressure_plate", "dark_oak_button"];
const ACACIA=["acacia_log", "acacia_wood", "stripped_acacia_log", "stripped_acacia_wood", "acacia_planks", "acacia_stairs", "acacia_slab", "acacia_fence", "acacia_fence_gate", "acacia_door", "acacia_trapdoor", "acacia_pressure_plate", "acacia_button"];
const JUNGLE=["jungle_log", "jungle_wood", "stripped_jungle_log", "stripped_jungle_wood", "jungle_planks", "jungle_stairs", "jungle_slab", "jungle_fence", "jungle_fence_gate", "jungle_door", "jungle_trapdoor", "jungle_pressure_plate", "jungle_button"];
const BIRCH=["birch_log", "birch_wood", "stripped_birch_log", "stripped_birch_wood", "birch_planks", "birch_stairs", "birch_slab", "birch_fence", "birch_fence_gate", "birch_door", "birch_trapdoor", "birch_pressure_plate", "birch_button"];
const SPRUCE=["spruce_log", "spruce_wood", "stripped_spruce_log", "stripped_spruce_wood", "spruce_planks", "spruce_stairs", "spruce_slab", "spruce_fence", "spruce_fence_gate", "spruce_door", "spruce_trapdoor", "spruce_pressure_plate", "spruce_button"];
const OAK=["oak_log", "oak_wood", "stripped_oak_log", "stripped_oak_wood", "oak_planks", "oak_stairs", "oak_slab", "oak_fence", "oak_fence_gate", "oak_door", "oak_trapdoor", "oak_pressure_plate", "oak_button"];
T[0]=[...OAK,...SPRUCE,...BIRCH,...JUNGLE,...ACACIA,...DARK_OAK,...MANGROVE,...T[0].filter(x=>![...OAK,...SPRUCE,...BIRCH,...JUNGLE,...ACACIA,...DARK_OAK,...MANGROVE].includes(x))];
// ===== Expanded catalogue. These items have no PNG yet, so they show as coloured tiles (add textures later, see README) =====
(function(){
const X=(id,name,tab,col,rec,stack)=>{if(I[id])return;d(id,name,tab,col,rec||[]);if(stack)I[id].stack=stack};
const raw=(id,name,tab,col,stack)=>X(id,name,tab,col,[],stack);
const rr=R; // R(label,out,in,type,tool)  type: c3 = crafting, s = stonecutter, f = smelting
// --- new raw materials
[["gravel","Gravel",2,"#857f7c"],["obsidian","Obsidian",2,"#15101f"],["red_mushroom","Red Mushroom",2,"#d03a38"],["brown_mushroom","Brown Mushroom",2,"#8e6a4e"],
 ["potato","Potato",2,"#c9a45a"],["carrot","Carrot",2,"#ee8a1d"],["melon_slice","Melon Slice",2,"#e0504a"],["cactus","Cactus",2,"#4c8a35"],
 ["dandelion","Dandelion",2,"#f2dc3a"],["orange_tulip","Orange Tulip",2,"#e3862d"],["allium","Allium",2,"#b77cd0"],["blue_orchid","Blue Orchid",2,"#37a8d8"],
 ["pink_tulip","Pink Tulip",2,"#eba6c8"],["azure_bluet","Azure Bluet",2,"#e3e6e0"]].forEach(a=>raw(...a));
[["bone_meal","Bone Meal",8,"#e8e6dc"],["lapis_lazuli","Lapis Lazuli",8,"#2f4fa8"],["ink_sac","Ink Sac",8,"#202030"],["leather","Leather",8,"#a0603a"],
 ["quartz","Nether Quartz",8,"#e8e2d6"],["slime_ball","Slime Ball",8,"#7ec85a"],["glowstone_dust","Glowstone Dust",8,"#e8b04a"],["gunpowder","Gunpowder",8,"#555555"],
 ["raw_beef","Raw Beef",7,"#b8423a"],["raw_porkchop","Raw Porkchop",7,"#e08a86"],["raw_chicken","Raw Chicken",7,"#e8b9a0"],["raw_mutton","Raw Mutton",7,"#b5524a"],
 ["raw_cod","Raw Cod",7,"#b79b78"],["raw_salmon","Raw Salmon",7,"#c4584a"]].forEach(a=>raw(...a));
raw("ender_pearl","Ender Pearl",8,"#1f6a5a",16);
// --- ingredients
X("iron_nugget","Iron Nugget",8,"#c8c8c8",[rr("1 Iron Ingot",9,{iron_ingot:1})]);
X("gold_nugget","Gold Nugget",8,"#f0c93a",[rr("1 Gold Ingot",9,{gold_ingot:1})]);
X("iron_block","Block of Iron",8,"#d8d8d8",[rr("9 Iron Ingots",1,{iron_ingot:9})]);
X("gold_block","Block of Gold",8,"#f0c93a",[rr("9 Gold Ingots",1,{gold_ingot:9})]);
X("diamond_block","Block of Diamond",8,"#4fe0d6",[rr("9 Diamonds",1,{diamond:9})]);
X("redstone_block","Block of Redstone",4,"#a8140f",[rr("9 Redstone",1,{redstone:9})]);
X("paper","Paper",8,"#f0efe6",[rr("3 Sugar Cane",3,{sugar_cane:3},"c3")]);
X("book","Book",8,"#8a4a2a",[rr("3 Paper + Leather",1,{paper:3,leather:1})]);
X("bowl","Bowl",8,"#7a5a33",[rr("3 Planks",4,{oak_planks:3},"c3")]);
X("glowstone","Glowstone",4,"#e8b04a",[rr("4 Glowstone Dust",1,{glowstone_dust:4})]);
X("slime_block","Slime Block",4,"#7ec85a",[rr("9 Slime Balls",1,{slime_ball:9})]);
// --- building
X("smooth_stone","Smooth Stone",0,"#9a9a9a",[rr("Smelt Stone",1,{stone:1})]);
X("sandstone","Sandstone",0,"#dccf96",[rr("4 Sand",1,{sand:4})]);
X("sandstone_stairs","Sandstone Stairs",0,"#dccf96",[rr("6 Sandstone",4,{sandstone:6}),rr("Stonecutter",1,{sandstone:1},"s")]);
X("sandstone_slab","Sandstone Slab",0,"#dccf96",[rr("3 Sandstone",6,{sandstone:3}),rr("Stonecutter",2,{sandstone:1},"s")]);
X("hay_bale","Hay Bale",0,"#c9a227",[rr("9 Wheat",1,{wheat:9})]);
X("glass_pane","Glass Pane",0,"#c0e4ee",[rr("6 Glass",16,{glass:6})]);
X("iron_bars","Iron Bars",0,"#8a8a8a",[rr("6 Iron Ingots",16,{iron_ingot:6})]);
X("stone_stairs","Stone Stairs",0,"#8a8a8a",[rr("6 Stone",4,{stone:6}),rr("Stonecutter",1,{stone:1},"s")]);
X("cobblestone_stairs","Cobblestone Stairs",0,"#767676",[rr("6 Cobblestone",4,{cobblestone:6}),rr("Stonecutter",1,{cobblestone:1},"s")]);
X("cobblestone_slab","Cobblestone Slab",0,"#767676",[rr("3 Cobblestone",6,{cobblestone:3}),rr("Stonecutter",2,{cobblestone:1},"s")]);
X("cobblestone_wall","Cobblestone Wall",0,"#767676",[rr("6 Cobblestone",6,{cobblestone:6}),rr("Stonecutter",1,{cobblestone:1},"s")]);
X("stone_brick_stairs","Stone Brick Stairs",0,"#7d7d7d",[rr("6 Stone Bricks",4,{stone_bricks:6}),rr("Stonecutter (Stone Bricks)",1,{stone_bricks:1},"s"),rr("Stonecutter (Stone)",1,{stone:1},"s")]);
X("stone_brick_slab","Stone Brick Slab",0,"#7d7d7d",[rr("3 Stone Bricks",6,{stone_bricks:3}),rr("Stonecutter (Stone Bricks)",2,{stone_bricks:1},"s"),rr("Stonecutter (Stone)",2,{stone:1},"s")]);
X("stone_brick_wall","Stone Brick Wall",0,"#7d7d7d",[rr("6 Stone Bricks",6,{stone_bricks:6}),rr("Stonecutter (Stone Bricks)",1,{stone_bricks:1},"s"),rr("Stonecutter (Stone)",1,{stone:1},"s")]);
X("brick_stairs","Brick Stairs",0,"#9b4a3c",[rr("6 Bricks",4,{bricks:6})]);
X("brick_slab","Brick Slab",0,"#9b4a3c",[rr("3 Bricks",6,{bricks:3})]);
X("brick_wall","Brick Wall",0,"#9b4a3c",[rr("6 Bricks",6,{bricks:6})]);
X("iron_door","Iron Door",3,"#c8c8c8",[rr("6 Iron Ingots",3,{iron_ingot:6})]);
X("iron_trapdoor","Iron Trapdoor",3,"#c8c8c8",[rr("4 Iron Ingots",1,{iron_ingot:4})]);
// --- colours (dyes, wool, carpet, terracotta, stained glass)
const COL=[["white","White","#f0f0f0"],["orange","Orange","#f9801d"],["magenta","Magenta","#c74ebd"],["light_blue","Light Blue","#3ab3da"],["yellow","Yellow","#fed83d"],["lime","Lime","#80c71f"],["pink","Pink","#f38baa"],["gray","Gray","#474f52"],["light_gray","Light Gray","#9d9d97"],["cyan","Cyan","#169c9c"],["purple","Purple","#8932b8"],["blue","Blue","#3c44aa"],["brown","Brown","#835432"],["green","Green","#5e7c16"],["red","Red","#b02e26"],["black","Black","#1d1d21"]];
const DYE={
 white:[rr("Bone Meal",1,{bone_meal:1})],
 orange:[rr("Orange Tulip",1,{orange_tulip:1}),rr("Red + Yellow Dye",2,{red_dye:1,yellow_dye:1})],
 magenta:[rr("Allium",1,{allium:1}),rr("Purple + Pink Dye",2,{purple_dye:1,pink_dye:1})],
 light_blue:[rr("Blue Orchid",1,{blue_orchid:1}),rr("Blue + White Dye",2,{blue_dye:1,white_dye:1})],
 yellow:[rr("Dandelion",1,{dandelion:1})],
 lime:[rr("Green + White Dye",2,{green_dye:1,white_dye:1})],
 pink:[rr("Pink Tulip",1,{pink_tulip:1}),rr("Red + White Dye",2,{red_dye:1,white_dye:1})],
 gray:[rr("Black + White Dye",2,{black_dye:1,white_dye:1})],
 light_gray:[rr("Azure Bluet",1,{azure_bluet:1}),rr("Gray + White Dye",2,{gray_dye:1,white_dye:1})],
 cyan:[rr("Blue + Green Dye",2,{blue_dye:1,green_dye:1})],
 purple:[rr("Blue + Red Dye",2,{blue_dye:1,red_dye:1})],
 blue:[rr("Lapis Lazuli",1,{lapis_lazuli:1})],
 brown:[rr("Cocoa Beans",1,{cocoa:1})],
 green:[rr("Smelt Cactus",1,{cactus:1})],
 black:[rr("Ink Sac",1,{ink_sac:1})]};
COL.forEach(([k,n,c])=>{
 if(k!="red")X(k+"_dye",n+" Dye",1,c,DYE[k]);
 if(k!="white"&&k!="red")X(k+"_wool",n+" Wool",1,c,[rr("Wool + "+n+" Dye",1,{white_wool:1,[k+"_dye"]:1})]);
 if(k!="white")X(k+"_carpet",n+" Carpet",1,c,[rr("2 "+n+" Wool",3,{[k+"_wool"]:2})]);
});
COL.forEach(([k,n,c])=>{
 X(k+"_terracotta",n+" Terracotta",1,c,[rr("8 Terracotta + Dye",8,{terracotta:8,[k+"_dye"]:1},"c3")]);
 X(k+"_stained_glass",n+" Stained Glass",1,c,[rr("8 Glass + Dye",8,{glass:8,[k+"_dye"]:1},"c3")]);
});
X("white_bed","White Bed",3,"#e8e8e8",[rr("3 Wool + 3 Planks",1,{white_wool:3,oak_planks:3})],1);
// --- tools and weapons
const MAT=[["wood","Wooden","oak_planks","3 Planks"],["stone","Stone","cobblestone","Cobblestone"],["iron","Iron","iron_ingot","Iron"],["gold","Golden","gold_ingot","Gold"],["diamond","Diamond","diamond","Diamond"]];
const TOOL=[["pickaxe","Pickaxe",3,5],["axe","Axe",3,5],["shovel","Shovel",1,5],["hoe","Hoe",2,5],["sword","Sword",2,6]];
MAT.forEach(([m,mn,item,lab])=>TOOL.forEach(([t,tn,q,tab])=>{
 const id=m+"_"+t;const sticks=t=="sword"?1:2;
 X(id,mn+" "+tn,tab,{wood:"#a98450",stone:"#8a8a8a",iron:"#d8d8d8",gold:"#f0c93a",diamond:"#3fd0c8"}[m],
  [rr(q+" "+(m=="wood"?"Planks":m=="stone"?"Cobblestone":m=="iron"?"Iron":m=="gold"?"Gold":"Diamond")+", "+sticks+" Stick"+(sticks>1?"s":""),1,{[item]:q,stick:sticks},"c3")],1);
}));
X("fishing_rod","Fishing Rod",5,"#8a6a3a",[rr("3 Sticks, 2 String",1,{stick:3,string:2},"c3")],1);
X("flint_and_steel","Flint and Steel",5,"#6a6a6a",[rr("Iron + Flint",1,{iron_ingot:1,flint:1})],1);
X("compass","Compass",5,"#b0b0b0",[rr("4 Iron + Redstone",1,{iron_ingot:4,redstone:1},"c3")]);
X("clock","Clock",5,"#e0b830",[rr("4 Gold + Redstone",1,{gold_ingot:4,redstone:1},"c3")]);
X("minecart","Minecart",5,"#a8a8a8",[rr("5 Iron Ingots",1,{iron_ingot:5},"c3")],1);
X("crossbow","Crossbow",6,"#8a6a3a",[rr("3 Sticks, 2 String, Iron, Hook",1,{stick:3,string:2,iron_ingot:1,tripwire_hook:1},"c3")],1);
// --- armour
const ARM=[["leather","Leather","leather","#a0603a",["Cap","Tunic","Pants","Boots"]],["iron","Iron","iron_ingot","#d8d8d8",["Helmet","Chestplate","Leggings","Boots"]],["gold","Golden","gold_ingot","#f0c93a",["Helmet","Chestplate","Leggings","Boots"]],["diamond","Diamond","diamond","#3fd0c8",["Helmet","Chestplate","Leggings","Boots"]]];
const PCS=[["helmet",5],["chestplate",8],["leggings",7],["boots",4]];
ARM.forEach(([m,mn,item,c,nm])=>PCS.forEach(([p,q],i)=>X(m+"_"+p,mn+" "+nm[i],6,c,[rr(q+" "+I[item].name,1,{[item]:q},"c3")],1)));
// --- functional blocks
X("ladder","Ladder",3,"#9a7a4a",[rr("7 Sticks",3,{stick:7})]);
X("oak_sign","Oak Sign",3,"#b8945f",[rr("6 Planks + Stick",3,{oak_planks:6,stick:1})],16);
X("bookshelf","Bookshelf",3,"#7a5a33",[rr("6 Planks + 3 Books",1,{oak_planks:6,book:3})]);
X("blast_furnace","Blast Furnace",3,"#5a5a5a",[rr("5 Iron, Furnace, 3 Smooth Stone",1,{iron_ingot:5,furnace:1,smooth_stone:3})]);
X("smoker","Smoker",3,"#7a5a33",[rr("4 Logs + Furnace",1,{oak_log:4,furnace:1})]);
X("campfire","Campfire",3,"#d96a1a",[rr("3 Sticks, Coal, 3 Logs",1,{stick:3,coal:1,oak_log:3}),rr("3 Sticks, Charcoal, 3 Logs",1,{stick:3,charcoal:1,oak_log:3})]);
X("lantern","Lantern",3,"#e8a417",[rr("Torch + 8 Iron Nuggets",1,{torch:1,iron_nugget:8})]);
X("composter","Composter",3,"#8a6a3a",[rr("7 Oak Slabs",1,{oak_slab:7})]);
X("cauldron","Cauldron",3,"#4a4a4a",[rr("7 Iron Ingots",1,{iron_ingot:7})]);
X("anvil","Anvil",3,"#3a3a3a",[rr("3 Iron Blocks + 4 Ingots",1,{iron_block:3,iron_ingot:4})]);
X("enchanting_table","Enchanting Table",3,"#5a1a2a",[rr("4 Obsidian, 2 Diamond, Book",1,{obsidian:4,diamond:2,book:1})]);
X("jukebox","Jukebox",3,"#6a4a2a",[rr("8 Planks + Diamond",1,{oak_planks:8,diamond:1})]);
X("note_block","Note Block",4,"#8a5a3a",[rr("8 Planks + Redstone",1,{oak_planks:8,redstone:1})]);
X("brewing_stand","Brewing Stand",3,"#9a8a60",[rr("Blaze Rod + 3 Cobblestone",1,{blaze_rod:1,cobblestone:3})]);
X("stonecutter","Stonecutter",3,"#8a8a8a",[rr("3 Stone + Iron",1,{stone:3,iron_ingot:1})]);
X("smithing_table","Smithing Table",3,"#4a4a5a",[rr("2 Iron + 4 Planks",1,{iron_ingot:2,oak_planks:4})]);
X("loom","Loom",3,"#c0a070",[rr("2 String + 2 Planks",1,{string:2,oak_planks:2})]);
X("cartography_table","Cartography Table",3,"#8a6a4a",[rr("2 Paper + 4 Planks",1,{paper:2,oak_planks:4})]);
X("fletching_table","Fletching Table",3,"#b0a070",[rr("2 Flint + 4 Planks",1,{flint:2,oak_planks:4})]);
X("lectern","Lectern",3,"#a8844f",[rr("4 Slabs + Bookshelf",1,{oak_slab:4,bookshelf:1})]);
X("grindstone","Grindstone",3,"#8a8a8a",[rr("2 Sticks, Stone Slab, 2 Planks",1,{stick:2,stone_slab:1,oak_planks:2})]);
X("item_frame","Item Frame",3,"#a8744a",[rr("8 Sticks + Leather",1,{stick:8,leather:1})]);
X("painting","Painting",3,"#8a6a3a",[rr("8 Sticks + Wool",1,{stick:8,white_wool:1})]);
// --- redstone
X("stone_pressure_plate","Stone Pressure Plate",4,"#8a8a8a",[rr("2 Stone",1,{stone:2})]);
X("stone_button","Stone Button",4,"#8a8a8a",[rr("1 Stone",1,{stone:1})]);
X("tripwire_hook","Tripwire Hook",4,"#8a7a5a",[rr("Iron, Stick, Plank",2,{iron_ingot:1,stick:1,oak_planks:1},"c3")]);
X("dispenser","Dispenser",4,"#7a7a7a",[rr("7 Cobblestone, Bow, Redstone",1,{cobblestone:7,bow:1,redstone:1})]);
X("dropper","Dropper",4,"#7a7a7a",[rr("7 Cobblestone + Redstone",1,{cobblestone:7,redstone:1})]);
X("observer","Observer",4,"#6a6a6a",[rr("6 Cobblestone, 2 Redstone, Quartz",1,{cobblestone:6,redstone:2,quartz:1})]);
X("sticky_piston","Sticky Piston",4,"#8aa860",[rr("Piston + Slime Ball",1,{piston:1,slime_ball:1})]);
X("redstone_lamp","Redstone Lamp",4,"#b88a4a",[rr("4 Redstone + Glowstone",1,{redstone:4,glowstone:1})]);
X("comparator","Redstone Comparator",4,"#b0a8a0",[rr("3 Torches, Quartz, 3 Stone",1,{redstone_torch:3,quartz:1,stone:3})]);
X("rail","Rail",4,"#9a8a7a",[rr("6 Iron + Stick",16,{iron_ingot:6,stick:1})]);
X("powered_rail","Powered Rail",4,"#d8b838",[rr("6 Gold, Stick, Redstone",6,{gold_ingot:6,stick:1,redstone:1})]);
X("detector_rail","Detector Rail",4,"#b04a3a",[rr("6 Iron, Pressure Plate, Redstone",6,{iron_ingot:6,stone_pressure_plate:1,redstone:1})]);
X("activator_rail","Activator Rail",4,"#8a2a2a",[rr("6 Iron, 2 Sticks, Redstone Torch",6,{iron_ingot:6,stick:2,redstone_torch:1})]);
X("tnt","TNT",4,"#c83a2a",[rr("5 Gunpowder + 4 Sand",1,{gunpowder:5,sand:4})]);
X("target","Target",4,"#d8a090",[rr("4 Redstone + Hay Bale",1,{redstone:4,hay_bale:1})]);
X("daylight_detector","Daylight Detector",4,"#a8a090",[rr("3 Glass, 3 Quartz, 3 Slabs",1,{glass:3,quartz:3,oak_slab:3})]);
// --- food
X("melon","Melon",2,"#6aa83a",[rr("9 Melon Slices",1,{melon_slice:9})]);
X("mushroom_stew","Mushroom Stew",7,"#a8683a",[rr("2 Mushrooms + Bowl",1,{red_mushroom:1,brown_mushroom:1,bowl:1})],1);
X("beetroot_soup","Beetroot Soup",7,"#8c1c2b",[rr("6 Beetroot + Bowl",1,{beetroot:6,bowl:1})],1);
X("baked_potato","Baked Potato",7,"#d8a850",[rr("Smelt Potato",1,{potato:1})]);
X("golden_carrot","Golden Carrot",7,"#f0c040",[rr("8 Gold Nuggets + Carrot",1,{gold_nugget:8,carrot:1})]);
[["steak","Steak","raw_beef"],["cooked_porkchop","Cooked Porkchop","raw_porkchop"],["cooked_chicken","Cooked Chicken","raw_chicken"],["cooked_mutton","Cooked Mutton","raw_mutton"],["cooked_cod","Cooked Cod","raw_cod"],["cooked_salmon","Cooked Salmon","raw_salmon"]]
 .forEach(([id,n,src])=>X(id,n,7,"#9a5a2a",[rr("Smelt "+I[src].name,1,{[src]:1})]));
})();

Object.assign(TEX,{"gravel":"textures/items/gravel.png","obsidian":"textures/items/obsidian.png","red_mushroom":"textures/items/red_mushroom.png","brown_mushroom":"textures/items/brown_mushroom.png","potato":"textures/items/potato.png","carrot":"textures/items/carrot.png","melon_slice":"textures/items/melon_slice.png","cactus":"textures/items/cactus.png","dandelion":"textures/items/dandelion.png","orange_tulip":"textures/items/orange_tulip.png","allium":"textures/items/allium.png","blue_orchid":"textures/items/blue_orchid.png","pink_tulip":"textures/items/pink_tulip.png","azure_bluet":"textures/items/azure_bluet.png","bone_meal":"textures/items/bone_meal.png","lapis_lazuli":"textures/items/lapis_lazuli.png","ink_sac":"textures/items/ink_sac.png","leather":"textures/items/leather.png","quartz":"textures/items/quartz.png","slime_ball":"textures/items/slime_ball.png","glowstone_dust":"textures/items/glowstone_dust.png","gunpowder":"textures/items/gunpowder.png","raw_beef":"textures/items/raw_beef.png","raw_porkchop":"textures/items/raw_porkchop.png","raw_chicken":"textures/items/raw_chicken.png","raw_mutton":"textures/items/raw_mutton.png","raw_cod":"textures/items/raw_cod.png","raw_salmon":"textures/items/raw_salmon.png","ender_pearl":"textures/items/ender_pearl.png","iron_nugget":"textures/items/iron_nugget.png","gold_nugget":"textures/items/gold_nugget.png","iron_block":"textures/items/iron_block.png","gold_block":"textures/items/gold_block.png","diamond_block":"textures/items/diamond_block.png","redstone_block":"textures/items/redstone_block.png","paper":"textures/items/paper.png","book":"textures/items/book.png","bowl":"textures/items/bowl.png","glowstone":"textures/items/glowstone.png","slime_block":"textures/items/slime_block.png","smooth_stone":"textures/building/smooth_stone.png","sandstone":"textures/building/sandstone.png","sandstone_stairs":"textures/building/sandstone_stairs.png","sandstone_slab":"textures/building/sandstone_slab.png","hay_bale":"textures/building/hay_bale.png","glass_pane":"textures/building/glass_pane.png","iron_bars":"textures/building/iron_bars.png","stone_stairs":"textures/building/stone_stairs.png","cobblestone_stairs":"textures/building/cobblestone_stairs.png","cobblestone_slab":"textures/building/cobblestone_slab.png","cobblestone_wall":"textures/building/cobblestone_wall.png","stone_brick_stairs":"textures/building/stone_brick_stairs.png","stone_brick_slab":"textures/building/stone_brick_slab.png","stone_brick_wall":"textures/building/stone_brick_wall.png","brick_stairs":"textures/building/brick_stairs.png","brick_slab":"textures/building/brick_slab.png","brick_wall":"textures/building/brick_wall.png","iron_door":"textures/items/iron_door.png","iron_trapdoor":"textures/items/iron_trapdoor.png","white_dye":"textures/items/white_dye.png","orange_dye":"textures/items/orange_dye.png","orange_wool":"textures/items/orange_wool.png","orange_carpet":"textures/items/orange_carpet.png","magenta_dye":"textures/items/magenta_dye.png","magenta_wool":"textures/items/magenta_wool.png","magenta_carpet":"textures/items/magenta_carpet.png","light_blue_dye":"textures/items/light_blue_dye.png","light_blue_wool":"textures/items/light_blue_wool.png","light_blue_carpet":"textures/items/light_blue_carpet.png","yellow_dye":"textures/items/yellow_dye.png","yellow_wool":"textures/items/yellow_wool.png","yellow_carpet":"textures/items/yellow_carpet.png","lime_dye":"textures/items/lime_dye.png","lime_wool":"textures/items/lime_wool.png","lime_carpet":"textures/items/lime_carpet.png","pink_dye":"textures/items/pink_dye.png","pink_wool":"textures/items/pink_wool.png","pink_carpet":"textures/items/pink_carpet.png","gray_dye":"textures/items/gray_dye.png","gray_wool":"textures/items/gray_wool.png","gray_carpet":"textures/items/gray_carpet.png","light_gray_dye":"textures/items/light_gray_dye.png","light_gray_wool":"textures/items/light_gray_wool.png","light_gray_carpet":"textures/items/light_gray_carpet.png","cyan_dye":"textures/items/cyan_dye.png","cyan_wool":"textures/items/cyan_wool.png","cyan_carpet":"textures/items/cyan_carpet.png","purple_dye":"textures/items/purple_dye.png","purple_wool":"textures/items/purple_wool.png","purple_carpet":"textures/items/purple_carpet.png","blue_dye":"textures/items/blue_dye.png","blue_wool":"textures/items/blue_wool.png","blue_carpet":"textures/items/blue_carpet.png","brown_dye":"textures/items/brown_dye.png","brown_wool":"textures/items/brown_wool.png","brown_carpet":"textures/items/brown_carpet.png","green_dye":"textures/items/green_dye.png","green_wool":"textures/items/green_wool.png","green_carpet":"textures/items/green_carpet.png","red_carpet":"textures/items/red_carpet.png","black_dye":"textures/items/black_dye.png","black_wool":"textures/items/black_wool.png","black_carpet":"textures/items/black_carpet.png","white_terracotta":"textures/items/white_terracotta.png","white_stained_glass":"textures/items/white_stained_glass.png","orange_terracotta":"textures/items/orange_terracotta.png","orange_stained_glass":"textures/items/orange_stained_glass.png","magenta_terracotta":"textures/items/magenta_terracotta.png","magenta_stained_glass":"textures/items/magenta_stained_glass.png","light_blue_terracotta":"textures/items/light_blue_terracotta.png","light_blue_stained_glass":"textures/items/light_blue_stained_glass.png","yellow_terracotta":"textures/items/yellow_terracotta.png","yellow_stained_glass":"textures/items/yellow_stained_glass.png","lime_terracotta":"textures/items/lime_terracotta.png","lime_stained_glass":"textures/items/lime_stained_glass.png","pink_terracotta":"textures/items/pink_terracotta.png","pink_stained_glass":"textures/items/pink_stained_glass.png","gray_terracotta":"textures/items/gray_terracotta.png","gray_stained_glass":"textures/items/gray_stained_glass.png","light_gray_terracotta":"textures/items/light_gray_terracotta.png","light_gray_stained_glass":"textures/items/light_gray_stained_glass.png","cyan_terracotta":"textures/items/cyan_terracotta.png","cyan_stained_glass":"textures/items/cyan_stained_glass.png","purple_terracotta":"textures/items/purple_terracotta.png","purple_stained_glass":"textures/items/purple_stained_glass.png","blue_terracotta":"textures/items/blue_terracotta.png","blue_stained_glass":"textures/items/blue_stained_glass.png","brown_terracotta":"textures/items/brown_terracotta.png","brown_stained_glass":"textures/items/brown_stained_glass.png","green_terracotta":"textures/items/green_terracotta.png","green_stained_glass":"textures/items/green_stained_glass.png","red_terracotta":"textures/items/red_terracotta.png","red_stained_glass":"textures/items/red_stained_glass.png","black_terracotta":"textures/items/black_terracotta.png","black_stained_glass":"textures/items/black_stained_glass.png","white_bed":"textures/items/white_bed.png","wood_axe":"textures/items/wood_axe.png","wood_shovel":"textures/items/wood_shovel.png","wood_hoe":"textures/items/wood_hoe.png","wood_sword":"textures/items/wood_sword.png","stone_pickaxe":"textures/items/stone_pickaxe.png","stone_axe":"textures/items/stone_axe.png","stone_shovel":"textures/items/stone_shovel.png","stone_hoe":"textures/items/stone_hoe.png","stone_sword":"textures/items/stone_sword.png","iron_axe":"textures/items/iron_axe.png","iron_shovel":"textures/items/iron_shovel.png","iron_hoe":"textures/items/iron_hoe.png","gold_pickaxe":"textures/items/gold_pickaxe.png","gold_axe":"textures/items/gold_axe.png","gold_shovel":"textures/items/gold_shovel.png","gold_hoe":"textures/items/gold_hoe.png","gold_sword":"textures/items/gold_sword.png","diamond_axe":"textures/items/diamond_axe.png","diamond_shovel":"textures/items/diamond_shovel.png","diamond_hoe":"textures/items/diamond_hoe.png","fishing_rod":"textures/items/fishing_rod.png","flint_and_steel":"textures/items/flint_and_steel.png","compass":"textures/items/compass.png","clock":"textures/items/clock.png","minecart":"textures/items/minecart.png","crossbow":"textures/items/crossbow.png","leather_helmet":"textures/items/leather_helmet.png","leather_chestplate":"textures/items/leather_chestplate.png","leather_leggings":"textures/items/leather_leggings.png","leather_boots":"textures/items/leather_boots.png","iron_helmet":"textures/items/iron_helmet.png","iron_chestplate":"textures/items/iron_chestplate.png","iron_leggings":"textures/items/iron_leggings.png","iron_boots":"textures/items/iron_boots.png","gold_helmet":"textures/items/gold_helmet.png","gold_chestplate":"textures/items/gold_chestplate.png","gold_leggings":"textures/items/gold_leggings.png","gold_boots":"textures/items/gold_boots.png","diamond_helmet":"textures/items/diamond_helmet.png","diamond_chestplate":"textures/items/diamond_chestplate.png","diamond_leggings":"textures/items/diamond_leggings.png","diamond_boots":"textures/items/diamond_boots.png","ladder":"textures/items/ladder.png","oak_sign":"textures/items/oak_sign.png","bookshelf":"textures/items/bookshelf.png","blast_furnace":"textures/items/blast_furnace.png","smoker":"textures/items/smoker.png","campfire":"textures/items/campfire.png","lantern":"textures/items/lantern.png","composter":"textures/items/composter.png","cauldron":"textures/items/cauldron.png","anvil":"textures/items/anvil.png","enchanting_table":"textures/items/enchanting_table.png","jukebox":"textures/items/jukebox.png","note_block":"textures/items/note_block.png","brewing_stand":"textures/items/brewing_stand.png","stonecutter":"textures/items/stonecutter.png","smithing_table":"textures/items/smithing_table.png","loom":"textures/items/loom.png","cartography_table":"textures/items/cartography_table.png","fletching_table":"textures/items/fletching_table.png","lectern":"textures/items/lectern.png","grindstone":"textures/items/grindstone.png","item_frame":"textures/items/item_frame.png","painting":"textures/items/painting.png","stone_pressure_plate":"textures/items/stone_pressure_plate.png","stone_button":"textures/items/stone_button.png","tripwire_hook":"textures/items/tripwire_hook.png","dispenser":"textures/items/dispenser.png","dropper":"textures/items/dropper.png","observer":"textures/items/observer.png","sticky_piston":"textures/items/sticky_piston.png","redstone_lamp":"textures/items/redstone_lamp.png","comparator":"textures/items/comparator.png","rail":"textures/items/rail.png","powered_rail":"textures/items/powered_rail.png","detector_rail":"textures/items/detector_rail.png","activator_rail":"textures/items/activator_rail.png","tnt":"textures/items/tnt.png","target":"textures/items/target.png","daylight_detector":"textures/items/daylight_detector.png","melon":"textures/items/melon.png","mushroom_stew":"textures/items/mushroom_stew.png","beetroot_soup":"textures/items/beetroot_soup.png","baked_potato":"textures/items/baked_potato.png","golden_carrot":"textures/items/golden_carrot.png","steak":"textures/items/steak.png","cooked_porkchop":"textures/items/cooked_porkchop.png","cooked_chicken":"textures/items/cooked_chicken.png","cooked_mutton":"textures/items/cooked_mutton.png","cooked_cod":"textures/items/cooked_cod.png","cooked_salmon":"textures/items/cooked_salmon.png"});for(const k in TEX)if(I[k]&&!I[k].img)I[k].img=TEX[k];
// ===== Catalogue v3: more wood, stone families, copper, colours, utility items =====
(function(){
const X=(id,name,tab,col,rec,stack)=>{if(I[id])return;d(id,name,tab,col,rec||[]);if(stack)I[id].stack=stack};
const raw=(id,name,tab,col,stack)=>X(id,name,tab,col,[],stack);
const rr=R, cap=s=>s.split("_").map(w=>w[0].toUpperCase()+w.slice(1)).join(" ");
// --- raw materials
[["netherrack","Netherrack",2,"#6a3a3a"],["end_stone","End Stone",2,"#dcdc9a"],["red_sand","Red Sand",2,"#b5612a"],["mud","Mud",2,"#4a3a35"],["moss_block","Moss Block",2,"#5a7a2a"],
 ["ice","Ice",2,"#9ac0f0"],["kelp","Kelp",2,"#3a7a3a"],["cornflower","Cornflower",2,"#4a6ad0"],["lily_of_the_valley","Lily of the Valley",2,"#f0f0f0"],["sunflower","Sunflower",2,"#f0c030"],
 ["lilac","Lilac",2,"#c08ad0"],["peony","Peony",2,"#e8a0c8"],["rose_bush","Rose Bush",2,"#c02a2a"],["granite","Granite",2,"#9a6b58"],["diorite","Diorite",2,"#c8c8c8"],["andesite","Andesite",2,"#8a8a8a"],
 ["cobbled_deepslate","Cobbled Deepslate",2,"#4a4a50"],["blackstone","Blackstone",2,"#2a252c"],
 ["amethyst_shard","Amethyst Shard",8,"#a070d0"],["honeycomb","Honeycomb",8,"#e8a020"],["nether_wart","Nether Wart",8,"#a02a30"],["emerald","Emerald",8,"#20c050"],["shulker_shell","Shulker Shell",8,"#9a6aa0"],["bone","Bone",8,"#e8e6dc"],["raw_copper","Raw Copper",8,"#c07050"],
 ["sweet_berries","Sweet Berries",7,"#c02a3a"],["snowball","Snowball",8,"#f0f0f0",16]].forEach(a=>raw(...a));
I.bone_meal.rec.push(rr("Bone",3,{bone:1}));
I.red_dye.rec.push(rr("Rose Bush",2,{rose_bush:1}));
I.yellow_dye.rec.push(rr("Sunflower",2,{sunflower:1}));
I.blue_dye.rec.push(rr("Cornflower",1,{cornflower:1}));
I.white_dye.rec.push(rr("Lily of the Valley",1,{lily_of_the_valley:1}));
I.magenta_dye.rec.push(rr("Lilac",2,{lilac:1}));
I.pink_dye.rec.push(rr("Peony",2,{peony:1}));
// --- more wood sets
const WOODS=[["cherry","Cherry","#e2b3b0","log"],["pale_oak","Pale Oak","#e6ddd2","log"],["crimson","Crimson","#7a2a4a","stem"],["warped","Warped","#2a7a72","stem"]];
WOODS.forEach(([p,N,c,k])=>{
 const log=k=="log"?p+"_log":p+"_stem",wood=k=="log"?p+"_wood":p+"_hyphae",sl="stripped_"+log,sw="stripped_"+wood,K=k=="log"?"Log":"Stem",W=k=="log"?"Wood":"Hyphae",pl=p+"_planks";
 raw(log,N+" "+K,2,c);T[0].push(log);
 X(wood,N+" "+W,0,c,[rr("4 "+N+" "+K+"s",3,{[log]:4})]);
 X(sl,"Stripped "+N+" "+K,0,c,[rr("Strip a "+N+" "+K,1,{[log]:1})]);
 X(sw,"Stripped "+N+" "+W,0,c,[rr("4 Stripped "+K+"s",3,{[sl]:4}),rr("Strip "+N+" "+W,1,{[wood]:1})]);
 X(pl,N+" Planks",0,c,[rr("From "+N+" "+K,4,{[log]:1})]);
 X(p+"_stairs",N+" Stairs",0,c,[rr("6 Planks",4,{[pl]:6})]);
 X(p+"_slab",N+" Slab",0,c,[rr("3 Planks",6,{[pl]:3})]);
 X(p+"_fence",N+" Fence",0,c,[rr("4 Planks, 2 Sticks",3,{[pl]:4,stick:2})]);
 X(p+"_fence_gate",N+" Fence Gate",0,c,[rr("2 Planks, 4 Sticks",1,{[pl]:2,stick:4})]);
 X(p+"_door",N+" Door",0,c,[rr("6 Planks",3,{[pl]:6})]);
 X(p+"_trapdoor",N+" Trapdoor",0,c,[rr("6 Planks",2,{[pl]:6})]);
 X(p+"_pressure_plate",N+" Pressure Plate",0,c,[rr("2 Planks",1,{[pl]:2})]);
 X(p+"_button",N+" Button",0,c,[rr("1 Plank",1,{[pl]:1})]);
});
// bamboo
X("bamboo_block","Block of Bamboo",0,"#a8b040",[rr("9 Bamboo",1,{bamboo:9})]);
X("stripped_bamboo_block","Block of Stripped Bamboo",0,"#c8b850",[rr("Strip Block of Bamboo",1,{bamboo_block:1})]);
X("bamboo_planks","Bamboo Planks",0,"#c8b850",[rr("From Bamboo Block",2,{bamboo_block:1}),rr("From Block of Stripped Bamboo",2,{stripped_bamboo_block:1})]);
X("bamboo_mosaic","Bamboo Mosaic",0,"#c8b850",[rr("2 Bamboo Slabs",1,{bamboo_slab:2})]);
[["stairs","Stairs",{bamboo_planks:6},4],["slab","Slab",{bamboo_planks:3},6],["fence","Fence",{bamboo_planks:4,stick:2},3],["fence_gate","Fence Gate",{bamboo_planks:2,stick:4},1],["door","Door",{bamboo_planks:6},3],["trapdoor","Trapdoor",{bamboo_planks:6},2],["pressure_plate","Pressure Plate",{bamboo_planks:2},1],["button","Button",{bamboo_planks:1},1]]
 .forEach(([k,n,i,o])=>X("bamboo_"+k,"Bamboo "+n,0,"#c8b850",[rr(Object.entries(i).map(([a,b])=>b+" "+I[a].name).join(", "),o,i)]));
// signs and boats for every wood
[["oak","Oak"],["spruce","Spruce"],["birch","Birch"],["jungle","Jungle"],["acacia","Acacia"],["dark_oak","Dark Oak"],["mangrove","Mangrove"],["cherry","Cherry"],["pale_oak","Pale Oak"],["bamboo","Bamboo"],["crimson","Crimson"],["warped","Warped"]].forEach(([p,N])=>{
 X(p+"_sign",N+" Sign",3,"#b8945f",[rr("6 Planks + Stick",3,{[p+"_planks"]:6,stick:1})],16);
 if(p!="crimson"&&p!="warped")X(p=="bamboo"?"bamboo_raft":p+"_boat",p=="bamboo"?"Bamboo Raft":N+" Boat",5,"#b8945f",[rr("5 Planks",1,{[p+"_planks"]:5},"c3")],1);
});
// --- stone families
const SC=(id,out=1,lab)=>rr(lab||"Stonecutter",out,{[id]:1},"s");
const SCs=(src,out)=>src.map(s=>SC(s,out,src.length>1?"Stonecutter ("+I[s].name+")":"Stonecutter"));
const F=(base,pre,nm,src,col,wall)=>{
 X(pre+"_stairs",nm+" Stairs",0,col,[rr("6 "+I[base].name,4,{[base]:6}),...SCs(src,1)]);
 X(pre+"_slab",nm+" Slab",0,col,[rr("3 "+I[base].name,6,{[base]:3}),...SCs(src,2)]);
 if(wall)X(pre+"_wall",nm+" Wall",0,col,[rr("6 "+I[base].name,6,{[base]:6}),...SCs(src,1)]);
};
const POL=(id,nm,from,src,col)=>X(id,nm,0,col,[rr("4 "+I[from].name,4,{[from]:4}),...SCs(src,1)]);
[["granite","Granite","#9a6b58"],["diorite","Diorite","#c8c8c8"],["andesite","Andesite","#8a8a8a"]].forEach(([k,n,c])=>{
 POL("polished_"+k,"Polished "+n,k,[k],c);
 F(k,k,n,[k],c,true);F("polished_"+k,"polished_"+k,"Polished "+n,["polished_"+k,k],c,false);
});
X("deepslate","Deepslate",2,"#4a4a50",[rr("Smelt Cobbled Deepslate",1,{cobbled_deepslate:1}),rr("Raw Material",1,{},"r")]);
POL("polished_deepslate","Polished Deepslate","cobbled_deepslate",["cobbled_deepslate"],"#505058");
POL("deepslate_bricks","Deepslate Bricks","polished_deepslate",["polished_deepslate","cobbled_deepslate"],"#505058");
POL("deepslate_tiles","Deepslate Tiles","deepslate_bricks",["deepslate_bricks","polished_deepslate","cobbled_deepslate"],"#454550");
F("cobbled_deepslate","cobbled_deepslate","Cobbled Deepslate",["cobbled_deepslate"],"#4a4a50",true);
F("polished_deepslate","polished_deepslate","Polished Deepslate",["polished_deepslate","cobbled_deepslate"],"#505058",true);
F("deepslate_bricks","deepslate_brick","Deepslate Brick",["deepslate_bricks","polished_deepslate","cobbled_deepslate"],"#505058",true);
F("deepslate_tiles","deepslate_tile","Deepslate Tile",["deepslate_tiles","deepslate_bricks","polished_deepslate","cobbled_deepslate"],"#454550",true);
POL("polished_blackstone","Polished Blackstone","blackstone",["blackstone"],"#3a343c");
POL("polished_blackstone_bricks","Polished Blackstone Bricks","polished_blackstone",["polished_blackstone","blackstone"],"#3a343c");
F("blackstone","blackstone","Blackstone",["blackstone"],"#2a252c",true);
F("polished_blackstone","polished_blackstone","Polished Blackstone",["polished_blackstone","blackstone"],"#3a343c",true);
F("polished_blackstone_bricks","polished_blackstone_brick","Polished Blackstone Brick",["polished_blackstone_bricks","polished_blackstone","blackstone"],"#3a343c",true);
X("polished_blackstone_button","Polished Blackstone Button",4,"#3a343c",[rr("1 Polished Blackstone",1,{polished_blackstone:1})]);
X("polished_blackstone_pressure_plate","Polished Blackstone Pressure Plate",4,"#3a343c",[rr("2 Polished Blackstone",1,{polished_blackstone:2})]);
X("nether_brick","Nether Brick",8,"#3a1a1e",[rr("Smelt Netherrack",1,{netherrack:1})]);
X("nether_bricks","Nether Bricks",0,"#3a1a1e",[rr("4 Nether Bricks",1,{nether_brick:4})]);
X("red_nether_bricks","Red Nether Bricks",0,"#5a1a1e",[rr("2 Nether Wart + 2 Nether Brick",1,{nether_wart:2,nether_brick:2})]);
X("nether_brick_fence","Nether Brick Fence",0,"#3a1a1e",[rr("4 Bricks + 2 Nether Brick",6,{nether_bricks:4,nether_brick:2},"c3")]);
F("nether_bricks","nether_brick","Nether Brick",["nether_bricks"],"#3a1a1e",true);
F("red_nether_bricks","red_nether_brick","Red Nether Brick",["red_nether_bricks"],"#5a1a1e",true);
X("red_sandstone","Red Sandstone",0,"#b5612a",[rr("4 Red Sand",1,{red_sand:4})]);
F("red_sandstone","red_sandstone","Red Sandstone",["red_sandstone"],"#b5612a",true);
F("sandstone","sandstone","Sandstone",["sandstone"],"#dccf96",true);
X("cut_sandstone","Cut Sandstone",0,"#dccf96",[rr("4 Sandstone",4,{sandstone:4}),SC("sandstone")]);
X("smooth_sandstone","Smooth Sandstone",0,"#dccf96",[rr("Smelt Sandstone",1,{sandstone:1})]);
X("chiseled_sandstone","Chiseled Sandstone",0,"#dccf96",[rr("2 Sandstone Slabs",1,{sandstone_slab:2}),SC("sandstone")]);
X("packed_mud","Packed Mud",0,"#8a6a50",[rr("Mud + Wheat",1,{mud:1,wheat:1})]);
POL("mud_bricks","Mud Bricks","packed_mud",["packed_mud"],"#8a6a50");
F("mud_bricks","mud_brick","Mud Brick",["mud_bricks"],"#8a6a50",true);
POL("end_stone_bricks","End Stone Bricks","end_stone",["end_stone"],"#dcdc9a");
F("end_stone_bricks","end_stone_brick","End Stone Brick",["end_stone_bricks","end_stone"],"#dcdc9a",true);
X("quartz_block","Block of Quartz",0,"#ece8de",[rr("4 Quartz",1,{quartz:4})]);
X("chiseled_quartz_block","Chiseled Quartz Block",0,"#ece8de",[rr("2 Quartz Slabs",1,{quartz_slab:2}),SC("quartz_block")]);
X("quartz_pillar","Quartz Pillar",0,"#ece8de",[rr("2 Blocks of Quartz",2,{quartz_block:2}),SC("quartz_block")]);
X("quartz_bricks","Quartz Bricks",0,"#ece8de",[rr("4 Blocks of Quartz",4,{quartz_block:4}),SC("quartz_block")]);
X("smooth_quartz","Smooth Quartz Block",0,"#ece8de",[rr("Smelt Block of Quartz",1,{quartz_block:1})]);
F("quartz_block","quartz","Quartz",["quartz_block"],"#ece8de",false);
X("mossy_cobblestone","Mossy Cobblestone",0,"#6a8a5a",[rr("Cobblestone + Moss Block",1,{cobblestone:1,moss_block:1})]);
X("mossy_stone_bricks","Mossy Stone Bricks",0,"#7a8a6a",[rr("Stone Bricks + Moss Block",1,{stone_bricks:1,moss_block:1})]);
X("cracked_stone_bricks","Cracked Stone Bricks",0,"#7d7d7d",[rr("Smelt Stone Bricks",1,{stone_bricks:1})]);
X("chiseled_stone_bricks","Chiseled Stone Bricks",0,"#7d7d7d",[rr("2 Stone Brick Slabs",1,{stone_brick_slab:2}),SC("stone_bricks"),SC("stone")]);
X("snow_block","Snow Block",0,"#f0f4f4",[rr("4 Snowballs",1,{snowball:4})]);
X("packed_ice","Packed Ice",0,"#8ab0e8",[rr("9 Ice",1,{ice:9})]);
X("blue_ice","Blue Ice",0,"#5a90e8",[rr("9 Packed Ice",1,{packed_ice:9})]);
X("lapis_block","Block of Lapis Lazuli",8,"#2f4fa8",[rr("9 Lapis Lazuli",1,{lapis_lazuli:9})]);
X("emerald_block","Block of Emerald",8,"#20c050",[rr("9 Emerald",1,{emerald:9})]);
X("amethyst_block","Block of Amethyst",0,"#a070d0",[rr("4 Amethyst Shards",1,{amethyst_shard:4})]);
X("bone_block","Bone Block",0,"#e0dccc",[rr("9 Bone Meal",1,{bone_meal:9})]);
// --- copper
X("copper_ingot","Copper Ingot",8,"#c07050",[rr("Smelt Raw Copper",1,{raw_copper:1})]);
X("copper_block","Block of Copper",0,"#c07050",[rr("9 Copper Ingots",1,{copper_ingot:9})]);
X("cut_copper","Cut Copper",0,"#c07050",[rr("4 Blocks of Copper",4,{copper_block:4}),rr("Stonecutter",4,{copper_block:1},"s")]);
X("cut_copper_stairs","Cut Copper Stairs",0,"#c07050",[rr("6 Cut Copper",4,{cut_copper:6}),rr("Stonecutter (Cut Copper)",1,{cut_copper:1},"s"),rr("Stonecutter (Block)",4,{copper_block:1},"s")]);
X("cut_copper_slab","Cut Copper Slab",0,"#c07050",[rr("3 Cut Copper",6,{cut_copper:3}),rr("Stonecutter (Cut Copper)",2,{cut_copper:1},"s"),rr("Stonecutter (Block)",8,{copper_block:1},"s")]);
X("chiseled_copper","Chiseled Copper",0,"#c07050",[rr("2 Cut Copper Slabs",1,{cut_copper_slab:2}),rr("Stonecutter (Cut Copper)",1,{cut_copper:1},"s"),rr("Stonecutter (Block)",4,{copper_block:1},"s")]);
X("copper_grate","Copper Grate",0,"#c07050",[rr("4 Blocks of Copper",4,{copper_block:4},"c3"),rr("Stonecutter",4,{copper_block:1},"s")]);
X("copper_door","Copper Door",3,"#c07050",[rr("6 Copper Ingots",3,{copper_ingot:6})]);
X("copper_trapdoor","Copper Trapdoor",3,"#c07050",[rr("4 Copper Ingots",1,{copper_ingot:4})]);
X("copper_bulb","Copper Bulb",4,"#c07050",[rr("3 Copper Blocks, Blaze Rod, Redstone",4,{copper_block:3,blaze_rod:1,redstone:1},"c3")]);
X("lightning_rod","Lightning Rod",4,"#c07050",[rr("3 Copper Ingots",1,{copper_ingot:3},"c3")]);
X("spyglass","Spyglass",5,"#c07050",[rr("Amethyst Shard + 2 Copper",1,{amethyst_shard:1,copper_ingot:2},"c3")],1);
// --- colours: concrete, glazed terracotta, candles, beds, banners
const COL=[["white","White","#f0f0f0"],["orange","Orange","#f9801d"],["magenta","Magenta","#c74ebd"],["light_blue","Light Blue","#3ab3da"],["yellow","Yellow","#fed83d"],["lime","Lime","#80c71f"],["pink","Pink","#f38baa"],["gray","Gray","#474f52"],["light_gray","Light Gray","#9d9d97"],["cyan","Cyan","#169c9c"],["purple","Purple","#8932b8"],["blue","Blue","#3c44aa"],["brown","Brown","#835432"],["green","Green","#5e7c16"],["red","Red","#b02e26"],["black","Black","#1d1d21"]];
X("candle","Candle",1,"#e8d8b0",[rr("String + Honeycomb",1,{string:1,honeycomb:1})]);
COL.forEach(([k,n,c])=>{
 X(k+"_concrete_powder",n+" Concrete Powder",1,c,[rr("4 Sand, 4 Gravel, Dye",8,{sand:4,gravel:4,[k+"_dye"]:1},"c3")]);
 X(k+"_concrete",n+" Concrete",1,c,[rr("Place "+n+" Powder in Water",1,{[k+"_concrete_powder"]:1},"i","Water")]);
 X(k+"_glazed_terracotta",n+" Glazed Terracotta",1,c,[rr("Smelt "+n+" Terracotta",1,{[k+"_terracotta"]:1})]);
 if(k!="white")X(k+"_candle",n+" Candle",1,c,[rr("Candle + "+n+" Dye",1,{candle:1,[k+"_dye"]:1})]);
 X(k+"_bed",n+" Bed",3,c,[rr("3 "+n+" Wool + 3 Planks",1,{[k+"_wool"]:3,oak_planks:3})],1);
 X(k+"_banner",n+" Banner",3,c,[rr("6 "+n+" Wool + Stick",1,{[k+"_wool"]:6,stick:1})],16);
});
// --- utility, redstone and gameplay items
X("blaze_powder","Blaze Powder",8,"#e9a21a",[rr("1 Blaze Rod",2,{blaze_rod:1})]);
X("ender_eye","Eye of Ender",8,"#1f8a6a",[rr("Ender Pearl + Blaze Powder",1,{ender_pearl:1,blaze_powder:1})]);
X("ender_chest","Ender Chest",3,"#1a2a3a",[rr("8 Obsidian + Eye of Ender",1,{obsidian:8,ender_eye:1},"c3")]);
X("shulker_box","Shulker Box",3,"#9a6aa0",[rr("2 Shulker Shells + Chest",1,{shulker_shell:2,chest:1})],1);
X("trapped_chest","Trapped Chest",4,"#a8741f",[rr("Chest + Tripwire Hook",1,{chest:1,tripwire_hook:1})]);
X("flower_pot","Flower Pot",3,"#a0503a",[rr("3 Bricks",1,{brick:3},"c3")]);
X("armor_stand","Armor Stand",3,"#a8844f",[rr("6 Sticks + Stone Slab",1,{stick:6,stone_slab:1},"c3")],16);
X("glass_bottle","Glass Bottle",8,"#c0e4ee",[rr("3 Glass",3,{glass:3},"c3")]);
X("scaffolding","Scaffolding",3,"#c8b850",[rr("6 Bamboo + String",6,{bamboo:6,string:1},"c3")]);
X("iron_chain","Chain",3,"#6a6a6a",[rr("Iron Ingot + 2 Nuggets",1,{iron_ingot:1,iron_nugget:2})]);
X("chiseled_bookshelf","Chiseled Bookshelf",3,"#7a5a33",[rr("6 Planks + 3 Slabs",1,{oak_planks:6,oak_slab:3},"c3")]);
X("jack_o_lantern","Jack o'Lantern",3,"#d98324",[rr("Carved Pumpkin + Torch",1,{carved_pumpkin:1,torch:1})]);
X("lead","Lead",5,"#c8a070",[rr("4 String + Slime Ball",2,{string:4,slime_ball:1},"c3")]);
X("carrot_on_a_stick","Carrot on a Stick",5,"#ee8a1d",[rr("Fishing Rod + Carrot",1,{fishing_rod:1,carrot:1})],1);
X("chest_minecart","Minecart with Chest",5,"#a8a8a8",[rr("Minecart + Chest",1,{minecart:1,chest:1})],1);
X("furnace_minecart","Minecart with Furnace",5,"#a8a8a8",[rr("Minecart + Furnace",1,{minecart:1,furnace:1})],1);
X("hopper_minecart","Minecart with Hopper",5,"#a8a8a8",[rr("Minecart + Hopper",1,{minecart:1,hopper:1})],1);
X("tnt_minecart","Minecart with TNT",5,"#a8a8a8",[rr("Minecart + TNT",1,{minecart:1,tnt:1})],1);
X("dried_kelp","Dried Kelp",7,"#3a5a3a",[rr("Smelt Kelp",1,{kelp:1})]);
X("dried_kelp_block","Dried Kelp Block",0,"#3a5a3a",[rr("9 Dried Kelp",1,{dried_kelp:9})]);
})();

Object.assign(TEX,{"netherrack":"textures/items/netherrack.png","end_stone":"textures/items/end_stone.png","red_sand":"textures/items/red_sand.png","mud":"textures/items/mud.png","moss_block":"textures/items/moss_block.png","ice":"textures/items/ice.png","kelp":"textures/items/kelp.png","cornflower":"textures/items/cornflower.png","lily_of_the_valley":"textures/items/lily_of_the_valley.png","sunflower":"textures/items/sunflower.png","lilac":"textures/items/lilac.png","peony":"textures/items/peony.png","rose_bush":"textures/items/rose_bush.png","granite":"textures/items/granite.png","diorite":"textures/items/diorite.png","andesite":"textures/items/andesite.png","cobbled_deepslate":"textures/items/cobbled_deepslate.png","blackstone":"textures/items/blackstone.png","amethyst_shard":"textures/items/amethyst_shard.png","honeycomb":"textures/items/honeycomb.png","nether_wart":"textures/items/nether_wart.png","emerald":"textures/items/emerald.png","shulker_shell":"textures/items/shulker_shell.png","bone":"textures/items/bone.png","raw_copper":"textures/items/raw_copper.png","sweet_berries":"textures/items/sweet_berries.png","snowball":"textures/items/snowball.png","cherry_log":"textures/items/cherry_log.png","cherry_wood":"textures/building/cherry_wood.png","stripped_cherry_log":"textures/building/stripped_cherry_log.png","stripped_cherry_wood":"textures/building/stripped_cherry_wood.png","cherry_planks":"textures/building/cherry_planks.png","cherry_stairs":"textures/building/cherry_stairs.png","cherry_slab":"textures/building/cherry_slab.png","cherry_fence":"textures/building/cherry_fence.png","cherry_fence_gate":"textures/building/cherry_fence_gate.png","cherry_door":"textures/building/cherry_door.png","cherry_trapdoor":"textures/building/cherry_trapdoor.png","cherry_pressure_plate":"textures/building/cherry_pressure_plate.png","cherry_button":"textures/building/cherry_button.png","pale_oak_log":"textures/items/pale_oak_log.png","pale_oak_wood":"textures/building/pale_oak_wood.png","stripped_pale_oak_log":"textures/building/stripped_pale_oak_log.png","stripped_pale_oak_wood":"textures/building/stripped_pale_oak_wood.png","pale_oak_planks":"textures/building/pale_oak_planks.png","pale_oak_stairs":"textures/building/pale_oak_stairs.png","pale_oak_slab":"textures/building/pale_oak_slab.png","pale_oak_fence":"textures/building/pale_oak_fence.png","pale_oak_fence_gate":"textures/building/pale_oak_fence_gate.png","pale_oak_door":"textures/building/pale_oak_door.png","pale_oak_trapdoor":"textures/building/pale_oak_trapdoor.png","pale_oak_pressure_plate":"textures/building/pale_oak_pressure_plate.png","pale_oak_button":"textures/building/pale_oak_button.png","crimson_stem":"textures/items/crimson_stem.png","crimson_hyphae":"textures/building/crimson_hyphae.png","stripped_crimson_stem":"textures/building/stripped_crimson_stem.png","stripped_crimson_hyphae":"textures/building/stripped_crimson_hyphae.png","crimson_planks":"textures/building/crimson_planks.png","crimson_stairs":"textures/building/crimson_stairs.png","crimson_slab":"textures/building/crimson_slab.png","crimson_fence":"textures/building/crimson_fence.png","crimson_fence_gate":"textures/building/crimson_fence_gate.png","crimson_door":"textures/building/crimson_door.png","crimson_trapdoor":"textures/building/crimson_trapdoor.png","crimson_pressure_plate":"textures/building/crimson_pressure_plate.png","crimson_button":"textures/building/crimson_button.png","warped_stem":"textures/items/warped_stem.png","warped_hyphae":"textures/building/warped_hyphae.png","stripped_warped_stem":"textures/building/stripped_warped_stem.png","stripped_warped_hyphae":"textures/building/stripped_warped_hyphae.png","warped_planks":"textures/building/warped_planks.png","warped_stairs":"textures/building/warped_stairs.png","warped_slab":"textures/building/warped_slab.png","warped_fence":"textures/building/warped_fence.png","warped_fence_gate":"textures/building/warped_fence_gate.png","warped_door":"textures/building/warped_door.png","warped_trapdoor":"textures/building/warped_trapdoor.png","warped_pressure_plate":"textures/building/warped_pressure_plate.png","warped_button":"textures/building/warped_button.png","bamboo_block":"textures/building/bamboo_block.png","stripped_bamboo_block":"textures/building/stripped_bamboo_block.png","bamboo_planks":"textures/building/bamboo_planks.png","bamboo_mosaic":"textures/building/bamboo_mosaic.png","bamboo_stairs":"textures/building/bamboo_stairs.png","bamboo_slab":"textures/building/bamboo_slab.png","bamboo_fence":"textures/building/bamboo_fence.png","bamboo_fence_gate":"textures/building/bamboo_fence_gate.png","bamboo_door":"textures/building/bamboo_door.png","bamboo_trapdoor":"textures/building/bamboo_trapdoor.png","bamboo_pressure_plate":"textures/building/bamboo_pressure_plate.png","bamboo_button":"textures/building/bamboo_button.png","oak_boat":"textures/items/oak_boat.png","spruce_sign":"textures/items/spruce_sign.png","spruce_boat":"textures/items/spruce_boat.png","birch_sign":"textures/items/birch_sign.png","birch_boat":"textures/items/birch_boat.png","jungle_sign":"textures/items/jungle_sign.png","jungle_boat":"textures/items/jungle_boat.png","acacia_sign":"textures/items/acacia_sign.png","acacia_boat":"textures/items/acacia_boat.png","dark_oak_sign":"textures/items/dark_oak_sign.png","dark_oak_boat":"textures/items/dark_oak_boat.png","mangrove_sign":"textures/items/mangrove_sign.png","mangrove_boat":"textures/items/mangrove_boat.png","cherry_sign":"textures/items/cherry_sign.png","cherry_boat":"textures/items/cherry_boat.png","pale_oak_sign":"textures/items/pale_oak_sign.png","pale_oak_boat":"textures/items/pale_oak_boat.png","bamboo_sign":"textures/items/bamboo_sign.png","bamboo_raft":"textures/items/bamboo_raft.png","crimson_sign":"textures/items/crimson_sign.png","warped_sign":"textures/items/warped_sign.png","polished_granite":"textures/building/polished_granite.png","granite_stairs":"textures/building/granite_stairs.png","granite_slab":"textures/building/granite_slab.png","granite_wall":"textures/building/granite_wall.png","polished_granite_stairs":"textures/building/polished_granite_stairs.png","polished_granite_slab":"textures/building/polished_granite_slab.png","polished_diorite":"textures/building/polished_diorite.png","diorite_stairs":"textures/building/diorite_stairs.png","diorite_slab":"textures/building/diorite_slab.png","diorite_wall":"textures/building/diorite_wall.png","polished_diorite_stairs":"textures/building/polished_diorite_stairs.png","polished_diorite_slab":"textures/building/polished_diorite_slab.png","polished_andesite":"textures/building/polished_andesite.png","andesite_stairs":"textures/building/andesite_stairs.png","andesite_slab":"textures/building/andesite_slab.png","andesite_wall":"textures/building/andesite_wall.png","polished_andesite_stairs":"textures/building/polished_andesite_stairs.png","polished_andesite_slab":"textures/building/polished_andesite_slab.png","deepslate":"textures/items/deepslate.png","polished_deepslate":"textures/building/polished_deepslate.png","deepslate_bricks":"textures/building/deepslate_bricks.png","deepslate_tiles":"textures/building/deepslate_tiles.png","cobbled_deepslate_stairs":"textures/building/cobbled_deepslate_stairs.png","cobbled_deepslate_slab":"textures/building/cobbled_deepslate_slab.png","cobbled_deepslate_wall":"textures/building/cobbled_deepslate_wall.png","polished_deepslate_stairs":"textures/building/polished_deepslate_stairs.png","polished_deepslate_slab":"textures/building/polished_deepslate_slab.png","polished_deepslate_wall":"textures/building/polished_deepslate_wall.png","deepslate_brick_stairs":"textures/building/deepslate_brick_stairs.png","deepslate_brick_slab":"textures/building/deepslate_brick_slab.png","deepslate_brick_wall":"textures/building/deepslate_brick_wall.png","deepslate_tile_stairs":"textures/building/deepslate_tile_stairs.png","deepslate_tile_slab":"textures/building/deepslate_tile_slab.png","deepslate_tile_wall":"textures/building/deepslate_tile_wall.png","polished_blackstone":"textures/building/polished_blackstone.png","polished_blackstone_bricks":"textures/building/polished_blackstone_bricks.png","blackstone_stairs":"textures/building/blackstone_stairs.png","blackstone_slab":"textures/building/blackstone_slab.png","blackstone_wall":"textures/building/blackstone_wall.png","polished_blackstone_stairs":"textures/building/polished_blackstone_stairs.png","polished_blackstone_slab":"textures/building/polished_blackstone_slab.png","polished_blackstone_wall":"textures/building/polished_blackstone_wall.png","polished_blackstone_brick_stairs":"textures/building/polished_blackstone_brick_stairs.png","polished_blackstone_brick_slab":"textures/building/polished_blackstone_brick_slab.png","polished_blackstone_brick_wall":"textures/building/polished_blackstone_brick_wall.png","polished_blackstone_button":"textures/items/polished_blackstone_button.png","polished_blackstone_pressure_plate":"textures/items/polished_blackstone_pressure_plate.png","nether_brick":"textures/items/nether_brick.png","nether_bricks":"textures/building/nether_bricks.png","red_nether_bricks":"textures/building/red_nether_bricks.png","nether_brick_fence":"textures/building/nether_brick_fence.png","nether_brick_stairs":"textures/building/nether_brick_stairs.png","nether_brick_slab":"textures/building/nether_brick_slab.png","nether_brick_wall":"textures/building/nether_brick_wall.png","red_nether_brick_stairs":"textures/building/red_nether_brick_stairs.png","red_nether_brick_slab":"textures/building/red_nether_brick_slab.png","red_nether_brick_wall":"textures/building/red_nether_brick_wall.png","red_sandstone":"textures/building/red_sandstone.png","red_sandstone_stairs":"textures/building/red_sandstone_stairs.png","red_sandstone_slab":"textures/building/red_sandstone_slab.png","red_sandstone_wall":"textures/building/red_sandstone_wall.png","sandstone_wall":"textures/building/sandstone_wall.png","cut_sandstone":"textures/building/cut_sandstone.png","smooth_sandstone":"textures/building/smooth_sandstone.png","chiseled_sandstone":"textures/building/chiseled_sandstone.png","packed_mud":"textures/building/packed_mud.png","mud_bricks":"textures/building/mud_bricks.png","mud_brick_stairs":"textures/building/mud_brick_stairs.png","mud_brick_slab":"textures/building/mud_brick_slab.png","mud_brick_wall":"textures/building/mud_brick_wall.png","end_stone_bricks":"textures/building/end_stone_bricks.png","end_stone_brick_stairs":"textures/building/end_stone_brick_stairs.png","end_stone_brick_slab":"textures/building/end_stone_brick_slab.png","end_stone_brick_wall":"textures/building/end_stone_brick_wall.png","quartz_block":"textures/building/quartz_block.png","chiseled_quartz_block":"textures/building/chiseled_quartz_block.png","quartz_pillar":"textures/building/quartz_pillar.png","quartz_bricks":"textures/building/quartz_bricks.png","smooth_quartz":"textures/building/smooth_quartz.png","quartz_stairs":"textures/building/quartz_stairs.png","quartz_slab":"textures/building/quartz_slab.png","mossy_cobblestone":"textures/building/mossy_cobblestone.png","mossy_stone_bricks":"textures/building/mossy_stone_bricks.png","cracked_stone_bricks":"textures/building/cracked_stone_bricks.png","chiseled_stone_bricks":"textures/building/chiseled_stone_bricks.png","snow_block":"textures/building/snow_block.png","packed_ice":"textures/building/packed_ice.png","blue_ice":"textures/building/blue_ice.png","lapis_block":"textures/items/lapis_block.png","emerald_block":"textures/items/emerald_block.png","amethyst_block":"textures/building/amethyst_block.png","bone_block":"textures/building/bone_block.png","copper_ingot":"textures/items/copper_ingot.png","copper_block":"textures/building/copper_block.png","cut_copper":"textures/building/cut_copper.png","cut_copper_stairs":"textures/building/cut_copper_stairs.png","cut_copper_slab":"textures/building/cut_copper_slab.png","chiseled_copper":"textures/building/chiseled_copper.png","copper_grate":"textures/building/copper_grate.png","copper_door":"textures/items/copper_door.png","copper_trapdoor":"textures/items/copper_trapdoor.png","copper_bulb":"textures/items/copper_bulb.png","lightning_rod":"textures/items/lightning_rod.png","spyglass":"textures/items/spyglass.png","candle":"textures/items/candle.png","white_concrete_powder":"textures/items/white_concrete_powder.png","white_concrete":"textures/items/white_concrete.png","white_glazed_terracotta":"textures/items/white_glazed_terracotta.png","white_banner":"textures/items/white_banner.png","orange_concrete_powder":"textures/items/orange_concrete_powder.png","orange_concrete":"textures/items/orange_concrete.png","orange_glazed_terracotta":"textures/items/orange_glazed_terracotta.png","orange_candle":"textures/items/orange_candle.png","orange_bed":"textures/items/orange_bed.png","orange_banner":"textures/items/orange_banner.png","magenta_concrete_powder":"textures/items/magenta_concrete_powder.png","magenta_concrete":"textures/items/magenta_concrete.png","magenta_glazed_terracotta":"textures/items/magenta_glazed_terracotta.png","magenta_candle":"textures/items/magenta_candle.png","magenta_bed":"textures/items/magenta_bed.png","magenta_banner":"textures/items/magenta_banner.png","light_blue_concrete_powder":"textures/items/light_blue_concrete_powder.png","light_blue_concrete":"textures/items/light_blue_concrete.png","light_blue_glazed_terracotta":"textures/items/light_blue_glazed_terracotta.png","light_blue_candle":"textures/items/light_blue_candle.png","light_blue_bed":"textures/items/light_blue_bed.png","light_blue_banner":"textures/items/light_blue_banner.png","yellow_concrete_powder":"textures/items/yellow_concrete_powder.png","yellow_concrete":"textures/items/yellow_concrete.png","yellow_glazed_terracotta":"textures/items/yellow_glazed_terracotta.png","yellow_candle":"textures/items/yellow_candle.png","yellow_bed":"textures/items/yellow_bed.png","yellow_banner":"textures/items/yellow_banner.png","lime_concrete_powder":"textures/items/lime_concrete_powder.png","lime_concrete":"textures/items/lime_concrete.png","lime_glazed_terracotta":"textures/items/lime_glazed_terracotta.png","lime_candle":"textures/items/lime_candle.png","lime_bed":"textures/items/lime_bed.png","lime_banner":"textures/items/lime_banner.png","pink_concrete_powder":"textures/items/pink_concrete_powder.png","pink_concrete":"textures/items/pink_concrete.png","pink_glazed_terracotta":"textures/items/pink_glazed_terracotta.png","pink_candle":"textures/items/pink_candle.png","pink_bed":"textures/items/pink_bed.png","pink_banner":"textures/items/pink_banner.png","gray_concrete_powder":"textures/items/gray_concrete_powder.png","gray_concrete":"textures/items/gray_concrete.png","gray_glazed_terracotta":"textures/items/gray_glazed_terracotta.png","gray_candle":"textures/items/gray_candle.png","gray_bed":"textures/items/gray_bed.png","gray_banner":"textures/items/gray_banner.png","light_gray_concrete_powder":"textures/items/light_gray_concrete_powder.png","light_gray_concrete":"textures/items/light_gray_concrete.png","light_gray_glazed_terracotta":"textures/items/light_gray_glazed_terracotta.png","light_gray_candle":"textures/items/light_gray_candle.png","light_gray_bed":"textures/items/light_gray_bed.png","light_gray_banner":"textures/items/light_gray_banner.png","cyan_concrete_powder":"textures/items/cyan_concrete_powder.png","cyan_concrete":"textures/items/cyan_concrete.png","cyan_glazed_terracotta":"textures/items/cyan_glazed_terracotta.png","cyan_candle":"textures/items/cyan_candle.png","cyan_bed":"textures/items/cyan_bed.png","cyan_banner":"textures/items/cyan_banner.png","purple_concrete_powder":"textures/items/purple_concrete_powder.png","purple_concrete":"textures/items/purple_concrete.png","purple_glazed_terracotta":"textures/items/purple_glazed_terracotta.png","purple_candle":"textures/items/purple_candle.png","purple_bed":"textures/items/purple_bed.png","purple_banner":"textures/items/purple_banner.png","blue_concrete_powder":"textures/items/blue_concrete_powder.png","blue_concrete":"textures/items/blue_concrete.png","blue_glazed_terracotta":"textures/items/blue_glazed_terracotta.png","blue_candle":"textures/items/blue_candle.png","blue_bed":"textures/items/blue_bed.png","blue_banner":"textures/items/blue_banner.png","brown_concrete_powder":"textures/items/brown_concrete_powder.png","brown_concrete":"textures/items/brown_concrete.png","brown_glazed_terracotta":"textures/items/brown_glazed_terracotta.png","brown_candle":"textures/items/brown_candle.png","brown_bed":"textures/items/brown_bed.png","brown_banner":"textures/items/brown_banner.png","green_concrete_powder":"textures/items/green_concrete_powder.png","green_concrete":"textures/items/green_concrete.png","green_glazed_terracotta":"textures/items/green_glazed_terracotta.png","green_candle":"textures/items/green_candle.png","green_bed":"textures/items/green_bed.png","green_banner":"textures/items/green_banner.png","red_concrete_powder":"textures/items/red_concrete_powder.png","red_concrete":"textures/items/red_concrete.png","red_glazed_terracotta":"textures/items/red_glazed_terracotta.png","red_candle":"textures/items/red_candle.png","red_bed":"textures/items/red_bed.png","red_banner":"textures/items/red_banner.png","black_concrete_powder":"textures/items/black_concrete_powder.png","black_concrete":"textures/items/black_concrete.png","black_glazed_terracotta":"textures/items/black_glazed_terracotta.png","black_candle":"textures/items/black_candle.png","black_bed":"textures/items/black_bed.png","black_banner":"textures/items/black_banner.png","blaze_powder":"textures/items/blaze_powder.png","ender_eye":"textures/items/ender_eye.png","ender_chest":"textures/items/ender_chest.png","shulker_box":"textures/items/shulker_box.png","trapped_chest":"textures/items/trapped_chest.png","flower_pot":"textures/items/flower_pot.png","armor_stand":"textures/items/armor_stand.png","glass_bottle":"textures/items/glass_bottle.png","scaffolding":"textures/items/scaffolding.png","iron_chain":"textures/items/iron_chain.png","chiseled_bookshelf":"textures/items/chiseled_bookshelf.png","jack_o_lantern":"textures/items/jack_o_lantern.png","lead":"textures/items/lead.png","carrot_on_a_stick":"textures/items/carrot_on_a_stick.png","chest_minecart":"textures/items/chest_minecart.png","furnace_minecart":"textures/items/furnace_minecart.png","hopper_minecart":"textures/items/hopper_minecart.png","tnt_minecart":"textures/items/tnt_minecart.png","dried_kelp":"textures/items/dried_kelp.png","dried_kelp_block":"textures/building/dried_kelp_block.png"});for(const k in TEX)if(I[k]&&!I[k].img)I[k].img=TEX[k];
// ===== Catalogue v4: ores, netherite, prismarine, tuff, resin, purpur, soul items, copper gear, plants, mob drops =====
(function(){
const X=(id,name,tab,col,rec,stack)=>{if(I[id])return;d(id,name,tab,col,rec||[]);if(stack)I[id].stack=stack};
const raw=(id,name,tab,col,stack)=>X(id,name,tab,col,[],stack);
const rr=R, cap=s=>s.split("_").map(w=>w[0].toUpperCase()+w.slice(1)).join(" ");
const SC=(id,out=1,lab)=>rr(lab||"Stonecutter",out,{[id]:1},"s");
const SCs=(src,out)=>src.map(s=>SC(s,out,src.length>1?"Stonecutter ("+I[s].name+")":"Stonecutter"));
const F=(base,pre,nm,src,col,wall)=>{
 X(pre+"_stairs",nm+" Stairs",0,col,[rr("6 "+I[base].name,4,{[base]:6}),...SCs(src,1)]);
 X(pre+"_slab",nm+" Slab",0,col,[rr("3 "+I[base].name,6,{[base]:3}),...SCs(src,2)]);
 if(wall)X(pre+"_wall",nm+" Wall",0,col,[rr("6 "+I[base].name,6,{[base]:6}),...SCs(src,1)]);
};
const POL=(id,nm,from,src,col)=>X(id,nm,0,col,[rr("4 "+I[from].name,4,{[from]:4}),...SCs(src,1)]);
// --- plain raw items (name generated from the id)
const RAW=(tab,col,ids,stack)=>ids.forEach(i=>raw(i,cap(i),tab,col,stack));
RAW(2,"#4a7a3a",["oak_leaves","spruce_leaves","birch_leaves","jungle_leaves","acacia_leaves","dark_oak_leaves","mangrove_leaves","cherry_leaves","pale_oak_leaves","azalea_leaves","flowering_azalea_leaves",
 "oak_sapling","spruce_sapling","birch_sapling","jungle_sapling","acacia_sapling","dark_oak_sapling","cherry_sapling","pale_oak_sapling","azalea","flowering_azalea","fern","large_fern","short_grass","tall_grass","vine","lily_pad","cobweb","seagrass","sponge","shroomlight","glow_lichen","twisting_vines","weeping_vines","red_tulip","white_tulip","oxeye_daisy","wither_rose","torchflower","pink_petals","brown_mushroom_block","red_mushroom_block","mushroom_stem"]);
RAW(2,"#6a6a6a",["coal_ore","iron_ore","copper_ore","gold_ore","redstone_ore","lapis_ore","diamond_ore","emerald_ore","nether_gold_ore","nether_quartz_ore","deepslate_coal_ore","deepslate_iron_ore","deepslate_copper_ore","deepslate_gold_ore","deepslate_redstone_ore","deepslate_lapis_ore","deepslate_diamond_ore","deepslate_emerald_ore","ancient_debris","tuff","basalt","magma_block","dripstone_block","pointed_dripstone","soul_sand","soul_soil","crying_obsidian"]);
RAW(8,"#c8c8c8",["wheat_seeds","pumpkin_seeds","melon_seeds","beetroot_seeds","rabbit_foot","rabbit_hide","phantom_membrane","echo_shard","glow_ink_sac","turtle_scute","armadillo_scute","spider_eye","ghast_tear","nether_star","prismarine_shard","prismarine_crystals","chorus_fruit","resin_clump"]);
RAW(7,"#c07a5a",["rotten_flesh","pufferfish","tropical_fish","glow_berries","poisonous_potato","rabbit"]);
I.rabbit.name="Raw Rabbit";
I.leather.rec.push(rr("4 Rabbit Hide",1,{rabbit_hide:4}));
// ores can be smelted directly
I.iron_ingot.rec.push(rr("Smelt Iron Ore",1,{iron_ore:1}));
I.gold_ingot.rec.push(rr("Smelt Gold Ore",1,{gold_ore:1}));
I.copper_ingot.rec.push(rr("Smelt Copper Ore",1,{copper_ore:1}));
X("raw_iron_block","Block of Raw Iron",0,"#d8a080",[rr("9 Raw Iron",1,{raw_iron:9})]);
X("raw_gold_block","Block of Raw Gold",0,"#e8c050",[rr("9 Raw Gold",1,{raw_gold:9})]);
X("raw_copper_block","Block of Raw Copper",0,"#c07050",[rr("9 Raw Copper",1,{raw_copper:9})]);
X("clay","Clay",2,"#9fa6b5",[rr("4 Clay Balls",1,{clay_ball:4}),rr("Raw Material",1,{},"r")]);
// netherite
X("netherite_scrap","Netherite Scrap",8,"#6a4a40",[rr("Smelt Ancient Debris",1,{ancient_debris:1})]);
X("netherite_ingot","Netherite Ingot",8,"#4a3f45",[rr("4 Scrap + 4 Gold Ingots",1,{netherite_scrap:4,gold_ingot:4},"c3")]);
X("netherite_block","Block of Netherite",0,"#3a3036",[rr("9 Netherite Ingots",1,{netherite_ingot:9})]);
// prismarine (no stonecutter)
X("prismarine","Prismarine",0,"#5aa89a",[rr("4 Prismarine Shards",1,{prismarine_shard:4})]);
X("prismarine_bricks","Prismarine Bricks",0,"#5ab0a0",[rr("9 Prismarine Shards",1,{prismarine_shard:9},"c3")]);
X("dark_prismarine","Dark Prismarine",0,"#2f5a4a",[rr("8 Shards + Black Dye",1,{prismarine_shard:8,black_dye:1},"c3")]);
X("sea_lantern","Sea Lantern",3,"#c8e8e0",[rr("4 Shards + 5 Crystals",1,{prismarine_shard:4,prismarine_crystals:5},"c3")]);
F("prismarine","prismarine","Prismarine",[],"#5aa89a",true);
F("prismarine_bricks","prismarine_brick","Prismarine Brick",[],"#5ab0a0",false);
F("dark_prismarine","dark_prismarine","Dark Prismarine",[],"#2f5a4a",false);
// tuff
POL("polished_tuff","Polished Tuff","tuff",["tuff"],"#7a7a70");
POL("tuff_bricks","Tuff Bricks","polished_tuff",["polished_tuff","tuff"],"#7a7a70");
F("tuff","tuff","Tuff",["tuff"],"#6a6a60",true);
F("polished_tuff","polished_tuff","Polished Tuff",["polished_tuff","tuff"],"#7a7a70",true);
F("tuff_bricks","tuff_brick","Tuff Brick",["tuff_bricks","polished_tuff","tuff"],"#7a7a70",true);
X("chiseled_tuff","Chiseled Tuff",0,"#7a7a70",[rr("2 Tuff Slabs",1,{tuff_slab:2}),SC("tuff")]);
X("chiseled_tuff_bricks","Chiseled Tuff Bricks",0,"#7a7a70",[rr("2 Tuff Brick Slabs",1,{tuff_brick_slab:2}),SC("tuff_bricks"),SC("polished_tuff"),SC("tuff")]);
// resin
X("resin_brick","Resin Brick",8,"#d8602a",[rr("Smelt Resin Clump",1,{resin_clump:1})]);
X("resin_block","Block of Resin",0,"#d8602a",[rr("9 Resin Clumps",1,{resin_clump:9})]);
X("resin_bricks","Resin Bricks",0,"#d8602a",[rr("4 Resin Bricks",1,{resin_brick:4})]);
F("resin_bricks","resin_brick","Resin Brick",["resin_bricks"],"#d8602a",true);
X("chiseled_resin_bricks","Chiseled Resin Bricks",0,"#d8602a",[rr("2 Resin Brick Slabs",1,{resin_brick_slab:2}),SC("resin_bricks")]);
// purpur and end
X("popped_chorus_fruit","Popped Chorus Fruit",8,"#a07ab0",[rr("Smelt Chorus Fruit",1,{chorus_fruit:1})]);
X("purpur_block","Purpur Block",0,"#a87ab0",[rr("4 Popped Chorus Fruit",4,{popped_chorus_fruit:4})]);
X("purpur_pillar","Purpur Pillar",0,"#a87ab0",[rr("2 Purpur Slabs",1,{purpur_slab:2}),SC("purpur_block")]);
F("purpur_block","purpur","Purpur",["purpur_block"],"#a87ab0",false);
X("end_rod","End Rod",3,"#f0e8f0",[rr("Blaze Rod + Popped Chorus",4,{blaze_rod:1,popped_chorus_fruit:1})]);
X("end_crystal","End Crystal",3,"#d8a0e8",[rr("7 Glass, Eye of Ender, Ghast Tear",1,{glass:7,ender_eye:1,ghast_tear:1},"c3")]);
X("beacon","Beacon",3,"#a0e8e8",[rr("5 Glass, 3 Obsidian, Nether Star",1,{glass:5,obsidian:3,nether_star:1},"c3")]);
X("respawn_anchor","Respawn Anchor",3,"#2a1a3a",[rr("6 Crying Obsidian + 3 Glowstone",1,{crying_obsidian:6,glowstone:3},"c3")]);
X("lodestone","Lodestone",3,"#8a8a90",[rr("8 Chiseled Stone Bricks + Netherite",1,{chiseled_stone_bricks:8,netherite_ingot:1},"c3")]);
X("tinted_glass","Tinted Glass",0,"#3a2a4a",[rr("4 Amethyst Shards + Glass",2,{amethyst_shard:4,glass:1},"c3")]);
// stone details
X("smooth_stone_slab","Smooth Stone Slab",0,"#9a9a9a",[rr("3 Smooth Stone",6,{smooth_stone:3}),SC("smooth_stone",2)]);
F("smooth_quartz","smooth_quartz","Smooth Quartz",["smooth_quartz"],"#ece8de",false);
F("smooth_sandstone","smooth_sandstone","Smooth Sandstone",["smooth_sandstone"],"#dccf96",false);
X("smooth_red_sandstone","Smooth Red Sandstone",0,"#b5612a",[rr("Smelt Red Sandstone",1,{red_sandstone:1})]);
F("smooth_red_sandstone","smooth_red_sandstone","Smooth Red Sandstone",["smooth_red_sandstone"],"#b5612a",false);
X("cut_red_sandstone","Cut Red Sandstone",0,"#b5612a",[rr("4 Red Sandstone",4,{red_sandstone:4}),SC("red_sandstone")]);
X("cut_sandstone_slab","Cut Sandstone Slab",0,"#dccf96",[rr("3 Cut Sandstone",6,{cut_sandstone:3}),SC("cut_sandstone",2),SC("sandstone",2)]);
X("cut_red_sandstone_slab","Cut Red Sandstone Slab",0,"#b5612a",[rr("3 Cut Red Sandstone",6,{cut_red_sandstone:3}),SC("cut_red_sandstone",2),SC("red_sandstone",2)]);
X("chiseled_red_sandstone","Chiseled Red Sandstone",0,"#b5612a",[rr("2 Red Sandstone Slabs",1,{red_sandstone_slab:2}),SC("red_sandstone")]);
F("mossy_cobblestone","mossy_cobblestone","Mossy Cobblestone",["mossy_cobblestone"],"#6a8a5a",true);
F("mossy_stone_bricks","mossy_stone_brick","Mossy Stone Brick",["mossy_stone_bricks"],"#7a8a6a",true);
X("chiseled_nether_bricks","Chiseled Nether Bricks",0,"#3a1a1e",[rr("2 Nether Brick Slabs",1,{nether_brick_slab:2}),SC("nether_bricks")]);
X("cracked_nether_bricks","Cracked Nether Bricks",0,"#3a1a1e",[rr("Smelt Nether Bricks",1,{nether_bricks:1})]);
X("chiseled_polished_blackstone","Chiseled Polished Blackstone",0,"#3a343c",[rr("2 Polished Blackstone Slabs",1,{polished_blackstone_slab:2}),SC("polished_blackstone"),SC("blackstone")]);
X("cracked_polished_blackstone_bricks","Cracked Polished Blackstone Bricks",0,"#3a343c",[rr("Smelt Polished Blackstone Bricks",1,{polished_blackstone_bricks:1})]);
X("chiseled_deepslate","Chiseled Deepslate",0,"#505058",[rr("2 Cobbled Deepslate Slabs",1,{cobbled_deepslate_slab:2}),SC("cobbled_deepslate")]);
X("cracked_deepslate_bricks","Cracked Deepslate Bricks",0,"#505058",[rr("Smelt Deepslate Bricks",1,{deepslate_bricks:1})]);
X("cracked_deepslate_tiles","Cracked Deepslate Tiles",0,"#454550",[rr("Smelt Deepslate Tiles",1,{deepslate_tiles:1})]);
X("bamboo_mosaic_slab","Bamboo Mosaic Slab",0,"#c8b850",[rr("3 Bamboo Mosaic",6,{bamboo_mosaic:3})]);
X("bamboo_mosaic_stairs","Bamboo Mosaic Stairs",0,"#c8b850",[rr("6 Bamboo Mosaic",4,{bamboo_mosaic:6})]);
X("polished_basalt","Polished Basalt",0,"#5a5a60",[rr("4 Basalt",4,{basalt:4}),SC("basalt")]);
X("smooth_basalt","Smooth Basalt",0,"#4a4a50",[rr("Smelt Basalt",1,{basalt:1})]);
X("honeycomb_block","Honeycomb Block",0,"#e8a020",[rr("4 Honeycomb",1,{honeycomb:4})]);
X("magma_cream","Magma Cream",8,"#e8a040",[rr("Blaze Powder + Slime Ball",1,{blaze_powder:1,slime_ball:1})]);
// soul items
X("soul_torch","Soul Torch",3,"#5ac0d8",[rr("Coal + Stick + Soul Sand",4,{coal:1,stick:1,soul_sand:1},"c3"),rr("Coal + Stick + Soul Soil",4,{coal:1,stick:1,soul_soil:1},"c3"),rr("Charcoal + Stick + Soul Sand",4,{charcoal:1,stick:1,soul_sand:1},"c3"),rr("Charcoal + Stick + Soul Soil",4,{charcoal:1,stick:1,soul_soil:1},"c3")]);
X("soul_lantern","Soul Lantern",3,"#5ac0d8",[rr("Soul Torch + 8 Iron Nuggets",1,{soul_torch:1,iron_nugget:8},"c3")]);
X("soul_campfire","Soul Campfire",3,"#5ac0d8",[rr("3 Sticks, Soul Sand, 3 Logs",1,{stick:3,soul_sand:1,oak_log:3},"c3"),rr("3 Sticks, Soul Soil, 3 Logs",1,{stick:3,soul_soil:1,oak_log:3},"c3")]);
// copper gear
X("copper_nugget","Copper Nugget",8,"#c07050",[rr("1 Copper Ingot",9,{copper_ingot:1})]);
X("copper_bars","Copper Bars",0,"#c07050",[rr("6 Copper Ingots",16,{copper_ingot:6},"c3")]);
X("copper_chain","Copper Chain",3,"#c07050",[rr("Copper Ingot + 2 Nuggets",1,{copper_ingot:1,copper_nugget:2},"c3")]);
[["pickaxe","Pickaxe",3,5],["axe","Axe",3,5],["shovel","Shovel",1,5],["hoe","Hoe",2,5],["sword","Sword",2,6]].forEach(([t,n,q,tab])=>
 X("copper_"+t,"Copper "+n,tab,"#c07050",[rr(q+" Copper, "+(t=="sword"?1:2)+" Stick"+(t=="sword"?"":"s"),1,{copper_ingot:q,stick:t=="sword"?1:2},"c3")],1));
[["helmet","Helmet",5],["chestplate","Chestplate",8],["leggings","Leggings",7],["boots","Boots",4]].forEach(([p,n,q])=>X("copper_"+p,"Copper "+n,6,"#c07050",[rr(q+" Copper Ingots",1,{copper_ingot:q},"c3")],1));
// utility and gameplay
X("heavy_weighted_pressure_plate","Heavy Weighted Pressure Plate",4,"#d0d0d0",[rr("2 Iron Ingots",1,{iron_ingot:2})]);
X("light_weighted_pressure_plate","Light Weighted Pressure Plate",4,"#f0c93a",[rr("2 Gold Ingots",1,{gold_ingot:2})]);
X("map","Map",5,"#d8c898",[rr("8 Paper + Compass",1,{paper:8,compass:1},"c3")]);
X("bundle","Bundle",5,"#a0603a",[rr("String + Leather",1,{string:1,leather:1})],1);
X("brush","Brush",5,"#c8a070",[rr("Feather, Copper, Stick",1,{feather:1,copper_ingot:1,stick:1},"c3")],1);
X("fire_charge","Fire Charge",5,"#e8702a",[rr("Gunpowder, Blaze Powder, Coal",3,{gunpowder:1,blaze_powder:1,coal:1}),rr("Gunpowder, Blaze Powder, Charcoal",3,{gunpowder:1,blaze_powder:1,charcoal:1})]);
X("firework_rocket","Firework Rocket",5,"#c83a2a",[rr("Paper + Gunpowder",3,{paper:1,gunpowder:1})]);
X("recovery_compass","Recovery Compass",5,"#4a8a8a",[rr("8 Echo Shards + Compass",1,{echo_shard:8,compass:1},"c3")]);
X("glow_item_frame","Glow Item Frame",3,"#a8744a",[rr("Item Frame + Glow Ink Sac",1,{item_frame:1,glow_ink_sac:1})]);
X("decorated_pot","Decorated Pot",3,"#a0503a",[rr("4 Bricks",1,{brick:4},"c3")]);
X("writable_book","Book and Quill",5,"#6a4a8a",[rr("Book + Ink Sac + Feather",1,{book:1,ink_sac:1,feather:1})],1);
X("turtle_helmet","Turtle Shell",6,"#4a8a4a",[rr("5 Turtle Scutes",1,{turtle_scute:5},"c3")],1);
X("wolf_armor","Wolf Armor",6,"#c0a080",[rr("7 Armadillo Scutes",1,{armadillo_scute:7},"c3")],1);
["oak","spruce","birch","jungle","acacia","dark_oak","mangrove","cherry","pale_oak"].forEach(p=>{if(I[p+"_boat"])X(p+"_chest_boat",I[p+"_boat"].name.replace("Boat","Boat with Chest"),5,"#b8945f",[rr("Boat + Chest",1,{[p+"_boat"]:1,chest:1})],1)});
X("bamboo_chest_raft","Bamboo Raft with Chest",5,"#c8b850",[rr("Raft + Chest",1,{bamboo_raft:1,chest:1})],1);
// food extras
X("cooked_rabbit","Cooked Rabbit",7,"#9a5a2a",[rr("Smelt Raw Rabbit",1,{rabbit:1})]);
X("rabbit_stew","Rabbit Stew",7,"#a8683a",[rr("Rabbit, Carrot, Potato, Mushroom, Bowl",1,{cooked_rabbit:1,carrot:1,baked_potato:1,red_mushroom:1,bowl:1},"c3"),rr("Rabbit, Carrot, Potato, Brown Mushroom, Bowl",1,{cooked_rabbit:1,carrot:1,baked_potato:1,brown_mushroom:1,bowl:1},"c3")],1);
X("fermented_spider_eye","Fermented Spider Eye",8,"#8a2a3a",[rr("Spider Eye, Brown Mushroom, Sugar",1,{spider_eye:1,brown_mushroom:1,sugar:1})]);
X("glistering_melon_slice","Glistering Melon Slice",7,"#e8b050",[rr("8 Gold Nuggets + Melon Slice",1,{gold_nugget:8,melon_slice:1},"c3")]);
})();

Object.assign(TEX,{"oak_leaves":"textures/items/oak_leaves.png","spruce_leaves":"textures/items/spruce_leaves.png","birch_leaves":"textures/items/birch_leaves.png","jungle_leaves":"textures/items/jungle_leaves.png","acacia_leaves":"textures/items/acacia_leaves.png","dark_oak_leaves":"textures/items/dark_oak_leaves.png","mangrove_leaves":"textures/items/mangrove_leaves.png","cherry_leaves":"textures/items/cherry_leaves.png","pale_oak_leaves":"textures/items/pale_oak_leaves.png","azalea_leaves":"textures/items/azalea_leaves.png","flowering_azalea_leaves":"textures/items/flowering_azalea_leaves.png","oak_sapling":"textures/items/oak_sapling.png","spruce_sapling":"textures/items/spruce_sapling.png","birch_sapling":"textures/items/birch_sapling.png","jungle_sapling":"textures/items/jungle_sapling.png","acacia_sapling":"textures/items/acacia_sapling.png","dark_oak_sapling":"textures/items/dark_oak_sapling.png","cherry_sapling":"textures/items/cherry_sapling.png","pale_oak_sapling":"textures/items/pale_oak_sapling.png","azalea":"textures/items/azalea.png","flowering_azalea":"textures/items/flowering_azalea.png","fern":"textures/items/fern.png","large_fern":"textures/items/large_fern.png","short_grass":"textures/items/short_grass.png","tall_grass":"textures/items/tall_grass.png","vine":"textures/items/vine.png","lily_pad":"textures/items/lily_pad.png","cobweb":"textures/items/cobweb.png","seagrass":"textures/items/seagrass.png","sponge":"textures/items/sponge.png","shroomlight":"textures/items/shroomlight.png","glow_lichen":"textures/items/glow_lichen.png","twisting_vines":"textures/items/twisting_vines.png","weeping_vines":"textures/items/weeping_vines.png","red_tulip":"textures/items/red_tulip.png","white_tulip":"textures/items/white_tulip.png","oxeye_daisy":"textures/items/oxeye_daisy.png","wither_rose":"textures/items/wither_rose.png","torchflower":"textures/items/torchflower.png","pink_petals":"textures/items/pink_petals.png","brown_mushroom_block":"textures/items/brown_mushroom_block.png","red_mushroom_block":"textures/items/red_mushroom_block.png","mushroom_stem":"textures/items/mushroom_stem.png","coal_ore":"textures/items/coal_ore.png","iron_ore":"textures/items/iron_ore.png","copper_ore":"textures/items/copper_ore.png","gold_ore":"textures/items/gold_ore.png","redstone_ore":"textures/items/redstone_ore.png","lapis_ore":"textures/items/lapis_ore.png","diamond_ore":"textures/items/diamond_ore.png","emerald_ore":"textures/items/emerald_ore.png","nether_gold_ore":"textures/items/nether_gold_ore.png","nether_quartz_ore":"textures/items/nether_quartz_ore.png","deepslate_coal_ore":"textures/items/deepslate_coal_ore.png","deepslate_iron_ore":"textures/items/deepslate_iron_ore.png","deepslate_copper_ore":"textures/items/deepslate_copper_ore.png","deepslate_gold_ore":"textures/items/deepslate_gold_ore.png","deepslate_redstone_ore":"textures/items/deepslate_redstone_ore.png","deepslate_lapis_ore":"textures/items/deepslate_lapis_ore.png","deepslate_diamond_ore":"textures/items/deepslate_diamond_ore.png","deepslate_emerald_ore":"textures/items/deepslate_emerald_ore.png","ancient_debris":"textures/items/ancient_debris.png","tuff":"textures/items/tuff.png","basalt":"textures/items/basalt.png","magma_block":"textures/items/magma_block.png","dripstone_block":"textures/items/dripstone_block.png","pointed_dripstone":"textures/items/pointed_dripstone.png","soul_sand":"textures/items/soul_sand.png","soul_soil":"textures/items/soul_soil.png","crying_obsidian":"textures/items/crying_obsidian.png","wheat_seeds":"textures/items/wheat_seeds.png","pumpkin_seeds":"textures/items/pumpkin_seeds.png","melon_seeds":"textures/items/melon_seeds.png","beetroot_seeds":"textures/items/beetroot_seeds.png","rabbit_foot":"textures/items/rabbit_foot.png","rabbit_hide":"textures/items/rabbit_hide.png","phantom_membrane":"textures/items/phantom_membrane.png","echo_shard":"textures/items/echo_shard.png","glow_ink_sac":"textures/items/glow_ink_sac.png","turtle_scute":"textures/items/turtle_scute.png","armadillo_scute":"textures/items/armadillo_scute.png","spider_eye":"textures/items/spider_eye.png","ghast_tear":"textures/items/ghast_tear.png","nether_star":"textures/items/nether_star.png","prismarine_shard":"textures/items/prismarine_shard.png","prismarine_crystals":"textures/items/prismarine_crystals.png","chorus_fruit":"textures/items/chorus_fruit.png","resin_clump":"textures/items/resin_clump.png","rotten_flesh":"textures/items/rotten_flesh.png","pufferfish":"textures/items/pufferfish.png","tropical_fish":"textures/items/tropical_fish.png","glow_berries":"textures/items/glow_berries.png","poisonous_potato":"textures/items/poisonous_potato.png","rabbit":"textures/items/rabbit.png","raw_iron_block":"textures/building/raw_iron_block.png","raw_gold_block":"textures/building/raw_gold_block.png","raw_copper_block":"textures/building/raw_copper_block.png","clay":"textures/items/clay.png","netherite_scrap":"textures/items/netherite_scrap.png","netherite_ingot":"textures/items/netherite_ingot.png","netherite_block":"textures/building/netherite_block.png","prismarine":"textures/building/prismarine.png","prismarine_bricks":"textures/building/prismarine_bricks.png","dark_prismarine":"textures/building/dark_prismarine.png","sea_lantern":"textures/items/sea_lantern.png","prismarine_stairs":"textures/building/prismarine_stairs.png","prismarine_slab":"textures/building/prismarine_slab.png","prismarine_wall":"textures/building/prismarine_wall.png","prismarine_brick_stairs":"textures/building/prismarine_brick_stairs.png","prismarine_brick_slab":"textures/building/prismarine_brick_slab.png","dark_prismarine_stairs":"textures/building/dark_prismarine_stairs.png","dark_prismarine_slab":"textures/building/dark_prismarine_slab.png","polished_tuff":"textures/building/polished_tuff.png","tuff_bricks":"textures/building/tuff_bricks.png","tuff_stairs":"textures/building/tuff_stairs.png","tuff_slab":"textures/building/tuff_slab.png","tuff_wall":"textures/building/tuff_wall.png","polished_tuff_stairs":"textures/building/polished_tuff_stairs.png","polished_tuff_slab":"textures/building/polished_tuff_slab.png","polished_tuff_wall":"textures/building/polished_tuff_wall.png","tuff_brick_stairs":"textures/building/tuff_brick_stairs.png","tuff_brick_slab":"textures/building/tuff_brick_slab.png","tuff_brick_wall":"textures/building/tuff_brick_wall.png","chiseled_tuff":"textures/building/chiseled_tuff.png","chiseled_tuff_bricks":"textures/building/chiseled_tuff_bricks.png","resin_brick":"textures/items/resin_brick.png","resin_block":"textures/building/resin_block.png","resin_bricks":"textures/building/resin_bricks.png","resin_brick_stairs":"textures/building/resin_brick_stairs.png","resin_brick_slab":"textures/building/resin_brick_slab.png","resin_brick_wall":"textures/building/resin_brick_wall.png","chiseled_resin_bricks":"textures/building/chiseled_resin_bricks.png","popped_chorus_fruit":"textures/items/popped_chorus_fruit.png","purpur_block":"textures/building/purpur_block.png","purpur_pillar":"textures/building/purpur_pillar.png","purpur_stairs":"textures/building/purpur_stairs.png","purpur_slab":"textures/building/purpur_slab.png","end_rod":"textures/items/end_rod.png","end_crystal":"textures/items/end_crystal.png","beacon":"textures/items/beacon.png","respawn_anchor":"textures/items/respawn_anchor.png","lodestone":"textures/items/lodestone.png","tinted_glass":"textures/building/tinted_glass.png","smooth_stone_slab":"textures/building/smooth_stone_slab.png","smooth_quartz_stairs":"textures/building/smooth_quartz_stairs.png","smooth_quartz_slab":"textures/building/smooth_quartz_slab.png","smooth_sandstone_stairs":"textures/building/smooth_sandstone_stairs.png","smooth_sandstone_slab":"textures/building/smooth_sandstone_slab.png","smooth_red_sandstone":"textures/building/smooth_red_sandstone.png","smooth_red_sandstone_stairs":"textures/building/smooth_red_sandstone_stairs.png","smooth_red_sandstone_slab":"textures/building/smooth_red_sandstone_slab.png","cut_red_sandstone":"textures/building/cut_red_sandstone.png","cut_sandstone_slab":"textures/building/cut_sandstone_slab.png","cut_red_sandstone_slab":"textures/building/cut_red_sandstone_slab.png","chiseled_red_sandstone":"textures/building/chiseled_red_sandstone.png","mossy_cobblestone_stairs":"textures/building/mossy_cobblestone_stairs.png","mossy_cobblestone_slab":"textures/building/mossy_cobblestone_slab.png","mossy_cobblestone_wall":"textures/building/mossy_cobblestone_wall.png","mossy_stone_brick_stairs":"textures/building/mossy_stone_brick_stairs.png","mossy_stone_brick_slab":"textures/building/mossy_stone_brick_slab.png","mossy_stone_brick_wall":"textures/building/mossy_stone_brick_wall.png","chiseled_nether_bricks":"textures/building/chiseled_nether_bricks.png","cracked_nether_bricks":"textures/building/cracked_nether_bricks.png","chiseled_polished_blackstone":"textures/building/chiseled_polished_blackstone.png","cracked_polished_blackstone_bricks":"textures/building/cracked_polished_blackstone_bricks.png","chiseled_deepslate":"textures/building/chiseled_deepslate.png","cracked_deepslate_bricks":"textures/building/cracked_deepslate_bricks.png","cracked_deepslate_tiles":"textures/building/cracked_deepslate_tiles.png","bamboo_mosaic_slab":"textures/building/bamboo_mosaic_slab.png","bamboo_mosaic_stairs":"textures/building/bamboo_mosaic_stairs.png","polished_basalt":"textures/building/polished_basalt.png","smooth_basalt":"textures/building/smooth_basalt.png","honeycomb_block":"textures/building/honeycomb_block.png","magma_cream":"textures/items/magma_cream.png","soul_torch":"textures/items/soul_torch.png","soul_lantern":"textures/items/soul_lantern.png","soul_campfire":"textures/items/soul_campfire.png","copper_nugget":"textures/items/copper_nugget.png","copper_bars":"textures/building/copper_bars.png","copper_chain":"textures/items/copper_chain.png","copper_pickaxe":"textures/items/copper_pickaxe.png","copper_axe":"textures/items/copper_axe.png","copper_shovel":"textures/items/copper_shovel.png","copper_hoe":"textures/items/copper_hoe.png","copper_sword":"textures/items/copper_sword.png","copper_helmet":"textures/items/copper_helmet.png","copper_chestplate":"textures/items/copper_chestplate.png","copper_leggings":"textures/items/copper_leggings.png","copper_boots":"textures/items/copper_boots.png","heavy_weighted_pressure_plate":"textures/items/heavy_weighted_pressure_plate.png","light_weighted_pressure_plate":"textures/items/light_weighted_pressure_plate.png","map":"textures/items/map.png","bundle":"textures/items/bundle.png","brush":"textures/items/brush.png","fire_charge":"textures/items/fire_charge.png","firework_rocket":"textures/items/firework_rocket.png","recovery_compass":"textures/items/recovery_compass.png","glow_item_frame":"textures/items/glow_item_frame.png","decorated_pot":"textures/items/decorated_pot.png","writable_book":"textures/items/writable_book.png","turtle_helmet":"textures/items/turtle_helmet.png","wolf_armor":"textures/items/wolf_armor.png","oak_chest_boat":"textures/items/oak_chest_boat.png","spruce_chest_boat":"textures/items/spruce_chest_boat.png","birch_chest_boat":"textures/items/birch_chest_boat.png","jungle_chest_boat":"textures/items/jungle_chest_boat.png","acacia_chest_boat":"textures/items/acacia_chest_boat.png","dark_oak_chest_boat":"textures/items/dark_oak_chest_boat.png","mangrove_chest_boat":"textures/items/mangrove_chest_boat.png","cherry_chest_boat":"textures/items/cherry_chest_boat.png","pale_oak_chest_boat":"textures/items/pale_oak_chest_boat.png","bamboo_chest_raft":"textures/items/bamboo_chest_raft.png","cooked_rabbit":"textures/items/cooked_rabbit.png","rabbit_stew":"textures/items/rabbit_stew.png","fermented_spider_eye":"textures/items/fermented_spider_eye.png","glistering_melon_slice":"textures/items/glistering_melon_slice.png"});for(const k in TEX)if(I[k]&&!I[k].img)I[k].img=TEX[k];
// --- Icon pack catalogue (added from the 256px icon pack): wood extras, stone families, copper stages, colours, spawn eggs, sherds, discs, etc.
(function(){
const X=(id,name,tab,col,rec,stack)=>{if(I[id])return;d(id,name,tab,col,rec||[]);if(stack)I[id].stack=stack};
const rr=R, NT={};
X("poplar_log","Poplar Log",2,"#4f4235",[]);
X("poplar_wood","Poplar Wood",0,"#3e2f21",[rr("4 Poplar Log",3,{poplar_log:4})]);
X("stripped_poplar_log","Stripped Poplar Log",0,"#7e746b",[rr("Strip a Poplar Log",1,{poplar_log:1},"i","Axe")]);
X("stripped_poplar_wood","Stripped Poplar Wood",0,"#81786e",[rr("4 Stripped Poplar Log",3,{stripped_poplar_log:4}),rr("Strip Poplar Wood",1,{poplar_wood:1},"i","Axe")]);
X("poplar_planks","Poplar Planks",0,"#766c64",[rr("From Poplar Log",4,{poplar_log:1})]);
X("poplar_stairs","Poplar Stairs",0,"#786e66",[rr("6 Planks",4,{poplar_planks:6})]);
X("poplar_slab","Poplar Slab",0,"#7d736a",[rr("3 Planks",6,{poplar_planks:3})]);
X("poplar_fence","Poplar Fence",0,"#736a62",[rr("4 Planks, 2 Sticks",3,{poplar_planks:4,stick:2})]);
X("poplar_fence_gate","Poplar Fence Gate",0,"#696059",[rr("2 Planks, 4 Sticks",1,{poplar_planks:2,stick:4})]);
X("poplar_door","Poplar Door",0,"#8c7f77",[rr("6 Planks",3,{poplar_planks:6})]);
X("poplar_trapdoor","Poplar Trapdoor",0,"#847a71",[rr("6 Planks",2,{poplar_planks:6})]);
X("poplar_pressure_plate","Poplar Pressure Plate",0,"#91857b",[rr("2 Planks",1,{poplar_planks:2})]);
X("poplar_button","Poplar Button",0,"#786e66",[rr("1 Plank",1,{poplar_planks:1})]);
X("poplar_sign","Poplar Sign",3,"#82756d",[rr("6 Planks + Stick",3,{poplar_planks:6,stick:1})],16);
X("poplar_boat","Poplar Boat",5,"#716561",[rr("5 Planks",1,{poplar_planks:5},"c3")],1);
X("poplar_chest_boat","Poplar Chest Boat",5,"#6c5a46",[rr("Boat + Chest",1,{poplar_boat:1,chest:1})],1);
X("poplar_sapling","Poplar Sapling",2,"#8f4f25",[]);
X("orange_poplar_leaves","Orange Poplar Leaves",2,"#8f4212",[]);
X("red_poplar_leaves","Red Poplar Leaves",2,"#75211d",[]);
X("yellow_poplar_leaves","Yellow Poplar Leaves",2,"#a4661e",[]);
X("oak_hanging_sign","Oak Hanging Sign",3,"#8b7147",[rr("6 Stripped Logs + 2 Chains",6,{stripped_oak_log:6,iron_chain:2},"c3")],16);
X("oak_shelf","Oak Shelf",3,"#775f38",[rr("6 Stripped Logs",6,{stripped_oak_log:6},"c3")]);
X("spruce_hanging_sign","Spruce Hanging Sign",3,"#5e482d",[rr("6 Stripped Logs + 2 Chains",6,{stripped_spruce_log:6,iron_chain:2},"c3")],16);
X("spruce_shelf","Spruce Shelf",3,"#4e3e24",[rr("6 Stripped Logs",6,{stripped_spruce_log:6},"c3")]);
X("birch_hanging_sign","Birch Hanging Sign",3,"#92855c",[rr("6 Stripped Logs + 2 Chains",6,{stripped_birch_log:6,iron_chain:2},"c3")],16);
X("birch_shelf","Birch Shelf",3,"#887951",[rr("6 Stripped Logs",6,{stripped_birch_log:6},"c3")]);
X("jungle_hanging_sign","Jungle Hanging Sign",3,"#7e5d42",[rr("6 Stripped Logs + 2 Chains",6,{stripped_jungle_log:6,iron_chain:2},"c3")],16);
X("jungle_shelf","Jungle Shelf",3,"#785d3a",[rr("6 Stripped Logs",6,{stripped_jungle_log:6},"c3")]);
X("acacia_hanging_sign","Acacia Hanging Sign",3,"#824c2d",[rr("6 Stripped Logs + 2 Chains",6,{stripped_acacia_log:6,iron_chain:2},"c3")],16);
X("acacia_shelf","Acacia Shelf",3,"#774028",[rr("6 Stripped Logs",6,{stripped_acacia_log:6},"c3")]);
X("dark_oak_hanging_sign","Dark Oak Hanging Sign",3,"#4f3a23",[rr("6 Stripped Logs + 2 Chains",6,{stripped_dark_oak_log:6,iron_chain:2},"c3")],16);
X("dark_oak_shelf","Dark Oak Shelf",3,"#322719",[rr("6 Stripped Logs",6,{stripped_dark_oak_log:6},"c3")]);
X("mangrove_hanging_sign","Mangrove Hanging Sign",3,"#64332f",[rr("6 Stripped Logs + 2 Chains",6,{stripped_mangrove_log:6,iron_chain:2},"c3")],16);
X("mangrove_shelf","Mangrove Shelf",3,"#532420",[rr("6 Stripped Logs",6,{stripped_mangrove_log:6},"c3")]);
X("cherry_hanging_sign","Cherry Hanging Sign",3,"#b87b7e",[rr("6 Stripped Logs + 2 Chains",6,{stripped_cherry_log:6,iron_chain:2},"c3")],16);
X("cherry_shelf","Cherry Shelf",3,"#996566",[rr("6 Stripped Logs",6,{stripped_cherry_log:6},"c3")]);
X("pale_oak_hanging_sign","Pale Oak Hanging Sign",3,"#bbb2b2",[rr("6 Stripped Logs + 2 Chains",6,{stripped_pale_oak_log:6,iron_chain:2},"c3")],16);
X("pale_oak_shelf","Pale Oak Shelf",3,"#aea8a7",[rr("6 Stripped Logs",6,{stripped_pale_oak_log:6},"c3")]);
X("poplar_hanging_sign","Poplar Hanging Sign",3,"#827771",[rr("6 Stripped Logs + 2 Chains",6,{stripped_poplar_log:6,iron_chain:2},"c3")],16);
X("poplar_shelf","Poplar Shelf",3,"#726961",[rr("6 Stripped Logs",6,{stripped_poplar_log:6},"c3")]);
X("bamboo_hanging_sign","Bamboo Hanging Sign",3,"#a1924c",[rr("6 Stripped Logs + 2 Chains",6,{stripped_bamboo_block:6,iron_chain:2},"c3")],16);
X("bamboo_shelf","Bamboo Shelf",3,"#8c7e3a",[rr("6 Stripped Logs",6,{stripped_bamboo_block:6},"c3")]);
X("crimson_hanging_sign","Crimson Hanging Sign",3,"#653448",[rr("6 Stripped Logs + 2 Chains",6,{stripped_crimson_stem:6,iron_chain:2},"c3")],16);
X("crimson_shelf","Crimson Shelf",3,"#622840",[rr("6 Stripped Logs",6,{stripped_crimson_stem:6},"c3")]);
X("warped_hanging_sign","Warped Hanging Sign",3,"#2e6763",[rr("6 Stripped Logs + 2 Chains",6,{stripped_warped_stem:6,iron_chain:2},"c3")],16);
X("warped_shelf","Warped Shelf",3,"#276a67",[rr("6 Stripped Logs",6,{stripped_warped_stem:6},"c3")]);
X("sulfur","Sulfur",2,"#958a50",[]);
X("potent_sulfur","Potent Sulfur",2,"#a6a44c",[]);
X("sulfur_spike","Sulfur Spike",2,"#bbaf61",[]);
X("sulfur_slab","Sulfur Slab",0,"#9e9255",[rr("3 Sulfur",6,{sulfur:3})]);
X("sulfur_stairs","Sulfur Stairs",0,"#988d52",[rr("6 Sulfur",4,{sulfur:6})]);
X("sulfur_wall","Sulfur Wall",0,"#958950",[rr("6 Sulfur",6,{sulfur:6})]);
X("polished_sulfur","Polished Sulfur",0,"#948648",[rr("4 Sulfur",4,{sulfur:4}),rr("Stonecutter",1,{sulfur:1},"s")]);
X("polished_sulfur_slab","Polished Sulfur Slab",0,"#9b8a4a",[rr("3 Polished Sulfur",6,{polished_sulfur:3}),rr("Stonecutter (Sulfur)",2,{sulfur:1},"s")]);
X("polished_sulfur_stairs","Polished Sulfur Stairs",0,"#978849",[rr("6 Polished Sulfur",4,{polished_sulfur:6}),rr("Stonecutter (Sulfur)",1,{sulfur:1},"s")]);
X("polished_sulfur_wall","Polished Sulfur Wall",0,"#968948",[rr("6 Polished Sulfur",6,{polished_sulfur:6}),rr("Stonecutter (Sulfur)",1,{sulfur:1},"s")]);
X("sulfur_bricks","Sulfur Bricks",0,"#938448",[rr("4 Polished Sulfur",4,{polished_sulfur:4}),rr("Stonecutter (Sulfur)",1,{sulfur:1},"s"),rr("Stonecutter (Polished Sulfur)",1,{polished_sulfur:1},"s")]);
X("sulfur_brick_slab","Sulfur Brick Slab",0,"#9c8d4c",[rr("3 Sulfur Bricks",6,{sulfur_bricks:3}),rr("Stonecutter (Sulfur)",2,{sulfur:1},"s"),rr("Stonecutter (Polished Sulfur)",2,{polished_sulfur:1},"s")]);
X("sulfur_brick_stairs","Sulfur Brick Stairs",0,"#968749",[rr("6 Sulfur Bricks",4,{sulfur_bricks:6}),rr("Stonecutter (Sulfur)",1,{sulfur:1},"s"),rr("Stonecutter (Polished Sulfur)",1,{polished_sulfur:1},"s")]);
X("sulfur_brick_wall","Sulfur Brick Wall",0,"#938447",[rr("6 Sulfur Bricks",6,{sulfur_bricks:6}),rr("Stonecutter (Sulfur)",1,{sulfur:1},"s"),rr("Stonecutter (Polished Sulfur)",1,{polished_sulfur:1},"s")]);
X("chiseled_sulfur","Chiseled Sulfur",0,"#938648",[rr("2 Sulfur Bricks Slabs",1,{sulfur_brick_slab:2}),rr("Stonecutter (Sulfur)",1,{sulfur:1},"s"),rr("Stonecutter (Polished Sulfur)",1,{polished_sulfur:1},"s"),rr("Stonecutter (Sulfur Bricks)",1,{sulfur_bricks:1},"s")]);
X("cinnabar","Cinnabar",2,"#77413d",[]);
X("cinnabar_slab","Cinnabar Slab",0,"#7e4541",[rr("3 Cinnabar",6,{cinnabar:3})]);
X("cinnabar_stairs","Cinnabar Stairs",0,"#7a423f",[rr("6 Cinnabar",4,{cinnabar:6})]);
X("cinnabar_wall","Cinnabar Wall",0,"#78413d",[rr("6 Cinnabar",6,{cinnabar:6})]);
X("polished_cinnabar","Polished Cinnabar",0,"#782d2b",[rr("4 Cinnabar",4,{cinnabar:4}),rr("Stonecutter",1,{cinnabar:1},"s")]);
X("polished_cinnabar_slab","Polished Cinnabar Slab",0,"#7d2e2c",[rr("3 Polished Cinnabar",6,{polished_cinnabar:3}),rr("Stonecutter (Cinnabar)",2,{cinnabar:1},"s")]);
X("polished_cinnabar_stairs","Polished Cinnabar Stairs",0,"#7a2e2b",[rr("6 Polished Cinnabar",4,{polished_cinnabar:6}),rr("Stonecutter (Cinnabar)",1,{cinnabar:1},"s")]);
X("polished_cinnabar_wall","Polished Cinnabar Wall",0,"#7a2e2c",[rr("6 Polished Cinnabar",6,{polished_cinnabar:6}),rr("Stonecutter (Cinnabar)",1,{cinnabar:1},"s")]);
X("cinnabar_bricks","Cinnabar Bricks",0,"#752c2a",[rr("4 Polished Cinnabar",4,{polished_cinnabar:4}),rr("Stonecutter (Cinnabar)",1,{cinnabar:1},"s"),rr("Stonecutter (Polished Cinnabar)",1,{polished_cinnabar:1},"s")]);
X("cinnabar_brick_slab","Cinnabar Brick Slab",0,"#7c2e2d",[rr("3 Cinnabar Bricks",6,{cinnabar_bricks:3}),rr("Stonecutter (Cinnabar)",2,{cinnabar:1},"s"),rr("Stonecutter (Polished Cinnabar)",2,{polished_cinnabar:1},"s")]);
X("cinnabar_brick_stairs","Cinnabar Brick Stairs",0,"#772c2b",[rr("6 Cinnabar Bricks",4,{cinnabar_bricks:6}),rr("Stonecutter (Cinnabar)",1,{cinnabar:1},"s"),rr("Stonecutter (Polished Cinnabar)",1,{polished_cinnabar:1},"s")]);
X("cinnabar_brick_wall","Cinnabar Brick Wall",0,"#752c2a",[rr("6 Cinnabar Bricks",6,{cinnabar_bricks:6}),rr("Stonecutter (Cinnabar)",1,{cinnabar:1},"s"),rr("Stonecutter (Polished Cinnabar)",1,{polished_cinnabar:1},"s")]);
X("chiseled_cinnabar","Chiseled Cinnabar",0,"#732b2b",[rr("2 Cinnabar Bricks Slabs",1,{cinnabar_brick_slab:2}),rr("Stonecutter (Cinnabar)",1,{cinnabar:1},"s"),rr("Stonecutter (Polished Cinnabar)",1,{polished_cinnabar:1},"s"),rr("Stonecutter (Cinnabar Bricks)",1,{cinnabar_bricks:1},"s")]);
X("calcite","Calcite",2,"#b0b1ad",[]);
X("calcite_slab","Calcite Slab",0,"#bbbcb9",[rr("3 Calcite",6,{calcite:3})]);
X("calcite_stairs","Calcite Stairs",0,"#b4b5b2",[rr("6 Calcite",4,{calcite:6})]);
X("calcite_wall","Calcite Wall",0,"#b0b1ae",[rr("6 Calcite",6,{calcite:6})]);
X("polished_calcite","Polished Calcite",0,"#acacab",[rr("4 Calcite",4,{calcite:4}),rr("Stonecutter",1,{calcite:1},"s")]);
X("polished_calcite_slab","Polished Calcite Slab",0,"#b4b5b3",[rr("3 Polished Calcite",6,{polished_calcite:3}),rr("Stonecutter (Calcite)",2,{calcite:1},"s")]);
X("polished_calcite_stairs","Polished Calcite Stairs",0,"#aeafae",[rr("6 Polished Calcite",4,{polished_calcite:6}),rr("Stonecutter (Calcite)",1,{calcite:1},"s")]);
X("polished_calcite_wall","Polished Calcite Wall",0,"#b0b1af",[rr("6 Polished Calcite",6,{polished_calcite:6}),rr("Stonecutter (Calcite)",1,{calcite:1},"s")]);
X("polished_calcite_bricks","Polished Calcite Bricks",0,"#a7a8a8",[rr("4 Polished Calcite",4,{polished_calcite:4}),rr("Stonecutter (Calcite)",1,{calcite:1},"s"),rr("Stonecutter (Polished Calcite)",1,{polished_calcite:1},"s")]);
X("polished_calcite_brick_slab","Polished Calcite Brick Slab",0,"#b2b2b2",[rr("3 Polished Calcite Bricks",6,{polished_calcite_bricks:3}),rr("Stonecutter (Calcite)",2,{calcite:1},"s"),rr("Stonecutter (Polished Calcite)",2,{polished_calcite:1},"s"),rr("Stonecutter (Polished Calcite Bricks)",2,{polished_calcite_bricks:1},"s")]);
X("polished_calcite_brick_stairs","Polished Calcite Brick Stairs",0,"#aaabab",[rr("6 Polished Calcite Bricks",4,{polished_calcite_bricks:6}),rr("Stonecutter (Calcite)",1,{calcite:1},"s"),rr("Stonecutter (Polished Calcite)",1,{polished_calcite:1},"s"),rr("Stonecutter (Polished Calcite Bricks)",1,{polished_calcite_bricks:1},"s")]);
X("polished_calcite_brick_wall","Polished Calcite Brick Wall",0,"#a7a8a8",[rr("6 Polished Calcite Bricks",6,{polished_calcite_bricks:6}),rr("Stonecutter (Calcite)",1,{calcite:1},"s"),rr("Stonecutter (Polished Calcite)",1,{polished_calcite:1},"s"),rr("Stonecutter (Polished Calcite Bricks)",1,{polished_calcite_bricks:1},"s")]);
X("calcite_pillar","Calcite Pillar",0,"#abacaa",[rr("2 Calcite",1,{calcite:2})]);
X("chiseled_soulshale","Chiseled Soulshale",0,"#1a3e3e",[]);
X("snow_bricks","Snow Bricks",0,"#bcc4c4",[rr("4 Snow Block",4,{snow_block:4}),rr("Stonecutter",1,{snow_block:1},"s")]);
X("snow_brick_slab","Snow Brick Slab",0,"#c7d0d0",[rr("3 Snow Bricks",6,{snow_bricks:3}),rr("Stonecutter (Snow Block)",2,{snow_block:1},"s"),rr("Stonecutter (Snow Bricks)",2,{snow_bricks:1},"s")]);
X("snow_brick_stairs","Snow Brick Stairs",0,"#c0c8c8",[rr("6 Snow Bricks",4,{snow_bricks:6}),rr("Stonecutter (Snow Block)",1,{snow_block:1},"s"),rr("Stonecutter (Snow Bricks)",1,{snow_bricks:1},"s")]);
X("snow_brick_wall","Snow Brick Wall",0,"#bbc3c3",[rr("6 Snow Bricks",6,{snow_bricks:6}),rr("Stonecutter (Snow Block)",1,{snow_block:1},"s"),rr("Stonecutter (Snow Bricks)",1,{snow_bricks:1},"s")]);
X("packed_ice_bricks","Packed Ice Bricks",0,"#6983bb",[rr("4 Packed Ice",4,{packed_ice:4}),rr("Stonecutter",1,{packed_ice:1},"s")]);
X("packed_ice_brick_slab","Packed Ice Brick Slab",0,"#6f8ac6",[rr("3 Packed Ice Bricks",6,{packed_ice_bricks:3}),rr("Stonecutter (Packed Ice)",2,{packed_ice:1},"s"),rr("Stonecutter (Packed Ice Bricks)",2,{packed_ice_bricks:1},"s")]);
X("packed_ice_brick_stairs","Packed Ice Brick Stairs",0,"#6a85bf",[rr("6 Packed Ice Bricks",4,{packed_ice_bricks:6}),rr("Stonecutter (Packed Ice)",1,{packed_ice:1},"s"),rr("Stonecutter (Packed Ice Bricks)",1,{packed_ice_bricks:1},"s")]);
X("packed_ice_brick_wall","Packed Ice Brick Wall",0,"#6a83bb",[rr("6 Packed Ice Bricks",6,{packed_ice_bricks:6}),rr("Stonecutter (Packed Ice)",1,{packed_ice:1},"s"),rr("Stonecutter (Packed Ice Bricks)",1,{packed_ice_bricks:1},"s")]);
X("chiseled_packed_ice","Chiseled Packed Ice",0,"#6c84bb",[rr("2 Packed Ice Brick Slabs",1,{packed_ice_brick_slab:2}),rr("Stonecutter (Packed Ice)",1,{packed_ice:1},"s"),rr("Stonecutter (Packed Ice Bricks)",1,{packed_ice_bricks:1},"s")]);
X("snow","Snow",2,"#e8eded",[rr("3 Snow Blocks",6,{snow_block:3})]);
X("brittle_ice","Brittle Ice",2,"#6d8abe",[]);
X("ice_ball","Ice Ball",8,"#7391d9",[]);
X("ice_crystal","Ice Crystal",8,"#a5c3fb",[]);
X("icicle","Icicle",2,"#b5cdfb",[]);
X("white_wool_slab","White Wool Slab",1,"#c3c5c5",[rr("3 Wool",6,{white_wool:3}),rr("Stonecutter",2,{white_wool:1},"s")]);
X("white_wool_stairs","White Wool Stairs",1,"#bcbebf",[rr("6 Wool",4,{white_wool:6}),rr("Stonecutter",1,{white_wool:1},"s")]);
X("white_concrete_slab","White Concrete Slab",1,"#adb2b2",[rr("3 Concrete",6,{white_concrete:3}),rr("Stonecutter",2,{white_concrete:1},"s")]);
X("white_concrete_stairs","White Concrete Stairs",1,"#a7abac",[rr("6 Concrete",4,{white_concrete:6}),rr("Stonecutter",1,{white_concrete:1},"s")]);
X("white_cushion","White Cushion",1,"#b4b4b4",[rr("3 Wool Slabs",1,{white_wool_slab:3},"c3")]);
X("white_stained_glass_pane","White Stained Glass Pane",1,"#888888",[rr("6 Stained Glass",16,{white_stained_glass:6},"c3")]);
X("white_shulker_box","White Shulker Box",3,"#a3a7a8",[rr("Shulker Box + Dye",1,{shulker_box:1,white_dye:1})],1);
X("white_bundle","White Bundle",5,"#bdc2be",[rr("Bundle + Dye",1,{bundle:1,white_dye:1})],1);
X("white_harness","White Harness",6,"#7a6251",[rr("3 Leather, 2 Glass, Wool",1,{leather:3,glass:2,white_wool:1},"c3")],1);
X("orange_wool_slab","Orange Wool Slab",1,"#c96210",[rr("3 Wool",6,{orange_wool:3}),rr("Stonecutter",2,{orange_wool:1},"s")]);
X("orange_wool_stairs","Orange Wool Stairs",1,"#c25f0f",[rr("6 Wool",4,{orange_wool:6}),rr("Stonecutter",1,{orange_wool:1},"s")]);
X("orange_concrete_slab","Orange Concrete Slab",1,"#bb5100",[rr("3 Concrete",6,{orange_concrete:3}),rr("Stonecutter",2,{orange_concrete:1},"s")]);
X("orange_concrete_stairs","Orange Concrete Stairs",1,"#b54e00",[rr("6 Concrete",4,{orange_concrete:6}),rr("Stonecutter",1,{orange_concrete:1},"s")]);
X("orange_cushion","Orange Cushion",1,"#d36820",[rr("3 Wool Slabs",1,{orange_wool_slab:3},"c3")]);
X("orange_stained_glass_pane","Orange Stained Glass Pane",1,"#888888",[rr("6 Stained Glass",16,{orange_stained_glass:6},"c3")]);
X("orange_shulker_box","Orange Shulker Box",3,"#b14f05",[rr("Shulker Box + Dye",1,{shulker_box:1,orange_dye:1})],1);
X("orange_bundle","Orange Bundle",5,"#cb701e",[rr("Bundle + Dye",1,{bundle:1,orange_dye:1})],1);
X("orange_harness","Orange Harness",6,"#855536",[rr("3 Leather, 2 Glass, Wool",1,{leather:3,glass:2,orange_wool:1},"c3")],1);
X("magenta_wool_slab","Magenta Wool Slab",1,"#9e3996",[rr("3 Wool",6,{magenta_wool:3}),rr("Stonecutter",2,{magenta_wool:1},"s")]);
X("magenta_wool_stairs","Magenta Wool Stairs",1,"#993791",[rr("6 Wool",4,{magenta_wool:6}),rr("Stonecutter",1,{magenta_wool:1},"s")]);
X("magenta_concrete_slab","Magenta Concrete Slab",1,"#8d2885",[rr("3 Concrete",6,{magenta_concrete:3}),rr("Stonecutter",2,{magenta_concrete:1},"s")]);
X("magenta_concrete_stairs","Magenta Concrete Stairs",1,"#882780",[rr("6 Concrete",4,{magenta_concrete:6}),rr("Stonecutter",1,{magenta_concrete:1},"s")]);
X("magenta_cushion","Magenta Cushion",1,"#9c3c92",[rr("3 Wool Slabs",1,{magenta_wool_slab:3},"c3")]);
X("magenta_stained_glass_pane","Magenta Stained Glass Pane",1,"#888888",[rr("6 Stained Glass",16,{magenta_stained_glass:6},"c3")]);
X("magenta_shulker_box","Magenta Shulker Box",3,"#84287c",[rr("Shulker Box + Dye",1,{shulker_box:1,magenta_dye:1})],1);
X("magenta_bundle","Magenta Bundle",5,"#a73d94",[rr("Bundle + Dye",1,{bundle:1,magenta_dye:1})],1);
X("magenta_harness","Magenta Harness",6,"#794d4f",[rr("3 Leather, 2 Glass, Wool",1,{leather:3,glass:2,magenta_wool:1},"c3")],1);
X("light_blue_wool_slab","Light Blue Wool Slab",1,"#3092b5",[rr("3 Wool",6,{light_blue_wool:3}),rr("Stonecutter",2,{light_blue_wool:1},"s")]);
X("light_blue_wool_stairs","Light Blue Wool Stairs",1,"#2e8daf",[rr("6 Wool",4,{light_blue_wool:6}),rr("Stonecutter",1,{light_blue_wool:1},"s")]);
X("light_blue_concrete_slab","Light Blue Concrete Slab",1,"#1d72a6",[rr("3 Concrete",6,{light_blue_concrete:3}),rr("Stonecutter",2,{light_blue_concrete:1},"s")]);
X("light_blue_concrete_stairs","Light Blue Concrete Stairs",1,"#1c6ea0",[rr("6 Concrete",4,{light_blue_concrete:6}),rr("Stonecutter",1,{light_blue_concrete:1},"s")]);
X("light_blue_cushion","Light Blue Cushion",1,"#2c80b1",[rr("3 Wool Slabs",1,{light_blue_wool_slab:3},"c3")]);
X("light_blue_stained_glass_pane","Light Blue Stained Glass Pane",1,"#888888",[rr("6 Stained Glass",16,{light_blue_stained_glass:6},"c3")]);
X("light_blue_shulker_box","Light Blue Shulker Box",3,"#237aa2",[rr("Shulker Box + Dye",1,{shulker_box:1,light_blue_dye:1})],1);
X("light_blue_bundle","Light Blue Bundle",5,"#3a8cb6",[rr("Bundle + Dye",1,{bundle:1,light_blue_dye:1})],1);
X("light_blue_harness","Light Blue Harness",6,"#625b56",[rr("3 Leather, 2 Glass, Wool",1,{leather:3,glass:2,light_blue_wool:1},"c3")],1);
X("yellow_wool_slab","Yellow Wool Slab",1,"#cfa521",[rr("3 Wool",6,{yellow_wool:3}),rr("Stonecutter",2,{yellow_wool:1},"s")]);
X("yellow_wool_stairs","Yellow Wool Stairs",1,"#c89f20",[rr("6 Wool",4,{yellow_wool:6}),rr("Stonecutter",1,{yellow_wool:1},"s")]);
X("yellow_concrete_slab","Yellow Concrete Slab",1,"#c99212",[rr("3 Concrete",6,{yellow_concrete:3}),rr("Stonecutter",2,{yellow_concrete:1},"s")]);
X("yellow_concrete_stairs","Yellow Concrete Stairs",1,"#c28d11",[rr("6 Concrete",4,{yellow_concrete:6}),rr("Stonecutter",1,{yellow_concrete:1},"s")]);
X("yellow_cushion","Yellow Cushion",1,"#d9a321",[rr("3 Wool Slabs",1,{yellow_wool_slab:3},"c3")]);
X("yellow_stained_glass_pane","Yellow Stained Glass Pane",1,"#888888",[rr("6 Stained Glass",16,{yellow_stained_glass:6},"c3")]);
X("yellow_shulker_box","Yellow Shulker Box",3,"#c09015",[rr("Shulker Box + Dye",1,{shulker_box:1,yellow_dye:1})],1);
X("yellow_bundle","Yellow Bundle",5,"#cd9626",[rr("Bundle + Dye",1,{bundle:1,yellow_dye:1})],1);
X("yellow_harness","Yellow Harness",6,"#835e38",[rr("3 Leather, 2 Glass, Wool",1,{leather:3,glass:2,yellow_wool:1},"c3")],1);
X("lime_wool_slab","Lime Wool Slab",1,"#5d9a15",[rr("3 Wool",6,{lime_wool:3}),rr("Stonecutter",2,{lime_wool:1},"s")]);
X("lime_wool_stairs","Lime Wool Stairs",1,"#5a9514",[rr("6 Wool",4,{lime_wool:6}),rr("Stonecutter",1,{lime_wool:1},"s")]);
X("lime_concrete_slab","Lime Concrete Slab",1,"#4e8d14",[rr("3 Concrete",6,{lime_concrete:3}),rr("Stonecutter",2,{lime_concrete:1},"s")]);
X("lime_concrete_stairs","Lime Concrete Stairs",1,"#4b8813",[rr("6 Concrete",4,{lime_concrete:6}),rr("Stonecutter",1,{lime_concrete:1},"s")]);
X("lime_cushion","Lime Cushion",1,"#629429",[rr("3 Wool Slabs",1,{lime_wool_slab:3},"c3")]);
X("lime_stained_glass_pane","Lime Stained Glass Pane",1,"#888888",[rr("6 Stained Glass",16,{lime_stained_glass:6},"c3")]);
X("lime_shulker_box","Lime Shulker Box",3,"#498011",[rr("Shulker Box + Dye",1,{shulker_box:1,lime_dye:1})],1);
X("lime_bundle","Lime Bundle",5,"#75ac2a",[rr("Bundle + Dye",1,{bundle:1,lime_dye:1})],1);
X("lime_harness","Lime Harness",6,"#6c5f39",[rr("3 Leather, 2 Glass, Wool",1,{leather:3,glass:2,lime_wool:1},"c3")],1);
X("pink_wool_slab","Pink Wool Slab",1,"#c67690",[rr("3 Wool",6,{pink_wool:3}),rr("Stonecutter",2,{pink_wool:1},"s")]);
X("pink_wool_stairs","Pink Wool Stairs",1,"#bf728b",[rr("6 Wool",4,{pink_wool:6}),rr("Stonecutter",1,{pink_wool:1},"s")]);
X("pink_concrete_slab","Pink Concrete Slab",1,"#b25477",[rr("3 Concrete",6,{pink_concrete:3}),rr("Stonecutter",2,{pink_concrete:1},"s")]);
X("pink_concrete_stairs","Pink Concrete Stairs",1,"#ac5173",[rr("6 Concrete",4,{pink_concrete:6}),rr("Stonecutter",1,{pink_concrete:1},"s")]);
X("pink_cushion","Pink Cushion",1,"#c96280",[rr("3 Wool Slabs",1,{pink_wool_slab:3},"c3")]);
X("pink_stained_glass_pane","Pink Stained Glass Pane",1,"#888888",[rr("6 Stained Glass",16,{pink_stained_glass:6},"c3")]);
X("pink_shulker_box","Pink Shulker Box",3,"#af5a77",[rr("Shulker Box + Dye",1,{shulker_box:1,pink_dye:1})],1);
X("pink_bundle","Pink Bundle",5,"#d67a94",[rr("Bundle + Dye",1,{bundle:1,pink_dye:1})],1);
X("pink_harness","Pink Harness",6,"#85554b",[rr("3 Leather, 2 Glass, Wool",1,{leather:3,glass:2,pink_wool:1},"c3")],1);
X("gray_wool_slab","Gray Wool Slab",1,"#34393b",[rr("3 Wool",6,{gray_wool:3}),rr("Stonecutter",2,{gray_wool:1},"s")]);
X("gray_wool_stairs","Gray Wool Stairs",1,"#323739",[rr("6 Wool",4,{gray_wool:6}),rr("Stonecutter",1,{gray_wool:1},"s")]);
X("gray_concrete_slab","Gray Concrete Slab",1,"#2d3033",[rr("3 Concrete",6,{gray_concrete:3}),rr("Stonecutter",2,{gray_concrete:1},"s")]);
X("gray_concrete_stairs","Gray Concrete Stairs",1,"#2b2e31",[rr("6 Concrete",4,{gray_concrete:6}),rr("Stonecutter",1,{gray_concrete:1},"s")]);
X("gray_cushion","Gray Cushion",1,"#4f5a5e",[rr("3 Wool Slabs",1,{gray_wool_slab:3},"c3")]);
X("gray_stained_glass_pane","Gray Stained Glass Pane",1,"#888888",[rr("6 Stained Glass",16,{gray_stained_glass:6},"c3")]);
X("gray_shulker_box","Gray Shulker Box",3,"#292b2e",[rr("Shulker Box + Dye",1,{shulker_box:1,gray_dye:1})],1);
X("gray_bundle","Gray Bundle",5,"#5e6868",[rr("Bundle + Dye",1,{bundle:1,gray_dye:1})],1);
X("gray_harness","Gray Harness",6,"#685242",[rr("3 Leather, 2 Glass, Wool",1,{leather:3,glass:2,gray_wool:1},"c3")],1);
X("light_gray_wool_slab","Light Gray Wool Slab",1,"#767670",[rr("3 Wool",6,{light_gray_wool:3}),rr("Stonecutter",2,{light_gray_wool:1},"s")]);
X("light_gray_wool_stairs","Light Gray Wool Stairs",1,"#72726c",[rr("6 Wool",4,{light_gray_wool:6}),rr("Stonecutter",1,{light_gray_wool:1},"s")]);
X("light_gray_concrete_slab","Light Gray Concrete Slab",1,"#686860",[rr("3 Concrete",6,{light_gray_concrete:3}),rr("Stonecutter",2,{light_gray_concrete:1},"s")]);
X("light_gray_concrete_stairs","Light Gray Concrete Stairs",1,"#64645c",[rr("6 Concrete",4,{light_gray_concrete:6}),rr("Stonecutter",1,{light_gray_concrete:1},"s")]);
X("light_gray_cushion","Light Gray Cushion",1,"#7e7e79",[rr("3 Wool Slabs",1,{light_gray_wool_slab:3},"c3")]);
X("light_gray_stained_glass_pane","Light Gray Stained Glass Pane",1,"#888888",[rr("6 Stained Glass",16,{light_gray_stained_glass:6},"c3")]);
X("light_gray_shulker_box","Light Gray Shulker Box",3,"#5b5b54",[rr("Shulker Box + Dye",1,{shulker_box:1,light_gray_dye:1})],1);
X("light_gray_bundle","Light Gray Bundle",5,"#868276",[rr("Bundle + Dye",1,{bundle:1,light_gray_dye:1})],1);
X("light_gray_harness","Light Gray Harness",6,"#715947",[rr("3 Leather, 2 Glass, Wool",1,{leather:3,glass:2,light_gray_wool:1},"c3")],1);
X("cyan_wool_slab","Cyan Wool Slab",1,"#117379",[rr("3 Wool",6,{cyan_wool:3}),rr("Stonecutter",2,{cyan_wool:1},"s")]);
X("cyan_wool_stairs","Cyan Wool Stairs",1,"#116f75",[rr("6 Wool",4,{cyan_wool:6}),rr("Stonecutter",1,{cyan_wool:1},"s")]);
X("cyan_concrete_slab","Cyan Concrete Slab",1,"#126371",[rr("3 Concrete",6,{cyan_concrete:3}),rr("Stonecutter",2,{cyan_concrete:1},"s")]);
X("cyan_concrete_stairs","Cyan Concrete Stairs",1,"#11606e",[rr("6 Concrete",4,{cyan_concrete:6}),rr("Stonecutter",1,{cyan_concrete:1},"s")]);
X("cyan_cushion","Cyan Cushion",1,"#177c82",[rr("3 Wool Slabs",1,{cyan_wool_slab:3},"c3")]);
X("cyan_stained_glass_pane","Cyan Stained Glass Pane",1,"#888888",[rr("6 Stained Glass",16,{cyan_stained_glass:6},"c3")]);
X("cyan_shulker_box","Cyan Shulker Box",3,"#0e5a65",[rr("Shulker Box + Dye",1,{shulker_box:1,cyan_dye:1})],1);
X("cyan_bundle","Cyan Bundle",5,"#1e8d89",[rr("Bundle + Dye",1,{bundle:1,cyan_dye:1})],1);
X("cyan_harness","Cyan Harness",6,"#5d5b4c",[rr("3 Leather, 2 Glass, Wool",1,{leather:3,glass:2,cyan_wool:1},"c3")],1);
X("purple_wool_slab","Purple Wool Slab",1,"#652390",[rr("3 Wool",6,{purple_wool:3}),rr("Stonecutter",2,{purple_wool:1},"s")]);
X("purple_wool_stairs","Purple Wool Stairs",1,"#62228b",[rr("6 Wool",4,{purple_wool:6}),rr("Stonecutter",1,{purple_wool:1},"s")]);
X("purple_concrete_slab","Purple Concrete Slab",1,"#531a82",[rr("3 Concrete",6,{purple_concrete:3}),rr("Stonecutter",2,{purple_concrete:1},"s")]);
X("purple_concrete_stairs","Purple Concrete Stairs",1,"#51197e",[rr("6 Concrete",4,{purple_concrete:6}),rr("Stonecutter",1,{purple_concrete:1},"s")]);
X("purple_cushion","Purple Cushion",1,"#7c34a9",[rr("3 Wool Slabs",1,{purple_wool_slab:3},"c3")]);
X("purple_stained_glass_pane","Purple Stained Glass Pane",1,"#888888",[rr("6 Stained Glass",16,{purple_stained_glass:6},"c3")]);
X("purple_shulker_box","Purple Shulker Box",3,"#4d1776",[rr("Shulker Box + Dye",1,{shulker_box:1,purple_dye:1})],1);
X("purple_bundle","Purple Bundle",5,"#7d2ca9",[rr("Bundle + Dye",1,{bundle:1,purple_dye:1})],1);
X("purple_harness","Purple Harness",6,"#714b52",[rr("3 Leather, 2 Glass, Wool",1,{leather:3,glass:2,purple_wool:1},"c3")],1);
X("blue_wool_slab","Blue Wool Slab",1,"#2c2f83",[rr("3 Wool",6,{blue_wool:3}),rr("Stonecutter",2,{blue_wool:1},"s")]);
X("blue_wool_stairs","Blue Wool Stairs",1,"#2a2e7f",[rr("6 Wool",4,{blue_wool:6}),rr("Stonecutter",1,{blue_wool:1},"s")]);
X("blue_concrete_slab","Blue Concrete Slab",1,"#252677",[rr("3 Concrete",6,{blue_concrete:3}),rr("Stonecutter",2,{blue_concrete:1},"s")]);
X("blue_concrete_stairs","Blue Concrete Stairs",1,"#232573",[rr("6 Concrete",4,{blue_concrete:6}),rr("Stonecutter",1,{blue_concrete:1},"s")]);
X("blue_cushion","Blue Cushion",1,"#384e94",[rr("3 Wool Slabs",1,{blue_wool_slab:3},"c3")]);
X("blue_stained_glass_pane","Blue Stained Glass Pane",1,"#888888",[rr("6 Stained Glass",16,{blue_stained_glass:6},"c3")]);
X("blue_shulker_box","Blue Shulker Box",3,"#202168",[rr("Shulker Box + Dye",1,{shulker_box:1,blue_dye:1})],1);
X("blue_bundle","Blue Bundle",5,"#485da5",[rr("Bundle + Dye",1,{bundle:1,blue_dye:1})],1);
X("blue_harness","Blue Harness",6,"#64504e",[rr("3 Leather, 2 Glass, Wool",1,{leather:3,glass:2,blue_wool:1},"c3")],1);
X("brown_wool_slab","Brown Wool Slab",1,"#5f3b21",[rr("3 Wool",6,{brown_wool:3}),rr("Stonecutter",2,{brown_wool:1},"s")]);
X("brown_wool_stairs","Brown Wool Stairs",1,"#5c3920",[rr("6 Wool",4,{brown_wool:6}),rr("Stonecutter",1,{brown_wool:1},"s")]);
X("brown_concrete_slab","Brown Concrete Slab",1,"#50311a",[rr("3 Concrete",6,{brown_concrete:3}),rr("Stonecutter",2,{brown_concrete:1},"s")]);
X("brown_concrete_stairs","Brown Concrete Stairs",1,"#4d2f19",[rr("6 Concrete",4,{brown_concrete:6}),rr("Stonecutter",1,{brown_concrete:1},"s")]);
X("brown_cushion","Brown Cushion",1,"#7b4b29",[rr("3 Wool Slabs",1,{brown_wool_slab:3},"c3")]);
X("brown_stained_glass_pane","Brown Stained Glass Pane",1,"#888888",[rr("6 Stained Glass",16,{brown_stained_glass:6},"c3")]);
X("brown_shulker_box","Brown Shulker Box",3,"#50311a",[rr("Shulker Box + Dye",1,{shulker_box:1,brown_dye:1})],1);
X("brown_bundle","Brown Bundle",5,"#a46d43",[rr("Bundle + Dye",1,{bundle:1,brown_dye:1})],1);
X("brown_harness","Brown Harness",6,"#79543b",[rr("3 Leather, 2 Glass, Wool",1,{leather:3,glass:2,brown_wool:1},"c3")],1);
X("green_wool_slab","Green Wool Slab",1,"#465b16",[rr("3 Wool",6,{green_wool:3}),rr("Stonecutter",2,{green_wool:1},"s")]);
X("green_wool_stairs","Green Wool Stairs",1,"#445816",[rr("6 Wool",4,{green_wool:6}),rr("Stonecutter",1,{green_wool:1},"s")]);
X("green_concrete_slab","Green Concrete Slab",1,"#3d4c1e",[rr("3 Concrete",6,{green_concrete:3}),rr("Stonecutter",2,{green_concrete:1},"s")]);
X("green_concrete_stairs","Green Concrete Stairs",1,"#3b491d",[rr("6 Concrete",4,{green_concrete:6}),rr("Stonecutter",1,{green_concrete:1},"s")]);
X("green_cushion","Green Cushion",1,"#48611b",[rr("3 Wool Slabs",1,{green_wool_slab:3},"c3")]);
X("green_stained_glass_pane","Green Stained Glass Pane",1,"#888888",[rr("6 Stained Glass",16,{green_stained_glass:6},"c3")]);
X("green_shulker_box","Green Shulker Box",3,"#3c4c19",[rr("Shulker Box + Dye",1,{shulker_box:1,green_dye:1})],1);
X("green_bundle","Green Bundle",5,"#627c1a",[rr("Bundle + Dye",1,{bundle:1,green_dye:1})],1);
X("green_harness","Green Harness",6,"#685536",[rr("3 Leather, 2 Glass, Wool",1,{leather:3,glass:2,green_wool:1},"c3")],1);
X("red_wool_slab","Red Wool Slab",1,"#86201c",[rr("3 Wool",6,{red_wool:3}),rr("Stonecutter",2,{red_wool:1},"s")]);
X("red_wool_stairs","Red Wool Stairs",1,"#811f1b",[rr("6 Wool",4,{red_wool:6}),rr("Stonecutter",1,{red_wool:1},"s")]);
X("red_concrete_slab","Red Concrete Slab",1,"#771b1b",[rr("3 Concrete",6,{red_concrete:3}),rr("Stonecutter",2,{red_concrete:1},"s")]);
X("red_concrete_stairs","Red Concrete Stairs",1,"#721a1a",[rr("6 Concrete",4,{red_concrete:6}),rr("Stonecutter",1,{red_concrete:1},"s")]);
X("red_cushion","Red Cushion",1,"#9a2829",[rr("3 Wool Slabs",1,{red_wool_slab:3},"c3")]);
X("red_stained_glass_pane","Red Stained Glass Pane",1,"#888888",[rr("6 Stained Glass",16,{red_stained_glass:6},"c3")]);
X("red_shulker_box","Red Shulker Box",3,"#691615",[rr("Shulker Box + Dye",1,{shulker_box:1,red_dye:1})],1);
X("red_bundle","Red Bundle",5,"#aa3128",[rr("Bundle + Dye",1,{bundle:1,red_dye:1})],1);
X("red_harness","Red Harness",6,"#794839",[rr("3 Leather, 2 Glass, Wool",1,{leather:3,glass:2,red_wool:1},"c3")],1);
X("black_wool_slab","Black Wool Slab",1,"#111115",[rr("3 Wool",6,{black_wool:3}),rr("Stonecutter",2,{black_wool:1},"s")]);
X("black_wool_stairs","Black Wool Stairs",1,"#101114",[rr("6 Wool",4,{black_wool:6}),rr("Stonecutter",1,{black_wool:1},"s")]);
X("black_concrete_slab","Black Concrete Slab",1,"#06080c",[rr("3 Concrete",6,{black_concrete:3}),rr("Stonecutter",2,{black_concrete:1},"s")]);
X("black_concrete_stairs","Black Concrete Stairs",1,"#06080c",[rr("6 Concrete",4,{black_concrete:6}),rr("Stonecutter",1,{black_concrete:1},"s")]);
X("black_cushion","Black Cushion",1,"#21202c",[rr("3 Wool Slabs",1,{black_wool_slab:3},"c3")]);
X("black_stained_glass_pane","Black Stained Glass Pane",1,"#888888",[rr("6 Stained Glass",16,{black_stained_glass:6},"c3")]);
X("black_shulker_box","Black Shulker Box",3,"#111215",[rr("Shulker Box + Dye",1,{shulker_box:1,black_dye:1})],1);
X("black_bundle","Black Bundle",5,"#35303f",[rr("Bundle + Dye",1,{bundle:1,black_dye:1})],1);
X("black_harness","Black Harness",6,"#604739",[rr("3 Leather, 2 Glass, Wool",1,{leather:3,glass:2,black_wool:1},"c3")],1);
X("white_candle","White Candle",1,"#d2d9db",[rr("Candle + White Dye",1,{candle:1,white_dye:1})]);
X("straw_bed","Straw Bed",3,"#907a1a",[rr("3 Hay Bales",4,{hay_bale:3},"c3")],1);
X("copper_chest","Copper Chest",3,"#8f4f3a",[rr("Chest + 8 Copper Ingots",1,{chest:1,copper_ingot:8},"c3")]);
X("copper_torch","Copper Torch",3,"#756e49",[rr("Nugget, Stick, Coal",4,{copper_nugget:1,stick:1,coal:1}),rr("Nugget, Stick, Charcoal",4,{copper_nugget:1,stick:1,charcoal:1})]);
X("copper_lantern","Copper Lantern",3,"#9c815b",[rr("Copper Torch + 8 Copper Nuggets",1,{copper_torch:1,copper_nugget:8},"c3")]);
X("copper_golem_statue","Copper Golem Statue",3,"#814837",[]);
X("copper_golem_spawn_egg","Copper Golem Spawn Egg",5,"#9b4f36",[]);
X("exposed_copper","Exposed Copper",0,"#7f6351",[rr("Weathers over time",1,{copper_block:1},"i","none")]);
X("weathered_copper","Weathered Copper",0,"#557856",[rr("Weathers over time",1,{exposed_copper:1},"i","none")]);
X("oxidized_copper","Oxidized Copper",0,"#418069",[rr("Weathers over time",1,{weathered_copper:1},"i","none")]);
X("waxed_copper_block","Waxed Copper Block",0,"#97553f",[rr("Honeycomb",1,{copper_block:1,honeycomb:1})]);
X("waxed_exposed_copper","Waxed Exposed Copper",0,"#7f6351",[rr("Honeycomb",1,{exposed_copper:1,honeycomb:1})]);
X("waxed_weathered_copper","Waxed Weathered Copper",0,"#557856",[rr("Honeycomb",1,{weathered_copper:1,honeycomb:1})]);
X("waxed_oxidized_copper","Waxed Oxidized Copper",0,"#418069",[rr("Honeycomb",1,{oxidized_copper:1,honeycomb:1})]);
X("exposed_cut_copper","Exposed Cut Copper",0,"#7a604f",[rr("Weathers over time",1,{cut_copper:1},"i","none")]);
X("weathered_cut_copper","Weathered Cut Copper",0,"#567254",[rr("Weathers over time",1,{exposed_cut_copper:1},"i","none")]);
X("oxidized_cut_copper","Oxidized Cut Copper",0,"#3f7964",[rr("Weathers over time",1,{weathered_cut_copper:1},"i","none")]);
X("waxed_cut_copper","Waxed Cut Copper",0,"#97543f",[rr("Honeycomb",1,{cut_copper:1,honeycomb:1})]);
X("waxed_exposed_cut_copper","Waxed Exposed Cut Copper",0,"#7a604f",[rr("Honeycomb",1,{exposed_cut_copper:1,honeycomb:1})]);
X("waxed_weathered_cut_copper","Waxed Weathered Cut Copper",0,"#567254",[rr("Honeycomb",1,{weathered_cut_copper:1,honeycomb:1})]);
X("waxed_oxidized_cut_copper","Waxed Oxidized Cut Copper",0,"#3f7964",[rr("Honeycomb",1,{oxidized_cut_copper:1,honeycomb:1})]);
X("exposed_cut_copper_stairs","Exposed Cut Copper Stairs",0,"#7d6251",[rr("Weathers over time",1,{cut_copper_stairs:1},"i","none")]);
X("weathered_cut_copper_stairs","Weathered Cut Copper Stairs",0,"#587556",[rr("Weathers over time",1,{exposed_cut_copper_stairs:1},"i","none")]);
X("oxidized_cut_copper_stairs","Oxidized Cut Copper Stairs",0,"#407c66",[rr("Weathers over time",1,{weathered_cut_copper_stairs:1},"i","none")]);
X("waxed_cut_copper_stairs","Waxed Cut Copper Stairs",0,"#9a5641",[rr("Honeycomb",1,{cut_copper_stairs:1,honeycomb:1})]);
X("waxed_exposed_cut_copper_stairs","Waxed Exposed Cut Copper Stairs",0,"#7d6251",[rr("Honeycomb",1,{exposed_cut_copper_stairs:1,honeycomb:1})]);
X("waxed_weathered_cut_copper_stairs","Waxed Weathered Cut Copper Stairs",0,"#587556",[rr("Honeycomb",1,{weathered_cut_copper_stairs:1,honeycomb:1})]);
X("waxed_oxidized_cut_copper_stairs","Waxed Oxidized Cut Copper Stairs",0,"#407c66",[rr("Honeycomb",1,{oxidized_cut_copper_stairs:1,honeycomb:1})]);
X("exposed_cut_copper_slab","Exposed Cut Copper Slab",0,"#816554",[rr("Weathers over time",1,{cut_copper_slab:1},"i","none")]);
X("weathered_cut_copper_slab","Weathered Cut Copper Slab",0,"#5c7959",[rr("Weathers over time",1,{exposed_cut_copper_slab:1},"i","none")]);
X("oxidized_cut_copper_slab","Oxidized Cut Copper Slab",0,"#42816a",[rr("Weathers over time",1,{weathered_cut_copper_slab:1},"i","none")]);
X("waxed_cut_copper_slab","Waxed Cut Copper Slab",0,"#a05943",[rr("Honeycomb",1,{cut_copper_slab:1,honeycomb:1})]);
X("waxed_exposed_cut_copper_slab","Waxed Exposed Cut Copper Slab",0,"#816554",[rr("Honeycomb",1,{exposed_cut_copper_slab:1,honeycomb:1})]);
X("waxed_weathered_cut_copper_slab","Waxed Weathered Cut Copper Slab",0,"#5c7959",[rr("Honeycomb",1,{weathered_cut_copper_slab:1,honeycomb:1})]);
X("waxed_oxidized_cut_copper_slab","Waxed Oxidized Cut Copper Slab",0,"#42816a",[rr("Honeycomb",1,{oxidized_cut_copper_slab:1,honeycomb:1})]);
X("exposed_chiseled_copper","Exposed Chiseled Copper",0,"#7a5e4f",[rr("Weathers over time",1,{chiseled_copper:1},"i","none")]);
X("weathered_chiseled_copper","Weathered Chiseled Copper",0,"#527757",[rr("Weathers over time",1,{exposed_chiseled_copper:1},"i","none")]);
X("oxidized_chiseled_copper","Oxidized Chiseled Copper",0,"#417f68",[rr("Weathers over time",1,{weathered_chiseled_copper:1},"i","none")]);
X("waxed_chiseled_copper","Waxed Chiseled Copper",0,"#914f3a",[rr("Honeycomb",1,{chiseled_copper:1,honeycomb:1}),rr("2 Waxed Cut Copper Slabs",1,{waxed_cut_copper_slab:2})]);
X("waxed_exposed_chiseled_copper","Waxed Exposed Chiseled Copper",0,"#7a5e4f",[rr("Honeycomb",1,{exposed_chiseled_copper:1,honeycomb:1}),rr("2 Waxed Exposed Cut Copper Slabs",1,{waxed_exposed_cut_copper_slab:2})]);
X("waxed_weathered_chiseled_copper","Waxed Weathered Chiseled Copper",0,"#527757",[rr("Honeycomb",1,{weathered_chiseled_copper:1,honeycomb:1}),rr("2 Waxed Weathered Cut Copper Slabs",1,{waxed_weathered_cut_copper_slab:2})]);
X("waxed_oxidized_chiseled_copper","Waxed Oxidized Chiseled Copper",0,"#417f68",[rr("Honeycomb",1,{oxidized_chiseled_copper:1,honeycomb:1}),rr("2 Waxed Oxidized Cut Copper Slabs",1,{waxed_oxidized_cut_copper_slab:2})]);
X("exposed_copper_grate","Exposed Copper Grate",0,"#7c6050",[rr("Weathers over time",1,{copper_grate:1},"i","none")]);
X("weathered_copper_grate","Weathered Copper Grate",0,"#517554",[rr("Weathers over time",1,{exposed_copper_grate:1},"i","none")]);
X("oxidized_copper_grate","Oxidized Copper Grate",0,"#3e7b64",[rr("Weathers over time",1,{weathered_copper_grate:1},"i","none")]);
X("waxed_copper_grate","Waxed Copper Grate",0,"#93523c",[rr("Honeycomb",1,{copper_grate:1,honeycomb:1})]);
X("waxed_exposed_copper_grate","Waxed Exposed Copper Grate",0,"#7c6050",[rr("Honeycomb",1,{exposed_copper_grate:1,honeycomb:1})]);
X("waxed_weathered_copper_grate","Waxed Weathered Copper Grate",0,"#517554",[rr("Honeycomb",1,{weathered_copper_grate:1,honeycomb:1})]);
X("waxed_oxidized_copper_grate","Waxed Oxidized Copper Grate",0,"#3e7b64",[rr("Honeycomb",1,{oxidized_copper_grate:1,honeycomb:1})]);
X("exposed_copper_door","Exposed Copper Door",3,"#967664",[rr("Weathers over time",1,{copper_door:1},"i","none")]);
X("weathered_copper_door","Weathered Copper Door",3,"#6c8d62",[rr("Weathers over time",1,{exposed_copper_door:1},"i","none")]);
X("oxidized_copper_door","Oxidized Copper Door",3,"#4d9477",[rr("Weathers over time",1,{weathered_copper_door:1},"i","none")]);
X("waxed_copper_door","Waxed Copper Door",3,"#b96a4e",[rr("Honeycomb",1,{copper_door:1,honeycomb:1})]);
X("waxed_exposed_copper_door","Waxed Exposed Copper Door",3,"#967664",[rr("Honeycomb",1,{exposed_copper_door:1,honeycomb:1})]);
X("waxed_weathered_copper_door","Waxed Weathered Copper Door",3,"#6c8d62",[rr("Honeycomb",1,{weathered_copper_door:1,honeycomb:1})]);
X("waxed_oxidized_copper_door","Waxed Oxidized Copper Door",3,"#4d9477",[rr("Honeycomb",1,{oxidized_copper_door:1,honeycomb:1})]);
X("exposed_copper_trapdoor","Exposed Copper Trapdoor",3,"#886b59",[rr("Weathers over time",1,{copper_trapdoor:1},"i","none")]);
X("weathered_copper_trapdoor","Weathered Copper Trapdoor",3,"#5d825d",[rr("Weathers over time",1,{exposed_copper_trapdoor:1},"i","none")]);
X("oxidized_copper_trapdoor","Oxidized Copper Trapdoor",3,"#468870",[rr("Weathers over time",1,{weathered_copper_trapdoor:1},"i","none")]);
X("waxed_copper_trapdoor","Waxed Copper Trapdoor",3,"#a35a43",[rr("Honeycomb",1,{copper_trapdoor:1,honeycomb:1})]);
X("waxed_exposed_copper_trapdoor","Waxed Exposed Copper Trapdoor",3,"#886b59",[rr("Honeycomb",1,{exposed_copper_trapdoor:1,honeycomb:1})]);
X("waxed_weathered_copper_trapdoor","Waxed Weathered Copper Trapdoor",3,"#5d825d",[rr("Honeycomb",1,{weathered_copper_trapdoor:1,honeycomb:1})]);
X("waxed_oxidized_copper_trapdoor","Waxed Oxidized Copper Trapdoor",3,"#468870",[rr("Honeycomb",1,{oxidized_copper_trapdoor:1,honeycomb:1})]);
X("exposed_copper_bulb","Exposed Copper Bulb",4,"#6a5446",[rr("Weathers over time",1,{copper_bulb:1},"i","none")]);
X("weathered_copper_bulb","Weathered Copper Bulb",4,"#48634e",[rr("Weathers over time",1,{exposed_copper_bulb:1},"i","none")]);
X("oxidized_copper_bulb","Oxidized Copper Bulb",4,"#376856",[rr("Weathers over time",1,{weathered_copper_bulb:1},"i","none")]);
X("waxed_copper_bulb","Waxed Copper Bulb",4,"#7a442c",[rr("Honeycomb",1,{copper_bulb:1,honeycomb:1})]);
X("waxed_exposed_copper_bulb","Waxed Exposed Copper Bulb",4,"#6a5446",[rr("Honeycomb",1,{exposed_copper_bulb:1,honeycomb:1})]);
X("waxed_weathered_copper_bulb","Waxed Weathered Copper Bulb",4,"#48634e",[rr("Honeycomb",1,{weathered_copper_bulb:1,honeycomb:1})]);
X("waxed_oxidized_copper_bulb","Waxed Oxidized Copper Bulb",4,"#376856",[rr("Honeycomb",1,{oxidized_copper_bulb:1,honeycomb:1})]);
X("exposed_copper_bars","Exposed Copper Bars",0,"#866b59",[rr("Weathers over time",1,{copper_bars:1},"i","none")]);
X("weathered_copper_bars","Weathered Copper Bars",0,"#557b5e",[rr("Weathers over time",1,{exposed_copper_bars:1},"i","none")]);
X("oxidized_copper_bars","Oxidized Copper Bars",0,"#407b64",[rr("Weathers over time",1,{weathered_copper_bars:1},"i","none")]);
X("waxed_copper_bars","Waxed Copper Bars",0,"#9c5037",[rr("Honeycomb",1,{copper_bars:1,honeycomb:1})]);
X("waxed_exposed_copper_bars","Waxed Exposed Copper Bars",0,"#866b59",[rr("Honeycomb",1,{exposed_copper_bars:1,honeycomb:1})]);
X("waxed_weathered_copper_bars","Waxed Weathered Copper Bars",0,"#557b5e",[rr("Honeycomb",1,{weathered_copper_bars:1,honeycomb:1})]);
X("waxed_oxidized_copper_bars","Waxed Oxidized Copper Bars",0,"#407b64",[rr("Honeycomb",1,{oxidized_copper_bars:1,honeycomb:1})]);
X("exposed_copper_chain","Exposed Copper Chain",3,"#7d6553",[rr("Weathers over time",1,{copper_chain:1},"i","none")]);
X("weathered_copper_chain","Weathered Copper Chain",3,"#4a6d5a",[rr("Weathers over time",1,{exposed_copper_chain:1},"i","none")]);
X("oxidized_copper_chain","Oxidized Copper Chain",3,"#3e7462",[rr("Weathers over time",1,{weathered_copper_chain:1},"i","none")]);
X("waxed_copper_chain","Waxed Copper Chain",3,"#9a5038",[rr("Honeycomb",1,{copper_chain:1,honeycomb:1})]);
X("waxed_exposed_copper_chain","Waxed Exposed Copper Chain",3,"#7d6553",[rr("Honeycomb",1,{exposed_copper_chain:1,honeycomb:1})]);
X("waxed_weathered_copper_chain","Waxed Weathered Copper Chain",3,"#4a6d5a",[rr("Honeycomb",1,{weathered_copper_chain:1,honeycomb:1})]);
X("waxed_oxidized_copper_chain","Waxed Oxidized Copper Chain",3,"#3e7462",[rr("Honeycomb",1,{oxidized_copper_chain:1,honeycomb:1})]);
X("exposed_lightning_rod","Exposed Lightning Rod",4,"#815e52",[rr("Weathers over time",1,{lightning_rod:1},"i","none")]);
X("weathered_lightning_rod","Weathered Lightning Rod",4,"#4e7354",[rr("Weathers over time",1,{exposed_lightning_rod:1},"i","none")]);
X("oxidized_lightning_rod","Oxidized Lightning Rod",4,"#407d67",[rr("Weathers over time",1,{weathered_lightning_rod:1},"i","none")]);
X("waxed_lightning_rod","Waxed Lightning Rod",4,"#9a5742",[rr("Honeycomb",1,{lightning_rod:1,honeycomb:1})]);
X("waxed_exposed_lightning_rod","Waxed Exposed Lightning Rod",4,"#815e52",[rr("Honeycomb",1,{exposed_lightning_rod:1,honeycomb:1})]);
X("waxed_weathered_lightning_rod","Waxed Weathered Lightning Rod",4,"#4e7354",[rr("Honeycomb",1,{weathered_lightning_rod:1,honeycomb:1})]);
X("waxed_oxidized_lightning_rod","Waxed Oxidized Lightning Rod",4,"#407d67",[rr("Honeycomb",1,{oxidized_lightning_rod:1,honeycomb:1})]);
X("exposed_copper_chest","Exposed Copper Chest",3,"#7b5f50",[rr("Weathers over time",1,{copper_chest:1},"i","none")]);
X("weathered_copper_chest","Weathered Copper Chest",3,"#537352",[rr("Weathers over time",1,{exposed_copper_chest:1},"i","none")]);
X("oxidized_copper_chest","Oxidized Copper Chest",3,"#3f7a65",[rr("Weathers over time",1,{weathered_copper_chest:1},"i","none")]);
X("waxed_copper_chest","Waxed Copper Chest",3,"#8f4f3a",[rr("Honeycomb",1,{copper_chest:1,honeycomb:1})]);
X("waxed_exposed_copper_chest","Waxed Exposed Copper Chest",3,"#7b5f50",[rr("Honeycomb",1,{exposed_copper_chest:1,honeycomb:1})]);
X("waxed_weathered_copper_chest","Waxed Weathered Copper Chest",3,"#537352",[rr("Honeycomb",1,{weathered_copper_chest:1,honeycomb:1})]);
X("waxed_oxidized_copper_chest","Waxed Oxidized Copper Chest",3,"#3f7a65",[rr("Honeycomb",1,{oxidized_copper_chest:1,honeycomb:1})]);
X("exposed_copper_lantern","Exposed Copper Lantern",3,"#969674",[rr("Weathers over time",1,{copper_lantern:1},"i","none")]);
X("weathered_copper_lantern","Weathered Copper Lantern",3,"#67916e",[rr("Weathers over time",1,{exposed_copper_lantern:1},"i","none")]);
X("oxidized_copper_lantern","Oxidized Copper Lantern",3,"#5d9a76",[rr("Weathers over time",1,{weathered_copper_lantern:1},"i","none")]);
X("waxed_copper_lantern","Waxed Copper Lantern",3,"#9c815b",[rr("Honeycomb",1,{copper_lantern:1,honeycomb:1})]);
X("waxed_exposed_copper_lantern","Waxed Exposed Copper Lantern",3,"#969674",[rr("Honeycomb",1,{exposed_copper_lantern:1,honeycomb:1})]);
X("waxed_weathered_copper_lantern","Waxed Weathered Copper Lantern",3,"#67916e",[rr("Honeycomb",1,{weathered_copper_lantern:1,honeycomb:1})]);
X("waxed_oxidized_copper_lantern","Waxed Oxidized Copper Lantern",3,"#5d9a76",[rr("Honeycomb",1,{oxidized_copper_lantern:1,honeycomb:1})]);
X("exposed_copper_golem_statue","Exposed Copper Golem Statue",3,"#6e5347",[rr("Weathers over time",1,{copper_golem_statue:1},"i","none")]);
X("weathered_copper_golem_statue","Weathered Copper Golem Statue",3,"#47654b",[rr("Weathers over time",1,{exposed_copper_golem_statue:1},"i","none")]);
X("oxidized_copper_golem_statue","Oxidized Copper Golem Statue",3,"#3a705a",[rr("Weathers over time",1,{weathered_copper_golem_statue:1},"i","none")]);
X("waxed_copper_golem_statue","Waxed Copper Golem Statue",3,"#814837",[rr("Honeycomb",1,{copper_golem_statue:1,honeycomb:1})]);
X("waxed_exposed_copper_golem_statue","Waxed Exposed Copper Golem Statue",3,"#6e5347",[rr("Honeycomb",1,{exposed_copper_golem_statue:1,honeycomb:1})]);
X("waxed_weathered_copper_golem_statue","Waxed Weathered Copper Golem Statue",3,"#47654b",[rr("Honeycomb",1,{weathered_copper_golem_statue:1,honeycomb:1})]);
X("waxed_oxidized_copper_golem_statue","Waxed Oxidized Copper Golem Statue",3,"#3a705a",[rr("Honeycomb",1,{oxidized_copper_golem_statue:1,honeycomb:1})]);
X("wooden_spear","Wooden Spear",6,"#4f3715",[rr("1 Oak Planks, 2 Sticks",1,{oak_planks:1,stick:2},"c3")],1);
X("stone_spear","Stone Spear",6,"#5c4f41",[rr("1 Cobblestone, 2 Sticks",1,{cobblestone:1,stick:2},"c3")],1);
X("copper_spear","Copper Spear",6,"#844d34",[rr("1 Copper Ingot, 2 Sticks",1,{copper_ingot:1,stick:2},"c3")],1);
X("iron_spear","Iron Spear",6,"#695c4f",[rr("1 Iron Ingot, 2 Sticks",1,{iron_ingot:1,stick:2},"c3")],1);
X("golden_spear","Golden Spear",6,"#92732f",[rr("1 Gold Ingot, 2 Sticks",1,{gold_ingot:1,stick:2},"c3")],1);
X("diamond_spear","Diamond Spear",6,"#496f5a",[rr("1 Diamond, 2 Sticks",1,{diamond:1,stick:2},"c3")],1);
// Smithing Table recipe (type "m"): slots are Template, Base item, Addition, in that order
const SM=(base,label)=>{const r=rr(label,1,{netherite_upgrade_smithing_template:1,[base]:1,netherite_ingot:1},"m");r.g=[["netherite_upgrade_smithing_template",1],[base,1],["netherite_ingot",1]];return r};
X("netherite_upgrade_smithing_template","Netherite Upgrade Smithing Template",8,"#5c393b",[]);
X("netherite_spear","Netherite Spear",6,"#433036",[SM("diamond_spear","Diamond Spear + Netherite Ingot + Template")],1);
X("netherite_axe","Netherite Axe",6,"#432f34",[SM("diamond_axe","Diamond Axe + Netherite Ingot + Template")],1);
X("netherite_hoe","Netherite Hoe",6,"#402f33",[SM("diamond_hoe","Diamond Hoe + Netherite Ingot + Template")],1);
X("netherite_pickaxe","Netherite Pickaxe",6,"#412d33",[SM("diamond_pickaxe","Diamond Pickaxe + Netherite Ingot + Template")],1);
X("netherite_shovel","Netherite Shovel",6,"#46343a",[SM("diamond_shovel","Diamond Shovel + Netherite Ingot + Template")],1);
X("netherite_sword","Netherite Sword",6,"#45323b",[SM("diamond_sword","Diamond Sword + Netherite Ingot + Template")],1);
X("netherite_helmet","Netherite Helmet",6,"#332e2f",[SM("diamond_helmet","Diamond Helmet + Netherite Ingot + Template")],1);
X("chainmail_helmet","Chainmail Helmet",6,"#5b5b5b",[],1);
X("netherite_chestplate","Netherite Chestplate",6,"#393335",[SM("diamond_chestplate","Diamond Chestplate + Netherite Ingot + Template")],1);
X("chainmail_chestplate","Chainmail Chestplate",6,"#7c7c7c",[],1);
X("netherite_leggings","Netherite Leggings",6,"#342e2f",[SM("diamond_leggings","Diamond Leggings + Netherite Ingot + Template")],1);
X("chainmail_leggings","Chainmail Leggings",6,"#676767",[],1);
X("netherite_boots","Netherite Boots",6,"#312b2d",[SM("diamond_boots","Diamond Boots + Netherite Ingot + Template")],1);
X("chainmail_boots","Chainmail Boots",6,"#616161",[],1);
X("leather_horse_armor","Leather Horse Armor",6,"#643c20",[rr("7 Leather",1,{leather:7},"c3")],1);
X("iron_horse_armor","Iron Horse Armor",6,"#615b5b",[rr("7 Iron Ingot",1,{iron_ingot:7},"c3")],1);
X("iron_nautilus_armor","Iron Nautilus Armor",6,"#6f6f6f",[rr("7 Iron Ingot",1,{iron_ingot:7},"c3")],1);
X("golden_horse_armor","Golden Horse Armor",6,"#b38125",[rr("7 Gold Ingot",1,{gold_ingot:7},"c3")],1);
X("golden_nautilus_armor","Golden Nautilus Armor",6,"#c99c2b",[rr("7 Gold Ingot",1,{gold_ingot:7},"c3")],1);
X("diamond_horse_armor","Diamond Horse Armor",6,"#5ec499",[rr("7 Diamond",1,{diamond:7},"c3")],1);
X("diamond_nautilus_armor","Diamond Nautilus Armor",6,"#49b8ad",[rr("7 Diamond",1,{diamond:7},"c3")],1);
X("copper_horse_armor","Copper Horse Armor",6,"#b37f61",[rr("7 Copper Ingot",1,{copper_ingot:7},"c3")],1);
X("copper_nautilus_armor","Copper Nautilus Armor",6,"#c57054",[rr("7 Copper Ingot",1,{copper_ingot:7},"c3")],1);
X("netherite_horse_armor","Netherite Horse Armor",6,"#614333",[SM("diamond_horse_armor","Diamond Horse Armor + Netherite Ingot + Template")],1);
X("netherite_nautilus_armor","Netherite Nautilus Armor",6,"#382b2f",[SM("diamond_nautilus_armor","Diamond Nautilus Armor + Netherite Ingot + Template")],1);
X("mace","Mace",6,"#515869",[rr("Heavy Core + Breeze Rod",1,{heavy_core:1,breeze_rod:1})],1);
X("heavy_core","Heavy Core",2,"#4b4e57",[]);
X("breeze_rod","Breeze Rod",8,"#6c79a9",[]);
X("wind_charge","Wind Charge",6,"#bfc6da",[rr("Breeze Rod",4,{breeze_rod:1})]);
X("trident","Trident",6,"#7a948d",[],1);
X("elytra","Elytra",6,"#5e5e66",[],1);
X("totem_of_undying","Totem Of Undying",6,"#b38c4c",[],1);
X("saddle","Saddle",5,"#8f4420",[],1);
X("name_tag","Name Tag",5,"#a59b7f",[]);
X("nautilus_shell","Nautilus Shell",8,"#a38570",[]);
X("heart_of_the_sea","Heart Of The Sea",8,"#166583",[]);
X("goat_horn","Goat Horn",5,"#4e4c49",[],1);
X("conduit","Conduit",3,"#7c6d58",[rr("8 Nautilus Shells + Heart of the Sea",1,{nautilus_shell:8,heart_of_the_sea:1},"c3")]);
X("crafter","Crafter",4,"#5d544d",[rr("5 Iron, 2 Redstone, Crafting Table, Dropper",1,{iron_ingot:5,redstone:2,crafting_table:1,dropper:1},"c3")]);
X("spectral_arrow","Spectral Arrow",6,"#b89132",[rr("Arrow + 4 Glowstone Dust",2,{arrow:1,glowstone_dust:4},"c3")]);
X("tipped_arrow","Tipped Arrow",6,"#4c536b",[rr("8 Arrows + Lingering Potion",8,{arrow:8,lingering_potion:1},"c3")]);
X("potion","Potion",8,"#6476a1",[],1);
X("splash_potion","Splash Potion",8,"#656f96",[rr("Potion + Gunpowder",1,{potion:1,gunpowder:1})],1);
X("lingering_potion","Lingering Potion",8,"#586e9e",[rr("Splash Potion + Dragon Breath",1,{splash_potion:1,dragon_breath:1})],1);
X("dragon_breath","Dragon Breath",8,"#b9a0be",[],1);
X("experience_bottle","Experience Bottle",8,"#8ea342",[]);
X("ominous_bottle","Ominous Bottle",8,"#444f5d",[],1);
X("enchanted_book","Enchanted Book",5,"#654229",[],1);
X("written_book","Written Book",5,"#5f3729",[rr("Sign a Book and Quill",1,{writable_book:1},"i","none")],16);
X("firework_star","Firework Star",5,"#5d5d5d",[rr("Gunpowder + Dye",1,{gunpowder:1,red_dye:1})]);
X("debug_stick","Debug Stick",5,"#4b3815",[],1);
X("filled_map","Filled Map",5,"#7e8b70",[rr("Use a Map",1,{map:1},"i","none")]);
X("honey_bottle","Honey Bottle",7,"#bb9872",[],16);
X("honey_block","Honey Block",0,"#ba7b18",[rr("4 Honey Bottles",1,{honey_bottle:4})]);
X("beehive","Beehive",3,"#836a40",[rr("6 Planks + 3 Honeycomb",1,{oak_planks:6,honeycomb:3},"c3")]);
X("bee_nest","Bee Nest",2,"#9a783c",[]);
X("bell","Bell",3,"#c19940",[]);
X("chipped_anvil","Chipped Anvil",3,"#3a3a3a",[]);
X("damaged_anvil","Damaged Anvil",3,"#3a3a3a",[]);
X("suspicious_stew","Suspicious Stew",7,"#69552f",[rr("Mushroom, Bowl, Flower",1,{red_mushroom:1,brown_mushroom:1,bowl:1,dandelion:1})],1);
X("enchanted_golden_apple","Enchanted Golden Apple",7,"#bd8c28",[]);
X("moss_carpet","Moss Carpet",2,"#576b2c",[rr("2 Moss Blocks",3,{moss_block:2})]);
X("wet_sponge","Wet Sponge",2,"#868e37",[rr("Sponge in Water",1,{sponge:1},"i","Water")]);
X("calibrated_sculk_sensor","Calibrated Sculk Sensor",4,"#485876",[rr("Sculk Sensor + 3 Amethyst Shards",1,{sculk_sensor:1,amethyst_shard:3},"c3")]);
X("water_bucket","Water Bucket",5,"#6f768a",[rr("Bucket in Water",1,{bucket:1},"i","Bucket")],1);
if(I.lava_bucket&&!I.lava_bucket.rec.length)I.lava_bucket.rec=[rr("Bucket in Lava",1,{bucket:1},"i","Bucket")];
X("powder_snow_bucket","Powder Snow Bucket",5,"#91a0a1",[],1);
X("axolotl_bucket","Axolotl Bucket",5,"#a1839c",[],1);
X("cod_bucket","Cod Bucket",5,"#827c7d",[],1);
X("salmon_bucket","Salmon Bucket",5,"#70727a",[],1);
X("pufferfish_bucket","Pufferfish Bucket",5,"#8b8576",[],1);
X("tropical_fish_bucket","Tropical Fish Bucket",5,"#8b7776",[],1);
X("tadpole_bucket","Tadpole Bucket",5,"#707774",[],1);
X("sulfur_cube_bucket","Sulfur Cube Bucket",5,"#9a9482",[],1);
X("abandoned_camp_map","Abandoned Camp Map",5,"#b7a78a",[]);
X("allay_spawn_egg","Allay Spawn Egg",5,"#47b0d5",[]);
X("angler_pottery_sherd","Angler Pottery Sherd",8,"#6e3d32",[]);
X("archer_pottery_sherd","Archer Pottery Sherd",8,"#6a3b30",[]);
X("armadillo_spawn_egg","Armadillo Spawn Egg",5,"#845251",[]);
X("arms_up_pottery_sherd","Arms Up Pottery Sherd",8,"#6a3b31",[]);
X("axolotl_spawn_egg","Axolotl Spawn Egg",5,"#cc6ba1",[]);
X("bat_spawn_egg","Bat Spawn Egg",5,"#1f1919",[]);
X("bee_spawn_egg","Bee Spawn Egg",5,"#ac864c",[]);
X("blade_pottery_sherd","Blade Pottery Sherd",8,"#6e3d32",[]);
X("blaze_spawn_egg","Blaze Spawn Egg",5,"#b26f17",[]);
X("bogged_spawn_egg","Bogged Spawn Egg",5,"#716849",[]);
X("bolt_armor_trim_smithing_template","Bolt Armor Trim Smithing Template",8,"#9a634c",[]);
X("bordure_indented_banner_pattern","Bordure Indented Banner Pattern",8,"#b5ab9a",[],1);
X("breeze_spawn_egg","Breeze Spawn Egg",5,"#7d84ac",[]);
X("brewer_pottery_sherd","Brewer Pottery Sherd",8,"#6b3b31",[]);
X("buried_ancient_city_map","Buried Ancient City Map",5,"#968971",[]);
X("buried_mineshaft_map","Buried Mineshaft Map",5,"#a8987c",[]);
X("buried_treasure_map","Buried Treasure Map",5,"#c2aa8a",[]);
X("buried_trial_chambers_map","Buried Trial Chambers Map",5,"#ac9a7e",[]);
X("burn_pottery_sherd","Burn Pottery Sherd",8,"#6d3d32",[]);
X("camel_husk_spawn_egg","Camel Husk Spawn Egg",5,"#3c3429",[]);
X("camel_spawn_egg","Camel Spawn Egg",5,"#c49144",[]);
X("cat_spawn_egg","Cat Spawn Egg",5,"#6e6c6f",[]);
X("cave_spider_spawn_egg","Cave Spider Spawn Egg",5,"#122522",[]);
X("chicken_spawn_egg","Chicken Spawn Egg",5,"#af9c93",[]);
X("coast_armor_trim_smithing_template","Coast Armor Trim Smithing Template",8,"#5e686e",[]);
X("cod_spawn_egg","Cod Spawn Egg",5,"#796e67",[]);
X("cow_spawn_egg","Cow Spawn Egg",5,"#5a5650",[]);
X("creaking_spawn_egg","Creaking Spawn Egg",5,"#665f58",[]);
X("creeper_banner_pattern","Creeper Banner Pattern",8,"#b5ab9a",[],1);
X("creeper_spawn_egg","Creeper Spawn Egg",5,"#3b853a",[]);
X("danger_pottery_sherd","Danger Pottery Sherd",8,"#6c3c31",[]);
X("desert_pyramid_map","Desert Pyramid Map",5,"#a89678",[]);
X("desert_village_map","Desert Village Map",5,"#ac9a7a",[]);
X("dolphin_spawn_egg","Dolphin Spawn Egg",5,"#7d90ac",[]);
X("donkey_spawn_egg","Donkey Spawn Egg",5,"#66594e",[]);
X("drowned_spawn_egg","Drowned Spawn Egg",5,"#476b46",[]);
X("dune_armor_trim_smithing_template","Dune Armor Trim Smithing Template",8,"#b2b58a",[]);
X("elder_guardian_spawn_egg","Elder Guardian Spawn Egg",5,"#6f7379",[]);
X("ender_dragon_spawn_egg","Ender Dragon Spawn Egg",5,"#1f1b20",[]);
X("enderman_spawn_egg","Enderman Spawn Egg",5,"#421e4b",[]);
X("endermite_spawn_egg","Endermite Spawn Egg",5,"#521a68",[]);
X("evoker_spawn_egg","Evoker Spawn Egg",5,"#5b5c54",[]);
X("explorer_pottery_sherd","Explorer Pottery Sherd",8,"#67392f",[]);
X("eye_armor_trim_smithing_template","Eye Armor Trim Smithing Template",8,"#b9bf8e",[]);
X("field_masoned_banner_pattern","Field Masoned Banner Pattern",8,"#b7ad9c",[],1);
X("flow_armor_trim_smithing_template","Flow Armor Trim Smithing Template",8,"#7187b5",[]);
X("flow_banner_pattern","Flow Banner Pattern",8,"#b0a694",[],1);
X("flow_pottery_sherd","Flow Pottery Sherd",8,"#67392f",[]);
X("flower_banner_pattern","Flower Banner Pattern",8,"#aca18f",[],1);
X("fox_spawn_egg","Fox Spawn Egg",5,"#a8704b",[]);
X("friend_pottery_sherd","Friend Pottery Sherd",8,"#693b30",[]);
X("frog_spawn_egg","Frog Spawn Egg",5,"#a0603b",[]);
X("frostbite_spawn_egg","Frostbite Spawn Egg",5,"#597a7e",[]);
X("ghast_spawn_egg","Ghast Spawn Egg",5,"#c3bebe",[]);
X("globe_banner_pattern","Globe Banner Pattern",8,"#b0a593",[],1);
X("glow_squid_spawn_egg","Glow Squid Spawn Egg",5,"#28767b",[]);
X("goat_spawn_egg","Goat Spawn Egg",5,"#a79d8f",[]);
X("guardian_spawn_egg","Guardian Spawn Egg",5,"#5d615a",[]);
X("guster_banner_pattern","Guster Banner Pattern",8,"#b9b09e",[],1);
X("guster_pottery_sherd","Guster Pottery Sherd",8,"#6c3c31",[]);
X("happy_ghast_spawn_egg","Happy Ghast Spawn Egg",5,"#c3bdbd",[]);
X("heart_pottery_sherd","Heart Pottery Sherd",8,"#66392e",[]);
X("heartbreak_pottery_sherd","Heartbreak Pottery Sherd",8,"#693a30",[]);
X("hoglin_spawn_egg","Hoglin Spawn Egg",5,"#ab7557",[]);
X("horse_spawn_egg","Horse Spawn Egg",5,"#5c3c1b",[]);
X("host_armor_trim_smithing_template","Host Armor Trim Smithing Template",8,"#53473d",[]);
X("howl_pottery_sherd","Howl Pottery Sherd",8,"#6c3c31",[]);
X("husk_spawn_egg","Husk Spawn Egg",5,"#736447",[]);
X("iron_golem_spawn_egg","Iron Golem Spawn Egg",5,"#92876c",[]);
X("jungle_pyramid_map","Jungle Pyramid Map",5,"#ac9d80",[]);
X("llama_spawn_egg","Llama Spawn Egg",5,"#c7ae87",[]);
X("magma_cube_spawn_egg","Magma Cube Spawn Egg",5,"#511c0a",[]);
X("miner_pottery_sherd","Miner Pottery Sherd",8,"#6d3d32",[]);
X("mojang_banner_pattern","Mojang Banner Pattern",8,"#b2a795",[],1);
X("mooshroom_spawn_egg","Mooshroom Spawn Egg",5,"#7a4a4b",[]);
X("mourner_pottery_sherd","Mourner Pottery Sherd",8,"#68392f",[]);
X("mule_spawn_egg","Mule Spawn Egg",5,"#41281d",[]);
X("music_disc_11","Music Disc 11",8,"#303030",[],1);
X("music_disc_13","Music Disc 13",8,"#444239",[],1);
X("music_disc_blocks","Music Disc Blocks",8,"#413533",[],1);
X("music_disc_bounce","Music Disc Bounce",8,"#6e6858",[],1);
X("music_disc_cat","Music Disc Cat",8,"#34412e",[],1);
X("music_disc_chirp","Music Disc Chirp",8,"#3d2e2f",[],1);
X("music_disc_creator","Music Disc Creator",8,"#58876a",[],1);
X("music_disc_creator_music_box","Music Disc Creator Music Box",8,"#aa6547",[],1);
X("music_disc_far","Music Disc Far",8,"#384433",[],1);
X("music_disc_flurry","Music Disc Flurry",8,"#525771",[],1);
X("music_disc_lava_chicken","Music Disc Lava Chicken",8,"#5d4545",[],1);
X("music_disc_mall","Music Disc Mall",8,"#3a3644",[],1);
X("music_disc_mellohi","Music Disc Mellohi",8,"#403744",[],1);
X("music_disc_otherside","Music Disc Otherside",8,"#333c3a",[],1);
X("music_disc_pigstep","Music Disc Pigstep",8,"#6e3629",[],1);
X("music_disc_precipice","Music Disc Precipice",8,"#696b62",[],1);
X("music_disc_relic","Music Disc Relic",8,"#6b4a43",[],1);
X("music_disc_stal","Music Disc Stal",8,"#2e2e2e",[],1);
X("music_disc_strad","Music Disc Strad",8,"#444444",[],1);
X("music_disc_tears","Music Disc Tears",8,"#aaadad",[],1);
X("music_disc_wait","Music Disc Wait",8,"#373b40",[],1);
X("music_disc_ward","Music Disc Ward",8,"#343b32",[],1);
X("nautilus_spawn_egg","Nautilus Spawn Egg",5,"#916963",[]);
X("ocean_monument_map","Ocean Monument Map",5,"#a39b7f",[]);
X("ocelot_spawn_egg","Ocelot Spawn Egg",5,"#cca265",[]);
X("panda_spawn_egg","Panda Spawn Egg",5,"#636365",[]);
X("parched_spawn_egg","Parched Spawn Egg",5,"#776d57",[]);
X("parrot_spawn_egg","Parrot Spawn Egg",5,"#8e3c3a",[]);
X("phantom_spawn_egg","Phantom Spawn Egg",5,"#606370",[]);
X("pig_spawn_egg","Pig Spawn Egg",5,"#d2726f",[]);
X("piglin_banner_pattern","Piglin Banner Pattern",8,"#b5ab9a",[],1);
X("piglin_brute_spawn_egg","Piglin Brute Spawn Egg",5,"#a26a49",[]);
X("piglin_spawn_egg","Piglin Spawn Egg",5,"#a46b4b",[]);
X("pillager_spawn_egg","Pillager Spawn Egg",5,"#575a5a",[]);
X("plains_village_map","Plains Village Map",5,"#ae9c7d",[]);
X("plenty_pottery_sherd","Plenty Pottery Sherd",8,"#67392f",[]);
X("polar_bear_spawn_egg","Polar Bear Spawn Egg",5,"#bebbb8",[]);
X("prize_pottery_sherd","Prize Pottery Sherd",8,"#6a3b30",[]);
X("pufferfish_spawn_egg","Pufferfish Spawn Egg",5,"#988d5e",[]);
X("rabbit_spawn_egg","Rabbit Spawn Egg",5,"#835d42",[]);
X("raiser_armor_trim_smithing_template","Raiser Armor Trim Smithing Template",8,"#554b42",[]);
X("ravager_spawn_egg","Ravager Spawn Egg",5,"#515956",[]);
X("rib_armor_trim_smithing_template","Rib Armor Trim Smithing Template",8,"#2f2a32",[]);
X("salmon_spawn_egg","Salmon Spawn Egg",5,"#765d5a",[]);
X("savanna_village_map","Savanna Village Map",5,"#b09b7d",[]);
X("scrape_pottery_sherd","Scrape Pottery Sherd",8,"#6c3c31",[]);
X("sentry_armor_trim_smithing_template","Sentry Armor Trim Smithing Template",8,"#4f5a5a",[]);
X("shaper_armor_trim_smithing_template","Shaper Armor Trim Smithing Template",8,"#55483f",[]);
X("sheaf_pottery_sherd","Sheaf Pottery Sherd",8,"#683a2f",[]);
X("sheep_spawn_egg","Sheep Spawn Egg",5,"#b4a69d",[]);
X("shelter_pottery_sherd","Shelter Pottery Sherd",8,"#6b3b31",[]);
X("shulker_spawn_egg","Shulker Spawn Egg",5,"#7d6077",[]);
X("silence_armor_trim_smithing_template","Silence Armor Trim Smithing Template",8,"#32484c",[]);
X("silverfish_spawn_egg","Silverfish Spawn Egg",5,"#5c6060",[]);
X("skeleton_horse_spawn_egg","Skeleton Horse Spawn Egg",5,"#9b9b9b",[]);
X("skeleton_spawn_egg","Skeleton Spawn Egg",5,"#919090",[]);
X("skull_banner_pattern","Skull Banner Pattern",8,"#afa492",[],1);
X("skull_pottery_sherd","Skull Pottery Sherd",8,"#693a30",[]);
X("slime_spawn_egg","Slime Spawn Egg",5,"#5a944a",[]);
X("sniffer_spawn_egg","Sniffer Spawn Egg",5,"#574823",[]);
X("snort_pottery_sherd","Snort Pottery Sherd",8,"#683a2f",[]);
X("snout_armor_trim_smithing_template","Snout Armor Trim Smithing Template",8,"#383d45",[]);
X("snow_golem_spawn_egg","Snow Golem Spawn Egg",5,"#a08056",[]);
X("snowy_village_map","Snowy Village Map",5,"#b4a78b",[]);
X("spider_spawn_egg","Spider Spawn Egg",5,"#332c25",[]);
X("spire_armor_trim_smithing_template","Spire Armor Trim Smithing Template",8,"#92709f",[]);
X("squid_spawn_egg","Squid Spawn Egg",5,"#445871",[]);
X("stray_spawn_egg","Stray Spawn Egg",5,"#5f7172",[]);
X("strider_spawn_egg","Strider Spawn Egg",5,"#74423f",[]);
X("sulfur_cube_spawn_egg","Sulfur Cube Spawn Egg",5,"#cec08f",[]);
X("swamp_hut_map","Swamp Hut Map",5,"#a89678",[]);
X("tadpole_spawn_egg","Tadpole Spawn Egg",5,"#3d3735",[]);
X("taiga_village_map","Taiga Village Map",5,"#a8987b",[]);
X("tide_armor_trim_smithing_template","Tide Armor Trim Smithing Template",8,"#59a79c",[]);
X("trader_llama_spawn_egg","Trader Llama Spawn Egg",5,"#b19771",[]);
X("tropical_fish_spawn_egg","Tropical Fish Spawn Egg",5,"#8c7067",[]);
X("turtle_spawn_egg","Turtle Spawn Egg",5,"#467f41",[]);
X("vex_armor_trim_smithing_template","Vex Armor Trim Smithing Template",8,"#4f6060",[]);
X("vex_spawn_egg","Vex Spawn Egg",5,"#768a9d",[]);
X("villager_spawn_egg","Villager Spawn Egg",5,"#795141",[]);
X("vindicator_spawn_egg","Vindicator Spawn Egg",5,"#505857",[]);
X("wandering_trader_spawn_egg","Wandering Trader Spawn Egg",5,"#603c2b",[]);
X("ward_armor_trim_smithing_template","Ward Armor Trim Smithing Template",8,"#41575b",[]);
X("warden_spawn_egg","Warden Spawn Egg",5,"#264a4f",[]);
X("warm_ocean_ruins_map","Warm Ocean Ruins Map",5,"#ae9c7d",[]);
X("wayfinder_armor_trim_smithing_template","Wayfinder Armor Trim Smithing Template",8,"#564e45",[]);
X("wild_armor_trim_smithing_template","Wild Armor Trim Smithing Template",8,"#627669",[]);
X("witch_spawn_egg","Witch Spawn Egg",5,"#52433f",[]);
X("wither_skeleton_spawn_egg","Wither Skeleton Spawn Egg",5,"#222323",[]);
X("wither_spawn_egg","Wither Spawn Egg",5,"#2c2d2d",[]);
X("wolf_spawn_egg","Wolf Spawn Egg",5,"#908a86",[]);
X("woodland_mansion_map","Woodland Mansion Map",5,"#9b8b70",[]);
X("zoglin_spawn_egg","Zoglin Spawn Egg",5,"#a67870",[]);
X("zombie_horse_spawn_egg","Zombie Horse Spawn Egg",5,"#2b391f",[]);
X("zombie_nautilus_spawn_egg","Zombie Nautilus Spawn Egg",5,"#687661",[]);
X("zombie_spawn_egg","Zombie Spawn Egg",5,"#3a6756",[]);
X("zombie_villager_spawn_egg","Zombie Villager Spawn Egg",5,"#48562f",[]);
X("zombified_piglin_spawn_egg","Zombified Piglin Spawn Egg",5,"#967369",[]);
X("disc_fragment_5","Disc Fragment 5",8,"#2b3b3e",[]);
X("music_disc_5","Music Disc 5",8,"#304145",[rr("9 Disc Fragments",1,{disc_fragment_5:9},"c3")],1);
X("creeper_head","Creeper Head",5,"#548d4d",[]);
X("dragon_head","Dragon Head",5,"#191819",[]);
X("piglin_head","Piglin Head",5,"#b17d5c",[]);
X("player_head","Player Head",5,"#3c2819",[]);
X("skeleton_skull","Skeleton Skull",5,"#8b8a8b",[]);
X("wither_skeleton_skull","Wither Skeleton Skull",5,"#222222",[]);
X("zombie_head","Zombie Head",5,"#365529",[]);
X("brain_coral_block","Brain Coral Block",2,"#a3477d",[]);
X("brain_coral","Brain Coral",2,"#c65498",[]);
X("brain_coral_fan","Brain Coral Fan",2,"#cb549a",[]);
X("dead_brain_coral_block","Dead Brain Coral Block",2,"#615c59",[rr("Dries out",1,{brain_coral_block:1},"i","none")]);
X("dead_brain_coral","Dead Brain Coral",2,"#867d79",[rr("Dries out",1,{brain_coral:1},"i","none")]);
X("dead_brain_coral_fan","Dead Brain Coral Fan",2,"#857d79",[rr("Dries out",1,{brain_coral_fan:1},"i","none")]);
X("bubble_coral_block","Bubble Coral Block",2,"#821480",[]);
X("bubble_coral","Bubble Coral",2,"#a117a0",[]);
X("bubble_coral_fan","Bubble Coral Fan",2,"#a0209f",[]);
X("dead_bubble_coral_block","Dead Bubble Coral Block",2,"#68615e",[rr("Dries out",1,{bubble_coral_block:1},"i","none")]);
X("dead_bubble_coral","Dead Bubble Coral",2,"#847c78",[rr("Dries out",1,{bubble_coral:1},"i","none")]);
X("dead_bubble_coral_fan","Dead Bubble Coral Fan",2,"#8c8682",[rr("Dries out",1,{bubble_coral_fan:1},"i","none")]);
X("fire_coral_block","Fire Coral Block",2,"#801b24",[]);
X("fire_coral","Fire Coral",2,"#a7252e",[]);
X("fire_coral_fan","Fire Coral Fan",2,"#9f222d",[]);
X("dead_fire_coral_block","Dead Fire Coral Block",2,"#67615e",[rr("Dries out",1,{fire_coral_block:1},"i","none")]);
X("dead_fire_coral","Dead Fire Coral",2,"#89807c",[rr("Dries out",1,{fire_coral:1},"i","none")]);
X("dead_fire_coral_fan","Dead Fire Coral Fan",2,"#7c7672",[rr("Dries out",1,{fire_coral_fan:1},"i","none")]);
X("horn_coral_block","Horn Coral Block",2,"#aa9d34",[]);
X("horn_coral","Horn Coral",2,"#d1ba3e",[]);
X("horn_coral_fan","Horn Coral Fan",2,"#ceb73d",[]);
X("dead_horn_coral_block","Dead Horn Coral Block",2,"#696360",[rr("Dries out",1,{horn_coral_block:1},"i","none")]);
X("dead_horn_coral","Dead Horn Coral",2,"#8f8782",[rr("Dries out",1,{horn_coral:1},"i","none")]);
X("dead_horn_coral_fan","Dead Horn Coral Fan",2,"#867e79",[rr("Dries out",1,{horn_coral_fan:1},"i","none")]);
X("tube_coral_block","Tube Coral Block",2,"#2644a3",[]);
X("tube_coral","Tube Coral",2,"#2f53c5",[]);
X("tube_coral_fan","Tube Coral Fan",2,"#325bd1",[]);
X("dead_tube_coral_block","Dead Tube Coral Block",2,"#66615e",[rr("Dries out",1,{tube_coral_block:1},"i","none")]);
X("dead_tube_coral","Dead Tube Coral",2,"#766f6c",[rr("Dries out",1,{tube_coral:1},"i","none")]);
X("dead_tube_coral_fan","Dead Tube Coral Fan",2,"#807a76",[rr("Dries out",1,{tube_coral_fan:1},"i","none")]);
X("amethyst_cluster","Amethyst Cluster",2,"#a47fcf",[]);
X("barrier","Barrier",2,"#d50000",[]);
X("bedrock","Bedrock",2,"#434343",[]);
X("big_dripleaf","Big Dripleaf",2,"#5e782c",[]);
X("blue_egg","Blue Egg",2,"#92ab9a",[]);
X("brown_egg","Brown Egg",2,"#a45945",[]);
X("budding_amethyst","Budding Amethyst",2,"#684c93",[]);
X("bush","Bush",2,"#777877",[]);
X("cactus_flower","Cactus Flower",2,"#d17887",[]);
X("chain_command_block","Chain Command Block",2,"#687f75",[]);
X("chorus_flower","Chorus Flower",2,"#846e85",[]);
X("chorus_plant","Chorus Plant",2,"#482b48",[]);
X("closed_eyeblossom","Closed Eyeblossom",2,"#6c6265",[]);
X("command_block","Command Block",2,"#8c6a55",[]);
X("command_block_minecart","Command Block Minecart",2,"#695d52",[]);
X("creaking_heart","Creaking Heart",2,"#3e332f",[]);
X("crimson_fungus","Crimson Fungus",2,"#8d2c1d",[]);
X("crimson_nylium","Crimson Nylium",2,"#5b1616",[]);
X("crimson_roots","Crimson Roots",2,"#7d0829",[]);
X("dead_bush","Dead Bush",2,"#6b4e28",[]);
X("dragon_egg","Dragon Egg",2,"#0a060d",[]);
X("dried_ghast","Dried Ghast",2,"#776e6e",[]);
X("end_portal_frame","End Portal Frame",2,"#657459",[]);
X("firefly_bush","Firefly Bush",2,"#5b562e",[]);
X("frogspawn","Frogspawn",2,"#6e5f57",[]);
X("gilded_blackstone","Gilded Blackstone",2,"#2b211e",[]);
X("golden_dandelion","Golden Dandelion",2,"#a06625",[]);
X("hanging_roots","Hanging Roots",2,"#a1735b",[]);
X("infested_chiseled_stone_bricks","Infested Chiseled Stone Bricks",2,"#5e5d5e",[]);
X("infested_cobblestone","Infested Cobblestone",2,"#656464",[]);
X("infested_cracked_stone_bricks","Infested Cracked Stone Bricks",2,"#5d5c5d",[]);
X("infested_deepslate","Infested Deepslate",2,"#414143",[]);
X("infested_mossy_stone_bricks","Infested Mossy Stone Bricks",2,"#5b5f53",[]);
X("infested_stone","Infested Stone",2,"#636363",[]);
X("infested_stone_bricks","Infested Stone Bricks",2,"#606060",[]);
X("jigsaw","Jigsaw",2,"#302931",[]);
X("knowledge_book","Knowledge Book",2,"#4b7749",[]);
X("large_amethyst_bud","Large Amethyst Bud",2,"#a17ecb",[]);
X("leaf_litter","Leaf Litter",2,"#7f583c",[]);
X("light","Light",2,"#e3d5b0",[]);
X("mangrove_propagule","Mangrove Propagule",2,"#60b053",[]);
X("mangrove_roots","Mangrove Roots",2,"#3b2f1e",[]);
X("medium_amethyst_bud","Medium Amethyst Bud",2,"#9e78ca",[]);
X("muddy_mangrove_roots","Muddy Mangrove Roots",2,"#362e25",[]);
X("nether_sprouts","Nether Sprouts",2,"#139785",[]);
X("nether_wart_block","Nether Wart Block",2,"#5a0201",[]);
X("ochre_froglight","Ochre Froglight",2,"#c3bc97",[]);
X("ominous_trial_key","Ominous Trial Key",2,"#4a5950",[]);
X("open_eyeblossom","Open Eyeblossom",2,"#8c7e79",[]);
X("pale_hanging_moss","Pale Hanging Moss",2,"#636761",[]);
X("pale_moss_block","Pale Moss Block",2,"#535852",[]);
X("pale_moss_carpet","Pale Moss Carpet",2,"#686d66",[]);
X("pearlescent_froglight","Pearlescent Froglight",2,"#bdb6b8",[]);
X("petrified_oak_slab","Petrified Oak Slab",2,"#886e42",[]);
X("pitcher_plant","Pitcher Plant",2,"#7a90bd",[]);
X("pitcher_pod","Pitcher Pod",2,"#684333",[]);
X("red_shrub","Red Shrub",2,"#7a2315",[]);
X("reinforced_deepslate","Reinforced Deepslate",2,"#4a4e49",[]);
X("repeating_command_block","Repeating Command Block",2,"#665787",[]);
X("rooted_dirt","Rooted Dirt",2,"#71513c",[]);
X("sculk","Sculk",2,"#0a151a",[]);
X("sculk_catalyst","Sculk Catalyst",2,"#2a3737",[]);
X("sculk_sensor","Sculk Sensor",2,"#072a32",[]);
X("sculk_shrieker","Sculk Shrieker",2,"#41544d",[]);
X("sculk_vein","Sculk Vein",2,"#07313a",[]);
X("sea_pickle","Sea Pickle",2,"#647038",[]);
X("shelf_mushroom","Shelf Mushroom",2,"#d9a365",[]);
X("short_dry_grass","Short Dry Grass",2,"#bb9e6c",[]);
X("small_amethyst_bud","Small Amethyst Bud",2,"#8463c0",[]);
X("small_dripleaf","Small Dripleaf",2,"#556b29",[]);
X("sniffer_egg","Sniffer Egg",2,"#534b46",[]);
X("spawner","Spawner",2,"#1b2330",[]);
X("spore_blossom","Spore Blossom",2,"#58423b",[]);
X("structure_block","Structure Block",2,"#473b48",[]);
X("structure_void","Structure Void",2,"#18565d",[]);
X("suspicious_gravel","Suspicious Gravel",2,"#666261",[]);
X("suspicious_sand","Suspicious Sand",2,"#aba17d",[]);
X("tall_dry_grass","Tall Dry Grass",2,"#c4ab7a",[]);
X("test_block","Test Block",2,"#967c5f",[]);
X("test_instance_block","Test Instance Block",2,"#645f5e",[]);
X("torchflower_seeds","Torchflower Seeds",2,"#557545",[]);
X("trial_key","Trial Key",2,"#715142",[]);
X("trial_spawner","Trial Spawner",2,"#283946",[]);
X("turtle_egg","Turtle Egg",2,"#a3a988",[]);
X("vault","Vault",2,"#29333a",[]);
X("verdant_froglight","Verdant Froglight",2,"#acbcab",[]);
X("warped_fungus","Warped Fungus",2,"#4a6d58",[]);
X("warped_fungus_on_a_stick","Warped Fungus On A Stick",2,"#51513b",[]);
X("warped_nylium","Warped Nylium",2,"#30403b",[]);
X("warped_roots","Warped Roots",2,"#148a7c",[]);
X("warped_wart_block","Warped Wart Block",2,"#115e5f",[]);
X("wildflowers","Wildflowers",2,"#d0cb77",[]);
T[0].push("poplar_log");
const PT={"poplar_log":"textures/items/poplar_log.png","poplar_wood":"textures/items/poplar_wood.png","stripped_poplar_log":"textures/items/stripped_poplar_log.png","stripped_poplar_wood":"textures/items/stripped_poplar_wood.png","poplar_planks":"textures/items/poplar_planks.png","poplar_stairs":"textures/items/poplar_stairs.png","poplar_slab":"textures/items/poplar_slab.png","poplar_fence":"textures/items/poplar_fence.png","poplar_fence_gate":"textures/items/poplar_fence_gate.png","poplar_door":"textures/items/poplar_door.png","poplar_trapdoor":"textures/items/poplar_trapdoor.png","poplar_pressure_plate":"textures/items/poplar_pressure_plate.png","poplar_button":"textures/items/poplar_button.png","poplar_sign":"textures/items/poplar_sign.png","poplar_boat":"textures/items/poplar_boat.png","poplar_chest_boat":"textures/items/poplar_chest_boat.png","poplar_sapling":"textures/items/poplar_sapling.png","orange_poplar_leaves":"textures/items/orange_poplar_leaves.png","red_poplar_leaves":"textures/items/red_poplar_leaves.png","yellow_poplar_leaves":"textures/items/yellow_poplar_leaves.png","oak_hanging_sign":"textures/items/oak_hanging_sign.png","oak_shelf":"textures/items/oak_shelf.png","spruce_hanging_sign":"textures/items/spruce_hanging_sign.png","spruce_shelf":"textures/items/spruce_shelf.png","birch_hanging_sign":"textures/items/birch_hanging_sign.png","birch_shelf":"textures/items/birch_shelf.png","jungle_hanging_sign":"textures/items/jungle_hanging_sign.png","jungle_shelf":"textures/items/jungle_shelf.png","acacia_hanging_sign":"textures/items/acacia_hanging_sign.png","acacia_shelf":"textures/items/acacia_shelf.png","dark_oak_hanging_sign":"textures/items/dark_oak_hanging_sign.png","dark_oak_shelf":"textures/items/dark_oak_shelf.png","mangrove_hanging_sign":"textures/items/mangrove_hanging_sign.png","mangrove_shelf":"textures/items/mangrove_shelf.png","cherry_hanging_sign":"textures/items/cherry_hanging_sign.png","cherry_shelf":"textures/items/cherry_shelf.png","pale_oak_hanging_sign":"textures/items/pale_oak_hanging_sign.png","pale_oak_shelf":"textures/items/pale_oak_shelf.png","poplar_hanging_sign":"textures/items/poplar_hanging_sign.png","poplar_shelf":"textures/items/poplar_shelf.png","bamboo_hanging_sign":"textures/items/bamboo_hanging_sign.png","bamboo_shelf":"textures/items/bamboo_shelf.png","crimson_hanging_sign":"textures/items/crimson_hanging_sign.png","crimson_shelf":"textures/items/crimson_shelf.png","warped_hanging_sign":"textures/items/warped_hanging_sign.png","warped_shelf":"textures/items/warped_shelf.png","sulfur":"textures/items/sulfur.png","potent_sulfur":"textures/items/potent_sulfur.png","sulfur_spike":"textures/items/sulfur_spike.png","sulfur_slab":"textures/items/sulfur_slab.png","sulfur_stairs":"textures/items/sulfur_stairs.png","sulfur_wall":"textures/items/sulfur_wall.png","polished_sulfur":"textures/items/polished_sulfur.png","polished_sulfur_slab":"textures/items/polished_sulfur_slab.png","polished_sulfur_stairs":"textures/items/polished_sulfur_stairs.png","polished_sulfur_wall":"textures/items/polished_sulfur_wall.png","sulfur_bricks":"textures/items/sulfur_bricks.png","sulfur_brick_slab":"textures/items/sulfur_brick_slab.png","sulfur_brick_stairs":"textures/items/sulfur_brick_stairs.png","sulfur_brick_wall":"textures/items/sulfur_brick_wall.png","chiseled_sulfur":"textures/items/chiseled_sulfur.png","cinnabar":"textures/items/cinnabar.png","cinnabar_slab":"textures/items/cinnabar_slab.png","cinnabar_stairs":"textures/items/cinnabar_stairs.png","cinnabar_wall":"textures/items/cinnabar_wall.png","polished_cinnabar":"textures/items/polished_cinnabar.png","polished_cinnabar_slab":"textures/items/polished_cinnabar_slab.png","polished_cinnabar_stairs":"textures/items/polished_cinnabar_stairs.png","polished_cinnabar_wall":"textures/items/polished_cinnabar_wall.png","cinnabar_bricks":"textures/items/cinnabar_bricks.png","cinnabar_brick_slab":"textures/items/cinnabar_brick_slab.png","cinnabar_brick_stairs":"textures/items/cinnabar_brick_stairs.png","cinnabar_brick_wall":"textures/items/cinnabar_brick_wall.png","chiseled_cinnabar":"textures/items/chiseled_cinnabar.png","calcite":"textures/items/calcite.png","calcite_slab":"textures/items/calcite_slab.png","calcite_stairs":"textures/items/calcite_stairs.png","calcite_wall":"textures/items/calcite_wall.png","polished_calcite":"textures/items/polished_calcite.png","polished_calcite_slab":"textures/items/polished_calcite_slab.png","polished_calcite_stairs":"textures/items/polished_calcite_stairs.png","polished_calcite_wall":"textures/items/polished_calcite_wall.png","polished_calcite_bricks":"textures/items/polished_calcite_bricks.png","polished_calcite_brick_slab":"textures/items/polished_calcite_brick_slab.png","polished_calcite_brick_stairs":"textures/items/polished_calcite_brick_stairs.png","polished_calcite_brick_wall":"textures/items/polished_calcite_brick_wall.png","calcite_pillar":"textures/items/calcite_pillar.png","chiseled_soulshale":"textures/items/chiseled_soulshale.png","snow_bricks":"textures/items/snow_bricks.png","snow_brick_slab":"textures/items/snow_brick_slab.png","snow_brick_stairs":"textures/items/snow_brick_stairs.png","snow_brick_wall":"textures/items/snow_brick_wall.png","packed_ice_bricks":"textures/items/packed_ice_bricks.png","packed_ice_brick_slab":"textures/items/packed_ice_brick_slab.png","packed_ice_brick_stairs":"textures/items/packed_ice_brick_stairs.png","packed_ice_brick_wall":"textures/items/packed_ice_brick_wall.png","chiseled_packed_ice":"textures/items/chiseled_packed_ice.png","snow":"textures/items/snow.png","brittle_ice":"textures/items/brittle_ice.png","ice_ball":"textures/items/ice_ball.png","ice_crystal":"textures/items/ice_crystal.png","icicle":"textures/items/icicle.png","white_wool_slab":"textures/items/white_wool_slab.png","white_wool_stairs":"textures/items/white_wool_stairs.png","white_concrete_slab":"textures/items/white_concrete_slab.png","white_concrete_stairs":"textures/items/white_concrete_stairs.png","white_cushion":"textures/items/white_cushion.png","white_stained_glass_pane":"textures/items/white_stained_glass_pane.png","white_shulker_box":"textures/items/white_shulker_box.png","white_bundle":"textures/items/white_bundle.png","white_harness":"textures/items/white_harness.png","orange_wool_slab":"textures/items/orange_wool_slab.png","orange_wool_stairs":"textures/items/orange_wool_stairs.png","orange_concrete_slab":"textures/items/orange_concrete_slab.png","orange_concrete_stairs":"textures/items/orange_concrete_stairs.png","orange_cushion":"textures/items/orange_cushion.png","orange_stained_glass_pane":"textures/items/orange_stained_glass_pane.png","orange_shulker_box":"textures/items/orange_shulker_box.png","orange_bundle":"textures/items/orange_bundle.png","orange_harness":"textures/items/orange_harness.png","magenta_wool_slab":"textures/items/magenta_wool_slab.png","magenta_wool_stairs":"textures/items/magenta_wool_stairs.png","magenta_concrete_slab":"textures/items/magenta_concrete_slab.png","magenta_concrete_stairs":"textures/items/magenta_concrete_stairs.png","magenta_cushion":"textures/items/magenta_cushion.png","magenta_stained_glass_pane":"textures/items/magenta_stained_glass_pane.png","magenta_shulker_box":"textures/items/magenta_shulker_box.png","magenta_bundle":"textures/items/magenta_bundle.png","magenta_harness":"textures/items/magenta_harness.png","light_blue_wool_slab":"textures/items/light_blue_wool_slab.png","light_blue_wool_stairs":"textures/items/light_blue_wool_stairs.png","light_blue_concrete_slab":"textures/items/light_blue_concrete_slab.png","light_blue_concrete_stairs":"textures/items/light_blue_concrete_stairs.png","light_blue_cushion":"textures/items/light_blue_cushion.png","light_blue_stained_glass_pane":"textures/items/light_blue_stained_glass_pane.png","light_blue_shulker_box":"textures/items/light_blue_shulker_box.png","light_blue_bundle":"textures/items/light_blue_bundle.png","light_blue_harness":"textures/items/light_blue_harness.png","yellow_wool_slab":"textures/items/yellow_wool_slab.png","yellow_wool_stairs":"textures/items/yellow_wool_stairs.png","yellow_concrete_slab":"textures/items/yellow_concrete_slab.png","yellow_concrete_stairs":"textures/items/yellow_concrete_stairs.png","yellow_cushion":"textures/items/yellow_cushion.png","yellow_stained_glass_pane":"textures/items/yellow_stained_glass_pane.png","yellow_shulker_box":"textures/items/yellow_shulker_box.png","yellow_bundle":"textures/items/yellow_bundle.png","yellow_harness":"textures/items/yellow_harness.png","lime_wool_slab":"textures/items/lime_wool_slab.png","lime_wool_stairs":"textures/items/lime_wool_stairs.png","lime_concrete_slab":"textures/items/lime_concrete_slab.png","lime_concrete_stairs":"textures/items/lime_concrete_stairs.png","lime_cushion":"textures/items/lime_cushion.png","lime_stained_glass_pane":"textures/items/lime_stained_glass_pane.png","lime_shulker_box":"textures/items/lime_shulker_box.png","lime_bundle":"textures/items/lime_bundle.png","lime_harness":"textures/items/lime_harness.png","pink_wool_slab":"textures/items/pink_wool_slab.png","pink_wool_stairs":"textures/items/pink_wool_stairs.png","pink_concrete_slab":"textures/items/pink_concrete_slab.png","pink_concrete_stairs":"textures/items/pink_concrete_stairs.png","pink_cushion":"textures/items/pink_cushion.png","pink_stained_glass_pane":"textures/items/pink_stained_glass_pane.png","pink_shulker_box":"textures/items/pink_shulker_box.png","pink_bundle":"textures/items/pink_bundle.png","pink_harness":"textures/items/pink_harness.png","gray_wool_slab":"textures/items/gray_wool_slab.png","gray_wool_stairs":"textures/items/gray_wool_stairs.png","gray_concrete_slab":"textures/items/gray_concrete_slab.png","gray_concrete_stairs":"textures/items/gray_concrete_stairs.png","gray_cushion":"textures/items/gray_cushion.png","gray_stained_glass_pane":"textures/items/gray_stained_glass_pane.png","gray_shulker_box":"textures/items/gray_shulker_box.png","gray_bundle":"textures/items/gray_bundle.png","gray_harness":"textures/items/gray_harness.png","light_gray_wool_slab":"textures/items/light_gray_wool_slab.png","light_gray_wool_stairs":"textures/items/light_gray_wool_stairs.png","light_gray_concrete_slab":"textures/items/light_gray_concrete_slab.png","light_gray_concrete_stairs":"textures/items/light_gray_concrete_stairs.png","light_gray_cushion":"textures/items/light_gray_cushion.png","light_gray_stained_glass_pane":"textures/items/light_gray_stained_glass_pane.png","light_gray_shulker_box":"textures/items/light_gray_shulker_box.png","light_gray_bundle":"textures/items/light_gray_bundle.png","light_gray_harness":"textures/items/light_gray_harness.png","cyan_wool_slab":"textures/items/cyan_wool_slab.png","cyan_wool_stairs":"textures/items/cyan_wool_stairs.png","cyan_concrete_slab":"textures/items/cyan_concrete_slab.png","cyan_concrete_stairs":"textures/items/cyan_concrete_stairs.png","cyan_cushion":"textures/items/cyan_cushion.png","cyan_stained_glass_pane":"textures/items/cyan_stained_glass_pane.png","cyan_shulker_box":"textures/items/cyan_shulker_box.png","cyan_bundle":"textures/items/cyan_bundle.png","cyan_harness":"textures/items/cyan_harness.png","purple_wool_slab":"textures/items/purple_wool_slab.png","purple_wool_stairs":"textures/items/purple_wool_stairs.png","purple_concrete_slab":"textures/items/purple_concrete_slab.png","purple_concrete_stairs":"textures/items/purple_concrete_stairs.png","purple_cushion":"textures/items/purple_cushion.png","purple_stained_glass_pane":"textures/items/purple_stained_glass_pane.png","purple_shulker_box":"textures/items/purple_shulker_box.png","purple_bundle":"textures/items/purple_bundle.png","purple_harness":"textures/items/purple_harness.png","blue_wool_slab":"textures/items/blue_wool_slab.png","blue_wool_stairs":"textures/items/blue_wool_stairs.png","blue_concrete_slab":"textures/items/blue_concrete_slab.png","blue_concrete_stairs":"textures/items/blue_concrete_stairs.png","blue_cushion":"textures/items/blue_cushion.png","blue_stained_glass_pane":"textures/items/blue_stained_glass_pane.png","blue_shulker_box":"textures/items/blue_shulker_box.png","blue_bundle":"textures/items/blue_bundle.png","blue_harness":"textures/items/blue_harness.png","brown_wool_slab":"textures/items/brown_wool_slab.png","brown_wool_stairs":"textures/items/brown_wool_stairs.png","brown_concrete_slab":"textures/items/brown_concrete_slab.png","brown_concrete_stairs":"textures/items/brown_concrete_stairs.png","brown_cushion":"textures/items/brown_cushion.png","brown_stained_glass_pane":"textures/items/brown_stained_glass_pane.png","brown_shulker_box":"textures/items/brown_shulker_box.png","brown_bundle":"textures/items/brown_bundle.png","brown_harness":"textures/items/brown_harness.png","green_wool_slab":"textures/items/green_wool_slab.png","green_wool_stairs":"textures/items/green_wool_stairs.png","green_concrete_slab":"textures/items/green_concrete_slab.png","green_concrete_stairs":"textures/items/green_concrete_stairs.png","green_cushion":"textures/items/green_cushion.png","green_stained_glass_pane":"textures/items/green_stained_glass_pane.png","green_shulker_box":"textures/items/green_shulker_box.png","green_bundle":"textures/items/green_bundle.png","green_harness":"textures/items/green_harness.png","red_wool_slab":"textures/items/red_wool_slab.png","red_wool_stairs":"textures/items/red_wool_stairs.png","red_concrete_slab":"textures/items/red_concrete_slab.png","red_concrete_stairs":"textures/items/red_concrete_stairs.png","red_cushion":"textures/items/red_cushion.png","red_stained_glass_pane":"textures/items/red_stained_glass_pane.png","red_shulker_box":"textures/items/red_shulker_box.png","red_bundle":"textures/items/red_bundle.png","red_harness":"textures/items/red_harness.png","black_wool_slab":"textures/items/black_wool_slab.png","black_wool_stairs":"textures/items/black_wool_stairs.png","black_concrete_slab":"textures/items/black_concrete_slab.png","black_concrete_stairs":"textures/items/black_concrete_stairs.png","black_cushion":"textures/items/black_cushion.png","black_stained_glass_pane":"textures/items/black_stained_glass_pane.png","black_shulker_box":"textures/items/black_shulker_box.png","black_bundle":"textures/items/black_bundle.png","black_harness":"textures/items/black_harness.png","white_candle":"textures/items/white_candle.png","straw_bed":"textures/items/straw_bed.png","copper_chest":"textures/items/copper_chest.png","copper_torch":"textures/items/copper_torch.png","copper_lantern":"textures/items/copper_lantern.png","copper_golem_statue":"textures/items/copper_golem_statue.png","copper_golem_spawn_egg":"textures/items/copper_golem_spawn_egg.png","exposed_copper":"textures/items/exposed_copper.png","weathered_copper":"textures/items/weathered_copper.png","oxidized_copper":"textures/items/oxidized_copper.png","waxed_copper_block":"textures/items/waxed_copper_block.png","waxed_exposed_copper":"textures/items/waxed_exposed_copper.png","waxed_weathered_copper":"textures/items/waxed_weathered_copper.png","waxed_oxidized_copper":"textures/items/waxed_oxidized_copper.png","exposed_cut_copper":"textures/items/exposed_cut_copper.png","weathered_cut_copper":"textures/items/weathered_cut_copper.png","oxidized_cut_copper":"textures/items/oxidized_cut_copper.png","waxed_cut_copper":"textures/items/waxed_cut_copper.png","waxed_exposed_cut_copper":"textures/items/waxed_exposed_cut_copper.png","waxed_weathered_cut_copper":"textures/items/waxed_weathered_cut_copper.png","waxed_oxidized_cut_copper":"textures/items/waxed_oxidized_cut_copper.png","exposed_cut_copper_stairs":"textures/items/exposed_cut_copper_stairs.png","weathered_cut_copper_stairs":"textures/items/weathered_cut_copper_stairs.png","oxidized_cut_copper_stairs":"textures/items/oxidized_cut_copper_stairs.png","waxed_cut_copper_stairs":"textures/items/waxed_cut_copper_stairs.png","waxed_exposed_cut_copper_stairs":"textures/items/waxed_exposed_cut_copper_stairs.png","waxed_weathered_cut_copper_stairs":"textures/items/waxed_weathered_cut_copper_stairs.png","waxed_oxidized_cut_copper_stairs":"textures/items/waxed_oxidized_cut_copper_stairs.png","exposed_cut_copper_slab":"textures/items/exposed_cut_copper_slab.png","weathered_cut_copper_slab":"textures/items/weathered_cut_copper_slab.png","oxidized_cut_copper_slab":"textures/items/oxidized_cut_copper_slab.png","waxed_cut_copper_slab":"textures/items/waxed_cut_copper_slab.png","waxed_exposed_cut_copper_slab":"textures/items/waxed_exposed_cut_copper_slab.png","waxed_weathered_cut_copper_slab":"textures/items/waxed_weathered_cut_copper_slab.png","waxed_oxidized_cut_copper_slab":"textures/items/waxed_oxidized_cut_copper_slab.png","exposed_chiseled_copper":"textures/items/exposed_chiseled_copper.png","weathered_chiseled_copper":"textures/items/weathered_chiseled_copper.png","oxidized_chiseled_copper":"textures/items/oxidized_chiseled_copper.png","waxed_chiseled_copper":"textures/items/waxed_chiseled_copper.png","waxed_exposed_chiseled_copper":"textures/items/waxed_exposed_chiseled_copper.png","waxed_weathered_chiseled_copper":"textures/items/waxed_weathered_chiseled_copper.png","waxed_oxidized_chiseled_copper":"textures/items/waxed_oxidized_chiseled_copper.png","exposed_copper_grate":"textures/items/exposed_copper_grate.png","weathered_copper_grate":"textures/items/weathered_copper_grate.png","oxidized_copper_grate":"textures/items/oxidized_copper_grate.png","waxed_copper_grate":"textures/items/waxed_copper_grate.png","waxed_exposed_copper_grate":"textures/items/waxed_exposed_copper_grate.png","waxed_weathered_copper_grate":"textures/items/waxed_weathered_copper_grate.png","waxed_oxidized_copper_grate":"textures/items/waxed_oxidized_copper_grate.png","exposed_copper_door":"textures/items/exposed_copper_door.png","weathered_copper_door":"textures/items/weathered_copper_door.png","oxidized_copper_door":"textures/items/oxidized_copper_door.png","waxed_copper_door":"textures/items/waxed_copper_door.png","waxed_exposed_copper_door":"textures/items/waxed_exposed_copper_door.png","waxed_weathered_copper_door":"textures/items/waxed_weathered_copper_door.png","waxed_oxidized_copper_door":"textures/items/waxed_oxidized_copper_door.png","exposed_copper_trapdoor":"textures/items/exposed_copper_trapdoor.png","weathered_copper_trapdoor":"textures/items/weathered_copper_trapdoor.png","oxidized_copper_trapdoor":"textures/items/oxidized_copper_trapdoor.png","waxed_copper_trapdoor":"textures/items/waxed_copper_trapdoor.png","waxed_exposed_copper_trapdoor":"textures/items/waxed_exposed_copper_trapdoor.png","waxed_weathered_copper_trapdoor":"textures/items/waxed_weathered_copper_trapdoor.png","waxed_oxidized_copper_trapdoor":"textures/items/waxed_oxidized_copper_trapdoor.png","exposed_copper_bulb":"textures/items/exposed_copper_bulb.png","weathered_copper_bulb":"textures/items/weathered_copper_bulb.png","oxidized_copper_bulb":"textures/items/oxidized_copper_bulb.png","waxed_copper_bulb":"textures/items/waxed_copper_bulb.png","waxed_exposed_copper_bulb":"textures/items/waxed_exposed_copper_bulb.png","waxed_weathered_copper_bulb":"textures/items/waxed_weathered_copper_bulb.png","waxed_oxidized_copper_bulb":"textures/items/waxed_oxidized_copper_bulb.png","exposed_copper_bars":"textures/items/exposed_copper_bars.png","weathered_copper_bars":"textures/items/weathered_copper_bars.png","oxidized_copper_bars":"textures/items/oxidized_copper_bars.png","waxed_copper_bars":"textures/items/waxed_copper_bars.png","waxed_exposed_copper_bars":"textures/items/waxed_exposed_copper_bars.png","waxed_weathered_copper_bars":"textures/items/waxed_weathered_copper_bars.png","waxed_oxidized_copper_bars":"textures/items/waxed_oxidized_copper_bars.png","exposed_copper_chain":"textures/items/exposed_copper_chain.png","weathered_copper_chain":"textures/items/weathered_copper_chain.png","oxidized_copper_chain":"textures/items/oxidized_copper_chain.png","waxed_copper_chain":"textures/items/waxed_copper_chain.png","waxed_exposed_copper_chain":"textures/items/waxed_exposed_copper_chain.png","waxed_weathered_copper_chain":"textures/items/waxed_weathered_copper_chain.png","waxed_oxidized_copper_chain":"textures/items/waxed_oxidized_copper_chain.png","exposed_lightning_rod":"textures/items/exposed_lightning_rod.png","weathered_lightning_rod":"textures/items/weathered_lightning_rod.png","oxidized_lightning_rod":"textures/items/oxidized_lightning_rod.png","waxed_lightning_rod":"textures/items/waxed_lightning_rod.png","waxed_exposed_lightning_rod":"textures/items/waxed_exposed_lightning_rod.png","waxed_weathered_lightning_rod":"textures/items/waxed_weathered_lightning_rod.png","waxed_oxidized_lightning_rod":"textures/items/waxed_oxidized_lightning_rod.png","exposed_copper_chest":"textures/items/exposed_copper_chest.png","weathered_copper_chest":"textures/items/weathered_copper_chest.png","oxidized_copper_chest":"textures/items/oxidized_copper_chest.png","waxed_copper_chest":"textures/items/waxed_copper_chest.png","waxed_exposed_copper_chest":"textures/items/waxed_exposed_copper_chest.png","waxed_weathered_copper_chest":"textures/items/waxed_weathered_copper_chest.png","waxed_oxidized_copper_chest":"textures/items/waxed_oxidized_copper_chest.png","exposed_copper_lantern":"textures/items/exposed_copper_lantern.png","weathered_copper_lantern":"textures/items/weathered_copper_lantern.png","oxidized_copper_lantern":"textures/items/oxidized_copper_lantern.png","waxed_copper_lantern":"textures/items/waxed_copper_lantern.png","waxed_exposed_copper_lantern":"textures/items/waxed_exposed_copper_lantern.png","waxed_weathered_copper_lantern":"textures/items/waxed_weathered_copper_lantern.png","waxed_oxidized_copper_lantern":"textures/items/waxed_oxidized_copper_lantern.png","exposed_copper_golem_statue":"textures/items/exposed_copper_golem_statue.png","weathered_copper_golem_statue":"textures/items/weathered_copper_golem_statue.png","oxidized_copper_golem_statue":"textures/items/oxidized_copper_golem_statue.png","waxed_copper_golem_statue":"textures/items/waxed_copper_golem_statue.png","waxed_exposed_copper_golem_statue":"textures/items/waxed_exposed_copper_golem_statue.png","waxed_weathered_copper_golem_statue":"textures/items/waxed_weathered_copper_golem_statue.png","waxed_oxidized_copper_golem_statue":"textures/items/waxed_oxidized_copper_golem_statue.png","wooden_spear":"textures/items/wooden_spear.png","stone_spear":"textures/items/stone_spear.png","copper_spear":"textures/items/copper_spear.png","iron_spear":"textures/items/iron_spear.png","golden_spear":"textures/items/golden_spear.png","diamond_spear":"textures/items/diamond_spear.png","netherite_upgrade_smithing_template":"textures/items/netherite_upgrade_smithing_template.png","netherite_spear":"textures/items/netherite_spear.png","netherite_axe":"textures/items/netherite_axe.png","netherite_hoe":"textures/items/netherite_hoe.png","netherite_pickaxe":"textures/items/netherite_pickaxe.png","netherite_shovel":"textures/items/netherite_shovel.png","netherite_sword":"textures/items/netherite_sword.png","netherite_helmet":"textures/items/netherite_helmet.png","chainmail_helmet":"textures/items/chainmail_helmet.png","netherite_chestplate":"textures/items/netherite_chestplate.png","chainmail_chestplate":"textures/items/chainmail_chestplate.png","netherite_leggings":"textures/items/netherite_leggings.png","chainmail_leggings":"textures/items/chainmail_leggings.png","netherite_boots":"textures/items/netherite_boots.png","chainmail_boots":"textures/items/chainmail_boots.png","leather_horse_armor":"textures/items/leather_horse_armor.png","iron_horse_armor":"textures/items/iron_horse_armor.png","iron_nautilus_armor":"textures/items/iron_nautilus_armor.png","golden_horse_armor":"textures/items/golden_horse_armor.png","golden_nautilus_armor":"textures/items/golden_nautilus_armor.png","diamond_horse_armor":"textures/items/diamond_horse_armor.png","diamond_nautilus_armor":"textures/items/diamond_nautilus_armor.png","copper_horse_armor":"textures/items/copper_horse_armor.png","copper_nautilus_armor":"textures/items/copper_nautilus_armor.png","netherite_horse_armor":"textures/items/netherite_horse_armor.png","netherite_nautilus_armor":"textures/items/netherite_nautilus_armor.png","mace":"textures/items/mace.png","heavy_core":"textures/items/heavy_core.png","breeze_rod":"textures/items/breeze_rod.png","wind_charge":"textures/items/wind_charge.png","trident":"textures/items/trident.png","elytra":"textures/items/elytra.png","totem_of_undying":"textures/items/totem_of_undying.png","saddle":"textures/items/saddle.png","name_tag":"textures/items/name_tag.png","nautilus_shell":"textures/items/nautilus_shell.png","heart_of_the_sea":"textures/items/heart_of_the_sea.png","goat_horn":"textures/items/goat_horn.png","conduit":"textures/items/conduit.png","crafter":"textures/items/crafter.png","spectral_arrow":"textures/items/spectral_arrow.png","tipped_arrow":"textures/items/tipped_arrow.png","potion":"textures/items/potion.png","splash_potion":"textures/items/splash_potion.png","lingering_potion":"textures/items/lingering_potion.png","dragon_breath":"textures/items/dragon_breath.png","experience_bottle":"textures/items/experience_bottle.png","ominous_bottle":"textures/items/ominous_bottle.png","enchanted_book":"textures/items/enchanted_book.png","written_book":"textures/items/written_book.png","firework_star":"textures/items/firework_star.png","debug_stick":"textures/items/debug_stick.png","filled_map":"textures/items/filled_map.png","honey_bottle":"textures/items/honey_bottle.png","honey_block":"textures/items/honey_block.png","beehive":"textures/items/beehive.png","bee_nest":"textures/items/bee_nest.png","bell":"textures/items/bell.png","chipped_anvil":"textures/items/chipped_anvil.png","damaged_anvil":"textures/items/damaged_anvil.png","suspicious_stew":"textures/items/suspicious_stew.png","enchanted_golden_apple":"textures/items/enchanted_golden_apple.png","moss_carpet":"textures/items/moss_carpet.png","wet_sponge":"textures/items/wet_sponge.png","calibrated_sculk_sensor":"textures/items/calibrated_sculk_sensor.png","water_bucket":"textures/items/water_bucket.png","powder_snow_bucket":"textures/items/powder_snow_bucket.png","axolotl_bucket":"textures/items/axolotl_bucket.png","cod_bucket":"textures/items/cod_bucket.png","salmon_bucket":"textures/items/salmon_bucket.png","pufferfish_bucket":"textures/items/pufferfish_bucket.png","tropical_fish_bucket":"textures/items/tropical_fish_bucket.png","tadpole_bucket":"textures/items/tadpole_bucket.png","sulfur_cube_bucket":"textures/items/sulfur_cube_bucket.png","abandoned_camp_map":"textures/items/abandoned_camp_map.png","allay_spawn_egg":"textures/items/allay_spawn_egg.png","angler_pottery_sherd":"textures/items/angler_pottery_sherd.png","archer_pottery_sherd":"textures/items/archer_pottery_sherd.png","armadillo_spawn_egg":"textures/items/armadillo_spawn_egg.png","arms_up_pottery_sherd":"textures/items/arms_up_pottery_sherd.png","axolotl_spawn_egg":"textures/items/axolotl_spawn_egg.png","bat_spawn_egg":"textures/items/bat_spawn_egg.png","bee_spawn_egg":"textures/items/bee_spawn_egg.png","blade_pottery_sherd":"textures/items/blade_pottery_sherd.png","blaze_spawn_egg":"textures/items/blaze_spawn_egg.png","bogged_spawn_egg":"textures/items/bogged_spawn_egg.png","bolt_armor_trim_smithing_template":"textures/items/bolt_armor_trim_smithing_template.png","bordure_indented_banner_pattern":"textures/items/bordure_indented_banner_pattern.png","breeze_spawn_egg":"textures/items/breeze_spawn_egg.png","brewer_pottery_sherd":"textures/items/brewer_pottery_sherd.png","buried_ancient_city_map":"textures/items/buried_ancient_city_map.png","buried_mineshaft_map":"textures/items/buried_mineshaft_map.png","buried_treasure_map":"textures/items/buried_treasure_map.png","buried_trial_chambers_map":"textures/items/buried_trial_chambers_map.png","burn_pottery_sherd":"textures/items/burn_pottery_sherd.png","camel_husk_spawn_egg":"textures/items/camel_husk_spawn_egg.png","camel_spawn_egg":"textures/items/camel_spawn_egg.png","cat_spawn_egg":"textures/items/cat_spawn_egg.png","cave_spider_spawn_egg":"textures/items/cave_spider_spawn_egg.png","chicken_spawn_egg":"textures/items/chicken_spawn_egg.png","coast_armor_trim_smithing_template":"textures/items/coast_armor_trim_smithing_template.png","cod_spawn_egg":"textures/items/cod_spawn_egg.png","cow_spawn_egg":"textures/items/cow_spawn_egg.png","creaking_spawn_egg":"textures/items/creaking_spawn_egg.png","creeper_banner_pattern":"textures/items/creeper_banner_pattern.png","creeper_spawn_egg":"textures/items/creeper_spawn_egg.png","danger_pottery_sherd":"textures/items/danger_pottery_sherd.png","desert_pyramid_map":"textures/items/desert_pyramid_map.png","desert_village_map":"textures/items/desert_village_map.png","dolphin_spawn_egg":"textures/items/dolphin_spawn_egg.png","donkey_spawn_egg":"textures/items/donkey_spawn_egg.png","drowned_spawn_egg":"textures/items/drowned_spawn_egg.png","dune_armor_trim_smithing_template":"textures/items/dune_armor_trim_smithing_template.png","elder_guardian_spawn_egg":"textures/items/elder_guardian_spawn_egg.png","ender_dragon_spawn_egg":"textures/items/ender_dragon_spawn_egg.png","enderman_spawn_egg":"textures/items/enderman_spawn_egg.png","endermite_spawn_egg":"textures/items/endermite_spawn_egg.png","evoker_spawn_egg":"textures/items/evoker_spawn_egg.png","explorer_pottery_sherd":"textures/items/explorer_pottery_sherd.png","eye_armor_trim_smithing_template":"textures/items/eye_armor_trim_smithing_template.png","field_masoned_banner_pattern":"textures/items/field_masoned_banner_pattern.png","flow_armor_trim_smithing_template":"textures/items/flow_armor_trim_smithing_template.png","flow_banner_pattern":"textures/items/flow_banner_pattern.png","flow_pottery_sherd":"textures/items/flow_pottery_sherd.png","flower_banner_pattern":"textures/items/flower_banner_pattern.png","fox_spawn_egg":"textures/items/fox_spawn_egg.png","friend_pottery_sherd":"textures/items/friend_pottery_sherd.png","frog_spawn_egg":"textures/items/frog_spawn_egg.png","frostbite_spawn_egg":"textures/items/frostbite_spawn_egg.png","ghast_spawn_egg":"textures/items/ghast_spawn_egg.png","globe_banner_pattern":"textures/items/globe_banner_pattern.png","glow_squid_spawn_egg":"textures/items/glow_squid_spawn_egg.png","goat_spawn_egg":"textures/items/goat_spawn_egg.png","guardian_spawn_egg":"textures/items/guardian_spawn_egg.png","guster_banner_pattern":"textures/items/guster_banner_pattern.png","guster_pottery_sherd":"textures/items/guster_pottery_sherd.png","happy_ghast_spawn_egg":"textures/items/happy_ghast_spawn_egg.png","heart_pottery_sherd":"textures/items/heart_pottery_sherd.png","heartbreak_pottery_sherd":"textures/items/heartbreak_pottery_sherd.png","hoglin_spawn_egg":"textures/items/hoglin_spawn_egg.png","horse_spawn_egg":"textures/items/horse_spawn_egg.png","host_armor_trim_smithing_template":"textures/items/host_armor_trim_smithing_template.png","howl_pottery_sherd":"textures/items/howl_pottery_sherd.png","husk_spawn_egg":"textures/items/husk_spawn_egg.png","iron_golem_spawn_egg":"textures/items/iron_golem_spawn_egg.png","jungle_pyramid_map":"textures/items/jungle_pyramid_map.png","llama_spawn_egg":"textures/items/llama_spawn_egg.png","magma_cube_spawn_egg":"textures/items/magma_cube_spawn_egg.png","miner_pottery_sherd":"textures/items/miner_pottery_sherd.png","mojang_banner_pattern":"textures/items/mojang_banner_pattern.png","mooshroom_spawn_egg":"textures/items/mooshroom_spawn_egg.png","mourner_pottery_sherd":"textures/items/mourner_pottery_sherd.png","mule_spawn_egg":"textures/items/mule_spawn_egg.png","music_disc_11":"textures/items/music_disc_11.png","music_disc_13":"textures/items/music_disc_13.png","music_disc_blocks":"textures/items/music_disc_blocks.png","music_disc_bounce":"textures/items/music_disc_bounce.png","music_disc_cat":"textures/items/music_disc_cat.png","music_disc_chirp":"textures/items/music_disc_chirp.png","music_disc_creator":"textures/items/music_disc_creator.png","music_disc_creator_music_box":"textures/items/music_disc_creator_music_box.png","music_disc_far":"textures/items/music_disc_far.png","music_disc_flurry":"textures/items/music_disc_flurry.png","music_disc_lava_chicken":"textures/items/music_disc_lava_chicken.png","music_disc_mall":"textures/items/music_disc_mall.png","music_disc_mellohi":"textures/items/music_disc_mellohi.png","music_disc_otherside":"textures/items/music_disc_otherside.png","music_disc_pigstep":"textures/items/music_disc_pigstep.png","music_disc_precipice":"textures/items/music_disc_precipice.png","music_disc_relic":"textures/items/music_disc_relic.png","music_disc_stal":"textures/items/music_disc_stal.png","music_disc_strad":"textures/items/music_disc_strad.png","music_disc_tears":"textures/items/music_disc_tears.png","music_disc_wait":"textures/items/music_disc_wait.png","music_disc_ward":"textures/items/music_disc_ward.png","nautilus_spawn_egg":"textures/items/nautilus_spawn_egg.png","ocean_monument_map":"textures/items/ocean_monument_map.png","ocelot_spawn_egg":"textures/items/ocelot_spawn_egg.png","panda_spawn_egg":"textures/items/panda_spawn_egg.png","parched_spawn_egg":"textures/items/parched_spawn_egg.png","parrot_spawn_egg":"textures/items/parrot_spawn_egg.png","phantom_spawn_egg":"textures/items/phantom_spawn_egg.png","pig_spawn_egg":"textures/items/pig_spawn_egg.png","piglin_banner_pattern":"textures/items/piglin_banner_pattern.png","piglin_brute_spawn_egg":"textures/items/piglin_brute_spawn_egg.png","piglin_spawn_egg":"textures/items/piglin_spawn_egg.png","pillager_spawn_egg":"textures/items/pillager_spawn_egg.png","plains_village_map":"textures/items/plains_village_map.png","plenty_pottery_sherd":"textures/items/plenty_pottery_sherd.png","polar_bear_spawn_egg":"textures/items/polar_bear_spawn_egg.png","prize_pottery_sherd":"textures/items/prize_pottery_sherd.png","pufferfish_spawn_egg":"textures/items/pufferfish_spawn_egg.png","rabbit_spawn_egg":"textures/items/rabbit_spawn_egg.png","raiser_armor_trim_smithing_template":"textures/items/raiser_armor_trim_smithing_template.png","ravager_spawn_egg":"textures/items/ravager_spawn_egg.png","rib_armor_trim_smithing_template":"textures/items/rib_armor_trim_smithing_template.png","salmon_spawn_egg":"textures/items/salmon_spawn_egg.png","savanna_village_map":"textures/items/savanna_village_map.png","scrape_pottery_sherd":"textures/items/scrape_pottery_sherd.png","sentry_armor_trim_smithing_template":"textures/items/sentry_armor_trim_smithing_template.png","shaper_armor_trim_smithing_template":"textures/items/shaper_armor_trim_smithing_template.png","sheaf_pottery_sherd":"textures/items/sheaf_pottery_sherd.png","sheep_spawn_egg":"textures/items/sheep_spawn_egg.png","shelter_pottery_sherd":"textures/items/shelter_pottery_sherd.png","shulker_spawn_egg":"textures/items/shulker_spawn_egg.png","silence_armor_trim_smithing_template":"textures/items/silence_armor_trim_smithing_template.png","silverfish_spawn_egg":"textures/items/silverfish_spawn_egg.png","skeleton_horse_spawn_egg":"textures/items/skeleton_horse_spawn_egg.png","skeleton_spawn_egg":"textures/items/skeleton_spawn_egg.png","skull_banner_pattern":"textures/items/skull_banner_pattern.png","skull_pottery_sherd":"textures/items/skull_pottery_sherd.png","slime_spawn_egg":"textures/items/slime_spawn_egg.png","sniffer_spawn_egg":"textures/items/sniffer_spawn_egg.png","snort_pottery_sherd":"textures/items/snort_pottery_sherd.png","snout_armor_trim_smithing_template":"textures/items/snout_armor_trim_smithing_template.png","snow_golem_spawn_egg":"textures/items/snow_golem_spawn_egg.png","snowy_village_map":"textures/items/snowy_village_map.png","spider_spawn_egg":"textures/items/spider_spawn_egg.png","spire_armor_trim_smithing_template":"textures/items/spire_armor_trim_smithing_template.png","squid_spawn_egg":"textures/items/squid_spawn_egg.png","stray_spawn_egg":"textures/items/stray_spawn_egg.png","strider_spawn_egg":"textures/items/strider_spawn_egg.png","sulfur_cube_spawn_egg":"textures/items/sulfur_cube_spawn_egg.png","swamp_hut_map":"textures/items/swamp_hut_map.png","tadpole_spawn_egg":"textures/items/tadpole_spawn_egg.png","taiga_village_map":"textures/items/taiga_village_map.png","tide_armor_trim_smithing_template":"textures/items/tide_armor_trim_smithing_template.png","trader_llama_spawn_egg":"textures/items/trader_llama_spawn_egg.png","tropical_fish_spawn_egg":"textures/items/tropical_fish_spawn_egg.png","turtle_spawn_egg":"textures/items/turtle_spawn_egg.png","vex_armor_trim_smithing_template":"textures/items/vex_armor_trim_smithing_template.png","vex_spawn_egg":"textures/items/vex_spawn_egg.png","villager_spawn_egg":"textures/items/villager_spawn_egg.png","vindicator_spawn_egg":"textures/items/vindicator_spawn_egg.png","wandering_trader_spawn_egg":"textures/items/wandering_trader_spawn_egg.png","ward_armor_trim_smithing_template":"textures/items/ward_armor_trim_smithing_template.png","warden_spawn_egg":"textures/items/warden_spawn_egg.png","warm_ocean_ruins_map":"textures/items/warm_ocean_ruins_map.png","wayfinder_armor_trim_smithing_template":"textures/items/wayfinder_armor_trim_smithing_template.png","wild_armor_trim_smithing_template":"textures/items/wild_armor_trim_smithing_template.png","witch_spawn_egg":"textures/items/witch_spawn_egg.png","wither_skeleton_spawn_egg":"textures/items/wither_skeleton_spawn_egg.png","wither_spawn_egg":"textures/items/wither_spawn_egg.png","wolf_spawn_egg":"textures/items/wolf_spawn_egg.png","woodland_mansion_map":"textures/items/woodland_mansion_map.png","zoglin_spawn_egg":"textures/items/zoglin_spawn_egg.png","zombie_horse_spawn_egg":"textures/items/zombie_horse_spawn_egg.png","zombie_nautilus_spawn_egg":"textures/items/zombie_nautilus_spawn_egg.png","zombie_spawn_egg":"textures/items/zombie_spawn_egg.png","zombie_villager_spawn_egg":"textures/items/zombie_villager_spawn_egg.png","zombified_piglin_spawn_egg":"textures/items/zombified_piglin_spawn_egg.png","disc_fragment_5":"textures/items/disc_fragment_5.png","music_disc_5":"textures/items/music_disc_5.png","creeper_head":"textures/items/creeper_head.png","dragon_head":"textures/items/dragon_head.png","piglin_head":"textures/items/piglin_head.png","player_head":"textures/items/player_head.png","skeleton_skull":"textures/items/skeleton_skull.png","wither_skeleton_skull":"textures/items/wither_skeleton_skull.png","zombie_head":"textures/items/zombie_head.png","brain_coral_block":"textures/items/brain_coral_block.png","brain_coral":"textures/items/brain_coral.png","brain_coral_fan":"textures/items/brain_coral_fan.png","dead_brain_coral_block":"textures/items/dead_brain_coral_block.png","dead_brain_coral":"textures/items/dead_brain_coral.png","dead_brain_coral_fan":"textures/items/dead_brain_coral_fan.png","bubble_coral_block":"textures/items/bubble_coral_block.png","bubble_coral":"textures/items/bubble_coral.png","bubble_coral_fan":"textures/items/bubble_coral_fan.png","dead_bubble_coral_block":"textures/items/dead_bubble_coral_block.png","dead_bubble_coral":"textures/items/dead_bubble_coral.png","dead_bubble_coral_fan":"textures/items/dead_bubble_coral_fan.png","fire_coral_block":"textures/items/fire_coral_block.png","fire_coral":"textures/items/fire_coral.png","fire_coral_fan":"textures/items/fire_coral_fan.png","dead_fire_coral_block":"textures/items/dead_fire_coral_block.png","dead_fire_coral":"textures/items/dead_fire_coral.png","dead_fire_coral_fan":"textures/items/dead_fire_coral_fan.png","horn_coral_block":"textures/items/horn_coral_block.png","horn_coral":"textures/items/horn_coral.png","horn_coral_fan":"textures/items/horn_coral_fan.png","dead_horn_coral_block":"textures/items/dead_horn_coral_block.png","dead_horn_coral":"textures/items/dead_horn_coral.png","dead_horn_coral_fan":"textures/items/dead_horn_coral_fan.png","tube_coral_block":"textures/items/tube_coral_block.png","tube_coral":"textures/items/tube_coral.png","tube_coral_fan":"textures/items/tube_coral_fan.png","dead_tube_coral_block":"textures/items/dead_tube_coral_block.png","dead_tube_coral":"textures/items/dead_tube_coral.png","dead_tube_coral_fan":"textures/items/dead_tube_coral_fan.png","amethyst_cluster":"textures/items/amethyst_cluster.png","barrier":"textures/items/barrier.png","bedrock":"textures/items/bedrock.png","big_dripleaf":"textures/items/big_dripleaf.png","blue_egg":"textures/items/blue_egg.png","brown_egg":"textures/items/brown_egg.png","budding_amethyst":"textures/items/budding_amethyst.png","bush":"textures/items/bush.png","cactus_flower":"textures/items/cactus_flower.png","chain_command_block":"textures/items/chain_command_block.png","chorus_flower":"textures/items/chorus_flower.png","chorus_plant":"textures/items/chorus_plant.png","closed_eyeblossom":"textures/items/closed_eyeblossom.png","command_block":"textures/items/command_block.png","command_block_minecart":"textures/items/command_block_minecart.png","creaking_heart":"textures/items/creaking_heart.png","crimson_fungus":"textures/items/crimson_fungus.png","crimson_nylium":"textures/items/crimson_nylium.png","crimson_roots":"textures/items/crimson_roots.png","dead_bush":"textures/items/dead_bush.png","dragon_egg":"textures/items/dragon_egg.png","dried_ghast":"textures/items/dried_ghast.png","end_portal_frame":"textures/items/end_portal_frame.png","firefly_bush":"textures/items/firefly_bush.png","frogspawn":"textures/items/frogspawn.png","gilded_blackstone":"textures/items/gilded_blackstone.png","golden_dandelion":"textures/items/golden_dandelion.png","hanging_roots":"textures/items/hanging_roots.png","infested_chiseled_stone_bricks":"textures/items/infested_chiseled_stone_bricks.png","infested_cobblestone":"textures/items/infested_cobblestone.png","infested_cracked_stone_bricks":"textures/items/infested_cracked_stone_bricks.png","infested_deepslate":"textures/items/infested_deepslate.png","infested_mossy_stone_bricks":"textures/items/infested_mossy_stone_bricks.png","infested_stone":"textures/items/infested_stone.png","infested_stone_bricks":"textures/items/infested_stone_bricks.png","jigsaw":"textures/items/jigsaw.png","knowledge_book":"textures/items/knowledge_book.png","large_amethyst_bud":"textures/items/large_amethyst_bud.png","leaf_litter":"textures/items/leaf_litter.png","light":"textures/items/light.png","mangrove_propagule":"textures/items/mangrove_propagule.png","mangrove_roots":"textures/items/mangrove_roots.png","medium_amethyst_bud":"textures/items/medium_amethyst_bud.png","muddy_mangrove_roots":"textures/items/muddy_mangrove_roots.png","nether_sprouts":"textures/items/nether_sprouts.png","nether_wart_block":"textures/items/nether_wart_block.png","ochre_froglight":"textures/items/ochre_froglight.png","ominous_trial_key":"textures/items/ominous_trial_key.png","open_eyeblossom":"textures/items/open_eyeblossom.png","pale_hanging_moss":"textures/items/pale_hanging_moss.png","pale_moss_block":"textures/items/pale_moss_block.png","pale_moss_carpet":"textures/items/pale_moss_carpet.png","pearlescent_froglight":"textures/items/pearlescent_froglight.png","petrified_oak_slab":"textures/items/petrified_oak_slab.png","pitcher_plant":"textures/items/pitcher_plant.png","pitcher_pod":"textures/items/pitcher_pod.png","red_shrub":"textures/items/red_shrub.png","reinforced_deepslate":"textures/items/reinforced_deepslate.png","repeating_command_block":"textures/items/repeating_command_block.png","rooted_dirt":"textures/items/rooted_dirt.png","sculk":"textures/items/sculk.png","sculk_catalyst":"textures/items/sculk_catalyst.png","sculk_sensor":"textures/items/sculk_sensor.png","sculk_shrieker":"textures/items/sculk_shrieker.png","sculk_vein":"textures/items/sculk_vein.png","sea_pickle":"textures/items/sea_pickle.png","shelf_mushroom":"textures/items/shelf_mushroom.png","short_dry_grass":"textures/items/short_dry_grass.png","small_amethyst_bud":"textures/items/small_amethyst_bud.png","small_dripleaf":"textures/items/small_dripleaf.png","sniffer_egg":"textures/items/sniffer_egg.png","spawner":"textures/items/spawner.png","spore_blossom":"textures/items/spore_blossom.png","structure_block":"textures/items/structure_block.png","structure_void":"textures/items/structure_void.png","suspicious_gravel":"textures/items/suspicious_gravel.png","suspicious_sand":"textures/items/suspicious_sand.png","tall_dry_grass":"textures/items/tall_dry_grass.png","test_block":"textures/items/test_block.png","test_instance_block":"textures/items/test_instance_block.png","torchflower_seeds":"textures/items/torchflower_seeds.png","trial_key":"textures/items/trial_key.png","trial_spawner":"textures/items/trial_spawner.png","turtle_egg":"textures/items/turtle_egg.png","vault":"textures/items/vault.png","verdant_froglight":"textures/items/verdant_froglight.png","warped_fungus":"textures/items/warped_fungus.png","warped_fungus_on_a_stick":"textures/items/warped_fungus_on_a_stick.png","warped_nylium":"textures/items/warped_nylium.png","warped_roots":"textures/items/warped_roots.png","warped_wart_block":"textures/items/warped_wart_block.png","wildflowers":"textures/items/wildflowers.png"};
Object.assign(TEX,PT);for(const k in PT)if(I[k])I[k].img=PT[k];
})();
// ===== Building Blocks order: matches the in-game Building Blocks tab (screenshots 1-12) =====
// Edit BB_ORDER to change the order. Items listed here are moved into tab 0 if they lived in another tab.
// Items of tab 0 that are not listed (glass, hay bale, raw blocks, ...) stay in tab 0, after the list.
const BB_ORDER=[
"oak_log","oak_wood","stripped_oak_log","stripped_oak_wood","oak_planks","oak_stairs","oak_slab","oak_fence","oak_fence_gate","oak_door","oak_trapdoor","oak_pressure_plate","oak_button","spruce_log","spruce_wood","stripped_spruce_log","stripped_spruce_wood","spruce_planks","spruce_stairs","spruce_slab","spruce_fence","spruce_fence_gate","spruce_door","spruce_trapdoor","spruce_pressure_plate","spruce_button","birch_log","birch_wood","stripped_birch_log","stripped_birch_wood","birch_planks","birch_stairs","birch_slab","birch_fence","birch_fence_gate","birch_door","birch_trapdoor","birch_pressure_plate","birch_button","jungle_log","jungle_wood","stripped_jungle_log","stripped_jungle_wood","jungle_planks","jungle_stairs","jungle_slab","jungle_fence","jungle_fence_gate","jungle_door","jungle_trapdoor","jungle_pressure_plate","jungle_button","acacia_log","acacia_wood","stripped_acacia_log","stripped_acacia_wood","acacia_planks","acacia_stairs","acacia_slab","acacia_fence","acacia_fence_gate","acacia_door","acacia_trapdoor","acacia_pressure_plate","acacia_button","dark_oak_log","dark_oak_wood","stripped_dark_oak_log","stripped_dark_oak_wood","dark_oak_planks","dark_oak_stairs","dark_oak_slab","dark_oak_fence","dark_oak_fence_gate","dark_oak_door","dark_oak_trapdoor","dark_oak_pressure_plate","dark_oak_button","mangrove_log","mangrove_wood","stripped_mangrove_log","stripped_mangrove_wood","mangrove_planks","mangrove_stairs","mangrove_slab","mangrove_fence","mangrove_fence_gate","mangrove_door","mangrove_trapdoor","mangrove_pressure_plate","mangrove_button","cherry_log","cherry_wood","stripped_cherry_log","stripped_cherry_wood","cherry_planks","cherry_stairs","cherry_slab","cherry_fence","cherry_fence_gate","cherry_door","cherry_trapdoor","cherry_pressure_plate","cherry_button","pale_oak_log","pale_oak_wood","stripped_pale_oak_log","stripped_pale_oak_wood","pale_oak_planks","pale_oak_stairs","pale_oak_slab","pale_oak_fence","pale_oak_fence_gate","pale_oak_door","pale_oak_trapdoor","pale_oak_pressure_plate","pale_oak_button","poplar_log","poplar_wood","stripped_poplar_log","stripped_poplar_wood","poplar_planks","poplar_stairs","poplar_slab","poplar_fence","poplar_fence_gate","poplar_door","poplar_trapdoor","poplar_pressure_plate","poplar_button","bamboo_block","stripped_bamboo_block","bamboo_planks","bamboo_mosaic","bamboo_stairs","bamboo_mosaic_stairs","bamboo_slab","bamboo_mosaic_slab","bamboo_fence","bamboo_fence_gate","bamboo_door","bamboo_trapdoor","bamboo_pressure_plate","bamboo_button","crimson_stem","crimson_hyphae","stripped_crimson_stem","stripped_crimson_hyphae","crimson_planks","crimson_stairs","crimson_slab","crimson_fence","crimson_fence_gate","crimson_door","crimson_trapdoor","crimson_pressure_plate","crimson_button","warped_stem","warped_hyphae","stripped_warped_stem","stripped_warped_hyphae","warped_planks","warped_stairs","warped_slab","warped_fence","warped_fence_gate","warped_door","warped_trapdoor","warped_pressure_plate","warped_button","stone","stone_stairs","stone_slab","stone_pressure_plate","stone_button","cobblestone","cobblestone_stairs","cobblestone_slab","cobblestone_wall","mossy_cobblestone","mossy_cobblestone_stairs","mossy_cobblestone_slab","mossy_cobblestone_wall","smooth_stone","smooth_stone_slab","stone_bricks","cracked_stone_bricks","stone_brick_stairs","stone_brick_slab","stone_brick_wall","chiseled_stone_bricks","mossy_stone_bricks","mossy_stone_brick_stairs","mossy_stone_brick_slab","mossy_stone_brick_wall","granite","granite_stairs","granite_slab","granite_wall","polished_granite","polished_granite_stairs","polished_granite_slab","diorite","diorite_stairs","diorite_slab","diorite_wall","polished_diorite","polished_diorite_stairs","polished_diorite_slab","andesite","andesite_stairs","andesite_slab","andesite_wall","polished_andesite","polished_andesite_stairs","polished_andesite_slab","deepslate","cobbled_deepslate","cobbled_deepslate_stairs","cobbled_deepslate_slab","cobbled_deepslate_wall","chiseled_deepslate","polished_deepslate","polished_deepslate_stairs","polished_deepslate_slab","polished_deepslate_wall","deepslate_bricks","cracked_deepslate_bricks","deepslate_brick_stairs","deepslate_brick_slab","deepslate_brick_wall","deepslate_tiles","cracked_deepslate_tiles","deepslate_tile_stairs","deepslate_tile_slab","deepslate_tile_wall","reinforced_deepslate","tuff","tuff_stairs","tuff_slab","tuff_wall","chiseled_tuff","polished_tuff","polished_tuff_stairs","polished_tuff_slab","polished_tuff_wall","tuff_bricks","tuff_brick_stairs","tuff_brick_slab","tuff_brick_wall","chiseled_tuff_bricks","bricks","brick_stairs","brick_slab","brick_wall","packed_mud","mud_bricks","mud_brick_stairs","mud_brick_slab","mud_brick_wall","resin_bricks","resin_brick_stairs","resin_brick_slab","resin_brick_wall","chiseled_resin_bricks","sandstone","sandstone_stairs","sandstone_slab","sandstone_wall","chiseled_sandstone","smooth_sandstone","smooth_sandstone_stairs","smooth_sandstone_slab","cut_sandstone","cut_sandstone_slab","red_sandstone","red_sandstone_stairs","red_sandstone_slab","red_sandstone_wall","chiseled_red_sandstone","smooth_red_sandstone","smooth_red_sandstone_stairs","smooth_red_sandstone_slab","cut_red_sandstone","cut_red_sandstone_slab","cinnabar","cinnabar_stairs","cinnabar_slab","cinnabar_wall","chiseled_cinnabar","polished_cinnabar","polished_cinnabar_stairs","polished_cinnabar_slab","polished_cinnabar_wall","cinnabar_bricks","cinnabar_brick_stairs","cinnabar_brick_slab","cinnabar_brick_wall","sulfur","sulfur_stairs","sulfur_slab","sulfur_wall","chiseled_sulfur","polished_sulfur","polished_sulfur_stairs","polished_sulfur_slab","polished_sulfur_wall","sulfur_bricks","sulfur_brick_stairs","sulfur_brick_slab","sulfur_brick_wall","packed_ice","packed_ice_bricks","packed_ice_brick_stairs","packed_ice_brick_slab","packed_ice_brick_wall","chiseled_packed_ice","snow","snow_block","snow_bricks","snow_brick_stairs","snow_brick_slab","snow_brick_wall","calcite","calcite_pillar","calcite_stairs","calcite_slab","calcite_wall","polished_calcite","polished_calcite_stairs","polished_calcite_slab","polished_calcite_wall","polished_calcite_bricks","polished_calcite_brick_stairs","polished_calcite_brick_slab","polished_calcite_brick_wall","sea_lantern","prismarine","prismarine_stairs","prismarine_slab","prismarine_wall","prismarine_bricks","prismarine_brick_stairs","prismarine_brick_slab","dark_prismarine","dark_prismarine_stairs","dark_prismarine_slab","netherrack","nether_bricks","cracked_nether_bricks","nether_brick_stairs","nether_brick_slab","nether_brick_wall","nether_brick_fence","chiseled_nether_bricks","red_nether_bricks","red_nether_brick_stairs","red_nether_brick_slab","red_nether_brick_wall","basalt","smooth_basalt","polished_basalt","blackstone","gilded_blackstone","blackstone_stairs","blackstone_slab","blackstone_wall","chiseled_polished_blackstone","polished_blackstone","polished_blackstone_stairs","polished_blackstone_slab","polished_blackstone_wall","polished_blackstone_pressure_plate","polished_blackstone_button","polished_blackstone_bricks","cracked_polished_blackstone_bricks","polished_blackstone_brick_stairs","polished_blackstone_brick_slab","polished_blackstone_brick_wall","end_stone","end_stone_bricks","end_stone_brick_stairs","end_stone_brick_slab","end_stone_brick_wall","purpur_block","purpur_pillar","purpur_stairs","purpur_slab","coal_block","emerald_block","lapis_block","amethyst_block","redstone_block","quartz_block","quartz_stairs","quartz_slab","chiseled_quartz_block","quartz_bricks","quartz_pillar","smooth_quartz","smooth_quartz_stairs","smooth_quartz_slab","iron_block","iron_bars","iron_door","iron_trapdoor","heavy_weighted_pressure_plate","iron_chain","gold_block","light_weighted_pressure_plate","diamond_block","netherite_block","copper_block","exposed_copper","weathered_copper","oxidized_copper","chiseled_copper","exposed_chiseled_copper","weathered_chiseled_copper","oxidized_chiseled_copper","copper_grate","exposed_copper_grate","weathered_copper_grate","oxidized_copper_grate","cut_copper","exposed_cut_copper","weathered_cut_copper","oxidized_cut_copper","cut_copper_stairs","exposed_cut_copper_stairs","weathered_cut_copper_stairs","oxidized_cut_copper_stairs","cut_copper_slab","exposed_cut_copper_slab","weathered_cut_copper_slab","oxidized_cut_copper_slab","copper_bars","exposed_copper_bars","weathered_copper_bars","oxidized_copper_bars","copper_door","exposed_copper_door","weathered_copper_door","oxidized_copper_door","copper_trapdoor","exposed_copper_trapdoor","weathered_copper_trapdoor","oxidized_copper_trapdoor","copper_bulb","exposed_copper_bulb","weathered_copper_bulb","oxidized_copper_bulb","copper_chain","exposed_copper_chain","weathered_copper_chain","oxidized_copper_chain","waxed_copper_block","waxed_exposed_copper","waxed_weathered_copper","waxed_oxidized_copper","waxed_chiseled_copper","waxed_exposed_chiseled_copper","waxed_weathered_chiseled_copper","waxed_oxidized_chiseled_copper","waxed_copper_grate","waxed_exposed_copper_grate","waxed_weathered_copper_grate","waxed_oxidized_copper_grate","waxed_cut_copper","waxed_exposed_cut_copper","waxed_weathered_cut_copper","waxed_oxidized_cut_copper","waxed_cut_copper_stairs","waxed_exposed_cut_copper_stairs","waxed_weathered_cut_copper_stairs","waxed_oxidized_cut_copper_stairs","waxed_cut_copper_slab","waxed_exposed_cut_copper_slab","waxed_weathered_cut_copper_slab","waxed_oxidized_cut_copper_slab","waxed_copper_bars","waxed_exposed_copper_bars","waxed_weathered_copper_bars","waxed_oxidized_copper_bars","waxed_copper_door","waxed_exposed_copper_door","waxed_weathered_copper_door","waxed_oxidized_copper_door","waxed_copper_trapdoor","waxed_exposed_copper_trapdoor","waxed_weathered_copper_trapdoor","waxed_oxidized_copper_trapdoor","waxed_copper_bulb","waxed_exposed_copper_bulb","waxed_weathered_copper_bulb","waxed_oxidized_copper_bulb","waxed_copper_chain","waxed_exposed_copper_chain","waxed_weathered_copper_chain","waxed_oxidized_copper_chain"
];
(function(){
 const seen=new Set(),ord=[];
 BB_ORDER.forEach(id=>{if(I[id]&&!seen.has(id)){seen.add(id);ord.push(id)}});
 ord.forEach(id=>{const t=I[id].tab;if(t!==0){T[t]=T[t].filter(x=>x!==id);I[id].tab=0}});
 const rest=T[0].filter(id=>!seen.has(id));
 T[0]=ord.concat(rest);
})();
// ===== Colored Blocks order: by type, then by colour =====
// Edit CB_COLORS / CB_ORDER to change it. Listed items are moved into tab 1; unlisted tab 1 items (dyes) stay at the end.
const CB_COLORS="white light_gray gray black brown red orange yellow lime green cyan light_blue blue purple magenta pink".split(" ");
const cbSet=s=>CB_COLORS.map(c=>c+"_"+s);
const CB_ORDER=[
 ...cbSet("wool"),...cbSet("wool_stairs"),...cbSet("wool_slab"),...cbSet("carpet"),
 "terracotta",...cbSet("terracotta"),
 ...cbSet("concrete"),...cbSet("concrete_stairs"),...cbSet("concrete_slab"),
 ...cbSet("concrete_powder"),
 ...cbSet("glazed_terracotta"),
 "glass","tinted_glass",...cbSet("stained_glass"),"glass_pane",...cbSet("stained_glass_pane"),
 "shulker_box",...cbSet("shulker_box"),
 ...cbSet("bed"),...cbSet("cushion"),"candle",...cbSet("candle"),...cbSet("banner")
];
(function(){
 const ord=CB_ORDER.filter(id=>I[id]),set=new Set(ord);
 ord.forEach(id=>{const t=I[id].tab;if(t!==1){T[t]=T[t].filter(x=>x!==id);I[id].tab=1}});
 T[1]=ord.concat(T[1].filter(id=>!set.has(id)));
})();
// ===== Natural Blocks order: matches the in-game tab (screenshots 1-6) =====
// Items may also stay in their own tab (logs, stone, ...). Search lists each item once.
const NB_ORDER="grass_block podzol mycelium dirt_path dirt coarse_dirt rooted_dirt farmland mud clay gravel sand sandstone red_sand red_sandstone ice packed_ice blue_ice brittle_ice icicle ice_crystal snow_block snow moss_block moss_carpet pale_moss_block pale_moss_carpet pale_hanging_moss stone deepslate granite diorite andesite calcite tuff dripstone_block pointed_dripstone prismarine cinnabar sulfur sulfur_spike potent_sulfur magma_block obsidian crying_obsidian netherrack crimson_nylium warped_nylium soul_sand soul_soil bone_block blackstone basalt smooth_basalt end_stone coal_ore deepslate_coal_ore emerald_ore deepslate_emerald_ore lapis_ore deepslate_lapis_ore redstone_ore deepslate_redstone_ore iron_ore deepslate_iron_ore copper_ore deepslate_copper_ore gold_ore deepslate_gold_ore diamond_ore deepslate_diamond_ore nether_gold_ore nether_quartz_ore ancient_debris raw_iron_block raw_copper_block raw_gold_block glowstone amethyst_block budding_amethyst small_amethyst_bud medium_amethyst_bud large_amethyst_bud amethyst_cluster oak_log spruce_log birch_log jungle_log acacia_log dark_oak_log mangrove_log mangrove_roots muddy_mangrove_roots cherry_log pale_oak_log poplar_log mushroom_stem crimson_stem warped_stem oak_leaves spruce_leaves birch_leaves jungle_leaves acacia_leaves dark_oak_leaves mangrove_leaves cherry_leaves pale_oak_leaves red_poplar_leaves orange_poplar_leaves yellow_poplar_leaves azalea_leaves flowering_azalea_leaves brown_mushroom_block red_mushroom_block nether_wart_block warped_wart_block shroomlight oak_sapling spruce_sapling birch_sapling jungle_sapling acacia_sapling dark_oak_sapling mangrove_propagule cherry_sapling pale_oak_sapling poplar_sapling azalea flowering_azalea brown_mushroom red_mushroom shelf_mushroom crimson_fungus warped_fungus short_grass fern short_dry_grass bush red_shrub dead_bush dandelion poppy blue_orchid allium azure_bluet red_tulip orange_tulip white_tulip pink_tulip oxeye_daisy cornflower lily_of_the_valley torchflower cactus_flower closed_eyeblossom open_eyeblossom wither_rose pink_petals wildflowers leaf_litter spore_blossom firefly_bush bamboo sugar_cane cactus vine glow_lichen hanging_roots tall_grass large_fern tall_dry_grass sunflower lilac rose_bush peony pitcher_plant big_dripleaf small_dripleaf crimson_roots warped_roots nether_sprouts weeping_vines twisting_vines chorus_plant chorus_flower frogspawn turtle_egg sniffer_egg dried_ghast wheat_seeds cocoa pumpkin_seeds melon_seeds beetroot_seeds torchflower_seeds pitcher_pod glow_berries sweet_berries nether_wart lily_pad seagrass sea_pickle kelp dried_kelp_block tube_coral_block brain_coral_block bubble_coral_block fire_coral_block horn_coral_block dead_tube_coral_block dead_brain_coral_block dead_bubble_coral_block dead_fire_coral_block dead_horn_coral_block tube_coral brain_coral bubble_coral fire_coral horn_coral dead_tube_coral dead_brain_coral dead_bubble_coral dead_fire_coral dead_horn_coral tube_coral_fan brain_coral_fan bubble_coral_fan fire_coral_fan horn_coral_fan dead_tube_coral_fan dead_brain_coral_fan dead_bubble_coral_fan dead_fire_coral_fan dead_horn_coral_fan sponge wet_sponge melon pumpkin carved_pumpkin jack_o_lantern hay_bale bee_nest honeycomb_block slime_block honey_block resin_block ochre_froglight verdant_froglight pearlescent_froglight sculk sculk_vein sculk_catalyst sculk_shrieker sculk_sensor cobweb bedrock".split(" ");
(function(){const ord=[...new Set(NB_ORDER)].filter(id=>I[id]);T[2]=ord.concat(T[2].filter(id=>!ord.includes(id)))})();
// Ominous Banner (Functional Blocks)
d("ominous_banner","Ominous Banner",3,"#6e6e6a");
TEX.ominous_banner=I.ominous_banner.img="textures/items/ominous_banner.png";I.ominous_banner.stack=16;
// ===== Functional Blocks order: matches the in-game tab (screenshots 1-6) =====
// Edit FB_ORDER to change it. Like Natural Blocks, items may also stay in their own tab (copper, shulker boxes, beds, banners,
// heads, froglights, infested blocks, ...): they show here as well, and search lists each item once.
// Unlisted Functional Blocks items (pumpkins) stay at the end. Copper sets: unwaxed first, then waxed.
const FB_WOODS="oak spruce birch jungle acacia dark_oak mangrove cherry pale_oak poplar bamboo crimson warped".split(" ");
const fbCu=s=>["copper_","exposed_copper_","weathered_copper_","oxidized_copper_","waxed_copper_","waxed_exposed_copper_","waxed_weathered_copper_","waxed_oxidized_copper_"].map(p=>p+s);
const FB_ORDER=[
 // 1: lights, chains, lamps, froglights, first workstations
 "torch","soul_torch","copper_torch","redstone_torch","lantern","soul_lantern",...fbCu("lantern"),
 "iron_chain",...fbCu("chain"),"end_rod","sea_lantern","redstone_lamp",...fbCu("bulb"),
 "glowstone","shroomlight","ochre_froglight","verdant_froglight","pearlescent_froglight","crying_obsidian","sculk_vein","magma_block",
 "crafting_table","stonecutter","cartography_table",
 // 2: workstations, utility blocks, lightning rods, pots and frames
 "fletching_table","smithing_table","grindstone","loom","furnace","smoker","blast_furnace","campfire","soul_campfire",
 "anvil","chipped_anvil","damaged_anvil","composter","note_block","jukebox","enchanting_table","end_crystal","brewing_stand",
 "cauldron","bell","beacon","conduit","lodestone","ladder","scaffolding","bee_nest","beehive",
 "suspicious_sand","suspicious_gravel",
 "lightning_rod","exposed_lightning_rod","weathered_lightning_rod","oxidized_lightning_rod",
 "waxed_lightning_rod","waxed_exposed_lightning_rod","waxed_weathered_lightning_rod","waxed_oxidized_lightning_rod",
 "flower_pot","decorated_pot","armor_stand","item_frame","glow_item_frame","painting",
 // 3: bookshelves, shelves, signs and hanging signs
 "bookshelf","chiseled_bookshelf",...FB_WOODS.map(w=>w+"_shelf"),"lectern","tinted_glass",
 ...FB_WOODS.flatMap(w=>[w+"_sign",w+"_hanging_sign"]),
 // 3-4: chests, barrel, ender chest, shulker boxes, respawn anchor
 "chest",...fbCu("chest"),"barrel","ender_chest",
 "shulker_box",...cbSet("shulker_box"),"respawn_anchor",
 // 4-5: beds, candles, banners
 ...cbSet("bed"),"straw_bed","candle",...cbSet("candle"),...cbSet("banner"),"ominous_banner",
 // 5: heads, end/trial blocks, copper golem statues
 "skeleton_skull","wither_skeleton_skull","player_head","zombie_head","creeper_head","piglin_head","dragon_head",
 "dragon_egg","end_portal_frame","trial_spawner","ender_eye",...fbCu("golem_statue"),
 // 6: infested blocks
 "infested_stone","infested_cobblestone","infested_stone_bricks","infested_mossy_stone_bricks",
 "infested_cracked_stone_bricks","infested_chiseled_stone_bricks","infested_deepslate"
];
(function(){const ord=[...new Set(FB_ORDER)].filter(id=>I[id]);T[3]=ord.concat(T[3].filter(id=>!ord.includes(id)))})();
// ===== Redstone Blocks order: matches the in-game tab (screenshots 1-2) =====
// Edit RB_ORDER to change it. Items from other tabs (chests, doors, minecarts, wool, ...) show here too but stay in their own tab.
// Items that were in this tab but are only in the Functional Blocks list (glowstone, waxed / exposed / weathered / oxidized
// lightning rods) now belong to Functional Blocks.
const RB_ORDER=[
 // 1
 "redstone","redstone_torch","redstone_block","repeater","comparator","target",
 "waxed_copper_bulb","waxed_exposed_copper_bulb","waxed_weathered_copper_bulb","waxed_oxidized_copper_bulb",
 "lever","oak_button","stone_button","oak_pressure_plate","stone_pressure_plate",
 "light_weighted_pressure_plate","heavy_weighted_pressure_plate",
 "sculk_sensor","calibrated_sculk_sensor","sculk_shrieker","amethyst_block","white_wool",
 "tripwire_hook","string","lectern","daylight_detector","lightning_rod",
 "piston","sticky_piston","slime_block","honey_block","dispenser","dropper","crafter","hopper",
 "chest","waxed_copper_chest","barrel","chiseled_bookshelf","oak_shelf","furnace","trapped_chest","jukebox","decorated_pot","observer",
 // 2
 "note_block","composter","cauldron","rail","powered_rail","detector_rail","activator_rail",
 "minecart","hopper_minecart","chest_minecart","furnace_minecart","tnt_minecart","oak_chest_boat","bamboo_chest_raft",
 "oak_door","iron_door","oak_fence_gate","oak_trapdoor","iron_trapdoor","tnt","redstone_lamp","bell","big_dripleaf","armor_stand","redstone_ore"
];
(function(){const ord=[...new Set(RB_ORDER)].filter(id=>I[id]),set=new Set(ord),fb=new Set(FB_ORDER);
 T[4].forEach(id=>{if(!set.has(id)&&fb.has(id))I[id].tab=3});
 T[4]=ord.concat(T[4].filter(id=>!set.has(id)&&!fb.has(id)))})();
// ===== Tools & Utilities order: matches the in-game tab (screenshots 1-4) =====
// Edit TU_ORDER to change it. Items from other tabs (rails, harnesses, discs, elytra, ...) show here too but stay in their own tab.
// Unlisted Tools & Utilities items (sticks, spawn eggs, maps, ...) stay at the end. Only one Goat Horn.
const TU_DYES="white orange magenta light_blue yellow lime pink gray light_gray cyan purple blue brown green red black".split(" ");
const TU_ORDER=[
 // 1: tools, buckets
 ...["wood","stone","copper","iron","gold","diamond","netherite"].flatMap(m=>["shovel","pickaxe","axe","hoe"].map(t=>m+"_"+t)),
 "bucket","water_bucket","cod_bucket","salmon_bucket","tropical_fish_bucket","pufferfish_bucket","axolotl_bucket","tadpole_bucket",
 "sulfur_cube_bucket","lava_bucket","powder_snow_bucket","milk_bucket",
 "fishing_rod","flint_and_steel","fire_charge","cobweb","shears",
 // 2: brush, lead, bundles, navigation, harnesses
 "brush","name_tag","lead","bundle",...TU_DYES.map(c=>c+"_bundle"),
 "compass","recovery_compass","clock","spyglass","map","writable_book","wind_charge",
 "ender_pearl","ender_eye","elytra","firework_rocket","saddle",...TU_DYES.map(c=>c+"_harness"),
 // 3: sticks, boats, rails, minecarts, goat horn
 "carrot_on_a_stick","warped_fungus_on_a_stick",
 ...["oak","spruce","birch","jungle","acacia","dark_oak","mangrove","cherry","pale_oak","poplar"].flatMap(w=>[w+"_boat",w+"_chest_boat"]),
 "bamboo_raft","bamboo_chest_raft",
 "rail","powered_rail","detector_rail","activator_rail",
 "minecart","hopper_minecart","chest_minecart","furnace_minecart","tnt_minecart","goat_horn",
 // 4: music discs
 "music_disc_13","music_disc_cat","music_disc_blocks","music_disc_chirp","music_disc_far","music_disc_mall","music_disc_mellohi","music_disc_stal",
 "music_disc_strad","music_disc_ward","music_disc_11","music_disc_creator_music_box","music_disc_wait","music_disc_creator",
 "music_disc_precipice","music_disc_otherside","music_disc_relic","music_disc_5","music_disc_pigstep","music_disc_tears",
 "music_disc_lava_chicken","music_disc_bounce","music_disc_flurry"
];
(function(){const ord=[...new Set(TU_ORDER)].filter(id=>I[id]);T[5]=ord.concat(T[5].filter(id=>!ord.includes(id)))})();
// ===== Combat order: matches the in-game tab (screenshots 1-2) =====
// Edit CM_ORDER to change it. Items from other tabs (axes, tnt, end crystal, eggs, ...) show here too but stay in their own tab.
// Items that were in this tab but are only in the Tools & Utilities list (harnesses, elytra, netherite shovel / pickaxe / hoe)
// now belong to Tools & Utilities. The three firework rocket icons are one item, and only one Tipped Arrow is listed. Ice Ball (not Ice Crystal) sits after Snowball.
const CM_ORDER=[
 // 1: swords, spears, axes, trident, mace, shield
 ...["wood","stone","copper","iron","gold","diamond","netherite"].map(m=>m+"_sword"),
 "wooden_spear","stone_spear","copper_spear","iron_spear","golden_spear","diamond_spear","netherite_spear",
 ...["wood","stone","copper","iron","gold","diamond","netherite"].map(m=>m+"_axe"),
 "trident","mace","shield",
 // 1-2: armour (leather, copper, chainmail, iron, gold, diamond, netherite), turtle helmet
 ...["leather","copper","chainmail","iron","gold","diamond","netherite"].flatMap(m=>["helmet","chestplate","leggings","boots"].map(p=>m+"_"+p)),
 "turtle_helmet",
 // 2: horse armour, wolf armour, nautilus armour
 "leather_horse_armor","copper_horse_armor","iron_horse_armor","golden_horse_armor","diamond_horse_armor","netherite_horse_armor","wolf_armor",
 "copper_nautilus_armor","iron_nautilus_armor","golden_nautilus_armor","diamond_nautilus_armor","netherite_nautilus_armor",
 // 2: totem, tnt, crystal, throwables, ranged
 "totem_of_undying","tnt","end_crystal","snowball","ice_ball","egg","brown_egg","blue_egg","wind_charge",
 "bow","crossbow","firework_rocket","arrow","spectral_arrow","tipped_arrow"
];
(function(){const ord=[...new Set(CM_ORDER)].filter(id=>I[id]),set=new Set(ord),tu=new Set(TU_ORDER);
 T[6].forEach(id=>{if(!set.has(id)&&tu.has(id))I[id].tab=5});
 T[6]=ord.concat(T[6].filter(id=>!set.has(id)&&!tu.has(id)))})();
// ===== Food & Drinks order: matches the in-game tab (screenshots 1-2) =====
// Edit FD_ORDER to change it. Items from other tabs (potato, carrot, chorus fruit, potions, ...) show here too but stay in their own tab.
// Items that were in this tab but are only in the Combat list (egg) now belong to Combat. Other unlisted items stay at the end.
// The suspicious stew icons are one item, and only one Potion is listed, followed by Splash Potion and Lingering Potion.
const FD_ORDER=[
 // 1: fruit, vegetables, meat, fish, baked food, stews
 "apple","golden_apple","enchanted_golden_apple","melon_slice","sweet_berries","glow_berries","chorus_fruit","carrot","golden_carrot",
 "potato","baked_potato","poisonous_potato","beetroot","golden_dandelion","dried_kelp",
 "raw_beef","steak","raw_porkchop","cooked_porkchop","raw_mutton","cooked_mutton","raw_chicken","cooked_chicken","rabbit","cooked_rabbit",
 "raw_cod","cooked_cod","raw_salmon","cooked_salmon","tropical_fish","pufferfish",
 "bread","cookie","cake","pumpkin_pie","rotten_flesh","spider_eye",
 "mushroom_stew","beetroot_soup","rabbit_stew","suspicious_stew",
 // 2: drinks
 "milk_bucket","honey_bottle","ominous_bottle","potion","splash_potion","lingering_potion"
];
(function(){const ord=[...new Set(FD_ORDER)].filter(id=>I[id]),set=new Set(ord),cm=new Set(CM_ORDER);
 T[7].forEach(id=>{if(!set.has(id)&&cm.has(id))I[id].tab=6});
 T[7]=ord.concat(T[7].filter(id=>!set.has(id)&&!cm.has(id)))})();
// ===== Ingredients order: matches the in-game tab (screenshots 1-4) =====
// Edit IN_ORDER to change it. Items from other tabs (stick, heavy core, turtle shell, ancient debris, ...) show here too but stay in their own tab.
// Items that were in this tab but are only in an earlier tab's list (lava bucket, potions, music discs, chorus fruit, ...) now belong to that tab.
// Other unlisted Ingredients items (seeds, ...) stay at the end. The last item is the Enchanted Book.
const IN_DYES="white orange magenta light_blue yellow lime pink gray light_gray cyan purple blue brown green red black".split(" ");
const IN_ORDER=[
 // 1: ores, ingots, mob drops, sea items
 "coal","charcoal","emerald","lapis_lazuli","amethyst_shard","quartz","raw_copper","raw_iron","raw_gold",
 "diamond","ancient_debris","copper_nugget","iron_nugget","gold_nugget","copper_ingot","iron_ingot","gold_ingot","netherite_scrap",
 "netherite_ingot","stick","flint","wheat","bone","bone_meal","string","feather","snowball",
 "ice_ball","egg","brown_egg","blue_egg","leather","rabbit_hide","honeycomb","resin_clump","ink_sac",
 "glow_ink_sac","turtle_scute","armadillo_scute","slime_ball","clay_ball","prismarine_shard","prismarine_crystals","nautilus_shell","heart_of_the_sea",
 // 2: rods, end items, dyes, bricks, brewing
 "fire_charge","blaze_rod","breeze_rod","heavy_core","nether_star","ender_pearl","ender_eye","shulker_shell","popped_chorus_fruit",
 "echo_shard","disc_fragment_5",...IN_DYES.map(c=>c+"_dye"),
 "bowl","brick","nether_brick","resin_brick","paper","book","firework_star","glass_bottle","nether_wart",
 "redstone","glowstone_dust","gunpowder","dragon_breath","fermented_spider_eye","blaze_powder","sugar","rabbit_foot","glistering_melon_slice",
 // 3: more brewing and drops, banner patterns, pottery sherds
 "spider_eye","pufferfish","magma_cream","golden_carrot","ghast_tear","turtle_helmet","phantom_membrane",
 "field_masoned_banner_pattern","bordure_indented_banner_pattern","flower_banner_pattern","creeper_banner_pattern","skull_banner_pattern",
 "mojang_banner_pattern","globe_banner_pattern","piglin_banner_pattern","flow_banner_pattern","guster_banner_pattern",
 "angler_pottery_sherd","archer_pottery_sherd","arms_up_pottery_sherd","blade_pottery_sherd","brewer_pottery_sherd","burn_pottery_sherd",
 "danger_pottery_sherd","explorer_pottery_sherd","flow_pottery_sherd","friend_pottery_sherd","guster_pottery_sherd","heart_pottery_sherd",
 "heartbreak_pottery_sherd","howl_pottery_sherd","miner_pottery_sherd","mourner_pottery_sherd","plenty_pottery_sherd","prize_pottery_sherd",
 "scrape_pottery_sherd","sheaf_pottery_sherd","shelter_pottery_sherd","skull_pottery_sherd","snort_pottery_sherd",
 // 3-4: smithing templates
 "netherite_upgrade_smithing_template","sentry_armor_trim_smithing_template","vex_armor_trim_smithing_template","wild_armor_trim_smithing_template",
 "coast_armor_trim_smithing_template","dune_armor_trim_smithing_template","wayfinder_armor_trim_smithing_template","raiser_armor_trim_smithing_template",
 "shaper_armor_trim_smithing_template","host_armor_trim_smithing_template","ward_armor_trim_smithing_template","silence_armor_trim_smithing_template",
 "tide_armor_trim_smithing_template","snout_armor_trim_smithing_template","rib_armor_trim_smithing_template","eye_armor_trim_smithing_template",
 "spire_armor_trim_smithing_template","flow_armor_trim_smithing_template","bolt_armor_trim_smithing_template",
 // 4: experience bottle, keys, enchanted book
 "experience_bottle","trial_key","ominous_trial_key","enchanted_book"
];
(function(){const ord=[...new Set(IN_ORDER)].filter(id=>I[id]),set=new Set(ord),
  other=new Set([...TU_ORDER,...CM_ORDER,...FD_ORDER,...BB_ORDER,...CB_ORDER,...NB_ORDER,...FB_ORDER,...RB_ORDER]);
 T[8].forEach(id=>{if(!set.has(id)&&other.has(id)){const t=[5,6,7,0,1,2,3,4].find(k=>({5:TU_ORDER,6:CM_ORDER,7:FD_ORDER,0:BB_ORDER,1:CB_ORDER,2:NB_ORDER,3:FB_ORDER,4:RB_ORDER})[k].includes(id));if(t!==undefined){I[id].tab=t;if(!T[t].includes(id))T[t].push(id)}}});
 T[8]=ord.concat(T[8].filter(id=>!set.has(id)&&I[id].tab===8))})();
// ===== Spawn Eggs order: matches the in-game tab (screenshots 1-2) =====
// Edit SE_ORDER to change it. Every spawn egg in the list lives in this tab. Spawner, Trial Spawner and Creaking Heart show here too but stay in their own tab.
// Ender Dragon and Wither spawn eggs are not in the in-game tab but were moved here too (last two).
const SE_ORDER=[
 "spawner","trial_spawner","creaking_heart","chicken_spawn_egg","cow_spawn_egg","pig_spawn_egg","sheep_spawn_egg","camel_spawn_egg","donkey_spawn_egg",
 "horse_spawn_egg","mule_spawn_egg","cat_spawn_egg","parrot_spawn_egg","wolf_spawn_egg","armadillo_spawn_egg","bat_spawn_egg","bee_spawn_egg","fox_spawn_egg",
 "goat_spawn_egg","llama_spawn_egg","ocelot_spawn_egg","panda_spawn_egg","polar_bear_spawn_egg","rabbit_spawn_egg","axolotl_spawn_egg","cod_spawn_egg","dolphin_spawn_egg",
 "frog_spawn_egg","glow_squid_spawn_egg","nautilus_spawn_egg","pufferfish_spawn_egg","salmon_spawn_egg","squid_spawn_egg","tadpole_spawn_egg","tropical_fish_spawn_egg","turtle_spawn_egg",
 "allay_spawn_egg","mooshroom_spawn_egg","sniffer_spawn_egg","sulfur_cube_spawn_egg","copper_golem_spawn_egg","iron_golem_spawn_egg","snow_golem_spawn_egg","trader_llama_spawn_egg","villager_spawn_egg",
 "wandering_trader_spawn_egg","bogged_spawn_egg","camel_husk_spawn_egg","drowned_spawn_egg","frostbite_spawn_egg","husk_spawn_egg","parched_spawn_egg","skeleton_spawn_egg","skeleton_horse_spawn_egg",
 "stray_spawn_egg","zombie_spawn_egg","zombie_horse_spawn_egg","zombie_nautilus_spawn_egg","zombie_villager_spawn_egg","cave_spider_spawn_egg","spider_spawn_egg","breeze_spawn_egg","creaking_spawn_egg",
 "creeper_spawn_egg","elder_guardian_spawn_egg","guardian_spawn_egg","phantom_spawn_egg","silverfish_spawn_egg","slime_spawn_egg","warden_spawn_egg","witch_spawn_egg","evoker_spawn_egg",
 "pillager_spawn_egg","ravager_spawn_egg","vex_spawn_egg","vindicator_spawn_egg","blaze_spawn_egg","ghast_spawn_egg","happy_ghast_spawn_egg","hoglin_spawn_egg","magma_cube_spawn_egg",
 "piglin_spawn_egg","piglin_brute_spawn_egg","strider_spawn_egg","wither_skeleton_spawn_egg","zoglin_spawn_egg","zombified_piglin_spawn_egg","enderman_spawn_egg","endermite_spawn_egg","shulker_spawn_egg",
 "ender_dragon_spawn_egg","wither_spawn_egg"
];
(function(){const ord=[...new Set(SE_ORDER)].filter(id=>I[id]),set=new Set(ord);
 ord.forEach(id=>{if(id.endsWith("_spawn_egg")&&I[id].tab!==9){T[I[id].tab]=T[I[id].tab].filter(x=>x!==id);I[id].tab=9}});
 T[9]=ord.concat(T[9].filter(id=>!set.has(id)))})();
// ===== Mobs tab: mobs to catch or farm. Not items: no recipes, no stacks or chest space, last on the "All" board. =====
// Order follows the Spawn Eggs tab (variants after their mob), then the babies in the same order. Textures: textures/mobs/<name>.png
const MOB_LIST=[["chicken","Chicken"],["chicken_cold","Cold Chicken"],["chicken_warm","Warm Chicken"],["cow","Cow"],["cow_cold","Cold Cow"],["cow_warm","Warm Cow"],["pig","Pig"],["pig_cold","Cold Pig"],["pig_warm","Warm Pig"],["sheep","Sheep"],["camel","Camel"],["donkey","Donkey"],["horse","Horse"],["horse_black","Black Horse"],["horse_chestnut","Chestnut Horse"],["horse_creamy","Creamy Horse"],["horse_darkbrown","Dark Brown Horse"],["horse_gray","Gray Horse"],["horse_white","White Horse"],["mule","Mule"],["cat","Cat"],["cat_all_black","All Black Cat"],["cat_black","Black Cat"],["cat_british_shorthair","British Shorthair Cat"],["cat_calico","Calico Cat"],["cat_jellie","Jellie Cat"],["cat_persian","Persian Cat"],["cat_ragdoll","Ragdoll Cat"],["cat_red","Red Cat"],["cat_siamese","Siamese Cat"],["cat_white","White Cat"],["parrot","Parrot"],["parrot_blue","Blue Parrot"],["parrot_green","Green Parrot"],["parrot_grey","Grey Parrot"],["parrot_yellow_blue","Yellow-Blue Parrot"],["wolf","Wolf"],["wolf_ashen","Ashen Wolf"],["wolf_black","Black Wolf"],["wolf_chestnut","Chestnut Wolf"],["wolf_rusty","Rusty Wolf"],["wolf_snowy","Snowy Wolf"],["wolf_spotted","Spotted Wolf"],["wolf_striped","Striped Wolf"],["wolf_woods","Woods Wolf"],["armadillo","Armadillo"],["bat","Bat"],["bee","Bee"],["fox","Fox"],["fox_snow","Snow Fox"],["goat","Goat"],["llama","Llama"],["llama_brown","Brown Llama"],["llama_gray","Gray Llama"],["llama_white","White Llama"],["ocelot","Ocelot"],["panda","Panda"],["panda_aggressive","Aggressive Panda"],["panda_brown","Brown Panda"],["panda_lazy","Lazy Panda"],["panda_playful","Playful Panda"],["panda_weak","Weak Panda"],["panda_worried","Worried Panda"],["polar_bear","Polar Bear"],["rabbit","Rabbit"],["rabbit_black","Black Rabbit"],["rabbit_caerbannog","Killer Bunny"],["rabbit_gold","Gold Rabbit"],["rabbit_salt","Salt Rabbit"],["rabbit_toast","Toast Rabbit"],["rabbit_white","White Rabbit"],["rabbit_white_splotched","White Splotched Rabbit"],["axolotl","Axolotl"],["axolotl_blue","Blue Axolotl"],["axolotl_cyan","Cyan Axolotl"],["axolotl_gold","Gold Axolotl"],["axolotl_wild","Wild Axolotl"],["cod","Cod"],["dolphin","Dolphin"],["frog","Frog"],["frog_cold","Cold Frog"],["frog_warm","Warm Frog"],["glow_squid","Glow Squid"],["nautilus","Nautilus"],["pufferfish","Pufferfish"],["salmon","Salmon"],["squid","Squid"],["tadpole","Tadpole"],["tropical_fish","Tropical Fish"],["tropical_fish_large","Large Tropical Fish"],["turtle","Turtle"],["allay","Allay"],["mooshroom","Mooshroom"],["mooshroom_brown","Brown Mooshroom"],["sniffer","Sniffer"],["sulfur_cube","Sulfur Cube"],["sulfur_cube_small","Small Sulfur Cube"],["copper_golem","Copper Golem"],["copper_golem_exposed","Exposed Copper Golem"],["copper_golem_oxidized","Oxidized Copper Golem"],["copper_golem_weathered","Weathered Copper Golem"],["iron_golem","Iron Golem"],["snow_golem","Snow Golem"],["trader_llama","Trader Llama"],["villager","Villager"],["wandering_trader","Wandering Trader"],["bogged","Bogged"],["camel_husk","Camel Husk"],["drowned","Drowned"],["frostbite","Frostbite"],["husk","Husk"],["parched","Parched"],["skeleton","Skeleton"],["skeleton_horse","Skeleton Horse"],["stray","Stray"],["zombie","Zombie"],["giant","Giant"],["zombie_horse","Zombie Horse"],["zombie_nautilus","Zombie Nautilus"],["zombie_villager","Zombie Villager"],["cave_spider","Cave Spider"],["spider","Spider"],["breeze","Breeze"],["creaking","Creaking"],["creeper","Creeper"],["charged_creeper","Charged Creeper"],["elder_guardian","Elder Guardian"],["guardian","Guardian"],["phantom","Phantom"],["silverfish","Silverfish"],["slime","Slime"],["warden","Warden"],["witch","Witch"],["evoker","Evoker"],["illusioner","Illusioner"],["pillager","Pillager"],["ravager","Ravager"],["vex","Vex"],["vindicator","Vindicator"],["blaze","Blaze"],["ghast","Ghast"],["happy_ghast","Happy Ghast"],["hoglin","Hoglin"],["magma_cube","Magma Cube"],["piglin","Piglin"],["piglin_brute","Piglin Brute"],["strider","Strider"],["wither_skeleton","Wither Skeleton"],["zoglin","Zoglin"],["zombified_piglin","Zombified Piglin"],["enderman","Enderman"],["endermite","Endermite"],["shulker","Shulker"],["ender_dragon","Ender Dragon"],["wither","Wither"],["chicken_baby","Baby Chicken"],["chicken_cold_baby","Baby Cold Chicken"],["chicken_warm_baby","Baby Warm Chicken"],["cow_baby","Baby Cow"],["cow_cold_baby","Baby Cold Cow"],["cow_warm_baby","Baby Warm Cow"],["pig_baby","Baby Pig"],["pig_cold_baby","Baby Cold Pig"],["pig_warm_baby","Baby Warm Pig"],["sheep_baby","Baby Sheep"],["camel_baby","Baby Camel"],["donkey_baby","Baby Donkey"],["horse_baby","Baby Horse"],["horse_black_baby","Baby Black Horse"],["horse_chestnut_baby","Baby Chestnut Horse"],["horse_creamy_baby","Baby Creamy Horse"],["horse_darkbrown_baby","Baby Dark Brown Horse"],["horse_gray_baby","Baby Gray Horse"],["horse_white_baby","Baby White Horse"],["mule_baby","Baby Mule"],["cat_baby","Baby Cat"],["cat_all_black_baby","Baby All Black Cat"],["cat_black_baby","Baby Black Cat"],["cat_british_shorthair_baby","Baby British Shorthair Cat"],["cat_calico_baby","Baby Calico Cat"],["cat_jellie_baby","Baby Jellie Cat"],["cat_persian_baby","Baby Persian Cat"],["cat_ragdoll_baby","Baby Ragdoll Cat"],["cat_red_baby","Baby Red Cat"],["cat_siamese_baby","Baby Siamese Cat"],["cat_white_baby","Baby White Cat"],["wolf_baby","Baby Wolf"],["wolf_ashen_baby","Baby Ashen Wolf"],["wolf_black_baby","Baby Black Wolf"],["wolf_chestnut_baby","Baby Chestnut Wolf"],["wolf_rusty_baby","Baby Rusty Wolf"],["wolf_snowy_baby","Baby Snowy Wolf"],["wolf_spotted_baby","Baby Spotted Wolf"],["wolf_striped_baby","Baby Striped Wolf"],["wolf_woods_baby","Baby Woods Wolf"],["armadillo_baby","Baby Armadillo"],["bee_baby","Baby Bee"],["fox_baby","Baby Fox"],["fox_snow_baby","Baby Snow Fox"],["goat_baby","Baby Goat"],["llama_baby","Baby Llama"],["llama_brown_baby","Baby Brown Llama"],["llama_gray_baby","Baby Gray Llama"],["llama_white_baby","Baby White Llama"],["ocelot_baby","Baby Ocelot"],["panda_baby","Baby Panda"],["polar_bear_baby","Baby Polar Bear"],["rabbit_baby","Baby Rabbit"],["rabbit_black_baby","Baby Black Rabbit"],["rabbit_caerbannog_baby","Baby Killer Bunny"],["rabbit_gold_baby","Baby Gold Rabbit"],["rabbit_salt_baby","Baby Salt Rabbit"],["rabbit_toast_baby","Baby Toast Rabbit"],["rabbit_white_baby","Baby White Rabbit"],["rabbit_white_splotched_baby","Baby White Splotched Rabbit"],["axolotl_baby","Baby Axolotl"],["axolotl_blue_baby","Baby Blue Axolotl"],["axolotl_cyan_baby","Baby Cyan Axolotl"],["axolotl_gold_baby","Baby Gold Axolotl"],["axolotl_wild_baby","Baby Wild Axolotl"],["dolphin_baby","Baby Dolphin"],["glow_squid_baby","Baby Glow Squid"],["nautilus_baby","Baby Nautilus"],["squid_baby","Baby Squid"],["turtle_baby","Baby Turtle"],["mooshroom_baby","Baby Mooshroom"],["mooshroom_brown_baby","Baby Brown Mooshroom"],["sniffer_baby","Baby Sniffer"],["trader_llama_baby","Baby Trader Llama"],["villager_baby","Baby Villager"],["drowned_baby","Baby Drowned"],["frostbite_baby","Baby Frostbite"],["husk_baby","Baby Husk"],["skeleton_horse_baby","Baby Skeleton Horse"],["zombie_baby","Baby Zombie"],["zombie_horse_baby","Baby Zombie Horse"],["zombie_villager_baby","Baby Zombie Villager"],["happy_ghast_baby","Baby Happy Ghast"],["hoglin_baby","Baby Hoglin"],["piglin_baby","Baby Piglin"],["strider_baby","Baby Strider"],["zoglin_baby","Baby Zoglin"],["zombified_piglin_baby","Baby Zombified Piglin"]];
T[TABS.length]=[];
MOB_LIST.forEach(([k,n])=>{const id="mob_"+k;d(id,n,TABS.length,"#4f7f24",[]);I[id].mob=true;I[id].stack=1;I[id].img="textures/mobs/"+k+".png"});
const isMob=id=>!!(I[id]&&I[id].mob);
const slotsOf=(n,id)=>isMob(id)?0:Math.ceil(n/stackOf(id));
// ===== Filled buckets: right-click a source block or a mob. BUCKET_FROM is what the Step-by-Step sentence shows =====
// Fish, axolotls and tadpoles are caught with a Water Bucket; cows and large sulfur cubes with an empty Bucket.
const BUCKET_FROM={};
[["water_bucket","water","Water"],["lava_bucket","lava","Lava"],["powder_snow_bucket","powder_snow","Powder Snow"]].forEach(([id,k,name])=>BUCKET_FROM[id]={name,img:"textures/sources/"+k+".png",col:"#888"});
[["milk_bucket","cow","bucket"],["cod_bucket","cod","water_bucket"],["salmon_bucket","salmon","water_bucket"],["tropical_fish_bucket","tropical_fish","water_bucket"],["pufferfish_bucket","pufferfish","water_bucket"],["axolotl_bucket","axolotl","water_bucket"],["tadpole_bucket","tadpole","water_bucket"],["sulfur_cube_bucket","sulfur_cube","bucket"],["powder_snow_bucket",null,"bucket"]].forEach(([id,mob,held])=>{
  I[id].rec=[R((held=="bucket"?"Bucket":"Water Bucket")+" on "+(mob?I["mob_"+mob].name:"Powder Snow"),1,{[held]:1},"i","Bucket")];
  if(mob)BUCKET_FROM[id]=I["mob_"+mob];
});
// ===== Operator Utilities order: matches the in-game tab (screenshot 1) =====
// Edit OP_ORDER to change it. Light is only the level 15 icon (levels 0-14 and the paintings are crossed out in the screenshot, so they are not included).
// The Test Block (Log / Fail / Accept) items are new and use textures cut from the screenshot (rename them in the d(...) lines below if the game calls them something else).
d("test_block_log","Test Block (Log)",10,"#62768d",[]);
d("test_block_fail","Test Block (Fail)",10,"#595174",[]);
d("test_block_accept","Test Block (Accept)",10,"#5d8054",[]);
{const OT={"test_block_log":"textures/items/test_block_log.png","test_block_fail":"textures/items/test_block_fail.png","test_block_accept":"textures/items/test_block_accept.png"};
 Object.assign(TEX,OT);for(const k in OT)I[k].img=OT[k]}
const OP_ORDER=[
 "command_block","chain_command_block","repeating_command_block","command_block_minecart","jigsaw","structure_block","structure_void","barrier","debug_stick",
 "test_instance_block","test_block","test_block_log","test_block_fail","test_block_accept","light",
 // sent here from Natural Blocks
 "knowledge_book","petrified_oak_slab","spawner","suspicious_gravel","suspicious_sand"
];
const OP_FORCE=new Set(["knowledge_book","petrified_oak_slab","spawner","suspicious_gravel","suspicious_sand"]); // always live here, even if another tab lists them
(function(){const ord=[...new Set(OP_ORDER)].filter(id=>I[id]),set=new Set(ord),
  earlier=new Set([...TU_ORDER,...CM_ORDER,...FD_ORDER,...BB_ORDER,...CB_ORDER,...NB_ORDER,...FB_ORDER,...RB_ORDER,...IN_ORDER,...SE_ORDER]);
 ord.forEach(id=>{if((!earlier.has(id)||OP_FORCE.has(id))&&I[id].tab!==10){T[I[id].tab]=T[I[id].tab].filter(x=>x!==id);I[id].tab=10}});
 T[10]=ord.concat(T[10].filter(id=>!set.has(id)&&I[id].tab===10))})();
// ===== Items removed from tabs (cleanup) + maps behind the Map item =====
// RM lists what no longer shows in each tab. An item that another tab still lists moves its home there; otherwise it is only
// reachable through search and recipes (it is not deleted).
const RM={
 0:["hay_bale","blue_ice","bone_block","dried_kelp_block","raw_iron_block","raw_gold_block","raw_copper_block","resin_block","honeycomb_block","honey_block"],
 1:IN_DYES.map(c=>c+"_dye"),
 2:["clay_ball","beetroot","raw_iron","raw_gold","potato","carrot","melon_slice","heavy_core","blue_egg","brown_egg","creaking_heart","dragon_egg","end_portal_frame",
    "golden_dandelion","infested_chiseled_stone_bricks","infested_cobblestone","infested_cracked_stone_bricks","infested_deepslate","infested_mossy_stone_bricks",
    "infested_stone","infested_stone_bricks","ominous_trial_key","trial_key","trial_spawner","vault","warped_fungus_on_a_stick"],
 3:["carved_pumpkin","jack_o_lantern"],
 6:["ice_crystal"],
 7:["glistering_melon_slice"],
 10:["spawner","suspicious_gravel","suspicious_sand"],
 5:["stick","enchanted_book","written_book","firework_star","creeper_head","dragon_head","piglin_head","player_head","skeleton_skull","wither_skeleton_skull","zombie_head"]
};
(function(){
 for(const k in RM){const t=+k,rm=new Set(RM[k]);
  T[t]=T[t].filter(id=>!rm.has(id));
  RM[k].forEach(id=>{if(!I[id]||I[id].tab!==t)return;
   const o=T.findIndex((a,i)=>i!==t&&a.includes(id));if(o>=0)I[id].tab=o})}
 // every map goes right behind the Map item (Tools & Utilities)
 const maps=T[5].filter(id=>id!=="map"&&(id==="filled_map"||id.endsWith("_map")));
 if(maps.length&&T[5].includes("map")){const ms=new Set(maps);T[5]=T[5].filter(id=>!ms.has(id));T[5].splice(T[5].indexOf("map")+1,0,...maps)}
})();
// ===== v6: all potions, splash / lingering potions, tipped arrows, light levels =====
// Potion ids: potion_<key>, splash_potion_<key>, lingering_potion_<key>, tipped_arrow_<key>. "potion" itself is the Water Bottle.
// Each effect lists [name, base potion, ingredient]. Base "awkward" = Awkward Potion, "water" = Water Bottle, otherwise another effect.
// "Long" adds Redstone Dust, "Strong" adds Glowstone Dust. Brewing recipes use type "b" (Brewing); tipped arrows are crafted.
(function(){
 const PX="textures/items/";
 const FX=[ // key, name, from, ingredient, hasLong, hasStrong
  ["night_vision","Night Vision","awkward","golden_carrot",1,0],
  ["invisibility","Invisibility","night_vision","fermented_spider_eye",1,0],
  ["leaping","Leaping","awkward","rabbit_foot",1,1],
  ["fire_resistance","Fire Resistance","awkward","magma_cream",1,0],
  ["swiftness","Swiftness","awkward","sugar",1,1],
  ["slowness","Slowness","swiftness","fermented_spider_eye",1,1],
  ["turtle_master","the Turtle Master","awkward","turtle_helmet",1,1],
  ["water_breathing","Water Breathing","awkward","pufferfish",1,0],
  ["healing","Healing","awkward","glistering_melon_slice",0,1],
  ["harming","Harming","healing","fermented_spider_eye",0,1],
  ["poison","Poison","awkward","spider_eye",1,1],
  ["regeneration","Regeneration","awkward","ghast_tear",1,1],
  ["strength","Strength","awkward","blaze_powder",1,1],
  ["weakness","Weakness","water","fermented_spider_eye",1,0],
  ["luck","Luck",null,null,0,0], // cannot be brewed
  ["slow_falling","Slow Falling","awkward","phantom_membrane",1,0],
  ["wind_charged","Wind Charging","awkward","breeze_rod",0,0],
  ["weaving","Weaving","awkward","cobweb",0,0],
  ["oozing","Oozing","awkward","slime_block",0,0],
  ["infested","Infestation","awkward","stone",0,0],
  ["freezing","Freezing","awkward","ice_ball",1,0]
 ];
 // list of variants: [key, display name, recipe inputs (key of the previous potion + item), label]
 const V=[];
 V.push(["awkward","Awkward Potion",{potion:1,nether_wart:1},"Water Bottle + Nether Wart"]);
 V.push(["mundane","Mundane Potion",{potion:1,redstone:1},"Water Bottle + Redstone"]);
 V.push(["thick","Thick Potion",{potion:1,glowstone_dust:1},"Water Bottle + Glowstone Dust"]);
 const item=id=>I[id]?I[id].name:id;
 FX.forEach(([k,n,from,ing,lg,st])=>{
  let rec=null,lab="";
  if(ing){const base=from=="awkward"?"potion_awkward":from=="water"?"potion":"potion_"+from;
   rec={[base]:1,[ing]:1};lab=(from=="awkward"?"Awkward Potion":from=="water"?"Water Bottle":"Potion of "+FX.find(f=>f[0]==from)[1])+" + "+item(ing)}
  V.push([k,"Potion of "+n,rec,lab,"eff"]);
  if(lg)V.push(["long_"+k,"Potion of "+n+" (Long)",{["potion_"+k]:1,redstone:1},"Potion of "+n+" + Redstone"]);
  if(st)V.push(["strong_"+k,"Potion of "+n+" (Strong)",{["potion_"+k]:1,glowstone_dust:1},"Potion of "+n+" + Glowstone Dust"]);
 });
 const reg=(id,name,tab,rec,stack)=>{d(id,name,tab,"#4b6fb3",rec);I[id].img=PX+id+".png";TEX[id]=I[id].img;if(stack)I[id].stack=stack};
 const pot=[],spl=[],lin=[],arr=[];
 V.forEach(([k,name,inp,lab])=>{
  const rec=inp?[R(lab,1,inp,"b")]:[];
  reg("potion_"+k,name,7,rec,1);pot.push("potion_"+k);
  reg("splash_potion_"+k,"Splash "+name,7,[R("Potion + Gunpowder",1,{["potion_"+k]:1,gunpowder:1},"b")],1);spl.push("splash_potion_"+k);
  reg("lingering_potion_"+k,"Lingering "+name,7,[R("Splash Potion + Dragon's Breath",1,{["splash_potion_"+k]:1,dragon_breath:1},"b")],1);lin.push("lingering_potion_"+k);
  const an=/^(awkward|mundane|thick)$/.test(k)?"Tipped Arrow ("+name.replace(" Potion","")+")":name.replace("Potion of","Arrow of");
  reg("tipped_arrow_"+k,an,6,[R("8 Arrows + Lingering Potion",8,{arrow:8,["lingering_potion_"+k]:1},"c3")],0);arr.push("tipped_arrow_"+k);
 });
 // Mundane Potion: Water Bottle + any one of these (Redstone is the main recipe). Potion, Splash and Lingering Mundane share one ingredient dropdown
 // (picking it in one window sets it in all three, see MUNDANE_LINK / tpPick), because Splash and Lingering are brewed from the Mundane Potion.
 const MU=["redstone","spider_eye","cobweb","ice_ball","glistering_melon_slice","breeze_rod","magma_cream","slime_block","blaze_powder","ghast_tear","rabbit_foot","sugar","stone"].filter(x=>I[x]);
 window.MU_ITEMS=MU; // registered as the "mundane_ing" tag right after TAGS is defined
 const muVar=(inp,x,lab,gl)=>{const r=R(lab,1,inp,"b");r.gk="mu";r.gl=gl;r.tg=["mundane_ing"];r.tv=[x];return r};
 I.potion_mundane.rec=MU.map(x=>muVar({potion:1,[x]:1},x,"Water Bottle + "+item(x),"Water Bottle +"));
 I.splash_potion_mundane.rec=MU.map(x=>muVar({potion_mundane:1,gunpowder:1},x,"Water Bottle + "+item(x)+", then + Gunpowder","Base: Water Bottle +"));
 I.lingering_potion_mundane.rec=MU.map(x=>muVar({splash_potion_mundane:1,dragon_breath:1},x,"Water Bottle + "+item(x)+", then + Gunpowder, + Dragon's Breath","Base: Water Bottle +"));
 window.MUNDANE_LINK=["potion_mundane","splash_potion_mundane","lingering_potion_mundane"];
 // existing generic items: Water Bottle, Splash, Lingering
 I.potion.name="Water Bottle";I.potion.rec=[R("Glass Bottle + Water",1,{glass_bottle:1},"i","Water")];
 I.splash_potion.rec=[R("Water Bottle + Gunpowder",1,{potion:1,gunpowder:1},"b")];
 I.lingering_potion.rec=[R("Splash Potion + Dragon's Breath",1,{splash_potion:1,dragon_breath:1},"b")];
 // reorder: new ids go straight after the item they extend, in the in-game order (potions, splash, lingering / arrows)
 const place=(tab,after,ids)=>{const set=new Set(ids);T[tab]=T[tab].filter(x=>!set.has(x));let i=T[tab].indexOf(after);if(i<0)i=T[tab].length-1;T[tab].splice(i+1,0,...ids)};
 place(7,"potion",pot);place(7,"splash_potion",spl);place(7,"lingering_potion",lin);
 place(6,"tipped_arrow",arr);
 // Light blocks: levels 15 (existing item) down to 0 in the Operator Utilities tab
 I.light.name="Light (Level 15)";
 const lights=[];for(let l=14;l>=0;l--){const id="light_"+l;d(id,"Light (Level "+l+")",10,"#e3d5b0",[]);I[id].img=PX+id+".png";TEX[id]=I[id].img;lights.push(id)}
 place(10,"light",lights);
})();
// Crafting shapes (grid layout) for stairs, slabs, fences, fence gates, doors and trapdoors. Iron and copper variants are not crafted this way and are skipped.
// Recipes only store amounts, so these set r.g (the crafting grid, row by row) to match the real in-game patterns.
(function(){
  // each builder gets the main ingredient (a) and, for fences and gates, the second ingredient (b)
  const build={
    stairs:(a)=>[null,null,[a,1],null,[a,1],[a,1],[a,1],[a,1],[a,1]],
    slab:(a)=>[null,null,null,[a,1],[a,1],[a,1],null,null,null],
    fence:(a,b)=>[null,null,null,[a,1],[b,1],[a,1],[a,1],[b,1],[a,1]],
    fence_gate:(a,b)=>[null,null,null,[b,1],[a,1],[b,1],[b,1],[a,1],[b,1]],
    door:(a)=>[[a,1],[a,1],null,[a,1],[a,1],null,[a,1],[a,1],null],
    trapdoor:(a)=>[null,null,null,[a,1],[a,1],[a,1],[a,1],[a,1],[a,1]]
  };
  const spec={stairs:[4,1],slab:[6,1],fence:[null,2],fence_gate:[1,2],door:[3,1],trapdoor:[2,1]}; // [output, number of different ingredients]
  const SKIP=/(^|_)(iron|copper|waxed|exposed|weathered|oxidized)(_|$)/;
  Object.keys(I).forEach(id=>{
    const m=id.match(/_(stairs|slab|fence_gate|fence|door|trapdoor)$/);if(!m||SKIP.test(id))return;
    const kind=m[1],want=spec[kind];
    I[id].rec.forEach(r=>{
      if(r.t&&r.t!=="c3"&&r.t!=="c2")return; // stonecutter, smelting, tools etc. stay as they are
      const ks=Object.keys(r.in);if(ks.length!==want[1]||(want[0]&&r.out!==want[0]))return;
      let a=ks[0],b=ks[1];
      if(kind==="fence"||kind==="fence_gate"){ // a = the planks / blocks, b = the sticks / bricks
        const q=ks.slice().sort((x,y)=>r.in[y]-r.in[x]); // fence: 4 of a + 2 of b. gate: 4 of b + 2 of a
        if(kind==="fence"){a=q[0];b=q[1]}else{b=q[0];a=q[1]}
        if(r.in[kind==="fence"?a:b]!==4||r.in[kind==="fence"?b:a]!==2)return;
      }else if(r.in[a]!==(kind==="stairs"||kind==="door"||kind==="trapdoor"?6:3))return;
      r.t="c3";r.g=build[kind](a,b);
    });
  });
})();
// Raw Material option: every craftable item also gets one extra, last "Raw Material" recipe (gather it directly instead of crafting it).
// It is added at the END, so the first recipe stays the main one and saved recipe numbers stay valid. Items that are already raw are unchanged.
const ensureRaw=it=>{if(it&&it.rec&&it.rec.length&&!it.rec.some(r=>r.t=="r"))it.rec=it.rec.concat([R("Raw Material",1,{},"r")])};
Object.values(I).forEach(ensureRaw);
// ---- Recipe set v2: extra recipes and a new default order for built-in items ----
// Recipe numbers changed for some items, so saved picks are mapped to the new numbers once (RECMIG, see migSel).
const RV=10,RECMIG10={},RECMIG9={},RECMIG={},RECMIG3={},RECMIG4={},RECMIG5={},RECMIG6={},RECMIG7={},RECMIG8={};
(function(){
  const old={};Object.keys(I).forEach(id=>{if(I[id].rec.length)old[id]=I[id].rec.slice()});
  const raw=()=>R("Raw Material",1,{},"r");
  // Granite, Diorite, Andesite: Raw Material is the main recipe, crafting stays as the other option
  I.granite.rec=[raw(),R("Diorite + Nether Quartz",1,{diorite:1,quartz:1},"c2")];I.granite.rec[1].g=[["diorite",1],["quartz",1],null,null];
  I.diorite.rec=[raw(),R("2 Cobblestone + 2 Nether Quartz",2,{cobblestone:2,quartz:2},"c2")];I.diorite.rec[1].g=[["cobblestone",1],["quartz",1],["quartz",1],["cobblestone",1]];
  I.andesite.rec=[raw(),R("Diorite + Cobblestone",2,{diorite:1,cobblestone:1},"c2")];I.andesite.rec[1].g=[["diorite",1],["cobblestone",1],null,null];
  // Mossy Cobblestone / Mossy Stone Bricks: Moss Block stays the main recipe, Vine is the second one (before Raw Material)
  [["mossy_cobblestone","cobblestone","Cobblestone"],["mossy_stone_bricks","stone_bricks","Stone Bricks"]].forEach(([id,b,n])=>{
    const r=R(n+" + Vine",1,{[b]:1,vine:1},"c2");r.g=[[b,1],["vine",1],null,null];I[id].rec.splice(I[id].rec.length-1,0,r)});
  // Chiseled blocks (all except the Chiseled Bookshelf): the 2 slabs go one above the other
  Object.values(I).forEach(it=>{if(!/chiseled/.test(it.id)||/bookshelf/.test(it.id))return;
    it.rec.forEach(r=>{const k=Object.keys(r.in||{});if(k.length===1&&r.in[k[0]]===2&&r.out===1&&(!r.t||r.t==="c2"||r.t==="c3")){r.t="c2";r.g=[[k[0],1],null,[k[0],1],null]}})});
  // Pillars: 2 blocks/slabs one above the other in the crafting grid (Calcite, Purpur, Quartz)
  [["calcite_pillar","calcite",1],["purpur_pillar","purpur_slab",1],["quartz_pillar","quartz_block",2]].forEach(([id,k,out])=>{
    const it=I[id];if(!it)return;
    it.rec=it.rec.filter(r=>r.t!=="s"||id!=="calcite_pillar");
    let r=it.rec.find(r=>r.in&&r.in[k]===2&&Object.keys(r.in).length===1&&r.t!=="s");
    if(!r){r=R("2 "+I[k].name,out,{[k]:2});it.rec.unshift(r)}
    r.out=out;r.t="c2";r.g=[[k,1],null,[k,1],null]});
  // Stonecutter recipes first (main) on every item that has one; the other recipes keep their order
  Object.values(I).forEach(it=>{if(it.rec.length>1&&it.rec.some(r=>r.t=="s"))it.rec=it.rec.filter(r=>r.t=="s").concat(it.rec.filter(r=>r.t!="s"))});
  Object.keys(old).forEach(id=>{const m=old[id].map(r=>I[id].rec.indexOf(r));if(m.some((j,i)=>j!==i))RECMIG[id]=m});
})();
// ---- Wood types (v3): ONE recipe with a wood dropdown instead of one recipe per wood ----
// A recipe that accepts "any planks / wooden slab / log" is stored as one variant per wood (so the calculator, recommended recipes,
// saved picks and share links keep working with plain recipe numbers). Variants carry: gk (group key), gl (generic name, e.g. "2 Planks"),
// tg (the tags, e.g. ["planks"]) and tv (the wood chosen for each tag). The recipe window shows a group as one recipe with a dropdown.
// The first variant (Oak) is the default. Variant order = order of TAGS[tag].items (a recipe with two tags, like the Barrel, has every pair).
const WOODS=["oak","spruce","birch","jungle","acacia","dark_oak","mangrove","cherry","pale_oak","bamboo","crimson","warped","poplar"];
const LOGWOODS=["oak","spruce","birch","jungle","acacia","dark_oak","mangrove","cherry","pale_oak","poplar"]; // woods whose logs burn / make charcoal (no Nether stems, no bamboo blocks)
const TAGS={
  stone:{n:"Stone",base:"cobblestone",only:["furnace"],items:["cobblestone","blackstone","cobbled_deepslate"]},
  planks:{n:"Planks",base:"oak_planks",items:WOODS.map(w=>w+"_planks")},
  slabs:{n:"Wooden slabs",base:"oak_slab",items:WOODS.map(w=>w+"_slab")},
  logs:{n:"Logs",base:"oak_log",items:[].concat(LOGWOODS.map(w=>w+"_log"),LOGWOODS.map(w=>w+"_wood"),LOGWOODS.map(w=>"stripped_"+w+"_log"),LOGWOODS.map(w=>"stripped_"+w+"_wood"))}};
TAGS.mundane_ing={n:"Ingredients",base:null,items:window.MU_ITEMS};
Object.keys(TAGS).forEach(t=>{TAGS[t].items=TAGS[t].items.filter(k=>I[k])});
const TAGWORD={stone:/\bCobblestone\b/g,planks:/\bPlanks?\b/g,slabs:/\bSlabs?\b/g,logs:/\bLogs?\b/g};
const tagOf=k=>Object.keys(TAGS).find(t=>TAGS[t].base===k);
const tagHead=(t,k)=>t!=="logs"&&t!=="logsn"?"":/^stripped_.*_(wood|hyphae)$/.test(k)?"Stripped wood":/^stripped_/.test(k)?"Stripped logs":/_(wood|hyphae)$/.test(k)?"Wood":"Logs";
// Items that take a wood choice (every bed too). Anything not listed keeps its recipes as they are.
const WOODEXP=["crafting_table","chest","barrel","piston","stick","wood_pickaxe","wood_axe","wood_shovel","wood_hoe","wood_sword","wooden_spear","shield","bowl","bookshelf","chiseled_bookshelf",
  "jukebox","note_block","smithing_table","loom","cartography_table","fletching_table","grindstone","tripwire_hook","beehive","composter","lectern","daylight_detector","smoker","campfire","soul_campfire","charcoal","furnace"]
  .concat(Object.keys(I).filter(k=>/_bed$/.test(k)));
(function(){
  const nameFor=(t,k,plural)=>{const n=I[k].name;return t==="planks"?(plural?n:n.replace(/s$/,"")):t==="slabs"?(plural?n+"s":n):(plural&&/Log$/.test(n)?n+"s":n)};
  WOODEXP.forEach(id=>{const it=I[id];if(!it||!it.rec.length)return;
    const old=it.rec.slice();
    if(id==="stick")it.rec=it.rec.filter((r,i)=>i===0||!(Object.keys(r.in).length===1&&/_planks$/.test(Object.keys(r.in)[0]))); // the per-wood copies are rebuilt below
    if(id==="charcoal")it.rec[0].label="Smelt Log";
    const first=new Map(),out=[];
    it.rec.forEach((r,ri)=>{
      const slots=r.t==="r"?[]:Object.keys(r.in||{}).filter(k=>{const t=tagOf(k);return t&&(!TAGS[t].only||TAGS[t].only.includes(id))}).map(k=>({t:tagOf(k),b:k}));
      if(!slots.length){out.push(r);return}
      const combos=slots.reduce((a,s)=>a.flatMap(x=>TAGS[s.t].items.map(k=>x.concat([k]))),[[]]);
      combos.forEach(ch=>{
        const sub=k=>{const i=slots.findIndex(s=>s.b===k);return i>=0?ch[i]:k};
        const inn={};for(const k in r.in)inn[sub(k)]=r.in[k];
        let lab=r.label;const extra=[];
        slots.forEach((s,i)=>{let done=false;
          lab=lab.replace(TAGWORD[s.t],(m,...a)=>{const off=a[a.length-2],str=a[a.length-1];
            if(done||(s.t==="slabs"&&str.slice(Math.max(0,off-6),off)==="Stone "))return m;done=true;return nameFor(s.t,ch[i],/s$/.test(m))});
          if(!done)extra.push(I[ch[i]].name)});
        if(extra.length)lab+=" ("+extra.join(" + ")+")";
        const v=Object.assign({},r,{label:lab,in:inn,gk:"w"+ri,gl:r.label.replace(TAGWORD.stone,"Stone Blocks"),tg:slots.map(s=>s.t),tv:ch});
        if(r.g)v.g=r.g.map(x=>x?[sub(x[0]),x[1]]:null);
        if(!first.has(r))first.set(r,out.length);
        out.push(v)})});
    it.rec=out;
    // saved picks from before v3: old recipe number -> new recipe number
    const m=old.map(r=>{if(out.includes(r))return out.indexOf(r);if(first.has(r))return first.get(r);
      const k=Object.keys(r.in||{}),j=k.length===1?out.findIndex(v=>v.tv&&v.tv.length===1&&v.tv[0]===k[0]):-1;return j>=0?j:0});
    if(m.some((j,i)=>j!==i))RECMIG3[id]=m})
})();
// ---- Planks (v4): ONE recipe with a log / wood dropdown (Log, Wood, Stripped Log, Stripped Wood; bamboo: Block of Bamboo / Block of Stripped Bamboo) ----
// Same mechanism as the Stick's wood dropdown: each log type is stored as one variant of one group, the recipe window shows the group with a dropdown.
(function(){
  const fam=w=>{const st=w==="crimson"||w==="warped";const L=st?w+"_stem":w+"_log",W=st?w+"_hyphae":w+"_wood";return[L,W,"stripped_"+L,"stripped_"+W]};
  const woods=["oak","spruce","birch","jungle","acacia","dark_oak","mangrove","cherry","pale_oak","crimson","warped","poplar"];
  const sets=woods.map(w=>[w+"_planks",fam(w),4,"1 Log"]).concat([["bamboo_planks",["bamboo_block","stripped_bamboo_block"],2,"1 Bamboo Block"]]);
  sets.forEach(([id,logs,out,gl])=>{const it=I[id];if(!it)return;logs=logs.filter(k=>I[k]);if(!logs.length)return;
    const tag="lg_"+id;TAGS[tag]={n:id==="bamboo_planks"?"Bamboo blocks":"Logs",base:null,items:logs};
    const old=it.rec.slice(),vars=logs.map(k=>({label:"From "+I[k].name,out,in:{[k]:1},gk:"pl",gl,tg:[tag],tv:[k]}));
    const rest=old.filter(r=>!(r.in&&Object.keys(r.in).length===1&&logs.includes(Object.keys(r.in)[0])&&r.t!=="r"));
    it.rec=vars.concat(rest);
    const m=old.map(r=>{const k=r.in&&Object.keys(r.in);if(k&&k.length===1&&r.t!=="r"){const j=logs.indexOf(k[0]);if(j>=0)return j}return it.rec.indexOf(r)});
    if(m.some((j,i)=>j!==i))RECMIG4[id]=m})
})();
// ---- Stonecutter: Stone also cuts into Cobblestone and its slab / stairs / wall (new in the game) ----
(function(){
  const it=I.cobblestone;
  if(it&&!it.rec.some(r=>r.in&&r.in.stone)){it.rec=[R("Raw Material",1,{},"r"),R("Stonecutter (Stone)",1,{stone:1},"s")]} // Raw stays the default; no cycle with Smelt Cobblestone
  [["cobblestone_slab",2],["cobblestone_stairs",1],["cobblestone_wall",1]].forEach(([id,out])=>{const x=I[id];if(!x||x.rec.some(r=>r.t==="s"&&r.in&&r.in.stone))return;
    const old=x.rec.slice();
    x.rec.forEach(r=>{if(r.t==="s"&&r.in&&r.in.cobblestone&&r.label==="Stonecutter")r.label="Stonecutter (Cobblestone)"});
    let at=0;x.rec.forEach((r,i)=>{if(r.t==="s")at=i+1});
    x.rec.splice(at,0,R("Stonecutter (Stone)",out,{stone:1},"s"));
    const m=old.map(r=>x.rec.indexOf(r));if(m.some((j,i)=>j!==i))RECMIG4[id]=m})
})();
// ---- Stonecutter: Deepslate also cuts into Cobbled Deepslate and everything Cobbled Deepslate cuts into (17 outputs) ----
(function(){
  const cd=I.cobbled_deepslate;
  if(cd&&!cd.rec.some(r=>r.in&&r.in.deepslate)){cd.rec=[R("Raw Material",1,{},"r"),R("Stonecutter (Deepslate)",1,{deepslate:1},"s")]} // Raw stays the default; no cycle with Smelt Cobbled Deepslate
  Object.values(I).forEach(x=>{
    const src=x.rec.find(r=>r.t==="s"&&r.in&&Object.keys(r.in).length===1&&r.in.cobbled_deepslate);
    if(!src||x.rec.some(r=>r.t==="s"&&r.in&&r.in.deepslate))return;
    const old=x.rec.slice();
    x.rec.forEach(r=>{if(r.t==="s"&&r.in&&r.in.cobbled_deepslate&&r.label==="Stonecutter")r.label="Stonecutter (Cobbled Deepslate)"});
    let at=0;x.rec.forEach((r,i)=>{if(r.t==="s")at=i+1});
    x.rec.splice(at,0,R("Stonecutter (Deepslate)",src.out,{deepslate:1},"s"));
    const m=old.map(r=>x.rec.indexOf(r));if(m.some((j,i)=>j!==i))RECMIG4[x.id]=m})
})();
// ---- Stonecutter: Bricks cut into Brick Slab / Stairs / Wall (first recipe, like Mud Bricks and Resin Bricks) ----
(function(){
  [["brick_slab",2],["brick_stairs",1],["brick_wall",1]].forEach(([id,out])=>{const x=I[id];if(!x||x.rec.some(r=>r.t==="s"&&r.in&&r.in.bricks))return;
    const old=x.rec.slice();x.rec.unshift(R("Stonecutter",out,{bricks:1},"s"));
    const m=old.map(r=>x.rec.indexOf(r));if(m.some((j,i)=>j!==i))RECMIG4[id]=m})
})();
// ---- Stonecutter: Cinnabar / Sulfur chain (Cinnabar 12 outputs, Polished 7, Bricks 3) and Packed Ice (Bricks 3) ----
(function(){
  const fix=(id,edit)=>{const x=I[id];if(!x)return;const old=x.rec.slice();edit(x);
    const m=old.map(r=>{const j=x.rec.indexOf(r);return j<0?0:j});if(m.some((j,i)=>j!==i))RECMIG4[id]=m};
  const addS=(id,src,out)=>fix(id,x=>{if(!I[src]||x.rec.some(r=>r.t==="s"&&r.in&&r.in[src]))return;
    let at=0;x.rec.forEach((r,i)=>{if(r.t==="s")at=i+1});x.rec.splice(at,0,R("Stonecutter ("+I[src].name+")",out,{[src]:1},"s"))});
  const dropS=(id,src)=>fix(id,x=>{x.rec=x.rec.filter(r=>!(r.t==="s"&&r.in&&r.in[src]))});
  ["cinnabar","sulfur"].forEach(p=>{const pol="polished_"+p,br=p+"_bricks";
    ["slab","stairs","wall"].forEach(k=>{const out=k==="slab"?2:1;addS(pol+"_"+k,pol,out);addS(p+"_brick_"+k,br,out)}); // Polished -> polished slab/stairs/wall; Bricks -> brick slab/stairs/wall
    ["slab","stairs","wall"].forEach(k=>addS(p+"_"+k,p,k==="slab"?2:1)); // base block -> its own slab/stairs/wall (12 outputs in total)
    dropS("chiseled_"+p,pol);dropS("chiseled_"+p,br)}); // Chiseled is only cut from the base block
  dropS("chiseled_packed_ice","packed_ice_bricks");
})();
// ---- Recipe fixes v5: checked against the Minecraft 26.4 game data (data/minecraft/recipe) ----
// Wrong amounts / ingredients corrected, recipes that do not exist in the game removed, missing recipes added.
// Added recipes go before "Raw Material" (so the default recipe of an item does not change). Items that used to be plain raw materials
// (coal, diamond, redstone, ...) keep Raw Material as their first recipe, so plans still treat them as raw. Recipes that would loop back
// on themselves (ingot <-> block, a trim template that copies itself, ...) get cy:true and are never picked by "Recommended recipes".
// Saved picks from before this update are mapped to the new numbers once (RECMIG5, recipe version 5).
(function(){
  const old={};Object.keys(I).forEach(id=>{if(I[id].rec.length)old[id]=I[id].rec.slice()});
  const added=new Set(),touched=new Set(),same=(a,b)=>{const x=Object.keys(a).sort(),y=Object.keys(b).sort();return x.length===y.length&&x.every((k,i)=>k===y[i]&&a[k]===b[k])};
  const fx=(id,test,p)=>{const it=I[id],r=it&&it.rec.find(test);if(r)Object.assign(r,p)};
  // add one recipe (A = id, label, amount made, inputs, type, grid); skipped when an input item does not exist or the recipe is already there
  const A=(id,label,out,inp,t,g)=>{const it=I[id];if(!it||!Object.keys(inp).every(k=>I[k]))return;
    if(it.rec.some(r=>r.t!=="r"&&r.out===out&&r.in&&same(r.in,inp)))return;
    const r=R(label,out,inp,t);if(g)r.g=g;added.add(r);touched.add(id);
    if(!it.rec.length)it.rec=[R("Raw Material",1,{},"r"),r];
    else{const ri=it.rec.findIndex(x=>x.t==="r");if(ri<=0)it.rec.push(r);else it.rec.splice(ri,0,r)}};
  // 1. wrong recipes
  fx("armor_stand",r=>r.t==="c3",{label:"6 Sticks, 1 Smooth Stone Slab",in:{stick:6,smooth_stone_slab:1},g:[["stick",1],["stick",1],["stick",1],null,["stick",1],null,["stick",1],["smooth_stone_slab",1],["stick",1]]});
  fx("lead",r=>r.t==="c3",{label:"5 String",in:{string:5},out:2,g:[["string",1],["string",1],null,["string",1],["string",1],null,null,null,["string",1]]});
  fx("lodestone",r=>r.t==="c3",{label:"8 Chiseled Stone Bricks, 1 Iron Ingot",in:{chiseled_stone_bricks:8,iron_ingot:1},g:[["chiseled_stone_bricks",1],["chiseled_stone_bricks",1],["chiseled_stone_bricks",1],["chiseled_stone_bricks",1],["iron_ingot",1],["chiseled_stone_bricks",1],["chiseled_stone_bricks",1],["chiseled_stone_bricks",1],["chiseled_stone_bricks",1]]});
  fx("wolf_armor",r=>r.t==="c3",{label:"6 Armadillo Scutes",in:{armadillo_scute:6},g:[["armadillo_scute",1],null,null,["armadillo_scute",1],["armadillo_scute",1],["armadillo_scute",1],["armadillo_scute",1],null,["armadillo_scute",1]]});
  // 16 cushions: 3 wool slabs of the same colour in a horizontal line (was drawn as an L shape)
  ["white","orange","magenta","light_blue","yellow","lime","pink","gray","light_gray","cyan","purple","blue","brown","green","red","black"].forEach(c=>{const w=c+"_wool_slab";
    fx(c+"_cushion",r=>r.t==="c3"&&r.in&&r.in[w]===3,{g:[null,null,null,[w,1],[w,1],[w,1],null,null,null]})});
  // Straw Bed: 3 hay bales in a horizontal line
  fx("straw_bed",r=>r.t==="c3"&&r.in&&r.in.hay_bale===3,{g:[null,null,null,["hay_bale",1],["hay_bale",1],["hay_bale",1],null,null,null]});
  // nuggets: smelting old copper / iron / gold gear gives 1 nugget each. ONE "Smelt Gear" recipe with a gear dropdown (same mechanism as the Stick's planks dropdown)
  const NG=(nug,ids)=>{ids=ids.filter(k=>I[k]);ids.forEach(k=>A(nug,"Smelt "+I[k].name,1,{[k]:1},"f"));
    const tag="gear_"+nug;TAGS[tag]={n:"Gear",base:null,items:ids};
    I[nug].rec.forEach(r=>{const k=r.t==="f"&&r.in&&Object.keys(r.in);if(k&&k.length===1&&ids.includes(k[0])){r.gk="sm";r.gl="Smelt Gear";r.tg=[tag];r.tv=[k[0]]}})};
  const GR=(m,sp,hr,na)=>[m+"_pickaxe",m+"_shovel",m+"_axe",m+"_hoe",m+"_sword",sp,m+"_helmet",m+"_chestplate",m+"_leggings",m+"_boots",hr,na];
  NG("copper_nugget",GR("copper","copper_spear","copper_horse_armor","copper_nautilus_armor"));
  NG("iron_nugget",[...GR("iron","iron_spear","iron_horse_armor","chainmail_helmet"),"chainmail_chestplate","chainmail_leggings","chainmail_boots","iron_nautilus_armor"]);
  NG("gold_nugget",GR("gold","golden_spear","golden_horse_armor","golden_nautilus_armor"));
  fx("calcite_pillar",r=>r.t==="c2",{label:"2 Calcite",out:2});
  fx("chiseled_sulfur",r=>r.t==="c2",{label:"2 Sulfur Slabs",in:{sulfur_slab:2}});
  fx("chiseled_cinnabar",r=>r.t==="c2",{label:"2 Cinnabar Slabs",in:{cinnabar_slab:2}});
  fx("terracotta",r=>r.in&&r.in.clay_ball,{label:"Smelt Clay",in:{clay:1}});
  // recipes that do not exist in the game: nautilus / horse armour (except leather) is only found, the stonecutter does not cut wool, snow bricks or mud bricks
  ["iron","golden","diamond","copper"].forEach(m=>["horse","nautilus"].forEach(k=>{const it=I[m+"_"+k+"_armor"];if(it)it.rec=[]}));
  Object.keys(I).forEach(id=>{if(/^[a-z_]+_wool_(slab|stairs)$/.test(id)||/^snow_brick(s|_slab|_stairs|_wall)$/.test(id)||id==="mud_bricks"){
    const it=I[id];if(!it.rec.some(r=>r.t==="s"))return;it.rec=it.rec.filter(r=>r.t!=="s")}});
  // 2. missing recipes
  A("black_dye","1 Wither Rose",1,{"wither_rose":1});
  A("black_stained_glass_pane","8 Glass Pane, 1 Black Dye",8,{"glass_pane":8,"black_dye":1},"c3",[["glass_pane",1],["glass_pane",1],["glass_pane",1],["glass_pane",1],["black_dye",1],["glass_pane",1],["glass_pane",1],["glass_pane",1],["glass_pane",1]]);
  A("blue_stained_glass_pane","8 Glass Pane, 1 Blue Dye",8,{"glass_pane":8,"blue_dye":1},"c3",[["glass_pane",1],["glass_pane",1],["glass_pane",1],["glass_pane",1],["blue_dye",1],["glass_pane",1],["glass_pane",1],["glass_pane",1],["glass_pane",1]]);
  A("bolt_armor_trim_smithing_template","7 Diamond, 1 Bolt Armor Trim Smithing Template, 1 Block of Copper",2,{"diamond":7,"bolt_armor_trim_smithing_template":1,"copper_block":1},"c3",[["diamond",1],["bolt_armor_trim_smithing_template",1],["diamond",1],["diamond",1],["copper_block",1],["diamond",1],["diamond",1],["diamond",1],["diamond",1]]);
  A("bone_meal","1 Bone Block",9,{"bone_block":1});
  A("bordure_indented_banner_pattern","1 Paper, 1 Vine",1,{"paper":1,"vine":1});
  A("brown_stained_glass_pane","8 Glass Pane, 1 Brown Dye",8,{"glass_pane":8,"brown_dye":1},"c3",[["glass_pane",1],["glass_pane",1],["glass_pane",1],["glass_pane",1],["brown_dye",1],["glass_pane",1],["glass_pane",1],["glass_pane",1],["glass_pane",1]]);
  A("calcite_pillar","Stonecutter",1,{"calcite":1},"s");
  A("calcite_slab","Stonecutter",2,{"calcite":1},"s");
  A("calcite_stairs","Stonecutter",1,{"calcite":1},"s");
  A("calcite_wall","Stonecutter",1,{"calcite":1},"s");
  A("chiseled_packed_ice","Stonecutter",1,{"packed_ice_bricks":1},"s");
  A("coal","1 Block of Coal",9,{"coal_block":1});
  A("coal","Smelt Coal Ore",1,{"coal_ore":1});
  A("coal","Smelt Deepslate Coal Ore",1,{"deepslate_coal_ore":1});
  A("coarse_dirt","2 Dirt, 2 Gravel",4,{"dirt":2,"gravel":2},"c2",[["dirt",1],["gravel",1],["gravel",1],["dirt",1]]);
  A("coast_armor_trim_smithing_template","7 Diamond, 1 Coast Armor Trim Smithing Template, 1 Cobblestone",2,{"diamond":7,"coast_armor_trim_smithing_template":1,"cobblestone":1},"c3",[["diamond",1],["coast_armor_trim_smithing_template",1],["diamond",1],["diamond",1],["cobblestone",1],["diamond",1],["diamond",1],["diamond",1],["diamond",1]]);
  A("copper_ingot","1 Block of Copper",9,{"copper_block":1});
  A("copper_ingot","9 Copper Nugget",1,{"copper_nugget":9},"c3",[["copper_nugget",1],["copper_nugget",1],["copper_nugget",1],["copper_nugget",1],["copper_nugget",1],["copper_nugget",1],["copper_nugget",1],["copper_nugget",1],["copper_nugget",1]]);
  A("copper_ingot","Smelt Deepslate Copper Ore",1,{"deepslate_copper_ore":1});
  A("copper_ingot","1 Waxed Copper Block",9,{"waxed_copper_block":1});
  A("creaking_heart","2 Pale Oak Log, 1 Block of Resin",1,{"pale_oak_log":2,"resin_block":1},"c3",[null,["pale_oak_log",1],null,null,["resin_block",1],null,null,["pale_oak_log",1],null]);
  A("creeper_banner_pattern","1 Paper, 1 Creeper Head",1,{"paper":1,"creeper_head":1});
  A("cyan_dye","1 Pitcher Plant",2,{"pitcher_plant":1});
  A("cyan_stained_glass_pane","8 Glass Pane, 1 Cyan Dye",8,{"glass_pane":8,"cyan_dye":1},"c3",[["glass_pane",1],["glass_pane",1],["glass_pane",1],["glass_pane",1],["cyan_dye",1],["glass_pane",1],["glass_pane",1],["glass_pane",1],["glass_pane",1]]);
  A("dark_prismarine_slab","Stonecutter",2,{"dark_prismarine":1},"s");
  A("dark_prismarine_stairs","Stonecutter",1,{"dark_prismarine":1},"s");
  A("diamond","1 Block of Diamond",9,{"diamond_block":1});
  A("diamond","Smelt Deepslate Diamond Ore",1,{"deepslate_diamond_ore":1});
  A("diamond","Smelt Diamond Ore",1,{"diamond_ore":1});
  A("dried_ghast","8 Ghast Tear, 1 Soul Sand",1,{"ghast_tear":8,"soul_sand":1},"c3",[["ghast_tear",1],["ghast_tear",1],["ghast_tear",1],["ghast_tear",1],["soul_sand",1],["ghast_tear",1],["ghast_tear",1],["ghast_tear",1],["ghast_tear",1]]);
  A("dried_kelp","1 Dried Kelp Block",9,{"dried_kelp_block":1});
  A("dripstone_block","4 Pointed Dripstone",1,{"pointed_dripstone":4},"c2",[["pointed_dripstone",1],["pointed_dripstone",1],["pointed_dripstone",1],["pointed_dripstone",1]]);
  A("dune_armor_trim_smithing_template","7 Diamond, 1 Dune Armor Trim Smithing Template, 1 Sandstone",2,{"diamond":7,"dune_armor_trim_smithing_template":1,"sandstone":1},"c3",[["diamond",1],["dune_armor_trim_smithing_template",1],["diamond",1],["diamond",1],["sandstone",1],["diamond",1],["diamond",1],["diamond",1],["diamond",1]]);
  A("emerald","1 Block of Emerald",9,{"emerald_block":1});
  A("emerald","Smelt Deepslate Emerald Ore",1,{"deepslate_emerald_ore":1});
  A("emerald","Smelt Emerald Ore",1,{"emerald_ore":1});
  A("exposed_chiseled_copper","2 Exposed Cut Copper Slab",1,{"exposed_cut_copper_slab":2},"c2",[["exposed_cut_copper_slab",1],null,["exposed_cut_copper_slab",1],null]);
  A("exposed_chiseled_copper","Stonecutter (Exposed Copper)",4,{"exposed_copper":1},"s");
  A("exposed_chiseled_copper","Stonecutter (Exposed Cut Copper)",1,{"exposed_cut_copper":1},"s");
  A("exposed_copper_bulb","3 Exposed Copper, 1 Blaze Rod, 1 Redstone Dust",4,{"exposed_copper":3,"blaze_rod":1,"redstone":1},"c3",[null,["exposed_copper",1],null,["exposed_copper",1],["blaze_rod",1],["exposed_copper",1],null,["redstone",1],null]);
  A("exposed_copper_grate","4 Exposed Copper",4,{"exposed_copper":4},"c3",[null,["exposed_copper",1],null,["exposed_copper",1],null,["exposed_copper",1],null,["exposed_copper",1],null]);
  A("exposed_copper_grate","Stonecutter",4,{"exposed_copper":1},"s");
  A("exposed_cut_copper","4 Exposed Copper",4,{"exposed_copper":4},"c2",[["exposed_copper",1],["exposed_copper",1],["exposed_copper",1],["exposed_copper",1]]);
  A("exposed_cut_copper","Stonecutter",4,{"exposed_copper":1},"s");
  A("exposed_cut_copper_slab","3 Exposed Cut Copper",6,{"exposed_cut_copper":3},"c3",[null,null,null,["exposed_cut_copper",1],["exposed_cut_copper",1],["exposed_cut_copper",1],null,null,null]);
  A("exposed_cut_copper_slab","Stonecutter (Exposed Copper)",8,{"exposed_copper":1},"s");
  A("exposed_cut_copper_slab","Stonecutter (Exposed Cut Copper)",2,{"exposed_cut_copper":1},"s");
  A("exposed_cut_copper_stairs","6 Exposed Cut Copper",4,{"exposed_cut_copper":6},"c3",[["exposed_cut_copper",1],null,null,["exposed_cut_copper",1],["exposed_cut_copper",1],null,["exposed_cut_copper",1],["exposed_cut_copper",1],["exposed_cut_copper",1]]);
  A("exposed_cut_copper_stairs","Stonecutter (Exposed Copper)",4,{"exposed_copper":1},"s");
  A("exposed_cut_copper_stairs","Stonecutter (Exposed Cut Copper)",1,{"exposed_cut_copper":1},"s");
  A("eye_armor_trim_smithing_template","7 Diamond, 1 Eye Armor Trim Smithing Template, 1 End Stone",2,{"diamond":7,"eye_armor_trim_smithing_template":1,"end_stone":1},"c3",[["diamond",1],["eye_armor_trim_smithing_template",1],["diamond",1],["diamond",1],["end_stone",1],["diamond",1],["diamond",1],["diamond",1],["diamond",1]]);
  A("field_masoned_banner_pattern","1 Paper, 1 Bricks",1,{"paper":1,"bricks":1});
  A("flow_armor_trim_smithing_template","7 Diamond, 1 Flow Armor Trim Smithing Template, 1 Breeze Rod",2,{"diamond":7,"flow_armor_trim_smithing_template":1,"breeze_rod":1},"c3",[["diamond",1],["flow_armor_trim_smithing_template",1],["diamond",1],["diamond",1],["breeze_rod",1],["diamond",1],["diamond",1],["diamond",1],["diamond",1]]);
  A("flower_banner_pattern","1 Paper, 1 Oxeye Daisy",1,{"paper":1,"oxeye_daisy":1});
  A("gold_ingot","1 Block of Gold",9,{"gold_block":1});
  A("gold_ingot","9 Gold Nugget",1,{"gold_nugget":9},"c3",[["gold_nugget",1],["gold_nugget",1],["gold_nugget",1],["gold_nugget",1],["gold_nugget",1],["gold_nugget",1],["gold_nugget",1],["gold_nugget",1],["gold_nugget",1]]);
  A("gold_ingot","Smelt Deepslate Gold Ore",1,{"deepslate_gold_ore":1});
  A("gold_ingot","Smelt Nether Gold Ore",1,{"nether_gold_ore":1});
  A("golden_dandelion","8 Gold Nugget, 1 Dandelion",1,{"gold_nugget":8,"dandelion":1},"c3",[["gold_nugget",1],["gold_nugget",1],["gold_nugget",1],["gold_nugget",1],["dandelion",1],["gold_nugget",1],["gold_nugget",1],["gold_nugget",1],["gold_nugget",1]]);
  A("gray_dye","1 Closed Eyeblossom",1,{"closed_eyeblossom":1});
  A("gray_stained_glass_pane","8 Glass Pane, 1 Gray Dye",8,{"glass_pane":8,"gray_dye":1},"c3",[["glass_pane",1],["glass_pane",1],["glass_pane",1],["glass_pane",1],["gray_dye",1],["glass_pane",1],["glass_pane",1],["glass_pane",1],["glass_pane",1]]);
  A("green_stained_glass_pane","8 Glass Pane, 1 Green Dye",8,{"glass_pane":8,"green_dye":1},"c3",[["glass_pane",1],["glass_pane",1],["glass_pane",1],["glass_pane",1],["green_dye",1],["glass_pane",1],["glass_pane",1],["glass_pane",1],["glass_pane",1]]);
  A("honey_bottle","1 Honey Block, 4 Glass Bottle",4,{"honey_block":1,"glass_bottle":4});
  A("host_armor_trim_smithing_template","7 Diamond, 1 Host Armor Trim Smithing Template, 1 Terracotta",2,{"diamond":7,"host_armor_trim_smithing_template":1,"terracotta":1},"c3",[["diamond",1],["host_armor_trim_smithing_template",1],["diamond",1],["diamond",1],["terracotta",1],["diamond",1],["diamond",1],["diamond",1],["diamond",1]]);
  A("iron_ingot","1 Block of Iron",9,{"iron_block":1});
  A("iron_ingot","9 Iron Nugget",1,{"iron_nugget":9},"c3",[["iron_nugget",1],["iron_nugget",1],["iron_nugget",1],["iron_nugget",1],["iron_nugget",1],["iron_nugget",1],["iron_nugget",1],["iron_nugget",1],["iron_nugget",1]]);
  A("iron_ingot","Smelt Deepslate Iron Ore",1,{"deepslate_iron_ore":1});
  A("lapis_lazuli","1 Block of Lapis Lazuli",9,{"lapis_block":1});
  A("lapis_lazuli","Smelt Deepslate Lapis Ore",1,{"deepslate_lapis_ore":1});
  A("lapis_lazuli","Smelt Lapis Ore",1,{"lapis_ore":1});
  A("leaf_litter","Smelt Oak Leaves",1,{"oak_leaves":1});
  A("light_blue_stained_glass_pane","8 Glass Pane, 1 Light Blue Dye",8,{"glass_pane":8,"light_blue_dye":1},"c3",[["glass_pane",1],["glass_pane",1],["glass_pane",1],["glass_pane",1],["light_blue_dye",1],["glass_pane",1],["glass_pane",1],["glass_pane",1],["glass_pane",1]]);
  A("light_gray_dye","1 Black Dye, 2 White Dye",3,{"black_dye":1,"white_dye":2});
  A("light_gray_dye","1 Oxeye Daisy",1,{"oxeye_daisy":1});
  A("light_gray_dye","1 White Tulip",1,{"white_tulip":1});
  A("light_gray_stained_glass_pane","8 Glass Pane, 1 Light Gray Dye",8,{"glass_pane":8,"light_gray_dye":1},"c3",[["glass_pane",1],["glass_pane",1],["glass_pane",1],["glass_pane",1],["light_gray_dye",1],["glass_pane",1],["glass_pane",1],["glass_pane",1],["glass_pane",1]]);
  A("lime_dye","Smelt Sea Pickle",1,{"sea_pickle":1});
  A("lime_stained_glass_pane","8 Glass Pane, 1 Lime Dye",8,{"glass_pane":8,"lime_dye":1},"c3",[["glass_pane",1],["glass_pane",1],["glass_pane",1],["glass_pane",1],["lime_dye",1],["glass_pane",1],["glass_pane",1],["glass_pane",1],["glass_pane",1]]);
  A("magenta_dye","1 Blue Dye, 1 Red Dye, 1 Pink Dye",3,{"blue_dye":1,"red_dye":1,"pink_dye":1});
  A("magenta_dye","1 Blue Dye, 2 Red Dye, 1 White Dye",4,{"blue_dye":1,"red_dye":2,"white_dye":1});
  A("magenta_stained_glass_pane","8 Glass Pane, 1 Magenta Dye",8,{"glass_pane":8,"magenta_dye":1},"c3",[["glass_pane",1],["glass_pane",1],["glass_pane",1],["glass_pane",1],["magenta_dye",1],["glass_pane",1],["glass_pane",1],["glass_pane",1],["glass_pane",1]]);
  A("magma_block","4 Magma Cream",1,{"magma_cream":4},"c2",[["magma_cream",1],["magma_cream",1],["magma_cream",1],["magma_cream",1]]);
  A("melon_seeds","1 Melon Slice",1,{"melon_slice":1});
  A("mojang_banner_pattern","1 Paper, 1 Enchanted Golden Apple",1,{"paper":1,"enchanted_golden_apple":1});
  A("muddy_mangrove_roots","1 Mud, 1 Mangrove Roots",1,{"mud":1,"mangrove_roots":1});
  A("name_tag","1 Iron Nugget, 1 Paper",1,{"iron_nugget":1,"paper":1},"c2",[null,["iron_nugget",1],["paper",1],null]);
  A("nether_wart_block","9 Nether Wart",1,{"nether_wart":9});
  A("netherite_ingot","1 Block of Netherite",9,{"netherite_block":1});
  A("netherite_upgrade_smithing_template","7 Diamond, 1 Netherite Upgrade Smithing Template, 1 Netherrack",2,{"diamond":7,"netherite_upgrade_smithing_template":1,"netherrack":1},"c3",[["diamond",1],["netherite_upgrade_smithing_template",1],["diamond",1],["diamond",1],["netherrack",1],["diamond",1],["diamond",1],["diamond",1],["diamond",1]]);
  A("orange_dye","1 Open Eyeblossom",1,{"open_eyeblossom":1});
  A("orange_dye","1 Torchflower",1,{"torchflower":1});
  A("orange_stained_glass_pane","8 Glass Pane, 1 Orange Dye",8,{"glass_pane":8,"orange_dye":1},"c3",[["glass_pane",1],["glass_pane",1],["glass_pane",1],["glass_pane",1],["orange_dye",1],["glass_pane",1],["glass_pane",1],["glass_pane",1],["glass_pane",1]]);
  A("oxidized_chiseled_copper","2 Oxidized Cut Copper Slab",1,{"oxidized_cut_copper_slab":2},"c2",[["oxidized_cut_copper_slab",1],null,["oxidized_cut_copper_slab",1],null]);
  A("oxidized_chiseled_copper","Stonecutter (Oxidized Copper)",4,{"oxidized_copper":1},"s");
  A("oxidized_chiseled_copper","Stonecutter (Oxidized Cut Copper)",1,{"oxidized_cut_copper":1},"s");
  A("oxidized_copper_bulb","3 Oxidized Copper, 1 Blaze Rod, 1 Redstone Dust",4,{"oxidized_copper":3,"blaze_rod":1,"redstone":1},"c3",[null,["oxidized_copper",1],null,["oxidized_copper",1],["blaze_rod",1],["oxidized_copper",1],null,["redstone",1],null]);
  A("oxidized_copper_grate","4 Oxidized Copper",4,{"oxidized_copper":4},"c3",[null,["oxidized_copper",1],null,["oxidized_copper",1],null,["oxidized_copper",1],null,["oxidized_copper",1],null]);
  A("oxidized_copper_grate","Stonecutter",4,{"oxidized_copper":1},"s");
  A("oxidized_cut_copper","4 Oxidized Copper",4,{"oxidized_copper":4},"c2",[["oxidized_copper",1],["oxidized_copper",1],["oxidized_copper",1],["oxidized_copper",1]]);
  A("oxidized_cut_copper","Stonecutter",4,{"oxidized_copper":1},"s");
  A("oxidized_cut_copper_slab","3 Oxidized Cut Copper",6,{"oxidized_cut_copper":3},"c3",[null,null,null,["oxidized_cut_copper",1],["oxidized_cut_copper",1],["oxidized_cut_copper",1],null,null,null]);
  A("oxidized_cut_copper_slab","Stonecutter (Oxidized Copper)",8,{"oxidized_copper":1},"s");
  A("oxidized_cut_copper_slab","Stonecutter (Oxidized Cut Copper)",2,{"oxidized_cut_copper":1},"s");
  A("oxidized_cut_copper_stairs","6 Oxidized Cut Copper",4,{"oxidized_cut_copper":6},"c3",[["oxidized_cut_copper",1],null,null,["oxidized_cut_copper",1],["oxidized_cut_copper",1],null,["oxidized_cut_copper",1],["oxidized_cut_copper",1],["oxidized_cut_copper",1]]);
  A("oxidized_cut_copper_stairs","Stonecutter (Oxidized Copper)",4,{"oxidized_copper":1},"s");
  A("oxidized_cut_copper_stairs","Stonecutter (Oxidized Cut Copper)",1,{"oxidized_cut_copper":1},"s");
  A("pale_moss_carpet","2 Pale Moss Block",3,{"pale_moss_block":2},"c2",[["pale_moss_block",1],["pale_moss_block",1],null,null]);
  A("pink_dye","1 Cactus Flower",1,{"cactus_flower":1});
  A("pink_dye","1 Pink Petals",1,{"pink_petals":1});
  A("pink_stained_glass_pane","8 Glass Pane, 1 Pink Dye",8,{"glass_pane":8,"pink_dye":1},"c3",[["glass_pane",1],["glass_pane",1],["glass_pane",1],["glass_pane",1],["pink_dye",1],["glass_pane",1],["glass_pane",1],["glass_pane",1],["glass_pane",1]]);
  A("polished_calcite_slab","Stonecutter",2,{"polished_calcite":1},"s");
  A("polished_calcite_stairs","Stonecutter",1,{"polished_calcite":1},"s");
  A("polished_calcite_wall","Stonecutter",1,{"polished_calcite":1},"s");
  A("potent_sulfur","9 Sulfur",1,{"sulfur":9});
  A("prismarine_brick_slab","Stonecutter",2,{"prismarine_bricks":1},"s");
  A("prismarine_brick_stairs","Stonecutter",1,{"prismarine_bricks":1},"s");
  A("prismarine_slab","Stonecutter",2,{"prismarine":1},"s");
  A("prismarine_stairs","Stonecutter",1,{"prismarine":1},"s");
  A("prismarine_wall","Stonecutter",1,{"prismarine":1},"s");
  A("pumpkin_seeds","1 Pumpkin",4,{"pumpkin":1});
  A("purple_stained_glass_pane","8 Glass Pane, 1 Purple Dye",8,{"glass_pane":8,"purple_dye":1},"c3",[["glass_pane",1],["glass_pane",1],["glass_pane",1],["glass_pane",1],["purple_dye",1],["glass_pane",1],["glass_pane",1],["glass_pane",1],["glass_pane",1]]);
  A("quartz","Smelt Nether Quartz Ore",1,{"nether_quartz_ore":1});
  A("rabbit_stew","1 Baked Potato, 1 Cooked Rabbit, 1 Bowl, 1 Carrot, 1 Shelf Mushroom",1,{"baked_potato":1,"cooked_rabbit":1,"bowl":1,"carrot":1,"shelf_mushroom":1});
  A("raiser_armor_trim_smithing_template","7 Diamond, 1 Raiser Armor Trim Smithing Template, 1 Terracotta",2,{"diamond":7,"raiser_armor_trim_smithing_template":1,"terracotta":1},"c3",[["diamond",1],["raiser_armor_trim_smithing_template",1],["diamond",1],["diamond",1],["terracotta",1],["diamond",1],["diamond",1],["diamond",1],["diamond",1]]);
  A("raw_copper","1 Block of Raw Copper",9,{"raw_copper_block":1});
  A("raw_gold","1 Block of Raw Gold",9,{"raw_gold_block":1});
  A("raw_iron","1 Block of Raw Iron",9,{"raw_iron_block":1});
  A("red_dye","1 Red Tulip",1,{"red_tulip":1});
  A("red_stained_glass_pane","8 Glass Pane, 1 Red Dye",8,{"glass_pane":8,"red_dye":1},"c3",[["glass_pane",1],["glass_pane",1],["glass_pane",1],["glass_pane",1],["red_dye",1],["glass_pane",1],["glass_pane",1],["glass_pane",1],["glass_pane",1]]);
  A("redstone","1 Block of Redstone",9,{"redstone_block":1});
  A("redstone","Smelt Deepslate Redstone Ore",1,{"deepslate_redstone_ore":1});
  A("redstone","Smelt Redstone Ore",1,{"redstone_ore":1});
  A("resin_clump","1 Block of Resin",9,{"resin_block":1});
  A("rib_armor_trim_smithing_template","7 Diamond, 1 Rib Armor Trim Smithing Template, 1 Netherrack",2,{"diamond":7,"rib_armor_trim_smithing_template":1,"netherrack":1},"c3",[["diamond",1],["rib_armor_trim_smithing_template",1],["diamond",1],["diamond",1],["netherrack",1],["diamond",1],["diamond",1],["diamond",1],["diamond",1]]);
  A("saddle","3 Leather, 1 Iron Ingot",1,{"leather":3,"iron_ingot":1},"c3",[null,["leather",1],null,["leather",1],["iron_ingot",1],["leather",1],null,null,null]);
  A("sentry_armor_trim_smithing_template","7 Diamond, 1 Sentry Armor Trim Smithing Template, 1 Cobblestone",2,{"diamond":7,"sentry_armor_trim_smithing_template":1,"cobblestone":1},"c3",[["diamond",1],["sentry_armor_trim_smithing_template",1],["diamond",1],["diamond",1],["cobblestone",1],["diamond",1],["diamond",1],["diamond",1],["diamond",1]]);
  A("shaper_armor_trim_smithing_template","7 Diamond, 1 Shaper Armor Trim Smithing Template, 1 Terracotta",2,{"diamond":7,"shaper_armor_trim_smithing_template":1,"terracotta":1},"c3",[["diamond",1],["shaper_armor_trim_smithing_template",1],["diamond",1],["diamond",1],["terracotta",1],["diamond",1],["diamond",1],["diamond",1],["diamond",1]]);
  A("silence_armor_trim_smithing_template","7 Diamond, 1 Silence Armor Trim Smithing Template, 1 Cobbled Deepslate",2,{"diamond":7,"silence_armor_trim_smithing_template":1,"cobbled_deepslate":1},"c3",[["diamond",1],["silence_armor_trim_smithing_template",1],["diamond",1],["diamond",1],["cobbled_deepslate",1],["diamond",1],["diamond",1],["diamond",1],["diamond",1]]);
  A("skull_banner_pattern","1 Paper, 1 Wither Skeleton Skull",1,{"paper":1,"wither_skeleton_skull":1});
  A("slime_ball","1 Slime Block",9,{"slime_block":1});
  A("snout_armor_trim_smithing_template","7 Diamond, 1 Snout Armor Trim Smithing Template, 1 Blackstone",2,{"diamond":7,"snout_armor_trim_smithing_template":1,"blackstone":1},"c3",[["diamond",1],["snout_armor_trim_smithing_template",1],["diamond",1],["diamond",1],["blackstone",1],["diamond",1],["diamond",1],["diamond",1],["diamond",1]]);
  A("spire_armor_trim_smithing_template","7 Diamond, 1 Spire Armor Trim Smithing Template, 1 Purpur Block",2,{"diamond":7,"spire_armor_trim_smithing_template":1,"purpur_block":1},"c3",[["diamond",1],["spire_armor_trim_smithing_template",1],["diamond",1],["diamond",1],["purpur_block",1],["diamond",1],["diamond",1],["diamond",1],["diamond",1]]);
  A("sponge","Smelt Wet Sponge",1,{"wet_sponge":1});
  A("sugar","1 Honey Bottle",3,{"honey_bottle":1});
  A("sulfur","4 Sulfur Spike",1,{"sulfur_spike":4},"c2",[["sulfur_spike",1],["sulfur_spike",1],["sulfur_spike",1],["sulfur_spike",1]]);
  A("suspicious_stew","1 Bowl, 1 Red Mushroom, 1 Brown Mushroom, 1 Allium",1,{"bowl":1,"red_mushroom":1,"brown_mushroom":1,"allium":1});
  A("suspicious_stew","1 Bowl, 1 Red Mushroom, 1 Brown Mushroom, 1 Azure Bluet",1,{"bowl":1,"red_mushroom":1,"brown_mushroom":1,"azure_bluet":1});
  A("suspicious_stew","1 Bowl, 1 Red Mushroom, 1 Brown Mushroom, 1 Blue Orchid",1,{"bowl":1,"red_mushroom":1,"brown_mushroom":1,"blue_orchid":1});
  A("suspicious_stew","1 Bowl, 1 Red Mushroom, 1 Brown Mushroom, 1 Closed Eyeblossom",1,{"bowl":1,"red_mushroom":1,"brown_mushroom":1,"closed_eyeblossom":1});
  A("suspicious_stew","1 Bowl, 1 Red Mushroom, 1 Brown Mushroom, 1 Cornflower",1,{"bowl":1,"red_mushroom":1,"brown_mushroom":1,"cornflower":1});
  A("suspicious_stew","1 Bowl, 1 Red Mushroom, 1 Brown Mushroom, 1 Golden Dandelion",1,{"bowl":1,"red_mushroom":1,"brown_mushroom":1,"golden_dandelion":1});
  A("suspicious_stew","1 Bowl, 1 Red Mushroom, 1 Brown Mushroom, 1 Lily of the Valley",1,{"bowl":1,"red_mushroom":1,"brown_mushroom":1,"lily_of_the_valley":1});
  A("suspicious_stew","1 Bowl, 1 Red Mushroom, 1 Brown Mushroom, 1 Open Eyeblossom",1,{"bowl":1,"red_mushroom":1,"brown_mushroom":1,"open_eyeblossom":1});
  A("suspicious_stew","1 Bowl, 1 Red Mushroom, 1 Brown Mushroom, 1 Orange Tulip",1,{"bowl":1,"red_mushroom":1,"brown_mushroom":1,"orange_tulip":1});
  A("suspicious_stew","1 Bowl, 1 Red Mushroom, 1 Brown Mushroom, 1 Oxeye Daisy",1,{"bowl":1,"red_mushroom":1,"brown_mushroom":1,"oxeye_daisy":1});
  A("suspicious_stew","1 Bowl, 1 Red Mushroom, 1 Brown Mushroom, 1 Pink Tulip",1,{"bowl":1,"red_mushroom":1,"brown_mushroom":1,"pink_tulip":1});
  A("suspicious_stew","1 Bowl, 1 Red Mushroom, 1 Brown Mushroom, 1 Poppy",1,{"bowl":1,"red_mushroom":1,"brown_mushroom":1,"poppy":1});
  A("suspicious_stew","1 Bowl, 1 Red Mushroom, 1 Brown Mushroom, 1 Red Tulip",1,{"bowl":1,"red_mushroom":1,"brown_mushroom":1,"red_tulip":1});
  A("suspicious_stew","1 Bowl, 1 Red Mushroom, 1 Brown Mushroom, 1 Torchflower",1,{"bowl":1,"red_mushroom":1,"brown_mushroom":1,"torchflower":1});
  A("suspicious_stew","1 Bowl, 1 Red Mushroom, 1 Brown Mushroom, 1 White Tulip",1,{"bowl":1,"red_mushroom":1,"brown_mushroom":1,"white_tulip":1});
  A("suspicious_stew","1 Bowl, 1 Red Mushroom, 1 Brown Mushroom, 1 Wither Rose",1,{"bowl":1,"red_mushroom":1,"brown_mushroom":1,"wither_rose":1});
  A("tide_armor_trim_smithing_template","7 Diamond, 1 Tide Armor Trim Smithing Template, 1 Prismarine",2,{"diamond":7,"tide_armor_trim_smithing_template":1,"prismarine":1},"c3",[["diamond",1],["tide_armor_trim_smithing_template",1],["diamond",1],["diamond",1],["prismarine",1],["diamond",1],["diamond",1],["diamond",1],["diamond",1]]);
  A("vex_armor_trim_smithing_template","7 Diamond, 1 Vex Armor Trim Smithing Template, 1 Cobblestone",2,{"diamond":7,"vex_armor_trim_smithing_template":1,"cobblestone":1},"c3",[["diamond",1],["vex_armor_trim_smithing_template",1],["diamond",1],["diamond",1],["cobblestone",1],["diamond",1],["diamond",1],["diamond",1],["diamond",1]]);
  A("ward_armor_trim_smithing_template","7 Diamond, 1 Ward Armor Trim Smithing Template, 1 Cobbled Deepslate",2,{"diamond":7,"ward_armor_trim_smithing_template":1,"cobbled_deepslate":1},"c3",[["diamond",1],["ward_armor_trim_smithing_template",1],["diamond",1],["diamond",1],["cobbled_deepslate",1],["diamond",1],["diamond",1],["diamond",1],["diamond",1]]);
  A("warped_fungus_on_a_stick","1 Fishing Rod, 1 Warped Fungus",1,{"fishing_rod":1,"warped_fungus":1},"c2",[["fishing_rod",1],null,null,["warped_fungus",1]]);
  A("waxed_chiseled_copper","Stonecutter (Waxed Copper Block)",4,{"waxed_copper_block":1},"s");
  A("waxed_chiseled_copper","Stonecutter (Waxed Cut Copper)",1,{"waxed_cut_copper":1},"s");
  A("waxed_copper_bulb","3 Waxed Copper Block, 1 Blaze Rod, 1 Redstone Dust",4,{"waxed_copper_block":3,"blaze_rod":1,"redstone":1},"c3",[null,["waxed_copper_block",1],null,["waxed_copper_block",1],["blaze_rod",1],["waxed_copper_block",1],null,["redstone",1],null]);
  A("waxed_copper_grate","4 Waxed Copper Block",4,{"waxed_copper_block":4},"c3",[null,["waxed_copper_block",1],null,["waxed_copper_block",1],null,["waxed_copper_block",1],null,["waxed_copper_block",1],null]);
  A("waxed_copper_grate","Stonecutter",4,{"waxed_copper_block":1},"s");
  A("waxed_cut_copper","4 Waxed Copper Block",4,{"waxed_copper_block":4},"c2",[["waxed_copper_block",1],["waxed_copper_block",1],["waxed_copper_block",1],["waxed_copper_block",1]]);
  A("waxed_cut_copper","Stonecutter",4,{"waxed_copper_block":1},"s");
  A("waxed_cut_copper_slab","3 Waxed Cut Copper",6,{"waxed_cut_copper":3},"c3",[null,null,null,["waxed_cut_copper",1],["waxed_cut_copper",1],["waxed_cut_copper",1],null,null,null]);
  A("waxed_cut_copper_slab","Stonecutter (Waxed Copper Block)",8,{"waxed_copper_block":1},"s");
  A("waxed_cut_copper_slab","Stonecutter (Waxed Cut Copper)",2,{"waxed_cut_copper":1},"s");
  A("waxed_cut_copper_stairs","6 Waxed Cut Copper",4,{"waxed_cut_copper":6},"c3",[["waxed_cut_copper",1],null,null,["waxed_cut_copper",1],["waxed_cut_copper",1],null,["waxed_cut_copper",1],["waxed_cut_copper",1],["waxed_cut_copper",1]]);
  A("waxed_cut_copper_stairs","Stonecutter (Waxed Copper Block)",4,{"waxed_copper_block":1},"s");
  A("waxed_cut_copper_stairs","Stonecutter (Waxed Cut Copper)",1,{"waxed_cut_copper":1},"s");
  A("waxed_exposed_chiseled_copper","Stonecutter (Waxed Exposed Copper)",4,{"waxed_exposed_copper":1},"s");
  A("waxed_exposed_chiseled_copper","Stonecutter (Waxed Exposed Cut Copper)",1,{"waxed_exposed_cut_copper":1},"s");
  A("waxed_exposed_copper_bulb","3 Waxed Exposed Copper, 1 Blaze Rod, 1 Redstone Dust",4,{"waxed_exposed_copper":3,"blaze_rod":1,"redstone":1},"c3",[null,["waxed_exposed_copper",1],null,["waxed_exposed_copper",1],["blaze_rod",1],["waxed_exposed_copper",1],null,["redstone",1],null]);
  A("waxed_exposed_copper_grate","4 Waxed Exposed Copper",4,{"waxed_exposed_copper":4},"c3",[null,["waxed_exposed_copper",1],null,["waxed_exposed_copper",1],null,["waxed_exposed_copper",1],null,["waxed_exposed_copper",1],null]);
  A("waxed_exposed_copper_grate","Stonecutter",4,{"waxed_exposed_copper":1},"s");
  A("waxed_exposed_cut_copper","4 Waxed Exposed Copper",4,{"waxed_exposed_copper":4},"c2",[["waxed_exposed_copper",1],["waxed_exposed_copper",1],["waxed_exposed_copper",1],["waxed_exposed_copper",1]]);
  A("waxed_exposed_cut_copper","Stonecutter",4,{"waxed_exposed_copper":1},"s");
  A("waxed_exposed_cut_copper_slab","3 Waxed Exposed Cut Copper",6,{"waxed_exposed_cut_copper":3},"c3",[null,null,null,["waxed_exposed_cut_copper",1],["waxed_exposed_cut_copper",1],["waxed_exposed_cut_copper",1],null,null,null]);
  A("waxed_exposed_cut_copper_slab","Stonecutter (Waxed Exposed Copper)",8,{"waxed_exposed_copper":1},"s");
  A("waxed_exposed_cut_copper_slab","Stonecutter (Waxed Exposed Cut Copper)",2,{"waxed_exposed_cut_copper":1},"s");
  A("waxed_exposed_cut_copper_stairs","6 Waxed Exposed Cut Copper",4,{"waxed_exposed_cut_copper":6},"c3",[["waxed_exposed_cut_copper",1],null,null,["waxed_exposed_cut_copper",1],["waxed_exposed_cut_copper",1],null,["waxed_exposed_cut_copper",1],["waxed_exposed_cut_copper",1],["waxed_exposed_cut_copper",1]]);
  A("waxed_exposed_cut_copper_stairs","Stonecutter (Waxed Exposed Copper)",4,{"waxed_exposed_copper":1},"s");
  A("waxed_exposed_cut_copper_stairs","Stonecutter (Waxed Exposed Cut Copper)",1,{"waxed_exposed_cut_copper":1},"s");
  A("waxed_oxidized_chiseled_copper","Stonecutter (Waxed Oxidized Copper)",4,{"waxed_oxidized_copper":1},"s");
  A("waxed_oxidized_chiseled_copper","Stonecutter (Waxed Oxidized Cut Copper)",1,{"waxed_oxidized_cut_copper":1},"s");
  A("waxed_oxidized_copper_bulb","3 Waxed Oxidized Copper, 1 Blaze Rod, 1 Redstone Dust",4,{"waxed_oxidized_copper":3,"blaze_rod":1,"redstone":1},"c3",[null,["waxed_oxidized_copper",1],null,["waxed_oxidized_copper",1],["blaze_rod",1],["waxed_oxidized_copper",1],null,["redstone",1],null]);
  A("waxed_oxidized_copper_grate","4 Waxed Oxidized Copper",4,{"waxed_oxidized_copper":4},"c3",[null,["waxed_oxidized_copper",1],null,["waxed_oxidized_copper",1],null,["waxed_oxidized_copper",1],null,["waxed_oxidized_copper",1],null]);
  A("waxed_oxidized_copper_grate","Stonecutter",4,{"waxed_oxidized_copper":1},"s");
  A("waxed_oxidized_cut_copper","4 Waxed Oxidized Copper",4,{"waxed_oxidized_copper":4},"c2",[["waxed_oxidized_copper",1],["waxed_oxidized_copper",1],["waxed_oxidized_copper",1],["waxed_oxidized_copper",1]]);
  A("waxed_oxidized_cut_copper","Stonecutter",4,{"waxed_oxidized_copper":1},"s");
  A("waxed_oxidized_cut_copper_slab","3 Waxed Oxidized Cut Copper",6,{"waxed_oxidized_cut_copper":3},"c3",[null,null,null,["waxed_oxidized_cut_copper",1],["waxed_oxidized_cut_copper",1],["waxed_oxidized_cut_copper",1],null,null,null]);
  A("waxed_oxidized_cut_copper_slab","Stonecutter (Waxed Oxidized Copper)",8,{"waxed_oxidized_copper":1},"s");
  A("waxed_oxidized_cut_copper_slab","Stonecutter (Waxed Oxidized Cut Copper)",2,{"waxed_oxidized_cut_copper":1},"s");
  A("waxed_oxidized_cut_copper_stairs","6 Waxed Oxidized Cut Copper",4,{"waxed_oxidized_cut_copper":6},"c3",[["waxed_oxidized_cut_copper",1],null,null,["waxed_oxidized_cut_copper",1],["waxed_oxidized_cut_copper",1],null,["waxed_oxidized_cut_copper",1],["waxed_oxidized_cut_copper",1],["waxed_oxidized_cut_copper",1]]);
  A("waxed_oxidized_cut_copper_stairs","Stonecutter (Waxed Oxidized Copper)",4,{"waxed_oxidized_copper":1},"s");
  A("waxed_oxidized_cut_copper_stairs","Stonecutter (Waxed Oxidized Cut Copper)",1,{"waxed_oxidized_cut_copper":1},"s");
  A("waxed_weathered_chiseled_copper","Stonecutter (Waxed Weathered Copper)",4,{"waxed_weathered_copper":1},"s");
  A("waxed_weathered_chiseled_copper","Stonecutter (Waxed Weathered Cut Copper)",1,{"waxed_weathered_cut_copper":1},"s");
  A("waxed_weathered_copper_bulb","3 Waxed Weathered Copper, 1 Blaze Rod, 1 Redstone Dust",4,{"waxed_weathered_copper":3,"blaze_rod":1,"redstone":1},"c3",[null,["waxed_weathered_copper",1],null,["waxed_weathered_copper",1],["blaze_rod",1],["waxed_weathered_copper",1],null,["redstone",1],null]);
  A("waxed_weathered_copper_grate","4 Waxed Weathered Copper",4,{"waxed_weathered_copper":4},"c3",[null,["waxed_weathered_copper",1],null,["waxed_weathered_copper",1],null,["waxed_weathered_copper",1],null,["waxed_weathered_copper",1],null]);
  A("waxed_weathered_copper_grate","Stonecutter",4,{"waxed_weathered_copper":1},"s");
  A("waxed_weathered_cut_copper","4 Waxed Weathered Copper",4,{"waxed_weathered_copper":4},"c2",[["waxed_weathered_copper",1],["waxed_weathered_copper",1],["waxed_weathered_copper",1],["waxed_weathered_copper",1]]);
  A("waxed_weathered_cut_copper","Stonecutter",4,{"waxed_weathered_copper":1},"s");
  A("waxed_weathered_cut_copper_slab","3 Waxed Weathered Cut Copper",6,{"waxed_weathered_cut_copper":3},"c3",[null,null,null,["waxed_weathered_cut_copper",1],["waxed_weathered_cut_copper",1],["waxed_weathered_cut_copper",1],null,null,null]);
  A("waxed_weathered_cut_copper_slab","Stonecutter (Waxed Weathered Copper)",8,{"waxed_weathered_copper":1},"s");
  A("waxed_weathered_cut_copper_slab","Stonecutter (Waxed Weathered Cut Copper)",2,{"waxed_weathered_cut_copper":1},"s");
  A("waxed_weathered_cut_copper_stairs","6 Waxed Weathered Cut Copper",4,{"waxed_weathered_cut_copper":6},"c3",[["waxed_weathered_cut_copper",1],null,null,["waxed_weathered_cut_copper",1],["waxed_weathered_cut_copper",1],null,["waxed_weathered_cut_copper",1],["waxed_weathered_cut_copper",1],["waxed_weathered_cut_copper",1]]);
  A("waxed_weathered_cut_copper_stairs","Stonecutter (Waxed Weathered Copper)",4,{"waxed_weathered_copper":1},"s");
  A("waxed_weathered_cut_copper_stairs","Stonecutter (Waxed Weathered Cut Copper)",1,{"waxed_weathered_cut_copper":1},"s");
  A("wayfinder_armor_trim_smithing_template","7 Diamond, 1 Wayfinder Armor Trim Smithing Template, 1 Terracotta",2,{"diamond":7,"wayfinder_armor_trim_smithing_template":1,"terracotta":1},"c3",[["diamond",1],["wayfinder_armor_trim_smithing_template",1],["diamond",1],["diamond",1],["terracotta",1],["diamond",1],["diamond",1],["diamond",1],["diamond",1]]);
  A("weathered_chiseled_copper","2 Weathered Cut Copper Slab",1,{"weathered_cut_copper_slab":2},"c2",[["weathered_cut_copper_slab",1],null,["weathered_cut_copper_slab",1],null]);
  A("weathered_chiseled_copper","Stonecutter (Weathered Copper)",4,{"weathered_copper":1},"s");
  A("weathered_chiseled_copper","Stonecutter (Weathered Cut Copper)",1,{"weathered_cut_copper":1},"s");
  A("weathered_copper_bulb","3 Weathered Copper, 1 Blaze Rod, 1 Redstone Dust",4,{"weathered_copper":3,"blaze_rod":1,"redstone":1},"c3",[null,["weathered_copper",1],null,["weathered_copper",1],["blaze_rod",1],["weathered_copper",1],null,["redstone",1],null]);
  A("weathered_copper_grate","4 Weathered Copper",4,{"weathered_copper":4},"c3",[null,["weathered_copper",1],null,["weathered_copper",1],null,["weathered_copper",1],null,["weathered_copper",1],null]);
  A("weathered_copper_grate","Stonecutter",4,{"weathered_copper":1},"s");
  A("weathered_cut_copper","4 Weathered Copper",4,{"weathered_copper":4},"c2",[["weathered_copper",1],["weathered_copper",1],["weathered_copper",1],["weathered_copper",1]]);
  A("weathered_cut_copper","Stonecutter",4,{"weathered_copper":1},"s");
  A("weathered_cut_copper_slab","3 Weathered Cut Copper",6,{"weathered_cut_copper":3},"c3",[null,null,null,["weathered_cut_copper",1],["weathered_cut_copper",1],["weathered_cut_copper",1],null,null,null]);
  A("weathered_cut_copper_slab","Stonecutter (Weathered Copper)",8,{"weathered_copper":1},"s");
  A("weathered_cut_copper_slab","Stonecutter (Weathered Cut Copper)",2,{"weathered_cut_copper":1},"s");
  A("weathered_cut_copper_stairs","6 Weathered Cut Copper",4,{"weathered_cut_copper":6},"c3",[["weathered_cut_copper",1],null,null,["weathered_cut_copper",1],["weathered_cut_copper",1],null,["weathered_cut_copper",1],["weathered_cut_copper",1],["weathered_cut_copper",1]]);
  A("weathered_cut_copper_stairs","Stonecutter (Weathered Copper)",4,{"weathered_copper":1},"s");
  A("weathered_cut_copper_stairs","Stonecutter (Weathered Cut Copper)",1,{"weathered_cut_copper":1},"s");
  A("wheat","1 Hay Bale",9,{"hay_bale":1});
  A("white_stained_glass_pane","8 Glass Pane, 1 White Dye",8,{"glass_pane":8,"white_dye":1},"c3",[["glass_pane",1],["glass_pane",1],["glass_pane",1],["glass_pane",1],["white_dye",1],["glass_pane",1],["glass_pane",1],["glass_pane",1],["glass_pane",1]]);
  A("wild_armor_trim_smithing_template","7 Diamond, 1 Wild Armor Trim Smithing Template, 1 Mossy Cobblestone",2,{"diamond":7,"wild_armor_trim_smithing_template":1,"mossy_cobblestone":1},"c3",[["diamond",1],["wild_armor_trim_smithing_template",1],["diamond",1],["diamond",1],["mossy_cobblestone",1],["diamond",1],["diamond",1],["diamond",1],["diamond",1]]);
  A("yellow_dye","1 Golden Dandelion",1,{"golden_dandelion":1});
  A("yellow_dye","1 Wildflowers",1,{"wildflowers":1});
  A("yellow_stained_glass_pane","8 Glass Pane, 1 Yellow Dye",8,{"glass_pane":8,"yellow_dye":1},"c3",[["glass_pane",1],["glass_pane",1],["glass_pane",1],["glass_pane",1],["yellow_dye",1],["glass_pane",1],["glass_pane",1],["glass_pane",1],["glass_pane",1]]);
  // dyeing: any coloured bed / carpet / cushion / harness / wool slab / wool stairs + a dye (shown from the white one)
  ["orange","magenta","light_blue","yellow","lime","pink","gray","light_gray","cyan","purple","blue","brown","green","red","black"].forEach(c=>
    ["bed","carpet","cushion","harness","wool_slab","wool_stairs"].forEach(k=>{const b=I["white_"+k],dy=I[c+"_dye"];if(!b||!dy)return;
      A(c+"_"+k,b.name+" + "+dy.name,1,{["white_"+k]:1,[c+"_dye"]:1})}));
  // stonecutter first on every item that has one (as in recipe set v2; the copper family keeps its Weathers / Honeycomb default), then flag looping recipes
  touched.forEach(id=>{const it=I[id];if(!/copper/.test(id)&&it.rec.length>1&&it.rec[0].t!=="r"&&it.rec.some(r=>r.t==="s"))it.rec=it.rec.filter(r=>r.t==="s").concat(it.rec.filter(r=>r.t!=="s"))});
  touched.forEach(id=>I[id].rec.forEach(r=>{if(!added.has(r))return;
    if(Object.keys(r.in).some(k=>k===id||(I[k].rec||[]).some(q=>q.t!=="r"&&q.in&&q.in[id])))r.cy=true}));
  // 3. recipe grids: the real in-game shape of every shaped recipe (before this, recipes without a saved grid were filled in reading order)
  // [item, recipe number, label, type, pattern rows joined by a line break, key]
  [
  ["acacia_boat",0,"5 Planks","c3","# #\n###",{"#":"acacia_planks"}],
  ["acacia_hanging_sign",0,"6 Stripped Logs + 2 Chains","c3","X X\n###\n###",{"X":"iron_chain","#":"stripped_acacia_log"}],
  ["acacia_shelf",0,"6 Stripped Logs","c3","###\n   \n###",{"#":"stripped_acacia_log"}],
  ["acacia_sign",0,"6 Planks + Stick","c3","###\n###\n X ",{"#":"acacia_planks","X":"stick"}],
  ["activator_rail",0,"6 Iron, 2 Sticks, Redstone Torch","c3","XSX\nX#X\nXSX",{"X":"iron_ingot","S":"stick","#":"redstone_torch"}],
  ["anvil",0,"3 Iron Blocks + 4 Ingots","c3","III\n i \niii",{"I":"iron_block","i":"iron_ingot"}],
  ["arrow",0,"Flint, Stick, Feather","c3","X\n#\nY",{"X":"flint","#":"stick","Y":"feather"}],
  ["bamboo_hanging_sign",0,"6 Stripped Logs + 2 Chains","c3","X X\n###\n###",{"X":"iron_chain","#":"stripped_bamboo_block"}],
  ["bamboo_mosaic",0,"2 Bamboo Slabs","c2","#\n#",{"#":"bamboo_slab"}],
  ["bamboo_raft",0,"5 Planks","c3","# #\n###",{"#":"bamboo_planks"}],
  ["bamboo_shelf",0,"6 Stripped Logs","c3","###\n   \n###",{"#":"stripped_bamboo_block"}],
  ["bamboo_sign",0,"6 Planks + Stick","c3","###\n###\n X ",{"#":"bamboo_planks","X":"stick"}],
  ["barrel",0,"6 Oak Planks + 2 Oak Slabs","c3","PSP\nP P\nPSP",{"P":"oak_planks","S":"oak_slab"}],
  ["barrel",1,"6 Oak Planks + 2 Spruce Slabs","c3","PSP\nP P\nPSP",{"P":"oak_planks","S":"spruce_slab"}],
  ["barrel",2,"6 Oak Planks + 2 Birch Slabs","c3","PSP\nP P\nPSP",{"P":"oak_planks","S":"birch_slab"}],
  ["barrel",3,"6 Oak Planks + 2 Jungle Slabs","c3","PSP\nP P\nPSP",{"P":"oak_planks","S":"jungle_slab"}],
  ["barrel",4,"6 Oak Planks + 2 Acacia Slabs","c3","PSP\nP P\nPSP",{"P":"oak_planks","S":"acacia_slab"}],
  ["barrel",5,"6 Oak Planks + 2 Dark Oak Slabs","c3","PSP\nP P\nPSP",{"P":"oak_planks","S":"dark_oak_slab"}],
  ["barrel",6,"6 Oak Planks + 2 Mangrove Slabs","c3","PSP\nP P\nPSP",{"P":"oak_planks","S":"mangrove_slab"}],
  ["barrel",7,"6 Oak Planks + 2 Cherry Slabs","c3","PSP\nP P\nPSP",{"P":"oak_planks","S":"cherry_slab"}],
  ["barrel",8,"6 Oak Planks + 2 Pale Oak Slabs","c3","PSP\nP P\nPSP",{"P":"oak_planks","S":"pale_oak_slab"}],
  ["barrel",9,"6 Oak Planks + 2 Bamboo Slabs","c3","PSP\nP P\nPSP",{"P":"oak_planks","S":"bamboo_slab"}],
  ["barrel",10,"6 Oak Planks + 2 Crimson Slabs","c3","PSP\nP P\nPSP",{"P":"oak_planks","S":"crimson_slab"}],
  ["barrel",11,"6 Oak Planks + 2 Warped Slabs","c3","PSP\nP P\nPSP",{"P":"oak_planks","S":"warped_slab"}],
  ["barrel",12,"6 Oak Planks + 2 Poplar Slabs","c3","PSP\nP P\nPSP",{"P":"oak_planks","S":"poplar_slab"}],
  ["barrel",13,"6 Spruce Planks + 2 Oak Slabs","c3","PSP\nP P\nPSP",{"P":"spruce_planks","S":"oak_slab"}],
  ["barrel",14,"6 Spruce Planks + 2 Spruce Slabs","c3","PSP\nP P\nPSP",{"P":"spruce_planks","S":"spruce_slab"}],
  ["barrel",15,"6 Spruce Planks + 2 Birch Slabs","c3","PSP\nP P\nPSP",{"P":"spruce_planks","S":"birch_slab"}],
  ["barrel",16,"6 Spruce Planks + 2 Jungle Slabs","c3","PSP\nP P\nPSP",{"P":"spruce_planks","S":"jungle_slab"}],
  ["barrel",17,"6 Spruce Planks + 2 Acacia Slabs","c3","PSP\nP P\nPSP",{"P":"spruce_planks","S":"acacia_slab"}],
  ["barrel",18,"6 Spruce Planks + 2 Dark Oak Slabs","c3","PSP\nP P\nPSP",{"P":"spruce_planks","S":"dark_oak_slab"}],
  ["barrel",19,"6 Spruce Planks + 2 Mangrove Slabs","c3","PSP\nP P\nPSP",{"P":"spruce_planks","S":"mangrove_slab"}],
  ["barrel",20,"6 Spruce Planks + 2 Cherry Slabs","c3","PSP\nP P\nPSP",{"P":"spruce_planks","S":"cherry_slab"}],
  ["barrel",21,"6 Spruce Planks + 2 Pale Oak Slabs","c3","PSP\nP P\nPSP",{"P":"spruce_planks","S":"pale_oak_slab"}],
  ["barrel",22,"6 Spruce Planks + 2 Bamboo Slabs","c3","PSP\nP P\nPSP",{"P":"spruce_planks","S":"bamboo_slab"}],
  ["barrel",23,"6 Spruce Planks + 2 Crimson Slabs","c3","PSP\nP P\nPSP",{"P":"spruce_planks","S":"crimson_slab"}],
  ["barrel",24,"6 Spruce Planks + 2 Warped Slabs","c3","PSP\nP P\nPSP",{"P":"spruce_planks","S":"warped_slab"}],
  ["barrel",25,"6 Spruce Planks + 2 Poplar Slabs","c3","PSP\nP P\nPSP",{"P":"spruce_planks","S":"poplar_slab"}],
  ["barrel",26,"6 Birch Planks + 2 Oak Slabs","c3","PSP\nP P\nPSP",{"P":"birch_planks","S":"oak_slab"}],
  ["barrel",27,"6 Birch Planks + 2 Spruce Slabs","c3","PSP\nP P\nPSP",{"P":"birch_planks","S":"spruce_slab"}],
  ["barrel",28,"6 Birch Planks + 2 Birch Slabs","c3","PSP\nP P\nPSP",{"P":"birch_planks","S":"birch_slab"}],
  ["barrel",29,"6 Birch Planks + 2 Jungle Slabs","c3","PSP\nP P\nPSP",{"P":"birch_planks","S":"jungle_slab"}],
  ["barrel",30,"6 Birch Planks + 2 Acacia Slabs","c3","PSP\nP P\nPSP",{"P":"birch_planks","S":"acacia_slab"}],
  ["barrel",31,"6 Birch Planks + 2 Dark Oak Slabs","c3","PSP\nP P\nPSP",{"P":"birch_planks","S":"dark_oak_slab"}],
  ["barrel",32,"6 Birch Planks + 2 Mangrove Slabs","c3","PSP\nP P\nPSP",{"P":"birch_planks","S":"mangrove_slab"}],
  ["barrel",33,"6 Birch Planks + 2 Cherry Slabs","c3","PSP\nP P\nPSP",{"P":"birch_planks","S":"cherry_slab"}],
  ["barrel",34,"6 Birch Planks + 2 Pale Oak Slabs","c3","PSP\nP P\nPSP",{"P":"birch_planks","S":"pale_oak_slab"}],
  ["barrel",35,"6 Birch Planks + 2 Bamboo Slabs","c3","PSP\nP P\nPSP",{"P":"birch_planks","S":"bamboo_slab"}],
  ["barrel",36,"6 Birch Planks + 2 Crimson Slabs","c3","PSP\nP P\nPSP",{"P":"birch_planks","S":"crimson_slab"}],
  ["barrel",37,"6 Birch Planks + 2 Warped Slabs","c3","PSP\nP P\nPSP",{"P":"birch_planks","S":"warped_slab"}],
  ["barrel",38,"6 Birch Planks + 2 Poplar Slabs","c3","PSP\nP P\nPSP",{"P":"birch_planks","S":"poplar_slab"}],
  ["barrel",39,"6 Jungle Planks + 2 Oak Slabs","c3","PSP\nP P\nPSP",{"P":"jungle_planks","S":"oak_slab"}],
  ["barrel",40,"6 Jungle Planks + 2 Spruce Slabs","c3","PSP\nP P\nPSP",{"P":"jungle_planks","S":"spruce_slab"}],
  ["barrel",41,"6 Jungle Planks + 2 Birch Slabs","c3","PSP\nP P\nPSP",{"P":"jungle_planks","S":"birch_slab"}],
  ["barrel",42,"6 Jungle Planks + 2 Jungle Slabs","c3","PSP\nP P\nPSP",{"P":"jungle_planks","S":"jungle_slab"}],
  ["barrel",43,"6 Jungle Planks + 2 Acacia Slabs","c3","PSP\nP P\nPSP",{"P":"jungle_planks","S":"acacia_slab"}],
  ["barrel",44,"6 Jungle Planks + 2 Dark Oak Slabs","c3","PSP\nP P\nPSP",{"P":"jungle_planks","S":"dark_oak_slab"}],
  ["barrel",45,"6 Jungle Planks + 2 Mangrove Slabs","c3","PSP\nP P\nPSP",{"P":"jungle_planks","S":"mangrove_slab"}],
  ["barrel",46,"6 Jungle Planks + 2 Cherry Slabs","c3","PSP\nP P\nPSP",{"P":"jungle_planks","S":"cherry_slab"}],
  ["barrel",47,"6 Jungle Planks + 2 Pale Oak Slabs","c3","PSP\nP P\nPSP",{"P":"jungle_planks","S":"pale_oak_slab"}],
  ["barrel",48,"6 Jungle Planks + 2 Bamboo Slabs","c3","PSP\nP P\nPSP",{"P":"jungle_planks","S":"bamboo_slab"}],
  ["barrel",49,"6 Jungle Planks + 2 Crimson Slabs","c3","PSP\nP P\nPSP",{"P":"jungle_planks","S":"crimson_slab"}],
  ["barrel",50,"6 Jungle Planks + 2 Warped Slabs","c3","PSP\nP P\nPSP",{"P":"jungle_planks","S":"warped_slab"}],
  ["barrel",51,"6 Jungle Planks + 2 Poplar Slabs","c3","PSP\nP P\nPSP",{"P":"jungle_planks","S":"poplar_slab"}],
  ["barrel",52,"6 Acacia Planks + 2 Oak Slabs","c3","PSP\nP P\nPSP",{"P":"acacia_planks","S":"oak_slab"}],
  ["barrel",53,"6 Acacia Planks + 2 Spruce Slabs","c3","PSP\nP P\nPSP",{"P":"acacia_planks","S":"spruce_slab"}],
  ["barrel",54,"6 Acacia Planks + 2 Birch Slabs","c3","PSP\nP P\nPSP",{"P":"acacia_planks","S":"birch_slab"}],
  ["barrel",55,"6 Acacia Planks + 2 Jungle Slabs","c3","PSP\nP P\nPSP",{"P":"acacia_planks","S":"jungle_slab"}],
  ["barrel",56,"6 Acacia Planks + 2 Acacia Slabs","c3","PSP\nP P\nPSP",{"P":"acacia_planks","S":"acacia_slab"}],
  ["barrel",57,"6 Acacia Planks + 2 Dark Oak Slabs","c3","PSP\nP P\nPSP",{"P":"acacia_planks","S":"dark_oak_slab"}],
  ["barrel",58,"6 Acacia Planks + 2 Mangrove Slabs","c3","PSP\nP P\nPSP",{"P":"acacia_planks","S":"mangrove_slab"}],
  ["barrel",59,"6 Acacia Planks + 2 Cherry Slabs","c3","PSP\nP P\nPSP",{"P":"acacia_planks","S":"cherry_slab"}],
  ["barrel",60,"6 Acacia Planks + 2 Pale Oak Slabs","c3","PSP\nP P\nPSP",{"P":"acacia_planks","S":"pale_oak_slab"}],
  ["barrel",61,"6 Acacia Planks + 2 Bamboo Slabs","c3","PSP\nP P\nPSP",{"P":"acacia_planks","S":"bamboo_slab"}],
  ["barrel",62,"6 Acacia Planks + 2 Crimson Slabs","c3","PSP\nP P\nPSP",{"P":"acacia_planks","S":"crimson_slab"}],
  ["barrel",63,"6 Acacia Planks + 2 Warped Slabs","c3","PSP\nP P\nPSP",{"P":"acacia_planks","S":"warped_slab"}],
  ["barrel",64,"6 Acacia Planks + 2 Poplar Slabs","c3","PSP\nP P\nPSP",{"P":"acacia_planks","S":"poplar_slab"}],
  ["barrel",65,"6 Dark Oak Planks + 2 Oak Slabs","c3","PSP\nP P\nPSP",{"P":"dark_oak_planks","S":"oak_slab"}],
  ["barrel",66,"6 Dark Oak Planks + 2 Spruce Slabs","c3","PSP\nP P\nPSP",{"P":"dark_oak_planks","S":"spruce_slab"}],
  ["barrel",67,"6 Dark Oak Planks + 2 Birch Slabs","c3","PSP\nP P\nPSP",{"P":"dark_oak_planks","S":"birch_slab"}],
  ["barrel",68,"6 Dark Oak Planks + 2 Jungle Slabs","c3","PSP\nP P\nPSP",{"P":"dark_oak_planks","S":"jungle_slab"}],
  ["barrel",69,"6 Dark Oak Planks + 2 Acacia Slabs","c3","PSP\nP P\nPSP",{"P":"dark_oak_planks","S":"acacia_slab"}],
  ["barrel",70,"6 Dark Oak Planks + 2 Dark Oak Slabs","c3","PSP\nP P\nPSP",{"P":"dark_oak_planks","S":"dark_oak_slab"}],
  ["barrel",71,"6 Dark Oak Planks + 2 Mangrove Slabs","c3","PSP\nP P\nPSP",{"P":"dark_oak_planks","S":"mangrove_slab"}],
  ["barrel",72,"6 Dark Oak Planks + 2 Cherry Slabs","c3","PSP\nP P\nPSP",{"P":"dark_oak_planks","S":"cherry_slab"}],
  ["barrel",73,"6 Dark Oak Planks + 2 Pale Oak Slabs","c3","PSP\nP P\nPSP",{"P":"dark_oak_planks","S":"pale_oak_slab"}],
  ["barrel",74,"6 Dark Oak Planks + 2 Bamboo Slabs","c3","PSP\nP P\nPSP",{"P":"dark_oak_planks","S":"bamboo_slab"}],
  ["barrel",75,"6 Dark Oak Planks + 2 Crimson Slabs","c3","PSP\nP P\nPSP",{"P":"dark_oak_planks","S":"crimson_slab"}],
  ["barrel",76,"6 Dark Oak Planks + 2 Warped Slabs","c3","PSP\nP P\nPSP",{"P":"dark_oak_planks","S":"warped_slab"}],
  ["barrel",77,"6 Dark Oak Planks + 2 Poplar Slabs","c3","PSP\nP P\nPSP",{"P":"dark_oak_planks","S":"poplar_slab"}],
  ["barrel",78,"6 Mangrove Planks + 2 Oak Slabs","c3","PSP\nP P\nPSP",{"P":"mangrove_planks","S":"oak_slab"}],
  ["barrel",79,"6 Mangrove Planks + 2 Spruce Slabs","c3","PSP\nP P\nPSP",{"P":"mangrove_planks","S":"spruce_slab"}],
  ["barrel",80,"6 Mangrove Planks + 2 Birch Slabs","c3","PSP\nP P\nPSP",{"P":"mangrove_planks","S":"birch_slab"}],
  ["barrel",81,"6 Mangrove Planks + 2 Jungle Slabs","c3","PSP\nP P\nPSP",{"P":"mangrove_planks","S":"jungle_slab"}],
  ["barrel",82,"6 Mangrove Planks + 2 Acacia Slabs","c3","PSP\nP P\nPSP",{"P":"mangrove_planks","S":"acacia_slab"}],
  ["barrel",83,"6 Mangrove Planks + 2 Dark Oak Slabs","c3","PSP\nP P\nPSP",{"P":"mangrove_planks","S":"dark_oak_slab"}],
  ["barrel",84,"6 Mangrove Planks + 2 Mangrove Slabs","c3","PSP\nP P\nPSP",{"P":"mangrove_planks","S":"mangrove_slab"}],
  ["barrel",85,"6 Mangrove Planks + 2 Cherry Slabs","c3","PSP\nP P\nPSP",{"P":"mangrove_planks","S":"cherry_slab"}],
  ["barrel",86,"6 Mangrove Planks + 2 Pale Oak Slabs","c3","PSP\nP P\nPSP",{"P":"mangrove_planks","S":"pale_oak_slab"}],
  ["barrel",87,"6 Mangrove Planks + 2 Bamboo Slabs","c3","PSP\nP P\nPSP",{"P":"mangrove_planks","S":"bamboo_slab"}],
  ["barrel",88,"6 Mangrove Planks + 2 Crimson Slabs","c3","PSP\nP P\nPSP",{"P":"mangrove_planks","S":"crimson_slab"}],
  ["barrel",89,"6 Mangrove Planks + 2 Warped Slabs","c3","PSP\nP P\nPSP",{"P":"mangrove_planks","S":"warped_slab"}],
  ["barrel",90,"6 Mangrove Planks + 2 Poplar Slabs","c3","PSP\nP P\nPSP",{"P":"mangrove_planks","S":"poplar_slab"}],
  ["barrel",91,"6 Cherry Planks + 2 Oak Slabs","c3","PSP\nP P\nPSP",{"P":"cherry_planks","S":"oak_slab"}],
  ["barrel",92,"6 Cherry Planks + 2 Spruce Slabs","c3","PSP\nP P\nPSP",{"P":"cherry_planks","S":"spruce_slab"}],
  ["barrel",93,"6 Cherry Planks + 2 Birch Slabs","c3","PSP\nP P\nPSP",{"P":"cherry_planks","S":"birch_slab"}],
  ["barrel",94,"6 Cherry Planks + 2 Jungle Slabs","c3","PSP\nP P\nPSP",{"P":"cherry_planks","S":"jungle_slab"}],
  ["barrel",95,"6 Cherry Planks + 2 Acacia Slabs","c3","PSP\nP P\nPSP",{"P":"cherry_planks","S":"acacia_slab"}],
  ["barrel",96,"6 Cherry Planks + 2 Dark Oak Slabs","c3","PSP\nP P\nPSP",{"P":"cherry_planks","S":"dark_oak_slab"}],
  ["barrel",97,"6 Cherry Planks + 2 Mangrove Slabs","c3","PSP\nP P\nPSP",{"P":"cherry_planks","S":"mangrove_slab"}],
  ["barrel",98,"6 Cherry Planks + 2 Cherry Slabs","c3","PSP\nP P\nPSP",{"P":"cherry_planks","S":"cherry_slab"}],
  ["barrel",99,"6 Cherry Planks + 2 Pale Oak Slabs","c3","PSP\nP P\nPSP",{"P":"cherry_planks","S":"pale_oak_slab"}],
  ["barrel",100,"6 Cherry Planks + 2 Bamboo Slabs","c3","PSP\nP P\nPSP",{"P":"cherry_planks","S":"bamboo_slab"}],
  ["barrel",101,"6 Cherry Planks + 2 Crimson Slabs","c3","PSP\nP P\nPSP",{"P":"cherry_planks","S":"crimson_slab"}],
  ["barrel",102,"6 Cherry Planks + 2 Warped Slabs","c3","PSP\nP P\nPSP",{"P":"cherry_planks","S":"warped_slab"}],
  ["barrel",103,"6 Cherry Planks + 2 Poplar Slabs","c3","PSP\nP P\nPSP",{"P":"cherry_planks","S":"poplar_slab"}],
  ["barrel",104,"6 Pale Oak Planks + 2 Oak Slabs","c3","PSP\nP P\nPSP",{"P":"pale_oak_planks","S":"oak_slab"}],
  ["barrel",105,"6 Pale Oak Planks + 2 Spruce Slabs","c3","PSP\nP P\nPSP",{"P":"pale_oak_planks","S":"spruce_slab"}],
  ["barrel",106,"6 Pale Oak Planks + 2 Birch Slabs","c3","PSP\nP P\nPSP",{"P":"pale_oak_planks","S":"birch_slab"}],
  ["barrel",107,"6 Pale Oak Planks + 2 Jungle Slabs","c3","PSP\nP P\nPSP",{"P":"pale_oak_planks","S":"jungle_slab"}],
  ["barrel",108,"6 Pale Oak Planks + 2 Acacia Slabs","c3","PSP\nP P\nPSP",{"P":"pale_oak_planks","S":"acacia_slab"}],
  ["barrel",109,"6 Pale Oak Planks + 2 Dark Oak Slabs","c3","PSP\nP P\nPSP",{"P":"pale_oak_planks","S":"dark_oak_slab"}],
  ["barrel",110,"6 Pale Oak Planks + 2 Mangrove Slabs","c3","PSP\nP P\nPSP",{"P":"pale_oak_planks","S":"mangrove_slab"}],
  ["barrel",111,"6 Pale Oak Planks + 2 Cherry Slabs","c3","PSP\nP P\nPSP",{"P":"pale_oak_planks","S":"cherry_slab"}],
  ["barrel",112,"6 Pale Oak Planks + 2 Pale Oak Slabs","c3","PSP\nP P\nPSP",{"P":"pale_oak_planks","S":"pale_oak_slab"}],
  ["barrel",113,"6 Pale Oak Planks + 2 Bamboo Slabs","c3","PSP\nP P\nPSP",{"P":"pale_oak_planks","S":"bamboo_slab"}],
  ["barrel",114,"6 Pale Oak Planks + 2 Crimson Slabs","c3","PSP\nP P\nPSP",{"P":"pale_oak_planks","S":"crimson_slab"}],
  ["barrel",115,"6 Pale Oak Planks + 2 Warped Slabs","c3","PSP\nP P\nPSP",{"P":"pale_oak_planks","S":"warped_slab"}],
  ["barrel",116,"6 Pale Oak Planks + 2 Poplar Slabs","c3","PSP\nP P\nPSP",{"P":"pale_oak_planks","S":"poplar_slab"}],
  ["barrel",117,"6 Bamboo Planks + 2 Oak Slabs","c3","PSP\nP P\nPSP",{"P":"bamboo_planks","S":"oak_slab"}],
  ["barrel",118,"6 Bamboo Planks + 2 Spruce Slabs","c3","PSP\nP P\nPSP",{"P":"bamboo_planks","S":"spruce_slab"}],
  ["barrel",119,"6 Bamboo Planks + 2 Birch Slabs","c3","PSP\nP P\nPSP",{"P":"bamboo_planks","S":"birch_slab"}],
  ["barrel",120,"6 Bamboo Planks + 2 Jungle Slabs","c3","PSP\nP P\nPSP",{"P":"bamboo_planks","S":"jungle_slab"}],
  ["barrel",121,"6 Bamboo Planks + 2 Acacia Slabs","c3","PSP\nP P\nPSP",{"P":"bamboo_planks","S":"acacia_slab"}],
  ["barrel",122,"6 Bamboo Planks + 2 Dark Oak Slabs","c3","PSP\nP P\nPSP",{"P":"bamboo_planks","S":"dark_oak_slab"}],
  ["barrel",123,"6 Bamboo Planks + 2 Mangrove Slabs","c3","PSP\nP P\nPSP",{"P":"bamboo_planks","S":"mangrove_slab"}],
  ["barrel",124,"6 Bamboo Planks + 2 Cherry Slabs","c3","PSP\nP P\nPSP",{"P":"bamboo_planks","S":"cherry_slab"}],
  ["barrel",125,"6 Bamboo Planks + 2 Pale Oak Slabs","c3","PSP\nP P\nPSP",{"P":"bamboo_planks","S":"pale_oak_slab"}],
  ["barrel",126,"6 Bamboo Planks + 2 Bamboo Slabs","c3","PSP\nP P\nPSP",{"P":"bamboo_planks","S":"bamboo_slab"}],
  ["barrel",127,"6 Bamboo Planks + 2 Crimson Slabs","c3","PSP\nP P\nPSP",{"P":"bamboo_planks","S":"crimson_slab"}],
  ["barrel",128,"6 Bamboo Planks + 2 Warped Slabs","c3","PSP\nP P\nPSP",{"P":"bamboo_planks","S":"warped_slab"}],
  ["barrel",129,"6 Bamboo Planks + 2 Poplar Slabs","c3","PSP\nP P\nPSP",{"P":"bamboo_planks","S":"poplar_slab"}],
  ["barrel",130,"6 Crimson Planks + 2 Oak Slabs","c3","PSP\nP P\nPSP",{"P":"crimson_planks","S":"oak_slab"}],
  ["barrel",131,"6 Crimson Planks + 2 Spruce Slabs","c3","PSP\nP P\nPSP",{"P":"crimson_planks","S":"spruce_slab"}],
  ["barrel",132,"6 Crimson Planks + 2 Birch Slabs","c3","PSP\nP P\nPSP",{"P":"crimson_planks","S":"birch_slab"}],
  ["barrel",133,"6 Crimson Planks + 2 Jungle Slabs","c3","PSP\nP P\nPSP",{"P":"crimson_planks","S":"jungle_slab"}],
  ["barrel",134,"6 Crimson Planks + 2 Acacia Slabs","c3","PSP\nP P\nPSP",{"P":"crimson_planks","S":"acacia_slab"}],
  ["barrel",135,"6 Crimson Planks + 2 Dark Oak Slabs","c3","PSP\nP P\nPSP",{"P":"crimson_planks","S":"dark_oak_slab"}],
  ["barrel",136,"6 Crimson Planks + 2 Mangrove Slabs","c3","PSP\nP P\nPSP",{"P":"crimson_planks","S":"mangrove_slab"}],
  ["barrel",137,"6 Crimson Planks + 2 Cherry Slabs","c3","PSP\nP P\nPSP",{"P":"crimson_planks","S":"cherry_slab"}],
  ["barrel",138,"6 Crimson Planks + 2 Pale Oak Slabs","c3","PSP\nP P\nPSP",{"P":"crimson_planks","S":"pale_oak_slab"}],
  ["barrel",139,"6 Crimson Planks + 2 Bamboo Slabs","c3","PSP\nP P\nPSP",{"P":"crimson_planks","S":"bamboo_slab"}],
  ["barrel",140,"6 Crimson Planks + 2 Crimson Slabs","c3","PSP\nP P\nPSP",{"P":"crimson_planks","S":"crimson_slab"}],
  ["barrel",141,"6 Crimson Planks + 2 Warped Slabs","c3","PSP\nP P\nPSP",{"P":"crimson_planks","S":"warped_slab"}],
  ["barrel",142,"6 Crimson Planks + 2 Poplar Slabs","c3","PSP\nP P\nPSP",{"P":"crimson_planks","S":"poplar_slab"}],
  ["barrel",143,"6 Warped Planks + 2 Oak Slabs","c3","PSP\nP P\nPSP",{"P":"warped_planks","S":"oak_slab"}],
  ["barrel",144,"6 Warped Planks + 2 Spruce Slabs","c3","PSP\nP P\nPSP",{"P":"warped_planks","S":"spruce_slab"}],
  ["barrel",145,"6 Warped Planks + 2 Birch Slabs","c3","PSP\nP P\nPSP",{"P":"warped_planks","S":"birch_slab"}],
  ["barrel",146,"6 Warped Planks + 2 Jungle Slabs","c3","PSP\nP P\nPSP",{"P":"warped_planks","S":"jungle_slab"}],
  ["barrel",147,"6 Warped Planks + 2 Acacia Slabs","c3","PSP\nP P\nPSP",{"P":"warped_planks","S":"acacia_slab"}],
  ["barrel",148,"6 Warped Planks + 2 Dark Oak Slabs","c3","PSP\nP P\nPSP",{"P":"warped_planks","S":"dark_oak_slab"}],
  ["barrel",149,"6 Warped Planks + 2 Mangrove Slabs","c3","PSP\nP P\nPSP",{"P":"warped_planks","S":"mangrove_slab"}],
  ["barrel",150,"6 Warped Planks + 2 Cherry Slabs","c3","PSP\nP P\nPSP",{"P":"warped_planks","S":"cherry_slab"}],
  ["barrel",151,"6 Warped Planks + 2 Pale Oak Slabs","c3","PSP\nP P\nPSP",{"P":"warped_planks","S":"pale_oak_slab"}],
  ["barrel",152,"6 Warped Planks + 2 Bamboo Slabs","c3","PSP\nP P\nPSP",{"P":"warped_planks","S":"bamboo_slab"}],
  ["barrel",153,"6 Warped Planks + 2 Crimson Slabs","c3","PSP\nP P\nPSP",{"P":"warped_planks","S":"crimson_slab"}],
  ["barrel",154,"6 Warped Planks + 2 Warped Slabs","c3","PSP\nP P\nPSP",{"P":"warped_planks","S":"warped_slab"}],
  ["barrel",155,"6 Warped Planks + 2 Poplar Slabs","c3","PSP\nP P\nPSP",{"P":"warped_planks","S":"poplar_slab"}],
  ["barrel",156,"6 Poplar Planks + 2 Oak Slabs","c3","PSP\nP P\nPSP",{"P":"poplar_planks","S":"oak_slab"}],
  ["barrel",157,"6 Poplar Planks + 2 Spruce Slabs","c3","PSP\nP P\nPSP",{"P":"poplar_planks","S":"spruce_slab"}],
  ["barrel",158,"6 Poplar Planks + 2 Birch Slabs","c3","PSP\nP P\nPSP",{"P":"poplar_planks","S":"birch_slab"}],
  ["barrel",159,"6 Poplar Planks + 2 Jungle Slabs","c3","PSP\nP P\nPSP",{"P":"poplar_planks","S":"jungle_slab"}],
  ["barrel",160,"6 Poplar Planks + 2 Acacia Slabs","c3","PSP\nP P\nPSP",{"P":"poplar_planks","S":"acacia_slab"}],
  ["barrel",161,"6 Poplar Planks + 2 Dark Oak Slabs","c3","PSP\nP P\nPSP",{"P":"poplar_planks","S":"dark_oak_slab"}],
  ["barrel",162,"6 Poplar Planks + 2 Mangrove Slabs","c3","PSP\nP P\nPSP",{"P":"poplar_planks","S":"mangrove_slab"}],
  ["barrel",163,"6 Poplar Planks + 2 Cherry Slabs","c3","PSP\nP P\nPSP",{"P":"poplar_planks","S":"cherry_slab"}],
  ["barrel",164,"6 Poplar Planks + 2 Pale Oak Slabs","c3","PSP\nP P\nPSP",{"P":"poplar_planks","S":"pale_oak_slab"}],
  ["barrel",165,"6 Poplar Planks + 2 Bamboo Slabs","c3","PSP\nP P\nPSP",{"P":"poplar_planks","S":"bamboo_slab"}],
  ["barrel",166,"6 Poplar Planks + 2 Crimson Slabs","c3","PSP\nP P\nPSP",{"P":"poplar_planks","S":"crimson_slab"}],
  ["barrel",167,"6 Poplar Planks + 2 Warped Slabs","c3","PSP\nP P\nPSP",{"P":"poplar_planks","S":"warped_slab"}],
  ["barrel",168,"6 Poplar Planks + 2 Poplar Slabs","c3","PSP\nP P\nPSP",{"P":"poplar_planks","S":"poplar_slab"}],
  ["beacon",0,"5 Glass, 3 Obsidian, Nether Star","c3","GGG\nGSG\nOOO",{"G":"glass","S":"nether_star","O":"obsidian"}],
  ["beehive",0,"6 Oak Planks + 3 Honeycomb","c3","PPP\nHHH\nPPP",{"P":"oak_planks","H":"honeycomb"}],
  ["beehive",1,"6 Spruce Planks + 3 Honeycomb","c3","PPP\nHHH\nPPP",{"P":"spruce_planks","H":"honeycomb"}],
  ["beehive",2,"6 Birch Planks + 3 Honeycomb","c3","PPP\nHHH\nPPP",{"P":"birch_planks","H":"honeycomb"}],
  ["beehive",3,"6 Jungle Planks + 3 Honeycomb","c3","PPP\nHHH\nPPP",{"P":"jungle_planks","H":"honeycomb"}],
  ["beehive",4,"6 Acacia Planks + 3 Honeycomb","c3","PPP\nHHH\nPPP",{"P":"acacia_planks","H":"honeycomb"}],
  ["beehive",5,"6 Dark Oak Planks + 3 Honeycomb","c3","PPP\nHHH\nPPP",{"P":"dark_oak_planks","H":"honeycomb"}],
  ["beehive",6,"6 Mangrove Planks + 3 Honeycomb","c3","PPP\nHHH\nPPP",{"P":"mangrove_planks","H":"honeycomb"}],
  ["beehive",7,"6 Cherry Planks + 3 Honeycomb","c3","PPP\nHHH\nPPP",{"P":"cherry_planks","H":"honeycomb"}],
  ["beehive",8,"6 Pale Oak Planks + 3 Honeycomb","c3","PPP\nHHH\nPPP",{"P":"pale_oak_planks","H":"honeycomb"}],
  ["beehive",9,"6 Bamboo Planks + 3 Honeycomb","c3","PPP\nHHH\nPPP",{"P":"bamboo_planks","H":"honeycomb"}],
  ["beehive",10,"6 Crimson Planks + 3 Honeycomb","c3","PPP\nHHH\nPPP",{"P":"crimson_planks","H":"honeycomb"}],
  ["beehive",11,"6 Warped Planks + 3 Honeycomb","c3","PPP\nHHH\nPPP",{"P":"warped_planks","H":"honeycomb"}],
  ["beehive",12,"6 Poplar Planks + 3 Honeycomb","c3","PPP\nHHH\nPPP",{"P":"poplar_planks","H":"honeycomb"}],
  ["birch_boat",0,"5 Planks","c3","# #\n###",{"#":"birch_planks"}],
  ["birch_hanging_sign",0,"6 Stripped Logs + 2 Chains","c3","X X\n###\n###",{"X":"iron_chain","#":"stripped_birch_log"}],
  ["birch_shelf",0,"6 Stripped Logs","c3","###\n   \n###",{"#":"stripped_birch_log"}],
  ["birch_sign",0,"6 Planks + Stick","c3","###\n###\n X ",{"#":"birch_planks","X":"stick"}],
  ["black_banner",0,"6 Black Wool + Stick","c3","###\n###\n | ",{"#":"black_wool","|":"stick"}],
  ["black_harness",0,"3 Leather, 2 Glass, Wool","c3","LLL\nG#G",{"L":"leather","G":"glass","#":"black_wool"}],
  ["black_stained_glass",0,"8 Glass + Dye","c3","###\n#X#\n###",{"#":"glass","X":"black_dye"}],
  ["black_terracotta",0,"8 Terracotta + Dye","c3","###\n#X#\n###",{"#":"terracotta","X":"black_dye"}],
  ["blast_furnace",0,"5 Iron, Furnace, 3 Smooth Stone","c3","III\nIXI\n###",{"I":"iron_ingot","X":"furnace","#":"smooth_stone"}],
  ["blue_banner",0,"6 Blue Wool + Stick","c3","###\n###\n | ",{"#":"blue_wool","|":"stick"}],
  ["blue_harness",0,"3 Leather, 2 Glass, Wool","c3","LLL\nG#G",{"L":"leather","G":"glass","#":"blue_wool"}],
  ["blue_stained_glass",0,"8 Glass + Dye","c3","###\n#X#\n###",{"#":"glass","X":"blue_dye"}],
  ["blue_terracotta",0,"8 Terracotta + Dye","c3","###\n#X#\n###",{"#":"terracotta","X":"blue_dye"}],
  ["bookshelf",0,"6 Oak Planks + 3 Books","c3","###\nXXX\n###",{"#":"oak_planks","X":"book"}],
  ["bookshelf",1,"6 Spruce Planks + 3 Books","c3","###\nXXX\n###",{"#":"spruce_planks","X":"book"}],
  ["bookshelf",2,"6 Birch Planks + 3 Books","c3","###\nXXX\n###",{"#":"birch_planks","X":"book"}],
  ["bookshelf",3,"6 Jungle Planks + 3 Books","c3","###\nXXX\n###",{"#":"jungle_planks","X":"book"}],
  ["bookshelf",4,"6 Acacia Planks + 3 Books","c3","###\nXXX\n###",{"#":"acacia_planks","X":"book"}],
  ["bookshelf",5,"6 Dark Oak Planks + 3 Books","c3","###\nXXX\n###",{"#":"dark_oak_planks","X":"book"}],
  ["bookshelf",6,"6 Mangrove Planks + 3 Books","c3","###\nXXX\n###",{"#":"mangrove_planks","X":"book"}],
  ["bookshelf",7,"6 Cherry Planks + 3 Books","c3","###\nXXX\n###",{"#":"cherry_planks","X":"book"}],
  ["bookshelf",8,"6 Pale Oak Planks + 3 Books","c3","###\nXXX\n###",{"#":"pale_oak_planks","X":"book"}],
  ["bookshelf",9,"6 Bamboo Planks + 3 Books","c3","###\nXXX\n###",{"#":"bamboo_planks","X":"book"}],
  ["bookshelf",10,"6 Crimson Planks + 3 Books","c3","###\nXXX\n###",{"#":"crimson_planks","X":"book"}],
  ["bookshelf",11,"6 Warped Planks + 3 Books","c3","###\nXXX\n###",{"#":"warped_planks","X":"book"}],
  ["bookshelf",12,"6 Poplar Planks + 3 Books","c3","###\nXXX\n###",{"#":"poplar_planks","X":"book"}],
  ["bow",0,"3 Sticks, 3 String","c3"," #X\n# X\n #X",{"#":"stick","X":"string"}],
  ["bowl",0,"3 Oak Planks","c3","# #\n # ",{"#":"oak_planks"}],
  ["bowl",1,"3 Spruce Planks","c3","# #\n # ",{"#":"spruce_planks"}],
  ["bowl",2,"3 Birch Planks","c3","# #\n # ",{"#":"birch_planks"}],
  ["bowl",3,"3 Jungle Planks","c3","# #\n # ",{"#":"jungle_planks"}],
  ["bowl",4,"3 Acacia Planks","c3","# #\n # ",{"#":"acacia_planks"}],
  ["bowl",5,"3 Dark Oak Planks","c3","# #\n # ",{"#":"dark_oak_planks"}],
  ["bowl",6,"3 Mangrove Planks","c3","# #\n # ",{"#":"mangrove_planks"}],
  ["bowl",7,"3 Cherry Planks","c3","# #\n # ",{"#":"cherry_planks"}],
  ["bowl",8,"3 Pale Oak Planks","c3","# #\n # ",{"#":"pale_oak_planks"}],
  ["bowl",9,"3 Bamboo Planks","c3","# #\n # ",{"#":"bamboo_planks"}],
  ["bowl",10,"3 Crimson Planks","c3","# #\n # ",{"#":"crimson_planks"}],
  ["bowl",11,"3 Warped Planks","c3","# #\n # ",{"#":"warped_planks"}],
  ["bowl",12,"3 Poplar Planks","c3","# #\n # ",{"#":"poplar_planks"}],
  ["brewing_stand",0,"Blaze Rod + 3 Cobblestone","c3"," B \n###",{"B":"blaze_rod","#":"cobblestone"}],
  ["brown_banner",0,"6 Brown Wool + Stick","c3","###\n###\n | ",{"#":"brown_wool","|":"stick"}],
  ["brown_harness",0,"3 Leather, 2 Glass, Wool","c3","LLL\nG#G",{"L":"leather","G":"glass","#":"brown_wool"}],
  ["brown_stained_glass",0,"8 Glass + Dye","c3","###\n#X#\n###",{"#":"glass","X":"brown_dye"}],
  ["brown_terracotta",0,"8 Terracotta + Dye","c3","###\n#X#\n###",{"#":"terracotta","X":"brown_dye"}],
  ["brush",0,"Feather, Copper, Stick","c3","X\n#\nI",{"X":"feather","#":"copper_ingot","I":"stick"}],
  ["bucket",0,"3 Iron","c3","# #\n # ",{"#":"iron_ingot"}],
  ["bundle",0,"String + Leather","c2","-\n#",{"-":"string","#":"leather"}],
  ["cake",0,"3 Milk, 2 Sugar, Egg, 3 Wheat","c3","AAA\nBEB\nCCC",{"A":"milk_bucket","B":"sugar","E":"egg","C":"wheat"}],
  ["calibrated_sculk_sensor",0,"Sculk Sensor + 3 Amethyst Shards","c3","   \n # \n#X#",{"#":"amethyst_shard","X":"sculk_sensor"}],
  ["campfire",0,"3 Sticks, Coal, 3 Oak Logs","c3"," S \nSCS\nLLL",{"S":"stick","C":"coal","L":"oak_log"}],
  ["campfire",1,"3 Sticks, Coal, 3 Spruce Logs","c3"," S \nSCS\nLLL",{"S":"stick","C":"coal","L":"spruce_log"}],
  ["campfire",2,"3 Sticks, Coal, 3 Birch Logs","c3"," S \nSCS\nLLL",{"S":"stick","C":"coal","L":"birch_log"}],
  ["campfire",3,"3 Sticks, Coal, 3 Jungle Logs","c3"," S \nSCS\nLLL",{"S":"stick","C":"coal","L":"jungle_log"}],
  ["campfire",4,"3 Sticks, Coal, 3 Acacia Logs","c3"," S \nSCS\nLLL",{"S":"stick","C":"coal","L":"acacia_log"}],
  ["campfire",5,"3 Sticks, Coal, 3 Dark Oak Logs","c3"," S \nSCS\nLLL",{"S":"stick","C":"coal","L":"dark_oak_log"}],
  ["campfire",6,"3 Sticks, Coal, 3 Mangrove Logs","c3"," S \nSCS\nLLL",{"S":"stick","C":"coal","L":"mangrove_log"}],
  ["campfire",7,"3 Sticks, Coal, 3 Cherry Logs","c3"," S \nSCS\nLLL",{"S":"stick","C":"coal","L":"cherry_log"}],
  ["campfire",8,"3 Sticks, Coal, 3 Pale Oak Logs","c3"," S \nSCS\nLLL",{"S":"stick","C":"coal","L":"pale_oak_log"}],
  ["campfire",9,"3 Sticks, Coal, 3 Poplar Logs","c3"," S \nSCS\nLLL",{"S":"stick","C":"coal","L":"poplar_log"}],
  ["campfire",10,"3 Sticks, Coal, 3 Oak Wood","c3"," S \nSCS\nLLL",{"S":"stick","C":"coal","L":"oak_wood"}],
  ["campfire",11,"3 Sticks, Coal, 3 Spruce Wood","c3"," S \nSCS\nLLL",{"S":"stick","C":"coal","L":"spruce_wood"}],
  ["campfire",12,"3 Sticks, Coal, 3 Birch Wood","c3"," S \nSCS\nLLL",{"S":"stick","C":"coal","L":"birch_wood"}],
  ["campfire",13,"3 Sticks, Coal, 3 Jungle Wood","c3"," S \nSCS\nLLL",{"S":"stick","C":"coal","L":"jungle_wood"}],
  ["campfire",14,"3 Sticks, Coal, 3 Acacia Wood","c3"," S \nSCS\nLLL",{"S":"stick","C":"coal","L":"acacia_wood"}],
  ["campfire",15,"3 Sticks, Coal, 3 Dark Oak Wood","c3"," S \nSCS\nLLL",{"S":"stick","C":"coal","L":"dark_oak_wood"}],
  ["campfire",16,"3 Sticks, Coal, 3 Mangrove Wood","c3"," S \nSCS\nLLL",{"S":"stick","C":"coal","L":"mangrove_wood"}],
  ["campfire",17,"3 Sticks, Coal, 3 Cherry Wood","c3"," S \nSCS\nLLL",{"S":"stick","C":"coal","L":"cherry_wood"}],
  ["campfire",18,"3 Sticks, Coal, 3 Pale Oak Wood","c3"," S \nSCS\nLLL",{"S":"stick","C":"coal","L":"pale_oak_wood"}],
  ["campfire",19,"3 Sticks, Coal, 3 Poplar Wood","c3"," S \nSCS\nLLL",{"S":"stick","C":"coal","L":"poplar_wood"}],
  ["campfire",20,"3 Sticks, Coal, 3 Stripped Oak Logs","c3"," S \nSCS\nLLL",{"S":"stick","C":"coal","L":"stripped_oak_log"}],
  ["campfire",21,"3 Sticks, Coal, 3 Stripped Spruce Logs","c3"," S \nSCS\nLLL",{"S":"stick","C":"coal","L":"stripped_spruce_log"}],
  ["campfire",22,"3 Sticks, Coal, 3 Stripped Birch Logs","c3"," S \nSCS\nLLL",{"S":"stick","C":"coal","L":"stripped_birch_log"}],
  ["campfire",23,"3 Sticks, Coal, 3 Stripped Jungle Logs","c3"," S \nSCS\nLLL",{"S":"stick","C":"coal","L":"stripped_jungle_log"}],
  ["campfire",24,"3 Sticks, Coal, 3 Stripped Acacia Logs","c3"," S \nSCS\nLLL",{"S":"stick","C":"coal","L":"stripped_acacia_log"}],
  ["campfire",25,"3 Sticks, Coal, 3 Stripped Dark Oak Logs","c3"," S \nSCS\nLLL",{"S":"stick","C":"coal","L":"stripped_dark_oak_log"}],
  ["campfire",26,"3 Sticks, Coal, 3 Stripped Mangrove Logs","c3"," S \nSCS\nLLL",{"S":"stick","C":"coal","L":"stripped_mangrove_log"}],
  ["campfire",27,"3 Sticks, Coal, 3 Stripped Cherry Logs","c3"," S \nSCS\nLLL",{"S":"stick","C":"coal","L":"stripped_cherry_log"}],
  ["campfire",28,"3 Sticks, Coal, 3 Stripped Pale Oak Logs","c3"," S \nSCS\nLLL",{"S":"stick","C":"coal","L":"stripped_pale_oak_log"}],
  ["campfire",29,"3 Sticks, Coal, 3 Stripped Poplar Logs","c3"," S \nSCS\nLLL",{"S":"stick","C":"coal","L":"stripped_poplar_log"}],
  ["campfire",30,"3 Sticks, Coal, 3 Stripped Oak Wood","c3"," S \nSCS\nLLL",{"S":"stick","C":"coal","L":"stripped_oak_wood"}],
  ["campfire",31,"3 Sticks, Coal, 3 Stripped Spruce Wood","c3"," S \nSCS\nLLL",{"S":"stick","C":"coal","L":"stripped_spruce_wood"}],
  ["campfire",32,"3 Sticks, Coal, 3 Stripped Birch Wood","c3"," S \nSCS\nLLL",{"S":"stick","C":"coal","L":"stripped_birch_wood"}],
  ["campfire",33,"3 Sticks, Coal, 3 Stripped Jungle Wood","c3"," S \nSCS\nLLL",{"S":"stick","C":"coal","L":"stripped_jungle_wood"}],
  ["campfire",34,"3 Sticks, Coal, 3 Stripped Acacia Wood","c3"," S \nSCS\nLLL",{"S":"stick","C":"coal","L":"stripped_acacia_wood"}],
  ["campfire",35,"3 Sticks, Coal, 3 Stripped Dark Oak Wood","c3"," S \nSCS\nLLL",{"S":"stick","C":"coal","L":"stripped_dark_oak_wood"}],
  ["campfire",36,"3 Sticks, Coal, 3 Stripped Mangrove Wood","c3"," S \nSCS\nLLL",{"S":"stick","C":"coal","L":"stripped_mangrove_wood"}],
  ["campfire",37,"3 Sticks, Coal, 3 Stripped Cherry Wood","c3"," S \nSCS\nLLL",{"S":"stick","C":"coal","L":"stripped_cherry_wood"}],
  ["campfire",38,"3 Sticks, Coal, 3 Stripped Pale Oak Wood","c3"," S \nSCS\nLLL",{"S":"stick","C":"coal","L":"stripped_pale_oak_wood"}],
  ["campfire",39,"3 Sticks, Coal, 3 Stripped Poplar Wood","c3"," S \nSCS\nLLL",{"S":"stick","C":"coal","L":"stripped_poplar_wood"}],
  ["campfire",40,"3 Sticks, Charcoal, 3 Oak Logs","c3"," S \nSCS\nLLL",{"S":"stick","C":"charcoal","L":"oak_log"}],
  ["campfire",41,"3 Sticks, Charcoal, 3 Spruce Logs","c3"," S \nSCS\nLLL",{"S":"stick","C":"charcoal","L":"spruce_log"}],
  ["campfire",42,"3 Sticks, Charcoal, 3 Birch Logs","c3"," S \nSCS\nLLL",{"S":"stick","C":"charcoal","L":"birch_log"}],
  ["campfire",43,"3 Sticks, Charcoal, 3 Jungle Logs","c3"," S \nSCS\nLLL",{"S":"stick","C":"charcoal","L":"jungle_log"}],
  ["campfire",44,"3 Sticks, Charcoal, 3 Acacia Logs","c3"," S \nSCS\nLLL",{"S":"stick","C":"charcoal","L":"acacia_log"}],
  ["campfire",45,"3 Sticks, Charcoal, 3 Dark Oak Logs","c3"," S \nSCS\nLLL",{"S":"stick","C":"charcoal","L":"dark_oak_log"}],
  ["campfire",46,"3 Sticks, Charcoal, 3 Mangrove Logs","c3"," S \nSCS\nLLL",{"S":"stick","C":"charcoal","L":"mangrove_log"}],
  ["campfire",47,"3 Sticks, Charcoal, 3 Cherry Logs","c3"," S \nSCS\nLLL",{"S":"stick","C":"charcoal","L":"cherry_log"}],
  ["campfire",48,"3 Sticks, Charcoal, 3 Pale Oak Logs","c3"," S \nSCS\nLLL",{"S":"stick","C":"charcoal","L":"pale_oak_log"}],
  ["campfire",49,"3 Sticks, Charcoal, 3 Poplar Logs","c3"," S \nSCS\nLLL",{"S":"stick","C":"charcoal","L":"poplar_log"}],
  ["campfire",50,"3 Sticks, Charcoal, 3 Oak Wood","c3"," S \nSCS\nLLL",{"S":"stick","C":"charcoal","L":"oak_wood"}],
  ["campfire",51,"3 Sticks, Charcoal, 3 Spruce Wood","c3"," S \nSCS\nLLL",{"S":"stick","C":"charcoal","L":"spruce_wood"}],
  ["campfire",52,"3 Sticks, Charcoal, 3 Birch Wood","c3"," S \nSCS\nLLL",{"S":"stick","C":"charcoal","L":"birch_wood"}],
  ["campfire",53,"3 Sticks, Charcoal, 3 Jungle Wood","c3"," S \nSCS\nLLL",{"S":"stick","C":"charcoal","L":"jungle_wood"}],
  ["campfire",54,"3 Sticks, Charcoal, 3 Acacia Wood","c3"," S \nSCS\nLLL",{"S":"stick","C":"charcoal","L":"acacia_wood"}],
  ["campfire",55,"3 Sticks, Charcoal, 3 Dark Oak Wood","c3"," S \nSCS\nLLL",{"S":"stick","C":"charcoal","L":"dark_oak_wood"}],
  ["campfire",56,"3 Sticks, Charcoal, 3 Mangrove Wood","c3"," S \nSCS\nLLL",{"S":"stick","C":"charcoal","L":"mangrove_wood"}],
  ["campfire",57,"3 Sticks, Charcoal, 3 Cherry Wood","c3"," S \nSCS\nLLL",{"S":"stick","C":"charcoal","L":"cherry_wood"}],
  ["campfire",58,"3 Sticks, Charcoal, 3 Pale Oak Wood","c3"," S \nSCS\nLLL",{"S":"stick","C":"charcoal","L":"pale_oak_wood"}],
  ["campfire",59,"3 Sticks, Charcoal, 3 Poplar Wood","c3"," S \nSCS\nLLL",{"S":"stick","C":"charcoal","L":"poplar_wood"}],
  ["campfire",60,"3 Sticks, Charcoal, 3 Stripped Oak Logs","c3"," S \nSCS\nLLL",{"S":"stick","C":"charcoal","L":"stripped_oak_log"}],
  ["campfire",61,"3 Sticks, Charcoal, 3 Stripped Spruce Logs","c3"," S \nSCS\nLLL",{"S":"stick","C":"charcoal","L":"stripped_spruce_log"}],
  ["campfire",62,"3 Sticks, Charcoal, 3 Stripped Birch Logs","c3"," S \nSCS\nLLL",{"S":"stick","C":"charcoal","L":"stripped_birch_log"}],
  ["campfire",63,"3 Sticks, Charcoal, 3 Stripped Jungle Logs","c3"," S \nSCS\nLLL",{"S":"stick","C":"charcoal","L":"stripped_jungle_log"}],
  ["campfire",64,"3 Sticks, Charcoal, 3 Stripped Acacia Logs","c3"," S \nSCS\nLLL",{"S":"stick","C":"charcoal","L":"stripped_acacia_log"}],
  ["campfire",65,"3 Sticks, Charcoal, 3 Stripped Dark Oak Logs","c3"," S \nSCS\nLLL",{"S":"stick","C":"charcoal","L":"stripped_dark_oak_log"}],
  ["campfire",66,"3 Sticks, Charcoal, 3 Stripped Mangrove Logs","c3"," S \nSCS\nLLL",{"S":"stick","C":"charcoal","L":"stripped_mangrove_log"}],
  ["campfire",67,"3 Sticks, Charcoal, 3 Stripped Cherry Logs","c3"," S \nSCS\nLLL",{"S":"stick","C":"charcoal","L":"stripped_cherry_log"}],
  ["campfire",68,"3 Sticks, Charcoal, 3 Stripped Pale Oak Logs","c3"," S \nSCS\nLLL",{"S":"stick","C":"charcoal","L":"stripped_pale_oak_log"}],
  ["campfire",69,"3 Sticks, Charcoal, 3 Stripped Poplar Logs","c3"," S \nSCS\nLLL",{"S":"stick","C":"charcoal","L":"stripped_poplar_log"}],
  ["campfire",70,"3 Sticks, Charcoal, 3 Stripped Oak Wood","c3"," S \nSCS\nLLL",{"S":"stick","C":"charcoal","L":"stripped_oak_wood"}],
  ["campfire",71,"3 Sticks, Charcoal, 3 Stripped Spruce Wood","c3"," S \nSCS\nLLL",{"S":"stick","C":"charcoal","L":"stripped_spruce_wood"}],
  ["campfire",72,"3 Sticks, Charcoal, 3 Stripped Birch Wood","c3"," S \nSCS\nLLL",{"S":"stick","C":"charcoal","L":"stripped_birch_wood"}],
  ["campfire",73,"3 Sticks, Charcoal, 3 Stripped Jungle Wood","c3"," S \nSCS\nLLL",{"S":"stick","C":"charcoal","L":"stripped_jungle_wood"}],
  ["campfire",74,"3 Sticks, Charcoal, 3 Stripped Acacia Wood","c3"," S \nSCS\nLLL",{"S":"stick","C":"charcoal","L":"stripped_acacia_wood"}],
  ["campfire",75,"3 Sticks, Charcoal, 3 Stripped Dark Oak Wood","c3"," S \nSCS\nLLL",{"S":"stick","C":"charcoal","L":"stripped_dark_oak_wood"}],
  ["campfire",76,"3 Sticks, Charcoal, 3 Stripped Mangrove Wood","c3"," S \nSCS\nLLL",{"S":"stick","C":"charcoal","L":"stripped_mangrove_wood"}],
  ["campfire",77,"3 Sticks, Charcoal, 3 Stripped Cherry Wood","c3"," S \nSCS\nLLL",{"S":"stick","C":"charcoal","L":"stripped_cherry_wood"}],
  ["campfire",78,"3 Sticks, Charcoal, 3 Stripped Pale Oak Wood","c3"," S \nSCS\nLLL",{"S":"stick","C":"charcoal","L":"stripped_pale_oak_wood"}],
  ["campfire",79,"3 Sticks, Charcoal, 3 Stripped Poplar Wood","c3"," S \nSCS\nLLL",{"S":"stick","C":"charcoal","L":"stripped_poplar_wood"}],
  ["candle",0,"String + Honeycomb","c2","S\nH",{"S":"string","H":"honeycomb"}],
  ["carrot_on_a_stick",0,"Fishing Rod + Carrot","c2","# \n X",{"#":"fishing_rod","X":"carrot"}],
  ["cartography_table",0,"2 Paper + 4 Oak Planks","c3","@@\n##\n##",{"@":"paper","#":"oak_planks"}],
  ["cartography_table",1,"2 Paper + 4 Spruce Planks","c3","@@\n##\n##",{"@":"paper","#":"spruce_planks"}],
  ["cartography_table",2,"2 Paper + 4 Birch Planks","c3","@@\n##\n##",{"@":"paper","#":"birch_planks"}],
  ["cartography_table",3,"2 Paper + 4 Jungle Planks","c3","@@\n##\n##",{"@":"paper","#":"jungle_planks"}],
  ["cartography_table",4,"2 Paper + 4 Acacia Planks","c3","@@\n##\n##",{"@":"paper","#":"acacia_planks"}],
  ["cartography_table",5,"2 Paper + 4 Dark Oak Planks","c3","@@\n##\n##",{"@":"paper","#":"dark_oak_planks"}],
  ["cartography_table",6,"2 Paper + 4 Mangrove Planks","c3","@@\n##\n##",{"@":"paper","#":"mangrove_planks"}],
  ["cartography_table",7,"2 Paper + 4 Cherry Planks","c3","@@\n##\n##",{"@":"paper","#":"cherry_planks"}],
  ["cartography_table",8,"2 Paper + 4 Pale Oak Planks","c3","@@\n##\n##",{"@":"paper","#":"pale_oak_planks"}],
  ["cartography_table",9,"2 Paper + 4 Bamboo Planks","c3","@@\n##\n##",{"@":"paper","#":"bamboo_planks"}],
  ["cartography_table",10,"2 Paper + 4 Crimson Planks","c3","@@\n##\n##",{"@":"paper","#":"crimson_planks"}],
  ["cartography_table",11,"2 Paper + 4 Warped Planks","c3","@@\n##\n##",{"@":"paper","#":"warped_planks"}],
  ["cartography_table",12,"2 Paper + 4 Poplar Planks","c3","@@\n##\n##",{"@":"paper","#":"poplar_planks"}],
  ["cauldron",0,"7 Iron Ingots","c3","# #\n# #\n###",{"#":"iron_ingot"}],
  ["cherry_boat",0,"5 Planks","c3","# #\n###",{"#":"cherry_planks"}],
  ["cherry_hanging_sign",0,"6 Stripped Logs + 2 Chains","c3","X X\n###\n###",{"X":"iron_chain","#":"stripped_cherry_log"}],
  ["cherry_shelf",0,"6 Stripped Logs","c3","###\n   \n###",{"#":"stripped_cherry_log"}],
  ["cherry_sign",0,"6 Planks + Stick","c3","###\n###\n X ",{"#":"cherry_planks","X":"stick"}],
  ["chest",0,"8 Oak Planks","c3","###\n# #\n###",{"#":"oak_planks"}],
  ["chest",1,"8 Spruce Planks","c3","###\n# #\n###",{"#":"spruce_planks"}],
  ["chest",2,"8 Birch Planks","c3","###\n# #\n###",{"#":"birch_planks"}],
  ["chest",3,"8 Jungle Planks","c3","###\n# #\n###",{"#":"jungle_planks"}],
  ["chest",4,"8 Acacia Planks","c3","###\n# #\n###",{"#":"acacia_planks"}],
  ["chest",5,"8 Dark Oak Planks","c3","###\n# #\n###",{"#":"dark_oak_planks"}],
  ["chest",6,"8 Mangrove Planks","c3","###\n# #\n###",{"#":"mangrove_planks"}],
  ["chest",7,"8 Cherry Planks","c3","###\n# #\n###",{"#":"cherry_planks"}],
  ["chest",8,"8 Pale Oak Planks","c3","###\n# #\n###",{"#":"pale_oak_planks"}],
  ["chest",9,"8 Bamboo Planks","c3","###\n# #\n###",{"#":"bamboo_planks"}],
  ["chest",10,"8 Crimson Planks","c3","###\n# #\n###",{"#":"crimson_planks"}],
  ["chest",11,"8 Warped Planks","c3","###\n# #\n###",{"#":"warped_planks"}],
  ["chest",12,"8 Poplar Planks","c3","###\n# #\n###",{"#":"poplar_planks"}],
  ["chiseled_bookshelf",0,"6 Oak Planks + 3 Oak Slabs","c3","###\nXXX\n###",{"#":"oak_planks","X":"oak_slab"}],
  ["chiseled_bookshelf",1,"6 Oak Planks + 3 Spruce Slabs","c3","###\nXXX\n###",{"#":"oak_planks","X":"spruce_slab"}],
  ["chiseled_bookshelf",2,"6 Oak Planks + 3 Birch Slabs","c3","###\nXXX\n###",{"#":"oak_planks","X":"birch_slab"}],
  ["chiseled_bookshelf",3,"6 Oak Planks + 3 Jungle Slabs","c3","###\nXXX\n###",{"#":"oak_planks","X":"jungle_slab"}],
  ["chiseled_bookshelf",4,"6 Oak Planks + 3 Acacia Slabs","c3","###\nXXX\n###",{"#":"oak_planks","X":"acacia_slab"}],
  ["chiseled_bookshelf",5,"6 Oak Planks + 3 Dark Oak Slabs","c3","###\nXXX\n###",{"#":"oak_planks","X":"dark_oak_slab"}],
  ["chiseled_bookshelf",6,"6 Oak Planks + 3 Mangrove Slabs","c3","###\nXXX\n###",{"#":"oak_planks","X":"mangrove_slab"}],
  ["chiseled_bookshelf",7,"6 Oak Planks + 3 Cherry Slabs","c3","###\nXXX\n###",{"#":"oak_planks","X":"cherry_slab"}],
  ["chiseled_bookshelf",8,"6 Oak Planks + 3 Pale Oak Slabs","c3","###\nXXX\n###",{"#":"oak_planks","X":"pale_oak_slab"}],
  ["chiseled_bookshelf",9,"6 Oak Planks + 3 Bamboo Slabs","c3","###\nXXX\n###",{"#":"oak_planks","X":"bamboo_slab"}],
  ["chiseled_bookshelf",10,"6 Oak Planks + 3 Crimson Slabs","c3","###\nXXX\n###",{"#":"oak_planks","X":"crimson_slab"}],
  ["chiseled_bookshelf",11,"6 Oak Planks + 3 Warped Slabs","c3","###\nXXX\n###",{"#":"oak_planks","X":"warped_slab"}],
  ["chiseled_bookshelf",12,"6 Oak Planks + 3 Poplar Slabs","c3","###\nXXX\n###",{"#":"oak_planks","X":"poplar_slab"}],
  ["chiseled_bookshelf",13,"6 Spruce Planks + 3 Oak Slabs","c3","###\nXXX\n###",{"#":"spruce_planks","X":"oak_slab"}],
  ["chiseled_bookshelf",14,"6 Spruce Planks + 3 Spruce Slabs","c3","###\nXXX\n###",{"#":"spruce_planks","X":"spruce_slab"}],
  ["chiseled_bookshelf",15,"6 Spruce Planks + 3 Birch Slabs","c3","###\nXXX\n###",{"#":"spruce_planks","X":"birch_slab"}],
  ["chiseled_bookshelf",16,"6 Spruce Planks + 3 Jungle Slabs","c3","###\nXXX\n###",{"#":"spruce_planks","X":"jungle_slab"}],
  ["chiseled_bookshelf",17,"6 Spruce Planks + 3 Acacia Slabs","c3","###\nXXX\n###",{"#":"spruce_planks","X":"acacia_slab"}],
  ["chiseled_bookshelf",18,"6 Spruce Planks + 3 Dark Oak Slabs","c3","###\nXXX\n###",{"#":"spruce_planks","X":"dark_oak_slab"}],
  ["chiseled_bookshelf",19,"6 Spruce Planks + 3 Mangrove Slabs","c3","###\nXXX\n###",{"#":"spruce_planks","X":"mangrove_slab"}],
  ["chiseled_bookshelf",20,"6 Spruce Planks + 3 Cherry Slabs","c3","###\nXXX\n###",{"#":"spruce_planks","X":"cherry_slab"}],
  ["chiseled_bookshelf",21,"6 Spruce Planks + 3 Pale Oak Slabs","c3","###\nXXX\n###",{"#":"spruce_planks","X":"pale_oak_slab"}],
  ["chiseled_bookshelf",22,"6 Spruce Planks + 3 Bamboo Slabs","c3","###\nXXX\n###",{"#":"spruce_planks","X":"bamboo_slab"}],
  ["chiseled_bookshelf",23,"6 Spruce Planks + 3 Crimson Slabs","c3","###\nXXX\n###",{"#":"spruce_planks","X":"crimson_slab"}],
  ["chiseled_bookshelf",24,"6 Spruce Planks + 3 Warped Slabs","c3","###\nXXX\n###",{"#":"spruce_planks","X":"warped_slab"}],
  ["chiseled_bookshelf",25,"6 Spruce Planks + 3 Poplar Slabs","c3","###\nXXX\n###",{"#":"spruce_planks","X":"poplar_slab"}],
  ["chiseled_bookshelf",26,"6 Birch Planks + 3 Oak Slabs","c3","###\nXXX\n###",{"#":"birch_planks","X":"oak_slab"}],
  ["chiseled_bookshelf",27,"6 Birch Planks + 3 Spruce Slabs","c3","###\nXXX\n###",{"#":"birch_planks","X":"spruce_slab"}],
  ["chiseled_bookshelf",28,"6 Birch Planks + 3 Birch Slabs","c3","###\nXXX\n###",{"#":"birch_planks","X":"birch_slab"}],
  ["chiseled_bookshelf",29,"6 Birch Planks + 3 Jungle Slabs","c3","###\nXXX\n###",{"#":"birch_planks","X":"jungle_slab"}],
  ["chiseled_bookshelf",30,"6 Birch Planks + 3 Acacia Slabs","c3","###\nXXX\n###",{"#":"birch_planks","X":"acacia_slab"}],
  ["chiseled_bookshelf",31,"6 Birch Planks + 3 Dark Oak Slabs","c3","###\nXXX\n###",{"#":"birch_planks","X":"dark_oak_slab"}],
  ["chiseled_bookshelf",32,"6 Birch Planks + 3 Mangrove Slabs","c3","###\nXXX\n###",{"#":"birch_planks","X":"mangrove_slab"}],
  ["chiseled_bookshelf",33,"6 Birch Planks + 3 Cherry Slabs","c3","###\nXXX\n###",{"#":"birch_planks","X":"cherry_slab"}],
  ["chiseled_bookshelf",34,"6 Birch Planks + 3 Pale Oak Slabs","c3","###\nXXX\n###",{"#":"birch_planks","X":"pale_oak_slab"}],
  ["chiseled_bookshelf",35,"6 Birch Planks + 3 Bamboo Slabs","c3","###\nXXX\n###",{"#":"birch_planks","X":"bamboo_slab"}],
  ["chiseled_bookshelf",36,"6 Birch Planks + 3 Crimson Slabs","c3","###\nXXX\n###",{"#":"birch_planks","X":"crimson_slab"}],
  ["chiseled_bookshelf",37,"6 Birch Planks + 3 Warped Slabs","c3","###\nXXX\n###",{"#":"birch_planks","X":"warped_slab"}],
  ["chiseled_bookshelf",38,"6 Birch Planks + 3 Poplar Slabs","c3","###\nXXX\n###",{"#":"birch_planks","X":"poplar_slab"}],
  ["chiseled_bookshelf",39,"6 Jungle Planks + 3 Oak Slabs","c3","###\nXXX\n###",{"#":"jungle_planks","X":"oak_slab"}],
  ["chiseled_bookshelf",40,"6 Jungle Planks + 3 Spruce Slabs","c3","###\nXXX\n###",{"#":"jungle_planks","X":"spruce_slab"}],
  ["chiseled_bookshelf",41,"6 Jungle Planks + 3 Birch Slabs","c3","###\nXXX\n###",{"#":"jungle_planks","X":"birch_slab"}],
  ["chiseled_bookshelf",42,"6 Jungle Planks + 3 Jungle Slabs","c3","###\nXXX\n###",{"#":"jungle_planks","X":"jungle_slab"}],
  ["chiseled_bookshelf",43,"6 Jungle Planks + 3 Acacia Slabs","c3","###\nXXX\n###",{"#":"jungle_planks","X":"acacia_slab"}],
  ["chiseled_bookshelf",44,"6 Jungle Planks + 3 Dark Oak Slabs","c3","###\nXXX\n###",{"#":"jungle_planks","X":"dark_oak_slab"}],
  ["chiseled_bookshelf",45,"6 Jungle Planks + 3 Mangrove Slabs","c3","###\nXXX\n###",{"#":"jungle_planks","X":"mangrove_slab"}],
  ["chiseled_bookshelf",46,"6 Jungle Planks + 3 Cherry Slabs","c3","###\nXXX\n###",{"#":"jungle_planks","X":"cherry_slab"}],
  ["chiseled_bookshelf",47,"6 Jungle Planks + 3 Pale Oak Slabs","c3","###\nXXX\n###",{"#":"jungle_planks","X":"pale_oak_slab"}],
  ["chiseled_bookshelf",48,"6 Jungle Planks + 3 Bamboo Slabs","c3","###\nXXX\n###",{"#":"jungle_planks","X":"bamboo_slab"}],
  ["chiseled_bookshelf",49,"6 Jungle Planks + 3 Crimson Slabs","c3","###\nXXX\n###",{"#":"jungle_planks","X":"crimson_slab"}],
  ["chiseled_bookshelf",50,"6 Jungle Planks + 3 Warped Slabs","c3","###\nXXX\n###",{"#":"jungle_planks","X":"warped_slab"}],
  ["chiseled_bookshelf",51,"6 Jungle Planks + 3 Poplar Slabs","c3","###\nXXX\n###",{"#":"jungle_planks","X":"poplar_slab"}],
  ["chiseled_bookshelf",52,"6 Acacia Planks + 3 Oak Slabs","c3","###\nXXX\n###",{"#":"acacia_planks","X":"oak_slab"}],
  ["chiseled_bookshelf",53,"6 Acacia Planks + 3 Spruce Slabs","c3","###\nXXX\n###",{"#":"acacia_planks","X":"spruce_slab"}],
  ["chiseled_bookshelf",54,"6 Acacia Planks + 3 Birch Slabs","c3","###\nXXX\n###",{"#":"acacia_planks","X":"birch_slab"}],
  ["chiseled_bookshelf",55,"6 Acacia Planks + 3 Jungle Slabs","c3","###\nXXX\n###",{"#":"acacia_planks","X":"jungle_slab"}],
  ["chiseled_bookshelf",56,"6 Acacia Planks + 3 Acacia Slabs","c3","###\nXXX\n###",{"#":"acacia_planks","X":"acacia_slab"}],
  ["chiseled_bookshelf",57,"6 Acacia Planks + 3 Dark Oak Slabs","c3","###\nXXX\n###",{"#":"acacia_planks","X":"dark_oak_slab"}],
  ["chiseled_bookshelf",58,"6 Acacia Planks + 3 Mangrove Slabs","c3","###\nXXX\n###",{"#":"acacia_planks","X":"mangrove_slab"}],
  ["chiseled_bookshelf",59,"6 Acacia Planks + 3 Cherry Slabs","c3","###\nXXX\n###",{"#":"acacia_planks","X":"cherry_slab"}],
  ["chiseled_bookshelf",60,"6 Acacia Planks + 3 Pale Oak Slabs","c3","###\nXXX\n###",{"#":"acacia_planks","X":"pale_oak_slab"}],
  ["chiseled_bookshelf",61,"6 Acacia Planks + 3 Bamboo Slabs","c3","###\nXXX\n###",{"#":"acacia_planks","X":"bamboo_slab"}],
  ["chiseled_bookshelf",62,"6 Acacia Planks + 3 Crimson Slabs","c3","###\nXXX\n###",{"#":"acacia_planks","X":"crimson_slab"}],
  ["chiseled_bookshelf",63,"6 Acacia Planks + 3 Warped Slabs","c3","###\nXXX\n###",{"#":"acacia_planks","X":"warped_slab"}],
  ["chiseled_bookshelf",64,"6 Acacia Planks + 3 Poplar Slabs","c3","###\nXXX\n###",{"#":"acacia_planks","X":"poplar_slab"}],
  ["chiseled_bookshelf",65,"6 Dark Oak Planks + 3 Oak Slabs","c3","###\nXXX\n###",{"#":"dark_oak_planks","X":"oak_slab"}],
  ["chiseled_bookshelf",66,"6 Dark Oak Planks + 3 Spruce Slabs","c3","###\nXXX\n###",{"#":"dark_oak_planks","X":"spruce_slab"}],
  ["chiseled_bookshelf",67,"6 Dark Oak Planks + 3 Birch Slabs","c3","###\nXXX\n###",{"#":"dark_oak_planks","X":"birch_slab"}],
  ["chiseled_bookshelf",68,"6 Dark Oak Planks + 3 Jungle Slabs","c3","###\nXXX\n###",{"#":"dark_oak_planks","X":"jungle_slab"}],
  ["chiseled_bookshelf",69,"6 Dark Oak Planks + 3 Acacia Slabs","c3","###\nXXX\n###",{"#":"dark_oak_planks","X":"acacia_slab"}],
  ["chiseled_bookshelf",70,"6 Dark Oak Planks + 3 Dark Oak Slabs","c3","###\nXXX\n###",{"#":"dark_oak_planks","X":"dark_oak_slab"}],
  ["chiseled_bookshelf",71,"6 Dark Oak Planks + 3 Mangrove Slabs","c3","###\nXXX\n###",{"#":"dark_oak_planks","X":"mangrove_slab"}],
  ["chiseled_bookshelf",72,"6 Dark Oak Planks + 3 Cherry Slabs","c3","###\nXXX\n###",{"#":"dark_oak_planks","X":"cherry_slab"}],
  ["chiseled_bookshelf",73,"6 Dark Oak Planks + 3 Pale Oak Slabs","c3","###\nXXX\n###",{"#":"dark_oak_planks","X":"pale_oak_slab"}],
  ["chiseled_bookshelf",74,"6 Dark Oak Planks + 3 Bamboo Slabs","c3","###\nXXX\n###",{"#":"dark_oak_planks","X":"bamboo_slab"}],
  ["chiseled_bookshelf",75,"6 Dark Oak Planks + 3 Crimson Slabs","c3","###\nXXX\n###",{"#":"dark_oak_planks","X":"crimson_slab"}],
  ["chiseled_bookshelf",76,"6 Dark Oak Planks + 3 Warped Slabs","c3","###\nXXX\n###",{"#":"dark_oak_planks","X":"warped_slab"}],
  ["chiseled_bookshelf",77,"6 Dark Oak Planks + 3 Poplar Slabs","c3","###\nXXX\n###",{"#":"dark_oak_planks","X":"poplar_slab"}],
  ["chiseled_bookshelf",78,"6 Mangrove Planks + 3 Oak Slabs","c3","###\nXXX\n###",{"#":"mangrove_planks","X":"oak_slab"}],
  ["chiseled_bookshelf",79,"6 Mangrove Planks + 3 Spruce Slabs","c3","###\nXXX\n###",{"#":"mangrove_planks","X":"spruce_slab"}],
  ["chiseled_bookshelf",80,"6 Mangrove Planks + 3 Birch Slabs","c3","###\nXXX\n###",{"#":"mangrove_planks","X":"birch_slab"}],
  ["chiseled_bookshelf",81,"6 Mangrove Planks + 3 Jungle Slabs","c3","###\nXXX\n###",{"#":"mangrove_planks","X":"jungle_slab"}],
  ["chiseled_bookshelf",82,"6 Mangrove Planks + 3 Acacia Slabs","c3","###\nXXX\n###",{"#":"mangrove_planks","X":"acacia_slab"}],
  ["chiseled_bookshelf",83,"6 Mangrove Planks + 3 Dark Oak Slabs","c3","###\nXXX\n###",{"#":"mangrove_planks","X":"dark_oak_slab"}],
  ["chiseled_bookshelf",84,"6 Mangrove Planks + 3 Mangrove Slabs","c3","###\nXXX\n###",{"#":"mangrove_planks","X":"mangrove_slab"}],
  ["chiseled_bookshelf",85,"6 Mangrove Planks + 3 Cherry Slabs","c3","###\nXXX\n###",{"#":"mangrove_planks","X":"cherry_slab"}],
  ["chiseled_bookshelf",86,"6 Mangrove Planks + 3 Pale Oak Slabs","c3","###\nXXX\n###",{"#":"mangrove_planks","X":"pale_oak_slab"}],
  ["chiseled_bookshelf",87,"6 Mangrove Planks + 3 Bamboo Slabs","c3","###\nXXX\n###",{"#":"mangrove_planks","X":"bamboo_slab"}],
  ["chiseled_bookshelf",88,"6 Mangrove Planks + 3 Crimson Slabs","c3","###\nXXX\n###",{"#":"mangrove_planks","X":"crimson_slab"}],
  ["chiseled_bookshelf",89,"6 Mangrove Planks + 3 Warped Slabs","c3","###\nXXX\n###",{"#":"mangrove_planks","X":"warped_slab"}],
  ["chiseled_bookshelf",90,"6 Mangrove Planks + 3 Poplar Slabs","c3","###\nXXX\n###",{"#":"mangrove_planks","X":"poplar_slab"}],
  ["chiseled_bookshelf",91,"6 Cherry Planks + 3 Oak Slabs","c3","###\nXXX\n###",{"#":"cherry_planks","X":"oak_slab"}],
  ["chiseled_bookshelf",92,"6 Cherry Planks + 3 Spruce Slabs","c3","###\nXXX\n###",{"#":"cherry_planks","X":"spruce_slab"}],
  ["chiseled_bookshelf",93,"6 Cherry Planks + 3 Birch Slabs","c3","###\nXXX\n###",{"#":"cherry_planks","X":"birch_slab"}],
  ["chiseled_bookshelf",94,"6 Cherry Planks + 3 Jungle Slabs","c3","###\nXXX\n###",{"#":"cherry_planks","X":"jungle_slab"}],
  ["chiseled_bookshelf",95,"6 Cherry Planks + 3 Acacia Slabs","c3","###\nXXX\n###",{"#":"cherry_planks","X":"acacia_slab"}],
  ["chiseled_bookshelf",96,"6 Cherry Planks + 3 Dark Oak Slabs","c3","###\nXXX\n###",{"#":"cherry_planks","X":"dark_oak_slab"}],
  ["chiseled_bookshelf",97,"6 Cherry Planks + 3 Mangrove Slabs","c3","###\nXXX\n###",{"#":"cherry_planks","X":"mangrove_slab"}],
  ["chiseled_bookshelf",98,"6 Cherry Planks + 3 Cherry Slabs","c3","###\nXXX\n###",{"#":"cherry_planks","X":"cherry_slab"}],
  ["chiseled_bookshelf",99,"6 Cherry Planks + 3 Pale Oak Slabs","c3","###\nXXX\n###",{"#":"cherry_planks","X":"pale_oak_slab"}],
  ["chiseled_bookshelf",100,"6 Cherry Planks + 3 Bamboo Slabs","c3","###\nXXX\n###",{"#":"cherry_planks","X":"bamboo_slab"}],
  ["chiseled_bookshelf",101,"6 Cherry Planks + 3 Crimson Slabs","c3","###\nXXX\n###",{"#":"cherry_planks","X":"crimson_slab"}],
  ["chiseled_bookshelf",102,"6 Cherry Planks + 3 Warped Slabs","c3","###\nXXX\n###",{"#":"cherry_planks","X":"warped_slab"}],
  ["chiseled_bookshelf",103,"6 Cherry Planks + 3 Poplar Slabs","c3","###\nXXX\n###",{"#":"cherry_planks","X":"poplar_slab"}],
  ["chiseled_bookshelf",104,"6 Pale Oak Planks + 3 Oak Slabs","c3","###\nXXX\n###",{"#":"pale_oak_planks","X":"oak_slab"}],
  ["chiseled_bookshelf",105,"6 Pale Oak Planks + 3 Spruce Slabs","c3","###\nXXX\n###",{"#":"pale_oak_planks","X":"spruce_slab"}],
  ["chiseled_bookshelf",106,"6 Pale Oak Planks + 3 Birch Slabs","c3","###\nXXX\n###",{"#":"pale_oak_planks","X":"birch_slab"}],
  ["chiseled_bookshelf",107,"6 Pale Oak Planks + 3 Jungle Slabs","c3","###\nXXX\n###",{"#":"pale_oak_planks","X":"jungle_slab"}],
  ["chiseled_bookshelf",108,"6 Pale Oak Planks + 3 Acacia Slabs","c3","###\nXXX\n###",{"#":"pale_oak_planks","X":"acacia_slab"}],
  ["chiseled_bookshelf",109,"6 Pale Oak Planks + 3 Dark Oak Slabs","c3","###\nXXX\n###",{"#":"pale_oak_planks","X":"dark_oak_slab"}],
  ["chiseled_bookshelf",110,"6 Pale Oak Planks + 3 Mangrove Slabs","c3","###\nXXX\n###",{"#":"pale_oak_planks","X":"mangrove_slab"}],
  ["chiseled_bookshelf",111,"6 Pale Oak Planks + 3 Cherry Slabs","c3","###\nXXX\n###",{"#":"pale_oak_planks","X":"cherry_slab"}],
  ["chiseled_bookshelf",112,"6 Pale Oak Planks + 3 Pale Oak Slabs","c3","###\nXXX\n###",{"#":"pale_oak_planks","X":"pale_oak_slab"}],
  ["chiseled_bookshelf",113,"6 Pale Oak Planks + 3 Bamboo Slabs","c3","###\nXXX\n###",{"#":"pale_oak_planks","X":"bamboo_slab"}],
  ["chiseled_bookshelf",114,"6 Pale Oak Planks + 3 Crimson Slabs","c3","###\nXXX\n###",{"#":"pale_oak_planks","X":"crimson_slab"}],
  ["chiseled_bookshelf",115,"6 Pale Oak Planks + 3 Warped Slabs","c3","###\nXXX\n###",{"#":"pale_oak_planks","X":"warped_slab"}],
  ["chiseled_bookshelf",116,"6 Pale Oak Planks + 3 Poplar Slabs","c3","###\nXXX\n###",{"#":"pale_oak_planks","X":"poplar_slab"}],
  ["chiseled_bookshelf",117,"6 Bamboo Planks + 3 Oak Slabs","c3","###\nXXX\n###",{"#":"bamboo_planks","X":"oak_slab"}],
  ["chiseled_bookshelf",118,"6 Bamboo Planks + 3 Spruce Slabs","c3","###\nXXX\n###",{"#":"bamboo_planks","X":"spruce_slab"}],
  ["chiseled_bookshelf",119,"6 Bamboo Planks + 3 Birch Slabs","c3","###\nXXX\n###",{"#":"bamboo_planks","X":"birch_slab"}],
  ["chiseled_bookshelf",120,"6 Bamboo Planks + 3 Jungle Slabs","c3","###\nXXX\n###",{"#":"bamboo_planks","X":"jungle_slab"}],
  ["chiseled_bookshelf",121,"6 Bamboo Planks + 3 Acacia Slabs","c3","###\nXXX\n###",{"#":"bamboo_planks","X":"acacia_slab"}],
  ["chiseled_bookshelf",122,"6 Bamboo Planks + 3 Dark Oak Slabs","c3","###\nXXX\n###",{"#":"bamboo_planks","X":"dark_oak_slab"}],
  ["chiseled_bookshelf",123,"6 Bamboo Planks + 3 Mangrove Slabs","c3","###\nXXX\n###",{"#":"bamboo_planks","X":"mangrove_slab"}],
  ["chiseled_bookshelf",124,"6 Bamboo Planks + 3 Cherry Slabs","c3","###\nXXX\n###",{"#":"bamboo_planks","X":"cherry_slab"}],
  ["chiseled_bookshelf",125,"6 Bamboo Planks + 3 Pale Oak Slabs","c3","###\nXXX\n###",{"#":"bamboo_planks","X":"pale_oak_slab"}],
  ["chiseled_bookshelf",126,"6 Bamboo Planks + 3 Bamboo Slabs","c3","###\nXXX\n###",{"#":"bamboo_planks","X":"bamboo_slab"}],
  ["chiseled_bookshelf",127,"6 Bamboo Planks + 3 Crimson Slabs","c3","###\nXXX\n###",{"#":"bamboo_planks","X":"crimson_slab"}],
  ["chiseled_bookshelf",128,"6 Bamboo Planks + 3 Warped Slabs","c3","###\nXXX\n###",{"#":"bamboo_planks","X":"warped_slab"}],
  ["chiseled_bookshelf",129,"6 Bamboo Planks + 3 Poplar Slabs","c3","###\nXXX\n###",{"#":"bamboo_planks","X":"poplar_slab"}],
  ["chiseled_bookshelf",130,"6 Crimson Planks + 3 Oak Slabs","c3","###\nXXX\n###",{"#":"crimson_planks","X":"oak_slab"}],
  ["chiseled_bookshelf",131,"6 Crimson Planks + 3 Spruce Slabs","c3","###\nXXX\n###",{"#":"crimson_planks","X":"spruce_slab"}],
  ["chiseled_bookshelf",132,"6 Crimson Planks + 3 Birch Slabs","c3","###\nXXX\n###",{"#":"crimson_planks","X":"birch_slab"}],
  ["chiseled_bookshelf",133,"6 Crimson Planks + 3 Jungle Slabs","c3","###\nXXX\n###",{"#":"crimson_planks","X":"jungle_slab"}],
  ["chiseled_bookshelf",134,"6 Crimson Planks + 3 Acacia Slabs","c3","###\nXXX\n###",{"#":"crimson_planks","X":"acacia_slab"}],
  ["chiseled_bookshelf",135,"6 Crimson Planks + 3 Dark Oak Slabs","c3","###\nXXX\n###",{"#":"crimson_planks","X":"dark_oak_slab"}],
  ["chiseled_bookshelf",136,"6 Crimson Planks + 3 Mangrove Slabs","c3","###\nXXX\n###",{"#":"crimson_planks","X":"mangrove_slab"}],
  ["chiseled_bookshelf",137,"6 Crimson Planks + 3 Cherry Slabs","c3","###\nXXX\n###",{"#":"crimson_planks","X":"cherry_slab"}],
  ["chiseled_bookshelf",138,"6 Crimson Planks + 3 Pale Oak Slabs","c3","###\nXXX\n###",{"#":"crimson_planks","X":"pale_oak_slab"}],
  ["chiseled_bookshelf",139,"6 Crimson Planks + 3 Bamboo Slabs","c3","###\nXXX\n###",{"#":"crimson_planks","X":"bamboo_slab"}],
  ["chiseled_bookshelf",140,"6 Crimson Planks + 3 Crimson Slabs","c3","###\nXXX\n###",{"#":"crimson_planks","X":"crimson_slab"}],
  ["chiseled_bookshelf",141,"6 Crimson Planks + 3 Warped Slabs","c3","###\nXXX\n###",{"#":"crimson_planks","X":"warped_slab"}],
  ["chiseled_bookshelf",142,"6 Crimson Planks + 3 Poplar Slabs","c3","###\nXXX\n###",{"#":"crimson_planks","X":"poplar_slab"}],
  ["chiseled_bookshelf",143,"6 Warped Planks + 3 Oak Slabs","c3","###\nXXX\n###",{"#":"warped_planks","X":"oak_slab"}],
  ["chiseled_bookshelf",144,"6 Warped Planks + 3 Spruce Slabs","c3","###\nXXX\n###",{"#":"warped_planks","X":"spruce_slab"}],
  ["chiseled_bookshelf",145,"6 Warped Planks + 3 Birch Slabs","c3","###\nXXX\n###",{"#":"warped_planks","X":"birch_slab"}],
  ["chiseled_bookshelf",146,"6 Warped Planks + 3 Jungle Slabs","c3","###\nXXX\n###",{"#":"warped_planks","X":"jungle_slab"}],
  ["chiseled_bookshelf",147,"6 Warped Planks + 3 Acacia Slabs","c3","###\nXXX\n###",{"#":"warped_planks","X":"acacia_slab"}],
  ["chiseled_bookshelf",148,"6 Warped Planks + 3 Dark Oak Slabs","c3","###\nXXX\n###",{"#":"warped_planks","X":"dark_oak_slab"}],
  ["chiseled_bookshelf",149,"6 Warped Planks + 3 Mangrove Slabs","c3","###\nXXX\n###",{"#":"warped_planks","X":"mangrove_slab"}],
  ["chiseled_bookshelf",150,"6 Warped Planks + 3 Cherry Slabs","c3","###\nXXX\n###",{"#":"warped_planks","X":"cherry_slab"}],
  ["chiseled_bookshelf",151,"6 Warped Planks + 3 Pale Oak Slabs","c3","###\nXXX\n###",{"#":"warped_planks","X":"pale_oak_slab"}],
  ["chiseled_bookshelf",152,"6 Warped Planks + 3 Bamboo Slabs","c3","###\nXXX\n###",{"#":"warped_planks","X":"bamboo_slab"}],
  ["chiseled_bookshelf",153,"6 Warped Planks + 3 Crimson Slabs","c3","###\nXXX\n###",{"#":"warped_planks","X":"crimson_slab"}],
  ["chiseled_bookshelf",154,"6 Warped Planks + 3 Warped Slabs","c3","###\nXXX\n###",{"#":"warped_planks","X":"warped_slab"}],
  ["chiseled_bookshelf",155,"6 Warped Planks + 3 Poplar Slabs","c3","###\nXXX\n###",{"#":"warped_planks","X":"poplar_slab"}],
  ["chiseled_bookshelf",156,"6 Poplar Planks + 3 Oak Slabs","c3","###\nXXX\n###",{"#":"poplar_planks","X":"oak_slab"}],
  ["chiseled_bookshelf",157,"6 Poplar Planks + 3 Spruce Slabs","c3","###\nXXX\n###",{"#":"poplar_planks","X":"spruce_slab"}],
  ["chiseled_bookshelf",158,"6 Poplar Planks + 3 Birch Slabs","c3","###\nXXX\n###",{"#":"poplar_planks","X":"birch_slab"}],
  ["chiseled_bookshelf",159,"6 Poplar Planks + 3 Jungle Slabs","c3","###\nXXX\n###",{"#":"poplar_planks","X":"jungle_slab"}],
  ["chiseled_bookshelf",160,"6 Poplar Planks + 3 Acacia Slabs","c3","###\nXXX\n###",{"#":"poplar_planks","X":"acacia_slab"}],
  ["chiseled_bookshelf",161,"6 Poplar Planks + 3 Dark Oak Slabs","c3","###\nXXX\n###",{"#":"poplar_planks","X":"dark_oak_slab"}],
  ["chiseled_bookshelf",162,"6 Poplar Planks + 3 Mangrove Slabs","c3","###\nXXX\n###",{"#":"poplar_planks","X":"mangrove_slab"}],
  ["chiseled_bookshelf",163,"6 Poplar Planks + 3 Cherry Slabs","c3","###\nXXX\n###",{"#":"poplar_planks","X":"cherry_slab"}],
  ["chiseled_bookshelf",164,"6 Poplar Planks + 3 Pale Oak Slabs","c3","###\nXXX\n###",{"#":"poplar_planks","X":"pale_oak_slab"}],
  ["chiseled_bookshelf",165,"6 Poplar Planks + 3 Bamboo Slabs","c3","###\nXXX\n###",{"#":"poplar_planks","X":"bamboo_slab"}],
  ["chiseled_bookshelf",166,"6 Poplar Planks + 3 Crimson Slabs","c3","###\nXXX\n###",{"#":"poplar_planks","X":"crimson_slab"}],
  ["chiseled_bookshelf",167,"6 Poplar Planks + 3 Warped Slabs","c3","###\nXXX\n###",{"#":"poplar_planks","X":"warped_slab"}],
  ["chiseled_bookshelf",168,"6 Poplar Planks + 3 Poplar Slabs","c3","###\nXXX\n###",{"#":"poplar_planks","X":"poplar_slab"}],
  ["chiseled_cinnabar",1,"2 Cinnabar Slabs","c2","#\n#",{"#":"cinnabar_slab"}],
  ["chiseled_sulfur",1,"2 Sulfur Slabs","c2","#\n#",{"#":"sulfur_slab"}],
  ["clock",0,"4 Gold + Redstone","c3"," # \n#X#\n # ",{"#":"gold_ingot","X":"redstone"}],
  ["comparator",0,"3 Torches, Quartz, 3 Stone","c3"," # \n#X#\nIII",{"#":"redstone_torch","X":"quartz","I":"stone"}],
  ["compass",0,"4 Iron + Redstone","c3"," # \n#X#\n # ",{"#":"iron_ingot","X":"redstone"}],
  ["composter",0,"7 Oak Oak Slabs","c3","# #\n# #\n###",{"#":"oak_slab"}],
  ["composter",1,"7 Oak Spruce Slabs","c3","# #\n# #\n###",{"#":"spruce_slab"}],
  ["composter",2,"7 Oak Birch Slabs","c3","# #\n# #\n###",{"#":"birch_slab"}],
  ["composter",3,"7 Oak Jungle Slabs","c3","# #\n# #\n###",{"#":"jungle_slab"}],
  ["composter",4,"7 Oak Acacia Slabs","c3","# #\n# #\n###",{"#":"acacia_slab"}],
  ["composter",5,"7 Oak Dark Oak Slabs","c3","# #\n# #\n###",{"#":"dark_oak_slab"}],
  ["composter",6,"7 Oak Mangrove Slabs","c3","# #\n# #\n###",{"#":"mangrove_slab"}],
  ["composter",7,"7 Oak Cherry Slabs","c3","# #\n# #\n###",{"#":"cherry_slab"}],
  ["composter",8,"7 Oak Pale Oak Slabs","c3","# #\n# #\n###",{"#":"pale_oak_slab"}],
  ["composter",9,"7 Oak Bamboo Slabs","c3","# #\n# #\n###",{"#":"bamboo_slab"}],
  ["composter",10,"7 Oak Crimson Slabs","c3","# #\n# #\n###",{"#":"crimson_slab"}],
  ["composter",11,"7 Oak Warped Slabs","c3","# #\n# #\n###",{"#":"warped_slab"}],
  ["composter",12,"7 Oak Poplar Slabs","c3","# #\n# #\n###",{"#":"poplar_slab"}],
  ["conduit",0,"8 Nautilus Shells + Heart of the Sea","c3","###\n#X#\n###",{"#":"nautilus_shell","X":"heart_of_the_sea"}],
  ["bread",0,"3 Wheat","c3","\n###",{"#":"wheat"}],
  ["paper",0,"3 Sugar Cane","c3","\n###",{"#":"sugar_cane"}],
  ["cookie",0,"2 Wheat, 1 Cocoa","c3","#X#",{"#":"wheat","X":"cocoa"}],
  ["copper_axe",0,"3 Copper, 2 Sticks","c3","XX\nX#\n #",{"X":"copper_ingot","#":"stick"}],
  ["copper_boots",0,"4 Copper Ingots","c3","X X\nX X",{"X":"copper_ingot"}],
  ["copper_bulb",0,"3 Copper Blocks, Blaze Rod, Redstone","c3"," C \nCBC\n R ",{"C":"copper_block","B":"blaze_rod","R":"redstone"}],
  ["copper_chain",0,"Copper Ingot + 2 Nuggets","c3","N\nI\nN",{"N":"copper_nugget","I":"copper_ingot"}],
  ["copper_chest",0,"Chest + 8 Copper Ingots","c3","###\n#X#\n###",{"#":"copper_ingot","X":"chest"}],
  ["copper_chestplate",0,"8 Copper Ingots","c3","X X\nXXX\nXXX",{"X":"copper_ingot"}],
  ["copper_door",0,"6 Copper Ingots","c3","##\n##\n##",{"#":"copper_ingot"}],
  ["copper_grate",1,"4 Blocks of Copper","c3"," M \nM M\n M ",{"M":"copper_block"}],
  ["copper_helmet",0,"5 Copper Ingots","c3","XXX\nX X",{"X":"copper_ingot"}],
  ["copper_hoe",0,"2 Copper, 2 Sticks","c3","XX\n #\n #",{"X":"copper_ingot","#":"stick"}],
  ["copper_lantern",0,"Copper Torch + 8 Copper Nuggets","c3","XXX\nX#X\nXXX",{"X":"copper_nugget","#":"copper_torch"}],
  ["copper_leggings",0,"7 Copper Ingots","c3","XXX\nX X\nX X",{"X":"copper_ingot"}],
  ["copper_pickaxe",0,"3 Copper, 2 Sticks","c3","XXX\n # \n # ",{"X":"copper_ingot","#":"stick"}],
  ["copper_shovel",0,"1 Copper, 2 Sticks","c3","X\n#\n#",{"X":"copper_ingot","#":"stick"}],
  ["copper_spear",0,"1 Copper Ingot, 2 Sticks","c3","  X\n # \n#  ",{"X":"copper_ingot","#":"stick"}],
  ["copper_sword",0,"2 Copper, 1 Stick","c3","X\nX\n#",{"X":"copper_ingot","#":"stick"}],
  ["copper_torch",0,"Nugget, Stick, Coal","c3","C\nX\n#",{"C":"copper_nugget","X":"coal","#":"stick"}],
  ["copper_torch",1,"Nugget, Stick, Charcoal","c3","C\nX\n#",{"C":"copper_nugget","X":"charcoal","#":"stick"}],
  ["crafter",0,"5 Iron, 2 Redstone, Crafting Table, Dropper","c3","###\n#C#\nRDR",{"#":"iron_ingot","C":"crafting_table","R":"redstone","D":"dropper"}],
  ["crimson_hanging_sign",0,"6 Stripped Logs + 2 Chains","c3","X X\n###\n###",{"X":"iron_chain","#":"stripped_crimson_stem"}],
  ["crimson_shelf",0,"6 Stripped Logs","c3","###\n   \n###",{"#":"stripped_crimson_stem"}],
  ["crimson_sign",0,"6 Planks + Stick","c3","###\n###\n X ",{"#":"crimson_planks","X":"stick"}],
  ["crossbow",0,"3 Sticks, 2 String, Iron, Hook","c3","#&#\n~$~\n # ",{"#":"stick","&":"iron_ingot","~":"string","$":"tripwire_hook"}],
  ["cut_copper_stairs",2,"6 Cut Copper","c3","#  \n## \n###",{"#":"cut_copper"}],
  ["cyan_banner",0,"6 Cyan Wool + Stick","c3","###\n###\n | ",{"#":"cyan_wool","|":"stick"}],
  ["cyan_harness",0,"3 Leather, 2 Glass, Wool","c3","LLL\nG#G",{"L":"leather","G":"glass","#":"cyan_wool"}],
  ["cyan_stained_glass",0,"8 Glass + Dye","c3","###\n#X#\n###",{"#":"glass","X":"cyan_dye"}],
  ["cyan_terracotta",0,"8 Terracotta + Dye","c3","###\n#X#\n###",{"#":"terracotta","X":"cyan_dye"}],
  ["dark_oak_boat",0,"5 Planks","c3","# #\n###",{"#":"dark_oak_planks"}],
  ["dark_oak_hanging_sign",0,"6 Stripped Logs + 2 Chains","c3","X X\n###\n###",{"X":"iron_chain","#":"stripped_dark_oak_log"}],
  ["dark_oak_shelf",0,"6 Stripped Logs","c3","###\n   \n###",{"#":"stripped_dark_oak_log"}],
  ["dark_oak_sign",0,"6 Planks + Stick","c3","###\n###\n X ",{"#":"dark_oak_planks","X":"stick"}],
  ["dark_prismarine",0,"8 Shards + Black Dye","c3","SSS\nSIS\nSSS",{"S":"prismarine_shard","I":"black_dye"}],
  ["decorated_pot",0,"4 Bricks","c3"," # \n# #\n # ",{"#":"brick"}],
  ["detector_rail",0,"6 Iron, Pressure Plate, Redstone","c3","X X\nX#X\nXRX",{"X":"iron_ingot","#":"stone_pressure_plate","R":"redstone"}],
  ["diamond_axe",0,"3 Diamond, 2 Sticks","c3","XX\nX#\n #",{"X":"diamond","#":"stick"}],
  ["diamond_boots",0,"4 Diamond","c3","X X\nX X",{"X":"diamond"}],
  ["diamond_chestplate",0,"8 Diamond","c3","X X\nXXX\nXXX",{"X":"diamond"}],
  ["diamond_helmet",0,"5 Diamond","c3","XXX\nX X",{"X":"diamond"}],
  ["diamond_hoe",0,"2 Diamond, 2 Sticks","c3","XX\n #\n #",{"X":"diamond","#":"stick"}],
  ["diamond_leggings",0,"7 Diamond","c3","XXX\nX X\nX X",{"X":"diamond"}],
  ["diamond_pickaxe",0,"3 Diamond, 2 Sticks","c3","XXX\n # \n # ",{"X":"diamond","#":"stick"}],
  ["diamond_shovel",0,"1 Diamond, 2 Sticks","c3","X\n#\n#",{"X":"diamond","#":"stick"}],
  ["diamond_spear",0,"1 Diamond, 2 Sticks","c3","  X\n # \n#  ",{"X":"diamond","#":"stick"}],
  ["diamond_sword",0,"2 Diamond, 1 Stick","c3","X\nX\n#",{"X":"diamond","#":"stick"}],
  ["dispenser",0,"7 Cobblestone, Bow, Redstone","c3","###\n#X#\n#R#",{"#":"cobblestone","X":"bow","R":"redstone"}],
  ["dropper",0,"7 Cobblestone + Redstone","c3","###\n# #\n#R#",{"#":"cobblestone","R":"redstone"}],
  ["gray_harness",0,"3 Leather, 2 Glass, Wool","c3","LLL\nG#G",{"L":"leather","G":"glass","#":"gray_wool"}],
  ["green_harness",0,"3 Leather, 2 Glass, Wool","c3","LLL\nG#G",{"L":"leather","G":"glass","#":"green_wool"}],
  ["light_blue_harness",0,"3 Leather, 2 Glass, Wool","c3","LLL\nG#G",{"L":"leather","G":"glass","#":"light_blue_wool"}],
  ["light_gray_harness",0,"3 Leather, 2 Glass, Wool","c3","LLL\nG#G",{"L":"leather","G":"glass","#":"light_gray_wool"}],
  ["lime_harness",0,"3 Leather, 2 Glass, Wool","c3","LLL\nG#G",{"L":"leather","G":"glass","#":"lime_wool"}],
  ["magenta_harness",0,"3 Leather, 2 Glass, Wool","c3","LLL\nG#G",{"L":"leather","G":"glass","#":"magenta_wool"}],
  ["orange_harness",0,"3 Leather, 2 Glass, Wool","c3","LLL\nG#G",{"L":"leather","G":"glass","#":"orange_wool"}],
  ["pink_harness",0,"3 Leather, 2 Glass, Wool","c3","LLL\nG#G",{"L":"leather","G":"glass","#":"pink_wool"}],
  ["purple_harness",0,"3 Leather, 2 Glass, Wool","c3","LLL\nG#G",{"L":"leather","G":"glass","#":"purple_wool"}],
  ["red_harness",0,"3 Leather, 2 Glass, Wool","c3","LLL\nG#G",{"L":"leather","G":"glass","#":"red_wool"}],
  ["white_harness",0,"3 Leather, 2 Glass, Wool","c3","LLL\nG#G",{"L":"leather","G":"glass","#":"white_wool"}],
  ["yellow_harness",0,"3 Leather, 2 Glass, Wool","c3","LLL\nG#G",{"L":"leather","G":"glass","#":"yellow_wool"}],
  ["enchanting_table",0,"4 Obsidian, 2 Diamond, Book","c3"," B \nD#D\n###",{"B":"book","D":"diamond","#":"obsidian"}],
  ["end_crystal",0,"7 Glass, Eye of Ender, Ghast Tear","c3","GGG\nGEG\nGTG",{"G":"glass","E":"ender_eye","T":"ghast_tear"}],
  ["end_rod",0,"Blaze Rod + Popped Chorus","c2","/\n#",{"/":"blaze_rod","#":"popped_chorus_fruit"}],
  ["ender_chest",0,"8 Obsidian + Eye of Ender","c3","###\n#E#\n###",{"#":"obsidian","E":"ender_eye"}],
  ["fishing_rod",0,"3 Sticks, 2 String","c3","  #\n #X\n# X",{"#":"stick","X":"string"}],
  ["fletching_table",0,"2 Flint + 4 Oak Planks","c3","@@\n##\n##",{"@":"flint","#":"oak_planks"}],
  ["fletching_table",1,"2 Flint + 4 Spruce Planks","c3","@@\n##\n##",{"@":"flint","#":"spruce_planks"}],
  ["fletching_table",2,"2 Flint + 4 Birch Planks","c3","@@\n##\n##",{"@":"flint","#":"birch_planks"}],
  ["fletching_table",3,"2 Flint + 4 Jungle Planks","c3","@@\n##\n##",{"@":"flint","#":"jungle_planks"}],
  ["fletching_table",4,"2 Flint + 4 Acacia Planks","c3","@@\n##\n##",{"@":"flint","#":"acacia_planks"}],
  ["fletching_table",5,"2 Flint + 4 Dark Oak Planks","c3","@@\n##\n##",{"@":"flint","#":"dark_oak_planks"}],
  ["fletching_table",6,"2 Flint + 4 Mangrove Planks","c3","@@\n##\n##",{"@":"flint","#":"mangrove_planks"}],
  ["fletching_table",7,"2 Flint + 4 Cherry Planks","c3","@@\n##\n##",{"@":"flint","#":"cherry_planks"}],
  ["fletching_table",8,"2 Flint + 4 Pale Oak Planks","c3","@@\n##\n##",{"@":"flint","#":"pale_oak_planks"}],
  ["fletching_table",9,"2 Flint + 4 Bamboo Planks","c3","@@\n##\n##",{"@":"flint","#":"bamboo_planks"}],
  ["fletching_table",10,"2 Flint + 4 Crimson Planks","c3","@@\n##\n##",{"@":"flint","#":"crimson_planks"}],
  ["fletching_table",11,"2 Flint + 4 Warped Planks","c3","@@\n##\n##",{"@":"flint","#":"warped_planks"}],
  ["fletching_table",12,"2 Flint + 4 Poplar Planks","c3","@@\n##\n##",{"@":"flint","#":"poplar_planks"}],
  ["flower_pot",0,"3 Bricks","c3","# #\n # ",{"#":"brick"}],
  ["furnace",0,"8 Cobblestone","c3","###\n# #\n###",{"#":"cobblestone"}],
  ["furnace",1,"8 Blackstone","c3","###\n# #\n###",{"#":"blackstone"}],
  ["furnace",2,"8 Cobbled Deepslate","c3","###\n# #\n###",{"#":"cobbled_deepslate"}],
  ["glass_bottle",0,"3 Glass","c3","# #\n # ",{"#":"glass"}],
  ["glistering_melon_slice",0,"8 Gold Nuggets + Melon Slice","c3","###\n#X#\n###",{"#":"gold_nugget","X":"melon_slice"}],
  ["golden_apple",0,"8 Gold + Apple","c3","###\n#X#\n###",{"#":"gold_ingot","X":"apple"}],
  ["gold_axe",0,"3 Gold, 2 Sticks","c3","XX\nX#\n #",{"X":"gold_ingot","#":"stick"}],
  ["gold_boots",0,"4 Gold Ingot","c3","X X\nX X",{"X":"gold_ingot"}],
  ["golden_carrot",0,"8 Gold Nuggets + Carrot","c3","###\n#X#\n###",{"#":"gold_nugget","X":"carrot"}],
  ["gold_chestplate",0,"8 Gold Ingot","c3","X X\nXXX\nXXX",{"X":"gold_ingot"}],
  ["gold_helmet",0,"5 Gold Ingot","c3","XXX\nX X",{"X":"gold_ingot"}],
  ["gold_hoe",0,"2 Gold, 2 Sticks","c3","XX\n #\n #",{"X":"gold_ingot","#":"stick"}],
  ["gold_leggings",0,"7 Gold Ingot","c3","XXX\nX X\nX X",{"X":"gold_ingot"}],
  ["gold_pickaxe",0,"3 Gold, 2 Sticks","c3","XXX\n # \n # ",{"X":"gold_ingot","#":"stick"}],
  ["gold_shovel",0,"1 Gold, 2 Sticks","c3","X\n#\n#",{"X":"gold_ingot","#":"stick"}],
  ["golden_spear",0,"1 Gold Ingot, 2 Sticks","c3","  X\n # \n#  ",{"X":"gold_ingot","#":"stick"}],
  ["gold_sword",0,"2 Gold, 1 Stick","c3","X\nX\n#",{"X":"gold_ingot","#":"stick"}],
  ["gray_banner",0,"6 Gray Wool + Stick","c3","###\n###\n | ",{"#":"gray_wool","|":"stick"}],
  ["gray_stained_glass",0,"8 Glass + Dye","c3","###\n#X#\n###",{"#":"glass","X":"gray_dye"}],
  ["gray_terracotta",0,"8 Terracotta + Dye","c3","###\n#X#\n###",{"#":"terracotta","X":"gray_dye"}],
  ["green_banner",0,"6 Green Wool + Stick","c3","###\n###\n | ",{"#":"green_wool","|":"stick"}],
  ["green_stained_glass",0,"8 Glass + Dye","c3","###\n#X#\n###",{"#":"glass","X":"green_dye"}],
  ["green_terracotta",0,"8 Terracotta + Dye","c3","###\n#X#\n###",{"#":"terracotta","X":"green_dye"}],
  ["grindstone",0,"2 Sticks, Stone Slab, 2 Oak Planks","c3","I-I\n# #",{"I":"stick","-":"stone_slab","#":"oak_planks"}],
  ["grindstone",1,"2 Sticks, Stone Slab, 2 Spruce Planks","c3","I-I\n# #",{"I":"stick","-":"stone_slab","#":"spruce_planks"}],
  ["grindstone",2,"2 Sticks, Stone Slab, 2 Birch Planks","c3","I-I\n# #",{"I":"stick","-":"stone_slab","#":"birch_planks"}],
  ["grindstone",3,"2 Sticks, Stone Slab, 2 Jungle Planks","c3","I-I\n# #",{"I":"stick","-":"stone_slab","#":"jungle_planks"}],
  ["grindstone",4,"2 Sticks, Stone Slab, 2 Acacia Planks","c3","I-I\n# #",{"I":"stick","-":"stone_slab","#":"acacia_planks"}],
  ["grindstone",5,"2 Sticks, Stone Slab, 2 Dark Oak Planks","c3","I-I\n# #",{"I":"stick","-":"stone_slab","#":"dark_oak_planks"}],
  ["grindstone",6,"2 Sticks, Stone Slab, 2 Mangrove Planks","c3","I-I\n# #",{"I":"stick","-":"stone_slab","#":"mangrove_planks"}],
  ["grindstone",7,"2 Sticks, Stone Slab, 2 Cherry Planks","c3","I-I\n# #",{"I":"stick","-":"stone_slab","#":"cherry_planks"}],
  ["grindstone",8,"2 Sticks, Stone Slab, 2 Pale Oak Planks","c3","I-I\n# #",{"I":"stick","-":"stone_slab","#":"pale_oak_planks"}],
  ["grindstone",9,"2 Sticks, Stone Slab, 2 Bamboo Planks","c3","I-I\n# #",{"I":"stick","-":"stone_slab","#":"bamboo_planks"}],
  ["grindstone",10,"2 Sticks, Stone Slab, 2 Crimson Planks","c3","I-I\n# #",{"I":"stick","-":"stone_slab","#":"crimson_planks"}],
  ["grindstone",11,"2 Sticks, Stone Slab, 2 Warped Planks","c3","I-I\n# #",{"I":"stick","-":"stone_slab","#":"warped_planks"}],
  ["grindstone",12,"2 Sticks, Stone Slab, 2 Poplar Planks","c3","I-I\n# #",{"I":"stick","-":"stone_slab","#":"poplar_planks"}],
  ["hopper",0,"5 Iron + Chest","c3","I I\nICI\n I ",{"I":"iron_ingot","C":"chest"}],
  ["iron_axe",0,"3 Iron, 2 Sticks","c3","XX\nX#\n #",{"X":"iron_ingot","#":"stick"}],
  ["iron_boots",0,"4 Iron Ingot","c3","X X\nX X",{"X":"iron_ingot"}],
  ["iron_chain",0,"Iron Ingot + 2 Nuggets","c3","N\nI\nN",{"N":"iron_nugget","I":"iron_ingot"}],
  ["iron_chestplate",0,"8 Iron Ingot","c3","X X\nXXX\nXXX",{"X":"iron_ingot"}],
  ["iron_door",0,"6 Iron Ingots","c3","##\n##\n##",{"#":"iron_ingot"}],
  ["iron_helmet",0,"5 Iron Ingot","c3","XXX\nX X",{"X":"iron_ingot"}],
  ["iron_hoe",0,"2 Iron, 2 Sticks","c3","XX\n #\n #",{"X":"iron_ingot","#":"stick"}],
  ["iron_leggings",0,"7 Iron Ingot","c3","XXX\nX X\nX X",{"X":"iron_ingot"}],
  ["iron_pickaxe",0,"3 Iron, 2 Sticks","c3","XXX\n # \n # ",{"X":"iron_ingot","#":"stick"}],
  ["iron_shovel",0,"1 Iron, 2 Sticks","c3","X\n#\n#",{"X":"iron_ingot","#":"stick"}],
  ["iron_spear",0,"1 Iron Ingot, 2 Sticks","c3","  X\n # \n#  ",{"X":"iron_ingot","#":"stick"}],
  ["iron_sword",0,"2 Iron, 1 Stick","c3","X\nX\n#",{"X":"iron_ingot","#":"stick"}],
  ["item_frame",0,"8 Sticks + Leather","c3","###\n#X#\n###",{"#":"stick","X":"leather"}],
  ["jack_o_lantern",0,"Carved Pumpkin + Torch","c2","A\nB",{"A":"carved_pumpkin","B":"torch"}],
  ["jukebox",0,"8 Oak Planks + Diamond","c3","###\n#X#\n###",{"#":"oak_planks","X":"diamond"}],
  ["jukebox",1,"8 Spruce Planks + Diamond","c3","###\n#X#\n###",{"#":"spruce_planks","X":"diamond"}],
  ["jukebox",2,"8 Birch Planks + Diamond","c3","###\n#X#\n###",{"#":"birch_planks","X":"diamond"}],
  ["jukebox",3,"8 Jungle Planks + Diamond","c3","###\n#X#\n###",{"#":"jungle_planks","X":"diamond"}],
  ["jukebox",4,"8 Acacia Planks + Diamond","c3","###\n#X#\n###",{"#":"acacia_planks","X":"diamond"}],
  ["jukebox",5,"8 Dark Oak Planks + Diamond","c3","###\n#X#\n###",{"#":"dark_oak_planks","X":"diamond"}],
  ["jukebox",6,"8 Mangrove Planks + Diamond","c3","###\n#X#\n###",{"#":"mangrove_planks","X":"diamond"}],
  ["jukebox",7,"8 Cherry Planks + Diamond","c3","###\n#X#\n###",{"#":"cherry_planks","X":"diamond"}],
  ["jukebox",8,"8 Pale Oak Planks + Diamond","c3","###\n#X#\n###",{"#":"pale_oak_planks","X":"diamond"}],
  ["jukebox",9,"8 Bamboo Planks + Diamond","c3","###\n#X#\n###",{"#":"bamboo_planks","X":"diamond"}],
  ["jukebox",10,"8 Crimson Planks + Diamond","c3","###\n#X#\n###",{"#":"crimson_planks","X":"diamond"}],
  ["jukebox",11,"8 Warped Planks + Diamond","c3","###\n#X#\n###",{"#":"warped_planks","X":"diamond"}],
  ["jukebox",12,"8 Poplar Planks + Diamond","c3","###\n#X#\n###",{"#":"poplar_planks","X":"diamond"}],
  ["jungle_boat",0,"5 Planks","c3","# #\n###",{"#":"jungle_planks"}],
  ["jungle_hanging_sign",0,"6 Stripped Logs + 2 Chains","c3","X X\n###\n###",{"X":"iron_chain","#":"stripped_jungle_log"}],
  ["jungle_shelf",0,"6 Stripped Logs","c3","###\n   \n###",{"#":"stripped_jungle_log"}],
  ["jungle_sign",0,"6 Planks + Stick","c3","###\n###\n X ",{"#":"jungle_planks","X":"stick"}],
  ["ladder",0,"7 Sticks","c3","# #\n###\n# #",{"#":"stick"}],
  ["lantern",0,"Torch + 8 Iron Nuggets","c3","XXX\nX#X\nXXX",{"X":"iron_nugget","#":"torch"}],
  ["leather_boots",0,"4 Leather","c3","X X\nX X",{"X":"leather"}],
  ["leather_chestplate",0,"8 Leather","c3","X X\nXXX\nXXX",{"X":"leather"}],
  ["leather_helmet",0,"5 Leather","c3","XXX\nX X",{"X":"leather"}],
  ["leather_horse_armor",0,"7 Leather","c3","X X\nXXX\nX X",{"X":"leather"}],
  ["leather_leggings",0,"7 Leather","c3","XXX\nX X\nX X",{"X":"leather"}],
  ["lectern",0,"4 Oak Slabs + Bookshelf","c3","SSS\n B \n S ",{"S":"oak_slab","B":"bookshelf"}],
  ["lectern",1,"4 Spruce Slabs + Bookshelf","c3","SSS\n B \n S ",{"S":"spruce_slab","B":"bookshelf"}],
  ["lectern",2,"4 Birch Slabs + Bookshelf","c3","SSS\n B \n S ",{"S":"birch_slab","B":"bookshelf"}],
  ["lectern",3,"4 Jungle Slabs + Bookshelf","c3","SSS\n B \n S ",{"S":"jungle_slab","B":"bookshelf"}],
  ["lectern",4,"4 Acacia Slabs + Bookshelf","c3","SSS\n B \n S ",{"S":"acacia_slab","B":"bookshelf"}],
  ["lectern",5,"4 Dark Oak Slabs + Bookshelf","c3","SSS\n B \n S ",{"S":"dark_oak_slab","B":"bookshelf"}],
  ["lectern",6,"4 Mangrove Slabs + Bookshelf","c3","SSS\n B \n S ",{"S":"mangrove_slab","B":"bookshelf"}],
  ["lectern",7,"4 Cherry Slabs + Bookshelf","c3","SSS\n B \n S ",{"S":"cherry_slab","B":"bookshelf"}],
  ["lectern",8,"4 Pale Oak Slabs + Bookshelf","c3","SSS\n B \n S ",{"S":"pale_oak_slab","B":"bookshelf"}],
  ["lectern",9,"4 Bamboo Slabs + Bookshelf","c3","SSS\n B \n S ",{"S":"bamboo_slab","B":"bookshelf"}],
  ["lectern",10,"4 Crimson Slabs + Bookshelf","c3","SSS\n B \n S ",{"S":"crimson_slab","B":"bookshelf"}],
  ["lectern",11,"4 Warped Slabs + Bookshelf","c3","SSS\n B \n S ",{"S":"warped_slab","B":"bookshelf"}],
  ["lectern",12,"4 Poplar Slabs + Bookshelf","c3","SSS\n B \n S ",{"S":"poplar_slab","B":"bookshelf"}],
  ["lever",0,"Stick + Cobblestone","c2","X\n#",{"X":"stick","#":"cobblestone"}],
  ["light_blue_banner",0,"6 Light Blue Wool + Stick","c3","###\n###\n | ",{"#":"light_blue_wool","|":"stick"}],
  ["light_blue_stained_glass",0,"8 Glass + Dye","c3","###\n#X#\n###",{"#":"glass","X":"light_blue_dye"}],
  ["light_blue_terracotta",0,"8 Terracotta + Dye","c3","###\n#X#\n###",{"#":"terracotta","X":"light_blue_dye"}],
  ["light_gray_banner",0,"6 Light Gray Wool + Stick","c3","###\n###\n | ",{"#":"light_gray_wool","|":"stick"}],
  ["light_gray_stained_glass",0,"8 Glass + Dye","c3","###\n#X#\n###",{"#":"glass","X":"light_gray_dye"}],
  ["light_gray_terracotta",0,"8 Terracotta + Dye","c3","###\n#X#\n###",{"#":"terracotta","X":"light_gray_dye"}],
  ["lightning_rod",0,"3 Copper Ingots","c3","#\n#\n#",{"#":"copper_ingot"}],
  ["lime_banner",0,"6 Lime Wool + Stick","c3","###\n###\n | ",{"#":"lime_wool","|":"stick"}],
  ["lime_stained_glass",0,"8 Glass + Dye","c3","###\n#X#\n###",{"#":"glass","X":"lime_dye"}],
  ["lime_terracotta",0,"8 Terracotta + Dye","c3","###\n#X#\n###",{"#":"terracotta","X":"lime_dye"}],
  ["mace",0,"Heavy Core + Breeze Rod","c3"," # \n I ",{"#":"heavy_core","I":"breeze_rod"}],
  ["magenta_banner",0,"6 Magenta Wool + Stick","c3","###\n###\n | ",{"#":"magenta_wool","|":"stick"}],
  ["magenta_stained_glass",0,"8 Glass + Dye","c3","###\n#X#\n###",{"#":"glass","X":"magenta_dye"}],
  ["magenta_terracotta",0,"8 Terracotta + Dye","c3","###\n#X#\n###",{"#":"terracotta","X":"magenta_dye"}],
  ["mangrove_boat",0,"5 Planks","c3","# #\n###",{"#":"mangrove_planks"}],
  ["mangrove_hanging_sign",0,"6 Stripped Logs + 2 Chains","c3","X X\n###\n###",{"X":"iron_chain","#":"stripped_mangrove_log"}],
  ["mangrove_shelf",0,"6 Stripped Logs","c3","###\n   \n###",{"#":"stripped_mangrove_log"}],
  ["mangrove_sign",0,"6 Planks + Stick","c3","###\n###\n X ",{"#":"mangrove_planks","X":"stick"}],
  ["map",0,"8 Paper + Compass","c3","###\n#X#\n###",{"#":"paper","X":"compass"}],
  ["minecart",0,"5 Iron Ingots","c3","# #\n###",{"#":"iron_ingot"}],
  ["note_block",0,"8 Oak Planks + Redstone","c3","###\n#X#\n###",{"#":"oak_planks","X":"redstone"}],
  ["note_block",1,"8 Spruce Planks + Redstone","c3","###\n#X#\n###",{"#":"spruce_planks","X":"redstone"}],
  ["note_block",2,"8 Birch Planks + Redstone","c3","###\n#X#\n###",{"#":"birch_planks","X":"redstone"}],
  ["note_block",3,"8 Jungle Planks + Redstone","c3","###\n#X#\n###",{"#":"jungle_planks","X":"redstone"}],
  ["note_block",4,"8 Acacia Planks + Redstone","c3","###\n#X#\n###",{"#":"acacia_planks","X":"redstone"}],
  ["note_block",5,"8 Dark Oak Planks + Redstone","c3","###\n#X#\n###",{"#":"dark_oak_planks","X":"redstone"}],
  ["note_block",6,"8 Mangrove Planks + Redstone","c3","###\n#X#\n###",{"#":"mangrove_planks","X":"redstone"}],
  ["note_block",7,"8 Cherry Planks + Redstone","c3","###\n#X#\n###",{"#":"cherry_planks","X":"redstone"}],
  ["note_block",8,"8 Pale Oak Planks + Redstone","c3","###\n#X#\n###",{"#":"pale_oak_planks","X":"redstone"}],
  ["note_block",9,"8 Bamboo Planks + Redstone","c3","###\n#X#\n###",{"#":"bamboo_planks","X":"redstone"}],
  ["note_block",10,"8 Crimson Planks + Redstone","c3","###\n#X#\n###",{"#":"crimson_planks","X":"redstone"}],
  ["note_block",11,"8 Warped Planks + Redstone","c3","###\n#X#\n###",{"#":"warped_planks","X":"redstone"}],
  ["note_block",12,"8 Poplar Planks + Redstone","c3","###\n#X#\n###",{"#":"poplar_planks","X":"redstone"}],
  ["oak_boat",0,"5 Planks","c3","# #\n###",{"#":"oak_planks"}],
  ["oak_hanging_sign",0,"6 Stripped Logs + 2 Chains","c3","X X\n###\n###",{"X":"iron_chain","#":"stripped_oak_log"}],
  ["oak_shelf",0,"6 Stripped Logs","c3","###\n   \n###",{"#":"stripped_oak_log"}],
  ["oak_sign",0,"6 Planks + Stick","c3","###\n###\n X ",{"#":"oak_planks","X":"stick"}],
  ["observer",0,"6 Cobblestone, 2 Redstone, Quartz","c3","###\nRRQ\n###",{"#":"cobblestone","R":"redstone","Q":"quartz"}],
  ["orange_banner",0,"6 Orange Wool + Stick","c3","###\n###\n | ",{"#":"orange_wool","|":"stick"}],
  ["orange_stained_glass",0,"8 Glass + Dye","c3","###\n#X#\n###",{"#":"glass","X":"orange_dye"}],
  ["orange_terracotta",0,"8 Terracotta + Dye","c3","###\n#X#\n###",{"#":"terracotta","X":"orange_dye"}],
  ["painting",0,"8 Sticks + Wool","c3","###\n#X#\n###",{"#":"stick","X":"white_wool"}],
  ["pale_oak_boat",0,"5 Planks","c3","# #\n###",{"#":"pale_oak_planks"}],
  ["pale_oak_hanging_sign",0,"6 Stripped Logs + 2 Chains","c3","X X\n###\n###",{"X":"iron_chain","#":"stripped_pale_oak_log"}],
  ["pale_oak_shelf",0,"6 Stripped Logs","c3","###\n   \n###",{"#":"stripped_pale_oak_log"}],
  ["pale_oak_sign",0,"6 Planks + Stick","c3","###\n###\n X ",{"#":"pale_oak_planks","X":"stick"}],
  ["pink_banner",0,"6 Pink Wool + Stick","c3","###\n###\n | ",{"#":"pink_wool","|":"stick"}],
  ["pink_stained_glass",0,"8 Glass + Dye","c3","###\n#X#\n###",{"#":"glass","X":"pink_dye"}],
  ["pink_terracotta",0,"8 Terracotta + Dye","c3","###\n#X#\n###",{"#":"terracotta","X":"pink_dye"}],
  ["piston",0,"Standard (Oak Planks)","c3","TTT\n#X#\n#R#",{"T":"oak_planks","#":"cobblestone","X":"iron_ingot","R":"redstone"}],
  ["piston",1,"Standard (Spruce Planks)","c3","TTT\n#X#\n#R#",{"T":"spruce_planks","#":"cobblestone","X":"iron_ingot","R":"redstone"}],
  ["piston",2,"Standard (Birch Planks)","c3","TTT\n#X#\n#R#",{"T":"birch_planks","#":"cobblestone","X":"iron_ingot","R":"redstone"}],
  ["piston",3,"Standard (Jungle Planks)","c3","TTT\n#X#\n#R#",{"T":"jungle_planks","#":"cobblestone","X":"iron_ingot","R":"redstone"}],
  ["piston",4,"Standard (Acacia Planks)","c3","TTT\n#X#\n#R#",{"T":"acacia_planks","#":"cobblestone","X":"iron_ingot","R":"redstone"}],
  ["piston",5,"Standard (Dark Oak Planks)","c3","TTT\n#X#\n#R#",{"T":"dark_oak_planks","#":"cobblestone","X":"iron_ingot","R":"redstone"}],
  ["piston",6,"Standard (Mangrove Planks)","c3","TTT\n#X#\n#R#",{"T":"mangrove_planks","#":"cobblestone","X":"iron_ingot","R":"redstone"}],
  ["piston",7,"Standard (Cherry Planks)","c3","TTT\n#X#\n#R#",{"T":"cherry_planks","#":"cobblestone","X":"iron_ingot","R":"redstone"}],
  ["piston",8,"Standard (Pale Oak Planks)","c3","TTT\n#X#\n#R#",{"T":"pale_oak_planks","#":"cobblestone","X":"iron_ingot","R":"redstone"}],
  ["piston",9,"Standard (Bamboo Planks)","c3","TTT\n#X#\n#R#",{"T":"bamboo_planks","#":"cobblestone","X":"iron_ingot","R":"redstone"}],
  ["piston",10,"Standard (Crimson Planks)","c3","TTT\n#X#\n#R#",{"T":"crimson_planks","#":"cobblestone","X":"iron_ingot","R":"redstone"}],
  ["piston",11,"Standard (Warped Planks)","c3","TTT\n#X#\n#R#",{"T":"warped_planks","#":"cobblestone","X":"iron_ingot","R":"redstone"}],
  ["piston",12,"Standard (Poplar Planks)","c3","TTT\n#X#\n#R#",{"T":"poplar_planks","#":"cobblestone","X":"iron_ingot","R":"redstone"}],
  ["poplar_boat",0,"5 Planks","c3","# #\n###",{"#":"poplar_planks"}],
  ["poplar_hanging_sign",0,"6 Stripped Logs + 2 Chains","c3","X X\n###\n###",{"X":"iron_chain","#":"stripped_poplar_log"}],
  ["poplar_shelf",0,"6 Stripped Logs","c3","###\n   \n###",{"#":"stripped_poplar_log"}],
  ["poplar_sign",0,"6 Planks + Stick","c3","###\n###\n X ",{"#":"poplar_planks","X":"stick"}],
  ["powered_rail",0,"6 Gold, Stick, Redstone","c3","X X\nX#X\nXRX",{"X":"gold_ingot","#":"stick","R":"redstone"}],
  ["purple_banner",0,"6 Purple Wool + Stick","c3","###\n###\n | ",{"#":"purple_wool","|":"stick"}],
  ["purple_stained_glass",0,"8 Glass + Dye","c3","###\n#X#\n###",{"#":"glass","X":"purple_dye"}],
  ["purple_terracotta",0,"8 Terracotta + Dye","c3","###\n#X#\n###",{"#":"terracotta","X":"purple_dye"}],
  ["rail",0,"6 Iron + Stick","c3","X X\nX#X\nX X",{"X":"iron_ingot","#":"stick"}],
  ["recovery_compass",0,"8 Echo Shards + Compass","c3","SSS\nSCS\nSSS",{"S":"echo_shard","C":"compass"}],
  ["red_banner",0,"6 Red Wool + Stick","c3","###\n###\n | ",{"#":"red_wool","|":"stick"}],
  ["red_nether_bricks",0,"2 Nether Wart + 2 Nether Brick","c2","NW\nWN",{"N":"nether_brick","W":"nether_wart"}],
  ["red_stained_glass",0,"8 Glass + Dye","c3","###\n#X#\n###",{"#":"glass","X":"red_dye"}],
  ["red_terracotta",0,"8 Terracotta + Dye","c3","###\n#X#\n###",{"#":"terracotta","X":"red_dye"}],
  ["redstone_lamp",0,"4 Redstone + Glowstone","c3"," R \nRGR\n R ",{"R":"redstone","G":"glowstone"}],
  ["redstone_torch",0,"Redstone + Stick","c2","X\n#",{"X":"redstone","#":"stick"}],
  ["repeater",0,"Torch \u00d72, Redstone, 3 Stone","c3","   \n#X#\nIII",{"#":"redstone_torch","X":"redstone","I":"stone"}],
  ["respawn_anchor",0,"6 Crying Obsidian + 3 Glowstone","c3","OOO\nGGG\nOOO",{"O":"crying_obsidian","G":"glowstone"}],
  ["scaffolding",0,"6 Bamboo + String","c3","I~I\nI I\nI I",{"I":"bamboo","~":"string"}],
  ["sea_lantern",0,"4 Shards + 5 Crystals","c3","SCS\nCCC\nSCS",{"S":"prismarine_shard","C":"prismarine_crystals"}],
  ["shears",0,"2 Iron","c2"," #\n# ",{"#":"iron_ingot"}],
  ["shield",0,"6 Oak Planks, 1 Iron","c3","WoW\nWWW\n W ",{"W":"oak_planks","o":"iron_ingot"}],
  ["shield",1,"6 Spruce Planks, 1 Iron","c3","WoW\nWWW\n W ",{"W":"spruce_planks","o":"iron_ingot"}],
  ["shield",2,"6 Birch Planks, 1 Iron","c3","WoW\nWWW\n W ",{"W":"birch_planks","o":"iron_ingot"}],
  ["shield",3,"6 Jungle Planks, 1 Iron","c3","WoW\nWWW\n W ",{"W":"jungle_planks","o":"iron_ingot"}],
  ["shield",4,"6 Acacia Planks, 1 Iron","c3","WoW\nWWW\n W ",{"W":"acacia_planks","o":"iron_ingot"}],
  ["shield",5,"6 Dark Oak Planks, 1 Iron","c3","WoW\nWWW\n W ",{"W":"dark_oak_planks","o":"iron_ingot"}],
  ["shield",6,"6 Mangrove Planks, 1 Iron","c3","WoW\nWWW\n W ",{"W":"mangrove_planks","o":"iron_ingot"}],
  ["shield",7,"6 Cherry Planks, 1 Iron","c3","WoW\nWWW\n W ",{"W":"cherry_planks","o":"iron_ingot"}],
  ["shield",8,"6 Pale Oak Planks, 1 Iron","c3","WoW\nWWW\n W ",{"W":"pale_oak_planks","o":"iron_ingot"}],
  ["shield",9,"6 Bamboo Planks, 1 Iron","c3","WoW\nWWW\n W ",{"W":"bamboo_planks","o":"iron_ingot"}],
  ["shield",10,"6 Crimson Planks, 1 Iron","c3","WoW\nWWW\n W ",{"W":"crimson_planks","o":"iron_ingot"}],
  ["shield",11,"6 Warped Planks, 1 Iron","c3","WoW\nWWW\n W ",{"W":"warped_planks","o":"iron_ingot"}],
  ["shield",12,"6 Poplar Planks, 1 Iron","c3","WoW\nWWW\n W ",{"W":"poplar_planks","o":"iron_ingot"}],
  ["shulker_box",0,"2 Shulker Shells + Chest","c3"," - \n # \n - ",{"-":"shulker_shell","#":"chest"}],
  ["smithing_table",0,"2 Iron + 4 Oak Planks","c3","@@\n##\n##",{"@":"iron_ingot","#":"oak_planks"}],
  ["smithing_table",1,"2 Iron + 4 Spruce Planks","c3","@@\n##\n##",{"@":"iron_ingot","#":"spruce_planks"}],
  ["smithing_table",2,"2 Iron + 4 Birch Planks","c3","@@\n##\n##",{"@":"iron_ingot","#":"birch_planks"}],
  ["smithing_table",3,"2 Iron + 4 Jungle Planks","c3","@@\n##\n##",{"@":"iron_ingot","#":"jungle_planks"}],
  ["smithing_table",4,"2 Iron + 4 Acacia Planks","c3","@@\n##\n##",{"@":"iron_ingot","#":"acacia_planks"}],
  ["smithing_table",5,"2 Iron + 4 Dark Oak Planks","c3","@@\n##\n##",{"@":"iron_ingot","#":"dark_oak_planks"}],
  ["smithing_table",6,"2 Iron + 4 Mangrove Planks","c3","@@\n##\n##",{"@":"iron_ingot","#":"mangrove_planks"}],
  ["smithing_table",7,"2 Iron + 4 Cherry Planks","c3","@@\n##\n##",{"@":"iron_ingot","#":"cherry_planks"}],
  ["smithing_table",8,"2 Iron + 4 Pale Oak Planks","c3","@@\n##\n##",{"@":"iron_ingot","#":"pale_oak_planks"}],
  ["smithing_table",9,"2 Iron + 4 Bamboo Planks","c3","@@\n##\n##",{"@":"iron_ingot","#":"bamboo_planks"}],
  ["smithing_table",10,"2 Iron + 4 Crimson Planks","c3","@@\n##\n##",{"@":"iron_ingot","#":"crimson_planks"}],
  ["smithing_table",11,"2 Iron + 4 Warped Planks","c3","@@\n##\n##",{"@":"iron_ingot","#":"warped_planks"}],
  ["smithing_table",12,"2 Iron + 4 Poplar Planks","c3","@@\n##\n##",{"@":"iron_ingot","#":"poplar_planks"}],
  ["smoker",0,"4 Oak Logs + Furnace","c3"," # \n#X#\n # ",{"#":"oak_log","X":"furnace"}],
  ["smoker",1,"4 Spruce Logs + Furnace","c3"," # \n#X#\n # ",{"#":"spruce_log","X":"furnace"}],
  ["smoker",2,"4 Birch Logs + Furnace","c3"," # \n#X#\n # ",{"#":"birch_log","X":"furnace"}],
  ["smoker",3,"4 Jungle Logs + Furnace","c3"," # \n#X#\n # ",{"#":"jungle_log","X":"furnace"}],
  ["smoker",4,"4 Acacia Logs + Furnace","c3"," # \n#X#\n # ",{"#":"acacia_log","X":"furnace"}],
  ["smoker",5,"4 Dark Oak Logs + Furnace","c3"," # \n#X#\n # ",{"#":"dark_oak_log","X":"furnace"}],
  ["smoker",6,"4 Mangrove Logs + Furnace","c3"," # \n#X#\n # ",{"#":"mangrove_log","X":"furnace"}],
  ["smoker",7,"4 Cherry Logs + Furnace","c3"," # \n#X#\n # ",{"#":"cherry_log","X":"furnace"}],
  ["smoker",8,"4 Pale Oak Logs + Furnace","c3"," # \n#X#\n # ",{"#":"pale_oak_log","X":"furnace"}],
  ["smoker",9,"4 Poplar Logs + Furnace","c3"," # \n#X#\n # ",{"#":"poplar_log","X":"furnace"}],
  ["smoker",10,"4 Oak Wood + Furnace","c3"," # \n#X#\n # ",{"#":"oak_wood","X":"furnace"}],
  ["smoker",11,"4 Spruce Wood + Furnace","c3"," # \n#X#\n # ",{"#":"spruce_wood","X":"furnace"}],
  ["smoker",12,"4 Birch Wood + Furnace","c3"," # \n#X#\n # ",{"#":"birch_wood","X":"furnace"}],
  ["smoker",13,"4 Jungle Wood + Furnace","c3"," # \n#X#\n # ",{"#":"jungle_wood","X":"furnace"}],
  ["smoker",14,"4 Acacia Wood + Furnace","c3"," # \n#X#\n # ",{"#":"acacia_wood","X":"furnace"}],
  ["smoker",15,"4 Dark Oak Wood + Furnace","c3"," # \n#X#\n # ",{"#":"dark_oak_wood","X":"furnace"}],
  ["smoker",16,"4 Mangrove Wood + Furnace","c3"," # \n#X#\n # ",{"#":"mangrove_wood","X":"furnace"}],
  ["smoker",17,"4 Cherry Wood + Furnace","c3"," # \n#X#\n # ",{"#":"cherry_wood","X":"furnace"}],
  ["smoker",18,"4 Pale Oak Wood + Furnace","c3"," # \n#X#\n # ",{"#":"pale_oak_wood","X":"furnace"}],
  ["smoker",19,"4 Poplar Wood + Furnace","c3"," # \n#X#\n # ",{"#":"poplar_wood","X":"furnace"}],
  ["smoker",20,"4 Stripped Oak Logs + Furnace","c3"," # \n#X#\n # ",{"#":"stripped_oak_log","X":"furnace"}],
  ["smoker",21,"4 Stripped Spruce Logs + Furnace","c3"," # \n#X#\n # ",{"#":"stripped_spruce_log","X":"furnace"}],
  ["smoker",22,"4 Stripped Birch Logs + Furnace","c3"," # \n#X#\n # ",{"#":"stripped_birch_log","X":"furnace"}],
  ["smoker",23,"4 Stripped Jungle Logs + Furnace","c3"," # \n#X#\n # ",{"#":"stripped_jungle_log","X":"furnace"}],
  ["smoker",24,"4 Stripped Acacia Logs + Furnace","c3"," # \n#X#\n # ",{"#":"stripped_acacia_log","X":"furnace"}],
  ["smoker",25,"4 Stripped Dark Oak Logs + Furnace","c3"," # \n#X#\n # ",{"#":"stripped_dark_oak_log","X":"furnace"}],
  ["smoker",26,"4 Stripped Mangrove Logs + Furnace","c3"," # \n#X#\n # ",{"#":"stripped_mangrove_log","X":"furnace"}],
  ["smoker",27,"4 Stripped Cherry Logs + Furnace","c3"," # \n#X#\n # ",{"#":"stripped_cherry_log","X":"furnace"}],
  ["smoker",28,"4 Stripped Pale Oak Logs + Furnace","c3"," # \n#X#\n # ",{"#":"stripped_pale_oak_log","X":"furnace"}],
  ["smoker",29,"4 Stripped Poplar Logs + Furnace","c3"," # \n#X#\n # ",{"#":"stripped_poplar_log","X":"furnace"}],
  ["smoker",30,"4 Stripped Oak Wood + Furnace","c3"," # \n#X#\n # ",{"#":"stripped_oak_wood","X":"furnace"}],
  ["smoker",31,"4 Stripped Spruce Wood + Furnace","c3"," # \n#X#\n # ",{"#":"stripped_spruce_wood","X":"furnace"}],
  ["smoker",32,"4 Stripped Birch Wood + Furnace","c3"," # \n#X#\n # ",{"#":"stripped_birch_wood","X":"furnace"}],
  ["smoker",33,"4 Stripped Jungle Wood + Furnace","c3"," # \n#X#\n # ",{"#":"stripped_jungle_wood","X":"furnace"}],
  ["smoker",34,"4 Stripped Acacia Wood + Furnace","c3"," # \n#X#\n # ",{"#":"stripped_acacia_wood","X":"furnace"}],
  ["smoker",35,"4 Stripped Dark Oak Wood + Furnace","c3"," # \n#X#\n # ",{"#":"stripped_dark_oak_wood","X":"furnace"}],
  ["smoker",36,"4 Stripped Mangrove Wood + Furnace","c3"," # \n#X#\n # ",{"#":"stripped_mangrove_wood","X":"furnace"}],
  ["smoker",37,"4 Stripped Cherry Wood + Furnace","c3"," # \n#X#\n # ",{"#":"stripped_cherry_wood","X":"furnace"}],
  ["smoker",38,"4 Stripped Pale Oak Wood + Furnace","c3"," # \n#X#\n # ",{"#":"stripped_pale_oak_wood","X":"furnace"}],
  ["smoker",39,"4 Stripped Poplar Wood + Furnace","c3"," # \n#X#\n # ",{"#":"stripped_poplar_wood","X":"furnace"}],
  ["snow",0,"3 Snow Blocks","c3","###",{"#":"snow_block"}],
  ["soul_campfire",0,"3 Sticks, Soul Sand, 3 Oak Logs","c3"," S \nS#S\nLLL",{"S":"stick","#":"soul_sand","L":"oak_log"}],
  ["soul_campfire",1,"3 Sticks, Soul Sand, 3 Spruce Logs","c3"," S \nS#S\nLLL",{"S":"stick","#":"soul_sand","L":"spruce_log"}],
  ["soul_campfire",2,"3 Sticks, Soul Sand, 3 Birch Logs","c3"," S \nS#S\nLLL",{"S":"stick","#":"soul_sand","L":"birch_log"}],
  ["soul_campfire",3,"3 Sticks, Soul Sand, 3 Jungle Logs","c3"," S \nS#S\nLLL",{"S":"stick","#":"soul_sand","L":"jungle_log"}],
  ["soul_campfire",4,"3 Sticks, Soul Sand, 3 Acacia Logs","c3"," S \nS#S\nLLL",{"S":"stick","#":"soul_sand","L":"acacia_log"}],
  ["soul_campfire",5,"3 Sticks, Soul Sand, 3 Dark Oak Logs","c3"," S \nS#S\nLLL",{"S":"stick","#":"soul_sand","L":"dark_oak_log"}],
  ["soul_campfire",6,"3 Sticks, Soul Sand, 3 Mangrove Logs","c3"," S \nS#S\nLLL",{"S":"stick","#":"soul_sand","L":"mangrove_log"}],
  ["soul_campfire",7,"3 Sticks, Soul Sand, 3 Cherry Logs","c3"," S \nS#S\nLLL",{"S":"stick","#":"soul_sand","L":"cherry_log"}],
  ["soul_campfire",8,"3 Sticks, Soul Sand, 3 Pale Oak Logs","c3"," S \nS#S\nLLL",{"S":"stick","#":"soul_sand","L":"pale_oak_log"}],
  ["soul_campfire",9,"3 Sticks, Soul Sand, 3 Poplar Logs","c3"," S \nS#S\nLLL",{"S":"stick","#":"soul_sand","L":"poplar_log"}],
  ["soul_campfire",10,"3 Sticks, Soul Sand, 3 Oak Wood","c3"," S \nS#S\nLLL",{"S":"stick","#":"soul_sand","L":"oak_wood"}],
  ["soul_campfire",11,"3 Sticks, Soul Sand, 3 Spruce Wood","c3"," S \nS#S\nLLL",{"S":"stick","#":"soul_sand","L":"spruce_wood"}],
  ["soul_campfire",12,"3 Sticks, Soul Sand, 3 Birch Wood","c3"," S \nS#S\nLLL",{"S":"stick","#":"soul_sand","L":"birch_wood"}],
  ["soul_campfire",13,"3 Sticks, Soul Sand, 3 Jungle Wood","c3"," S \nS#S\nLLL",{"S":"stick","#":"soul_sand","L":"jungle_wood"}],
  ["soul_campfire",14,"3 Sticks, Soul Sand, 3 Acacia Wood","c3"," S \nS#S\nLLL",{"S":"stick","#":"soul_sand","L":"acacia_wood"}],
  ["soul_campfire",15,"3 Sticks, Soul Sand, 3 Dark Oak Wood","c3"," S \nS#S\nLLL",{"S":"stick","#":"soul_sand","L":"dark_oak_wood"}],
  ["soul_campfire",16,"3 Sticks, Soul Sand, 3 Mangrove Wood","c3"," S \nS#S\nLLL",{"S":"stick","#":"soul_sand","L":"mangrove_wood"}],
  ["soul_campfire",17,"3 Sticks, Soul Sand, 3 Cherry Wood","c3"," S \nS#S\nLLL",{"S":"stick","#":"soul_sand","L":"cherry_wood"}],
  ["soul_campfire",18,"3 Sticks, Soul Sand, 3 Pale Oak Wood","c3"," S \nS#S\nLLL",{"S":"stick","#":"soul_sand","L":"pale_oak_wood"}],
  ["soul_campfire",19,"3 Sticks, Soul Sand, 3 Poplar Wood","c3"," S \nS#S\nLLL",{"S":"stick","#":"soul_sand","L":"poplar_wood"}],
  ["soul_campfire",20,"3 Sticks, Soul Sand, 3 Stripped Oak Logs","c3"," S \nS#S\nLLL",{"S":"stick","#":"soul_sand","L":"stripped_oak_log"}],
  ["soul_campfire",21,"3 Sticks, Soul Sand, 3 Stripped Spruce Logs","c3"," S \nS#S\nLLL",{"S":"stick","#":"soul_sand","L":"stripped_spruce_log"}],
  ["soul_campfire",22,"3 Sticks, Soul Sand, 3 Stripped Birch Logs","c3"," S \nS#S\nLLL",{"S":"stick","#":"soul_sand","L":"stripped_birch_log"}],
  ["soul_campfire",23,"3 Sticks, Soul Sand, 3 Stripped Jungle Logs","c3"," S \nS#S\nLLL",{"S":"stick","#":"soul_sand","L":"stripped_jungle_log"}],
  ["soul_campfire",24,"3 Sticks, Soul Sand, 3 Stripped Acacia Logs","c3"," S \nS#S\nLLL",{"S":"stick","#":"soul_sand","L":"stripped_acacia_log"}],
  ["soul_campfire",25,"3 Sticks, Soul Sand, 3 Stripped Dark Oak Logs","c3"," S \nS#S\nLLL",{"S":"stick","#":"soul_sand","L":"stripped_dark_oak_log"}],
  ["soul_campfire",26,"3 Sticks, Soul Sand, 3 Stripped Mangrove Logs","c3"," S \nS#S\nLLL",{"S":"stick","#":"soul_sand","L":"stripped_mangrove_log"}],
  ["soul_campfire",27,"3 Sticks, Soul Sand, 3 Stripped Cherry Logs","c3"," S \nS#S\nLLL",{"S":"stick","#":"soul_sand","L":"stripped_cherry_log"}],
  ["soul_campfire",28,"3 Sticks, Soul Sand, 3 Stripped Pale Oak Logs","c3"," S \nS#S\nLLL",{"S":"stick","#":"soul_sand","L":"stripped_pale_oak_log"}],
  ["soul_campfire",29,"3 Sticks, Soul Sand, 3 Stripped Poplar Logs","c3"," S \nS#S\nLLL",{"S":"stick","#":"soul_sand","L":"stripped_poplar_log"}],
  ["soul_campfire",30,"3 Sticks, Soul Sand, 3 Stripped Oak Wood","c3"," S \nS#S\nLLL",{"S":"stick","#":"soul_sand","L":"stripped_oak_wood"}],
  ["soul_campfire",31,"3 Sticks, Soul Sand, 3 Stripped Spruce Wood","c3"," S \nS#S\nLLL",{"S":"stick","#":"soul_sand","L":"stripped_spruce_wood"}],
  ["soul_campfire",32,"3 Sticks, Soul Sand, 3 Stripped Birch Wood","c3"," S \nS#S\nLLL",{"S":"stick","#":"soul_sand","L":"stripped_birch_wood"}],
  ["soul_campfire",33,"3 Sticks, Soul Sand, 3 Stripped Jungle Wood","c3"," S \nS#S\nLLL",{"S":"stick","#":"soul_sand","L":"stripped_jungle_wood"}],
  ["soul_campfire",34,"3 Sticks, Soul Sand, 3 Stripped Acacia Wood","c3"," S \nS#S\nLLL",{"S":"stick","#":"soul_sand","L":"stripped_acacia_wood"}],
  ["soul_campfire",35,"3 Sticks, Soul Sand, 3 Stripped Dark Oak Wood","c3"," S \nS#S\nLLL",{"S":"stick","#":"soul_sand","L":"stripped_dark_oak_wood"}],
  ["soul_campfire",36,"3 Sticks, Soul Sand, 3 Stripped Mangrove Wood","c3"," S \nS#S\nLLL",{"S":"stick","#":"soul_sand","L":"stripped_mangrove_wood"}],
  ["soul_campfire",37,"3 Sticks, Soul Sand, 3 Stripped Cherry Wood","c3"," S \nS#S\nLLL",{"S":"stick","#":"soul_sand","L":"stripped_cherry_wood"}],
  ["soul_campfire",38,"3 Sticks, Soul Sand, 3 Stripped Pale Oak Wood","c3"," S \nS#S\nLLL",{"S":"stick","#":"soul_sand","L":"stripped_pale_oak_wood"}],
  ["soul_campfire",39,"3 Sticks, Soul Sand, 3 Stripped Poplar Wood","c3"," S \nS#S\nLLL",{"S":"stick","#":"soul_sand","L":"stripped_poplar_wood"}],
  ["soul_campfire",40,"3 Sticks, Soul Soil, 3 Oak Logs","c3"," S \nS#S\nLLL",{"S":"stick","#":"soul_soil","L":"oak_log"}],
  ["soul_campfire",41,"3 Sticks, Soul Soil, 3 Spruce Logs","c3"," S \nS#S\nLLL",{"S":"stick","#":"soul_soil","L":"spruce_log"}],
  ["soul_campfire",42,"3 Sticks, Soul Soil, 3 Birch Logs","c3"," S \nS#S\nLLL",{"S":"stick","#":"soul_soil","L":"birch_log"}],
  ["soul_campfire",43,"3 Sticks, Soul Soil, 3 Jungle Logs","c3"," S \nS#S\nLLL",{"S":"stick","#":"soul_soil","L":"jungle_log"}],
  ["soul_campfire",44,"3 Sticks, Soul Soil, 3 Acacia Logs","c3"," S \nS#S\nLLL",{"S":"stick","#":"soul_soil","L":"acacia_log"}],
  ["soul_campfire",45,"3 Sticks, Soul Soil, 3 Dark Oak Logs","c3"," S \nS#S\nLLL",{"S":"stick","#":"soul_soil","L":"dark_oak_log"}],
  ["soul_campfire",46,"3 Sticks, Soul Soil, 3 Mangrove Logs","c3"," S \nS#S\nLLL",{"S":"stick","#":"soul_soil","L":"mangrove_log"}],
  ["soul_campfire",47,"3 Sticks, Soul Soil, 3 Cherry Logs","c3"," S \nS#S\nLLL",{"S":"stick","#":"soul_soil","L":"cherry_log"}],
  ["soul_campfire",48,"3 Sticks, Soul Soil, 3 Pale Oak Logs","c3"," S \nS#S\nLLL",{"S":"stick","#":"soul_soil","L":"pale_oak_log"}],
  ["soul_campfire",49,"3 Sticks, Soul Soil, 3 Poplar Logs","c3"," S \nS#S\nLLL",{"S":"stick","#":"soul_soil","L":"poplar_log"}],
  ["soul_campfire",50,"3 Sticks, Soul Soil, 3 Oak Wood","c3"," S \nS#S\nLLL",{"S":"stick","#":"soul_soil","L":"oak_wood"}],
  ["soul_campfire",51,"3 Sticks, Soul Soil, 3 Spruce Wood","c3"," S \nS#S\nLLL",{"S":"stick","#":"soul_soil","L":"spruce_wood"}],
  ["soul_campfire",52,"3 Sticks, Soul Soil, 3 Birch Wood","c3"," S \nS#S\nLLL",{"S":"stick","#":"soul_soil","L":"birch_wood"}],
  ["soul_campfire",53,"3 Sticks, Soul Soil, 3 Jungle Wood","c3"," S \nS#S\nLLL",{"S":"stick","#":"soul_soil","L":"jungle_wood"}],
  ["soul_campfire",54,"3 Sticks, Soul Soil, 3 Acacia Wood","c3"," S \nS#S\nLLL",{"S":"stick","#":"soul_soil","L":"acacia_wood"}],
  ["soul_campfire",55,"3 Sticks, Soul Soil, 3 Dark Oak Wood","c3"," S \nS#S\nLLL",{"S":"stick","#":"soul_soil","L":"dark_oak_wood"}],
  ["soul_campfire",56,"3 Sticks, Soul Soil, 3 Mangrove Wood","c3"," S \nS#S\nLLL",{"S":"stick","#":"soul_soil","L":"mangrove_wood"}],
  ["soul_campfire",57,"3 Sticks, Soul Soil, 3 Cherry Wood","c3"," S \nS#S\nLLL",{"S":"stick","#":"soul_soil","L":"cherry_wood"}],
  ["soul_campfire",58,"3 Sticks, Soul Soil, 3 Pale Oak Wood","c3"," S \nS#S\nLLL",{"S":"stick","#":"soul_soil","L":"pale_oak_wood"}],
  ["soul_campfire",59,"3 Sticks, Soul Soil, 3 Poplar Wood","c3"," S \nS#S\nLLL",{"S":"stick","#":"soul_soil","L":"poplar_wood"}],
  ["soul_campfire",60,"3 Sticks, Soul Soil, 3 Stripped Oak Logs","c3"," S \nS#S\nLLL",{"S":"stick","#":"soul_soil","L":"stripped_oak_log"}],
  ["soul_campfire",61,"3 Sticks, Soul Soil, 3 Stripped Spruce Logs","c3"," S \nS#S\nLLL",{"S":"stick","#":"soul_soil","L":"stripped_spruce_log"}],
  ["soul_campfire",62,"3 Sticks, Soul Soil, 3 Stripped Birch Logs","c3"," S \nS#S\nLLL",{"S":"stick","#":"soul_soil","L":"stripped_birch_log"}],
  ["soul_campfire",63,"3 Sticks, Soul Soil, 3 Stripped Jungle Logs","c3"," S \nS#S\nLLL",{"S":"stick","#":"soul_soil","L":"stripped_jungle_log"}],
  ["soul_campfire",64,"3 Sticks, Soul Soil, 3 Stripped Acacia Logs","c3"," S \nS#S\nLLL",{"S":"stick","#":"soul_soil","L":"stripped_acacia_log"}],
  ["soul_campfire",65,"3 Sticks, Soul Soil, 3 Stripped Dark Oak Logs","c3"," S \nS#S\nLLL",{"S":"stick","#":"soul_soil","L":"stripped_dark_oak_log"}],
  ["soul_campfire",66,"3 Sticks, Soul Soil, 3 Stripped Mangrove Logs","c3"," S \nS#S\nLLL",{"S":"stick","#":"soul_soil","L":"stripped_mangrove_log"}],
  ["soul_campfire",67,"3 Sticks, Soul Soil, 3 Stripped Cherry Logs","c3"," S \nS#S\nLLL",{"S":"stick","#":"soul_soil","L":"stripped_cherry_log"}],
  ["soul_campfire",68,"3 Sticks, Soul Soil, 3 Stripped Pale Oak Logs","c3"," S \nS#S\nLLL",{"S":"stick","#":"soul_soil","L":"stripped_pale_oak_log"}],
  ["soul_campfire",69,"3 Sticks, Soul Soil, 3 Stripped Poplar Logs","c3"," S \nS#S\nLLL",{"S":"stick","#":"soul_soil","L":"stripped_poplar_log"}],
  ["soul_campfire",70,"3 Sticks, Soul Soil, 3 Stripped Oak Wood","c3"," S \nS#S\nLLL",{"S":"stick","#":"soul_soil","L":"stripped_oak_wood"}],
  ["soul_campfire",71,"3 Sticks, Soul Soil, 3 Stripped Spruce Wood","c3"," S \nS#S\nLLL",{"S":"stick","#":"soul_soil","L":"stripped_spruce_wood"}],
  ["soul_campfire",72,"3 Sticks, Soul Soil, 3 Stripped Birch Wood","c3"," S \nS#S\nLLL",{"S":"stick","#":"soul_soil","L":"stripped_birch_wood"}],
  ["soul_campfire",73,"3 Sticks, Soul Soil, 3 Stripped Jungle Wood","c3"," S \nS#S\nLLL",{"S":"stick","#":"soul_soil","L":"stripped_jungle_wood"}],
  ["soul_campfire",74,"3 Sticks, Soul Soil, 3 Stripped Acacia Wood","c3"," S \nS#S\nLLL",{"S":"stick","#":"soul_soil","L":"stripped_acacia_wood"}],
  ["soul_campfire",75,"3 Sticks, Soul Soil, 3 Stripped Dark Oak Wood","c3"," S \nS#S\nLLL",{"S":"stick","#":"soul_soil","L":"stripped_dark_oak_wood"}],
  ["soul_campfire",76,"3 Sticks, Soul Soil, 3 Stripped Mangrove Wood","c3"," S \nS#S\nLLL",{"S":"stick","#":"soul_soil","L":"stripped_mangrove_wood"}],
  ["soul_campfire",77,"3 Sticks, Soul Soil, 3 Stripped Cherry Wood","c3"," S \nS#S\nLLL",{"S":"stick","#":"soul_soil","L":"stripped_cherry_wood"}],
  ["soul_campfire",78,"3 Sticks, Soul Soil, 3 Stripped Pale Oak Wood","c3"," S \nS#S\nLLL",{"S":"stick","#":"soul_soil","L":"stripped_pale_oak_wood"}],
  ["soul_campfire",79,"3 Sticks, Soul Soil, 3 Stripped Poplar Wood","c3"," S \nS#S\nLLL",{"S":"stick","#":"soul_soil","L":"stripped_poplar_wood"}],
  ["soul_lantern",0,"Soul Torch + 8 Iron Nuggets","c3","XXX\nX#X\nXXX",{"X":"iron_nugget","#":"soul_torch"}],
  ["soul_torch",0,"Coal + Stick + Soul Sand","c3","X\n#\nS",{"X":"coal","#":"stick","S":"soul_sand"}],
  ["soul_torch",1,"Coal + Stick + Soul Soil","c3","X\n#\nS",{"X":"coal","#":"stick","S":"soul_soil"}],
  ["soul_torch",2,"Charcoal + Stick + Soul Sand","c3","X\n#\nS",{"X":"charcoal","#":"stick","S":"soul_sand"}],
  ["soul_torch",3,"Charcoal + Stick + Soul Soil","c3","X\n#\nS",{"X":"charcoal","#":"stick","S":"soul_soil"}],
  ["spectral_arrow",0,"Arrow + 4 Glowstone Dust","c3"," # \n#X#\n # ",{"#":"glowstone_dust","X":"arrow"}],
  ["spruce_boat",0,"5 Planks","c3","# #\n###",{"#":"spruce_planks"}],
  ["spruce_hanging_sign",0,"6 Stripped Logs + 2 Chains","c3","X X\n###\n###",{"X":"iron_chain","#":"stripped_spruce_log"}],
  ["spruce_shelf",0,"6 Stripped Logs","c3","###\n   \n###",{"#":"stripped_spruce_log"}],
  ["spruce_sign",0,"6 Planks + Stick","c3","###\n###\n X ",{"#":"spruce_planks","X":"stick"}],
  ["spyglass",0,"Amethyst Shard + 2 Copper","c3"," # \n X \n X ",{"#":"amethyst_shard","X":"copper_ingot"}],
  ["stick",0,"2 Oak Planks","c2","#\n#",{"#":"oak_planks"}],
  ["stick",1,"2 Spruce Planks","c2","#\n#",{"#":"spruce_planks"}],
  ["stick",2,"2 Birch Planks","c2","#\n#",{"#":"birch_planks"}],
  ["stick",3,"2 Jungle Planks","c2","#\n#",{"#":"jungle_planks"}],
  ["stick",4,"2 Acacia Planks","c2","#\n#",{"#":"acacia_planks"}],
  ["stick",5,"2 Dark Oak Planks","c2","#\n#",{"#":"dark_oak_planks"}],
  ["stick",6,"2 Mangrove Planks","c2","#\n#",{"#":"mangrove_planks"}],
  ["stick",7,"2 Cherry Planks","c2","#\n#",{"#":"cherry_planks"}],
  ["stick",8,"2 Pale Oak Planks","c2","#\n#",{"#":"pale_oak_planks"}],
  ["stick",9,"2 Bamboo Planks","c2","#\n#",{"#":"bamboo_planks"}],
  ["stick",10,"2 Crimson Planks","c2","#\n#",{"#":"crimson_planks"}],
  ["stick",11,"2 Warped Planks","c2","#\n#",{"#":"warped_planks"}],
  ["stick",12,"2 Poplar Planks","c2","#\n#",{"#":"poplar_planks"}],
  ["stick",13,"2 Bamboo","c2","#\n#",{"#":"bamboo"}],
  ["sticky_piston",0,"Piston + Slime Ball","c2","S\nP",{"S":"slime_ball","P":"piston"}],
  ["stone_axe",0,"3 Cobblestone, 2 Sticks","c3","XX\nX#\n #",{"X":"cobblestone","#":"stick"}],
  ["stone_hoe",0,"2 Cobblestone, 2 Sticks","c3","XX\n #\n #",{"X":"cobblestone","#":"stick"}],
  ["stone_pickaxe",0,"3 Cobblestone, 2 Sticks","c3","XXX\n # \n # ",{"X":"cobblestone","#":"stick"}],
  ["stone_shovel",0,"1 Cobblestone, 2 Sticks","c3","X\n#\n#",{"X":"cobblestone","#":"stick"}],
  ["stone_spear",0,"1 Cobblestone, 2 Sticks","c3","  X\n # \n#  ",{"X":"cobblestone","#":"stick"}],
  ["stone_sword",0,"2 Cobblestone, 1 Stick","c3","X\nX\n#",{"X":"cobblestone","#":"stick"}],
  ["stonecutter",0,"3 Stone + Iron","c3"," I \n###",{"I":"iron_ingot","#":"stone"}],
  ["target",0,"4 Redstone + Hay Bale","c3"," R \nRHR\n R ",{"R":"redstone","H":"hay_bale"}],
  ["tinted_glass",0,"4 Amethyst Shards + Glass","c3"," S \nSGS\n S ",{"S":"amethyst_shard","G":"glass"}],
  ["tnt",0,"5 Gunpowder + 4 Sand","c3","X#X\n#X#\nX#X",{"X":"gunpowder","#":"sand"}],
  ["torch",0,"Coal + Stick","c2","X\n#",{"X":"coal","#":"stick"}],
  ["torch",1,"Charcoal + Stick","c2","X\n#",{"X":"charcoal","#":"stick"}],
  ["tripwire_hook",0,"Iron, Stick, Oak Plank","c3","I\nS\n#",{"I":"iron_ingot","S":"stick","#":"oak_planks"}],
  ["tripwire_hook",1,"Iron, Stick, Spruce Plank","c3","I\nS\n#",{"I":"iron_ingot","S":"stick","#":"spruce_planks"}],
  ["tripwire_hook",2,"Iron, Stick, Birch Plank","c3","I\nS\n#",{"I":"iron_ingot","S":"stick","#":"birch_planks"}],
  ["tripwire_hook",3,"Iron, Stick, Jungle Plank","c3","I\nS\n#",{"I":"iron_ingot","S":"stick","#":"jungle_planks"}],
  ["tripwire_hook",4,"Iron, Stick, Acacia Plank","c3","I\nS\n#",{"I":"iron_ingot","S":"stick","#":"acacia_planks"}],
  ["tripwire_hook",5,"Iron, Stick, Dark Oak Plank","c3","I\nS\n#",{"I":"iron_ingot","S":"stick","#":"dark_oak_planks"}],
  ["tripwire_hook",6,"Iron, Stick, Mangrove Plank","c3","I\nS\n#",{"I":"iron_ingot","S":"stick","#":"mangrove_planks"}],
  ["tripwire_hook",7,"Iron, Stick, Cherry Plank","c3","I\nS\n#",{"I":"iron_ingot","S":"stick","#":"cherry_planks"}],
  ["tripwire_hook",8,"Iron, Stick, Pale Oak Plank","c3","I\nS\n#",{"I":"iron_ingot","S":"stick","#":"pale_oak_planks"}],
  ["tripwire_hook",9,"Iron, Stick, Bamboo Plank","c3","I\nS\n#",{"I":"iron_ingot","S":"stick","#":"bamboo_planks"}],
  ["tripwire_hook",10,"Iron, Stick, Crimson Plank","c3","I\nS\n#",{"I":"iron_ingot","S":"stick","#":"crimson_planks"}],
  ["tripwire_hook",11,"Iron, Stick, Warped Plank","c3","I\nS\n#",{"I":"iron_ingot","S":"stick","#":"warped_planks"}],
  ["tripwire_hook",12,"Iron, Stick, Poplar Plank","c3","I\nS\n#",{"I":"iron_ingot","S":"stick","#":"poplar_planks"}],
  ["turtle_helmet",0,"5 Turtle Scutes","c3","XXX\nX X",{"X":"turtle_scute"}],
  ["warped_hanging_sign",0,"6 Stripped Logs + 2 Chains","c3","X X\n###\n###",{"X":"iron_chain","#":"stripped_warped_stem"}],
  ["warped_shelf",0,"6 Stripped Logs","c3","###\n   \n###",{"#":"stripped_warped_stem"}],
  ["warped_sign",0,"6 Planks + Stick","c3","###\n###\n X ",{"#":"warped_planks","X":"stick"}],
  ["waxed_chiseled_copper",1,"2 Waxed Cut Copper Slabs","c3"," M \n M ",{"M":"waxed_cut_copper_slab"}],
  ["waxed_exposed_chiseled_copper",1,"2 Waxed Exposed Cut Copper Slabs","c3"," M \n M ",{"M":"waxed_exposed_cut_copper_slab"}],
  ["waxed_oxidized_chiseled_copper",1,"2 Waxed Oxidized Cut Copper Slabs","c3"," M \n M ",{"M":"waxed_oxidized_cut_copper_slab"}],
  ["waxed_weathered_chiseled_copper",1,"2 Waxed Weathered Cut Copper Slabs","c3"," M \n M ",{"M":"waxed_weathered_cut_copper_slab"}],
  ["white_banner",0,"6 White Wool + Stick","c3","###\n###\n | ",{"#":"white_wool","|":"stick"}],
  ["white_stained_glass",0,"8 Glass + Dye","c3","###\n#X#\n###",{"#":"glass","X":"white_dye"}],
  ["white_terracotta",0,"8 Terracotta + Dye","c3","###\n#X#\n###",{"#":"terracotta","X":"white_dye"}],
  ["wood_axe",0,"3 Oak Planks, 2 Sticks","c3","XX\nX#\n #",{"X":"oak_planks","#":"stick"}],
  ["wood_axe",1,"3 Spruce Planks, 2 Sticks","c3","XX\nX#\n #",{"X":"spruce_planks","#":"stick"}],
  ["wood_axe",2,"3 Birch Planks, 2 Sticks","c3","XX\nX#\n #",{"X":"birch_planks","#":"stick"}],
  ["wood_axe",3,"3 Jungle Planks, 2 Sticks","c3","XX\nX#\n #",{"X":"jungle_planks","#":"stick"}],
  ["wood_axe",4,"3 Acacia Planks, 2 Sticks","c3","XX\nX#\n #",{"X":"acacia_planks","#":"stick"}],
  ["wood_axe",5,"3 Dark Oak Planks, 2 Sticks","c3","XX\nX#\n #",{"X":"dark_oak_planks","#":"stick"}],
  ["wood_axe",6,"3 Mangrove Planks, 2 Sticks","c3","XX\nX#\n #",{"X":"mangrove_planks","#":"stick"}],
  ["wood_axe",7,"3 Cherry Planks, 2 Sticks","c3","XX\nX#\n #",{"X":"cherry_planks","#":"stick"}],
  ["wood_axe",8,"3 Pale Oak Planks, 2 Sticks","c3","XX\nX#\n #",{"X":"pale_oak_planks","#":"stick"}],
  ["wood_axe",9,"3 Bamboo Planks, 2 Sticks","c3","XX\nX#\n #",{"X":"bamboo_planks","#":"stick"}],
  ["wood_axe",10,"3 Crimson Planks, 2 Sticks","c3","XX\nX#\n #",{"X":"crimson_planks","#":"stick"}],
  ["wood_axe",11,"3 Warped Planks, 2 Sticks","c3","XX\nX#\n #",{"X":"warped_planks","#":"stick"}],
  ["wood_axe",12,"3 Poplar Planks, 2 Sticks","c3","XX\nX#\n #",{"X":"poplar_planks","#":"stick"}],
  ["wood_hoe",0,"2 Oak Planks, 2 Sticks","c3","XX\n #\n #",{"X":"oak_planks","#":"stick"}],
  ["wood_hoe",1,"2 Spruce Planks, 2 Sticks","c3","XX\n #\n #",{"X":"spruce_planks","#":"stick"}],
  ["wood_hoe",2,"2 Birch Planks, 2 Sticks","c3","XX\n #\n #",{"X":"birch_planks","#":"stick"}],
  ["wood_hoe",3,"2 Jungle Planks, 2 Sticks","c3","XX\n #\n #",{"X":"jungle_planks","#":"stick"}],
  ["wood_hoe",4,"2 Acacia Planks, 2 Sticks","c3","XX\n #\n #",{"X":"acacia_planks","#":"stick"}],
  ["wood_hoe",5,"2 Dark Oak Planks, 2 Sticks","c3","XX\n #\n #",{"X":"dark_oak_planks","#":"stick"}],
  ["wood_hoe",6,"2 Mangrove Planks, 2 Sticks","c3","XX\n #\n #",{"X":"mangrove_planks","#":"stick"}],
  ["wood_hoe",7,"2 Cherry Planks, 2 Sticks","c3","XX\n #\n #",{"X":"cherry_planks","#":"stick"}],
  ["wood_hoe",8,"2 Pale Oak Planks, 2 Sticks","c3","XX\n #\n #",{"X":"pale_oak_planks","#":"stick"}],
  ["wood_hoe",9,"2 Bamboo Planks, 2 Sticks","c3","XX\n #\n #",{"X":"bamboo_planks","#":"stick"}],
  ["wood_hoe",10,"2 Crimson Planks, 2 Sticks","c3","XX\n #\n #",{"X":"crimson_planks","#":"stick"}],
  ["wood_hoe",11,"2 Warped Planks, 2 Sticks","c3","XX\n #\n #",{"X":"warped_planks","#":"stick"}],
  ["wood_hoe",12,"2 Poplar Planks, 2 Sticks","c3","XX\n #\n #",{"X":"poplar_planks","#":"stick"}],
  ["wood_pickaxe",0,"3 Oak Planks, 2 Sticks","c3","XXX\n # \n # ",{"X":"oak_planks","#":"stick"}],
  ["wood_pickaxe",1,"3 Spruce Planks, 2 Sticks","c3","XXX\n # \n # ",{"X":"spruce_planks","#":"stick"}],
  ["wood_pickaxe",2,"3 Birch Planks, 2 Sticks","c3","XXX\n # \n # ",{"X":"birch_planks","#":"stick"}],
  ["wood_pickaxe",3,"3 Jungle Planks, 2 Sticks","c3","XXX\n # \n # ",{"X":"jungle_planks","#":"stick"}],
  ["wood_pickaxe",4,"3 Acacia Planks, 2 Sticks","c3","XXX\n # \n # ",{"X":"acacia_planks","#":"stick"}],
  ["wood_pickaxe",5,"3 Dark Oak Planks, 2 Sticks","c3","XXX\n # \n # ",{"X":"dark_oak_planks","#":"stick"}],
  ["wood_pickaxe",6,"3 Mangrove Planks, 2 Sticks","c3","XXX\n # \n # ",{"X":"mangrove_planks","#":"stick"}],
  ["wood_pickaxe",7,"3 Cherry Planks, 2 Sticks","c3","XXX\n # \n # ",{"X":"cherry_planks","#":"stick"}],
  ["wood_pickaxe",8,"3 Pale Oak Planks, 2 Sticks","c3","XXX\n # \n # ",{"X":"pale_oak_planks","#":"stick"}],
  ["wood_pickaxe",9,"3 Bamboo Planks, 2 Sticks","c3","XXX\n # \n # ",{"X":"bamboo_planks","#":"stick"}],
  ["wood_pickaxe",10,"3 Crimson Planks, 2 Sticks","c3","XXX\n # \n # ",{"X":"crimson_planks","#":"stick"}],
  ["wood_pickaxe",11,"3 Warped Planks, 2 Sticks","c3","XXX\n # \n # ",{"X":"warped_planks","#":"stick"}],
  ["wood_pickaxe",12,"3 Poplar Planks, 2 Sticks","c3","XXX\n # \n # ",{"X":"poplar_planks","#":"stick"}],
  ["wood_shovel",0,"1 Oak Planks, 2 Sticks","c3","X\n#\n#",{"X":"oak_planks","#":"stick"}],
  ["wood_shovel",1,"1 Spruce Planks, 2 Sticks","c3","X\n#\n#",{"X":"spruce_planks","#":"stick"}],
  ["wood_shovel",2,"1 Birch Planks, 2 Sticks","c3","X\n#\n#",{"X":"birch_planks","#":"stick"}],
  ["wood_shovel",3,"1 Jungle Planks, 2 Sticks","c3","X\n#\n#",{"X":"jungle_planks","#":"stick"}],
  ["wood_shovel",4,"1 Acacia Planks, 2 Sticks","c3","X\n#\n#",{"X":"acacia_planks","#":"stick"}],
  ["wood_shovel",5,"1 Dark Oak Planks, 2 Sticks","c3","X\n#\n#",{"X":"dark_oak_planks","#":"stick"}],
  ["wood_shovel",6,"1 Mangrove Planks, 2 Sticks","c3","X\n#\n#",{"X":"mangrove_planks","#":"stick"}],
  ["wood_shovel",7,"1 Cherry Planks, 2 Sticks","c3","X\n#\n#",{"X":"cherry_planks","#":"stick"}],
  ["wood_shovel",8,"1 Pale Oak Planks, 2 Sticks","c3","X\n#\n#",{"X":"pale_oak_planks","#":"stick"}],
  ["wood_shovel",9,"1 Bamboo Planks, 2 Sticks","c3","X\n#\n#",{"X":"bamboo_planks","#":"stick"}],
  ["wood_shovel",10,"1 Crimson Planks, 2 Sticks","c3","X\n#\n#",{"X":"crimson_planks","#":"stick"}],
  ["wood_shovel",11,"1 Warped Planks, 2 Sticks","c3","X\n#\n#",{"X":"warped_planks","#":"stick"}],
  ["wood_shovel",12,"1 Poplar Planks, 2 Sticks","c3","X\n#\n#",{"X":"poplar_planks","#":"stick"}],
  ["wooden_spear",0,"1 Oak Oak Planks, 2 Sticks","c3","  X\n # \n#  ",{"X":"oak_planks","#":"stick"}],
  ["wooden_spear",1,"1 Oak Spruce Planks, 2 Sticks","c3","  X\n # \n#  ",{"X":"spruce_planks","#":"stick"}],
  ["wooden_spear",2,"1 Oak Birch Planks, 2 Sticks","c3","  X\n # \n#  ",{"X":"birch_planks","#":"stick"}],
  ["wooden_spear",3,"1 Oak Jungle Planks, 2 Sticks","c3","  X\n # \n#  ",{"X":"jungle_planks","#":"stick"}],
  ["wooden_spear",4,"1 Oak Acacia Planks, 2 Sticks","c3","  X\n # \n#  ",{"X":"acacia_planks","#":"stick"}],
  ["wooden_spear",5,"1 Oak Dark Oak Planks, 2 Sticks","c3","  X\n # \n#  ",{"X":"dark_oak_planks","#":"stick"}],
  ["wooden_spear",6,"1 Oak Mangrove Planks, 2 Sticks","c3","  X\n # \n#  ",{"X":"mangrove_planks","#":"stick"}],
  ["wooden_spear",7,"1 Oak Cherry Planks, 2 Sticks","c3","  X\n # \n#  ",{"X":"cherry_planks","#":"stick"}],
  ["wooden_spear",8,"1 Oak Pale Oak Planks, 2 Sticks","c3","  X\n # \n#  ",{"X":"pale_oak_planks","#":"stick"}],
  ["wooden_spear",9,"1 Oak Bamboo Planks, 2 Sticks","c3","  X\n # \n#  ",{"X":"bamboo_planks","#":"stick"}],
  ["wooden_spear",10,"1 Oak Crimson Planks, 2 Sticks","c3","  X\n # \n#  ",{"X":"crimson_planks","#":"stick"}],
  ["wooden_spear",11,"1 Oak Warped Planks, 2 Sticks","c3","  X\n # \n#  ",{"X":"warped_planks","#":"stick"}],
  ["wooden_spear",12,"1 Oak Poplar Planks, 2 Sticks","c3","  X\n # \n#  ",{"X":"poplar_planks","#":"stick"}],
  ["wood_sword",0,"2 Oak Planks, 1 Stick","c3","X\nX\n#",{"X":"oak_planks","#":"stick"}],
  ["wood_sword",1,"2 Spruce Planks, 1 Stick","c3","X\nX\n#",{"X":"spruce_planks","#":"stick"}],
  ["wood_sword",2,"2 Birch Planks, 1 Stick","c3","X\nX\n#",{"X":"birch_planks","#":"stick"}],
  ["wood_sword",3,"2 Jungle Planks, 1 Stick","c3","X\nX\n#",{"X":"jungle_planks","#":"stick"}],
  ["wood_sword",4,"2 Acacia Planks, 1 Stick","c3","X\nX\n#",{"X":"acacia_planks","#":"stick"}],
  ["wood_sword",5,"2 Dark Oak Planks, 1 Stick","c3","X\nX\n#",{"X":"dark_oak_planks","#":"stick"}],
  ["wood_sword",6,"2 Mangrove Planks, 1 Stick","c3","X\nX\n#",{"X":"mangrove_planks","#":"stick"}],
  ["wood_sword",7,"2 Cherry Planks, 1 Stick","c3","X\nX\n#",{"X":"cherry_planks","#":"stick"}],
  ["wood_sword",8,"2 Pale Oak Planks, 1 Stick","c3","X\nX\n#",{"X":"pale_oak_planks","#":"stick"}],
  ["wood_sword",9,"2 Bamboo Planks, 1 Stick","c3","X\nX\n#",{"X":"bamboo_planks","#":"stick"}],
  ["wood_sword",10,"2 Crimson Planks, 1 Stick","c3","X\nX\n#",{"X":"crimson_planks","#":"stick"}],
  ["wood_sword",11,"2 Warped Planks, 1 Stick","c3","X\nX\n#",{"X":"warped_planks","#":"stick"}],
  ["wood_sword",12,"2 Poplar Planks, 1 Stick","c3","X\nX\n#",{"X":"poplar_planks","#":"stick"}],
  ["yellow_banner",0,"6 Yellow Wool + Stick","c3","###\n###\n | ",{"#":"yellow_wool","|":"stick"}],
  ["yellow_stained_glass",0,"8 Glass + Dye","c3","###\n#X#\n###",{"#":"glass","X":"yellow_dye"}],
  ["yellow_terracotta",0,"8 Terracotta + Dye","c3","###\n#X#\n###",{"#":"terracotta","X":"yellow_dye"}]
  ].forEach(([id,i,label,t,rows,key])=>{const r=I[id]&&I[id].rec[i];if(!r||r.label!==label)return;
    const W=t==="c2"?2:3,g=new Array(W*W).fill(null);rows.split("\n").forEach((row,y)=>{for(let x=0;x<row.length;x++)if(row[x]!==" ")g[y*W+x]=[key[row[x]],1]});r.t=t==="c2"?"c3":t;r.g=g});
  // Glass panes (6 glass in a row of 3 x 2) sit in the middle and bottom rows, not the top two.
  Object.keys(I).filter(id=>id.endsWith("glass_pane")).forEach(id=>I[id].rec.forEach(r=>{const e=Object.entries(r.in||{});
    if(!r.g&&e.length===1&&e[0][1]===6)r.g=[null,null,null,...Array.from({length:6},()=>[e[0][0],1])]}));
  Object.keys(old).forEach(id=>{const it=I[id],m=old[id].map(r=>{const j=it.rec.indexOf(r);return j<0?0:j});if(m.some((j,i)=>j!==i))RECMIG5[id]=m});
})();
// There is only one crafting type now ("Crafting"). Old 2x2 recipes become normal crafting recipes: their 4 slots move into the top-left of the 3x3 grid.
// Where small recipes sit in the crafting grid (slot numbers 0-8, row by row): 1 item = middle, 2 = left + middle (side by side) or top + middle (one above the other),
// 3 = top-left corner (0,1,3), 4 = the four top-left slots. Recipes with a real shape (diagonals, 3 in a row, ...) keep their shape.
const SMALLPOS={1:[4],2:[3,4],3:[0,1,3],4:[0,1,3,4]};
function smallGrid(items){const a=Array(9).fill(null),p=SMALLPOS[items.length];items.forEach((x,i)=>a[p[i]]=x);return a}
function g9(g){if(!g||g.length!==4)return g;
  const f=[0,1,2,3].filter(i=>g[i]),it=f.map(i=>g[i]);
  if(f.length===2){const[a,b]=f;const a9=Array(9).fill(null);
    if(a%2===b%2){a9[1]=it[0];a9[4]=it[1];return a9} // one above the other
    if((a>>1)===(b>>1)){a9[3]=it[0];a9[4]=it[1];return a9} // side by side
    return a===0?(a9[0]=it[0],a9[4]=it[1],a9):(a9[1]=it[0],a9[3]=it[1],a9)} // diagonal stays diagonal
  return f.length&&f.length<=4?smallGrid(it):Array(9).fill(null)}
Object.values(I).forEach(it=>(it.rec||[]).forEach(r=>{if(r.t==="c2")r.t="c3";if(r.g&&r.t==="c3")r.g=g9(r.g)}));
// ---- Wool and beds (v6): ONE re-dye recipe with a dropdown (same mechanism as the Stick's wood dropdown) ----
// "Wool + <Colour> Dye": the wool you start from can be any other wool colour (White is the default, first in the list).
// Every bed gets the same: "Bed + <Colour> Dye" with a dropdown of the other bed colours. White Wool gets the recipe too (after "4 String").
// Added before Raw Material, so the default recipe of an item does not change. Saved recipe numbers are mapped once (RECMIG6, recipe version 6).
(function(){
  const cols=["white","orange","magenta","light_blue","yellow","lime","pink","gray","light_gray","cyan","purple","blue","brown","green","red","black"]; // white first = the default
  const cn=k=>I[k+"_dye"]?I[k+"_dye"].name.replace(/ Dye$/,""):k;
  const add=(id,kind,label,gl)=>{const it=I[id],k=id.replace(/_(wool|bed)$/,"");if(!it||!I[k+"_dye"])return;
    const srcs=cols.filter(c=>c!==k).map(c=>c+"_"+kind).filter(x=>I[x]);if(!srcs.length)return;
    const tag=(kind==="wool"?"wl_":"bd_")+id;TAGS[tag]={n:kind==="wool"?"Wool":"Beds",base:null,items:srcs};
    const old=it.rec.slice(),dye=k+"_dye",nm=cn(k);
    const vars=srcs.map(x=>({label:I[x].name+" + "+nm+" Dye",out:1,in:{[x]:1,[dye]:1},gk:"dy",gl:gl+nm+" Dye",tg:[tag],tv:[x]}));
    // a plain "Wool + Colour Dye" recipe that already exists is replaced by the group, otherwise the group goes before Raw Material
    let at=it.rec.findIndex(r=>r.t!=="r"&&r.in&&Object.keys(r.in).length===2&&r.in[dye]&&r.in["white_"+kind]&&!r.gk),repl=at>=0;
    if(repl)it.rec.splice(at,1,...vars);else{at=it.rec.findIndex(r=>r.t==="r");if(at<0)at=it.rec.length;it.rec.splice(at,0,...vars)}
    const m=old.map(r=>{const j=it.rec.indexOf(r);return j<0?at:j});if(m.some((j,i)=>j!==i))RECMIG6[id]=m};
  cols.forEach(k=>{add(k+"_wool","wool","","Wool + ");add(k+"_bed","bed","","Bed + ")});
})();
// ---- Dyeing (v8), same dropdown as the wool / bed re-dye above ----
// 1) Back to white: White Wool Slab / Wool Stairs / Carpet / Cushion / Harness = any coloured one + White Dye (dropdown of the colours).
// 2) Coloured Shulker Boxes: <Shulker Box or any other coloured Shulker Box> + <Colour> Dye (the plain Shulker Box is the default, first in the list).
// Added where the old plain recipe was (shulker) or before Raw Material (white), so the default recipe does not change. Saved recipe numbers are mapped once (RECMIG8, recipe version 8).
(function(){
  const cols=["white","orange","magenta","light_blue","yellow","lime","pink","gray","light_gray","cyan","purple","blue","brown","green","red","black"];
  const cn=k=>I[k+"_dye"]?I[k+"_dye"].name.replace(/ Dye$/,""):k;
  const grp=(id,srcs,dye,tag,tagName,gl,replace)=>{const it=I[id];srcs=srcs.filter(x=>I[x]);if(!it||!I[dye]||!srcs.length)return;
    TAGS[tag]={n:tagName,base:null,items:srcs};
    const old=it.rec.slice(),nm=cn(dye.replace(/_dye$/,""));
    const vars=srcs.map(x=>({label:I[x].name+" + "+nm+" Dye",out:1,in:{[x]:1,[dye]:1},gk:"dy",gl:gl+" + "+nm+" Dye",tg:[tag],tv:[x]}));
    let at=replace?it.rec.findIndex(r=>r.t!=="r"&&r.in&&Object.keys(r.in).length===2&&r.in[dye]&&r.in.shulker_box&&!r.gk):-1;
    if(at>=0)it.rec.splice(at,1,...vars);else{at=it.rec.findIndex(r=>r.t==="r");if(at<0)at=it.rec.length;it.rec.splice(at,0,...vars)}
    const m=old.map(r=>{const j=it.rec.indexOf(r);return j<0?at:j});if(m.some((j,i)=>j!==i))RECMIG8[id]=m};
  [["wool_slab","Wool slabs"],["wool_stairs","Wool stairs"],["carpet","Carpets"],["cushion","Cushions"],["harness","Harnesses"]].forEach(([kind,tn])=>{
    const w=I["white_"+kind];if(!w)return;
    grp("white_"+kind,cols.filter(c=>c!=="white").map(c=>c+"_"+kind),"white_dye","wd_white_"+kind,tn,w.name.replace(/^White /,""),false)});
  cols.forEach(c=>grp(c+"_shulker_box",["shulker_box"].concat(cols.filter(x=>x!==c).map(x=>x+"_shulker_box")),c+"_dye","sd_"+c+"_shulker_box","Shulker Boxes","Shulker Box",true));
})();
// ---- Dyeing (v9): every colour can be re-dyed from any other colour, like wool and beds ----
// Wool Slab / Wool Stairs / Carpet / Cushion / Harness: <any other colour> + <Colour> Dye (White is the default, first in the list).
// Bundles: <Bundle or any other coloured Bundle> + <Colour> Dye (the plain Bundle is the default).
// Replaces the old single recipe in place, so the default recipe does not change. Saved recipe numbers are mapped once (RECMIG9, recipe version 9).
(function(){
  const cols=["white","orange","magenta","light_blue","yellow","lime","pink","gray","light_gray","cyan","purple","blue","brown","green","red","black"];
  const add=(c,kind,tn,plain)=>{const id=c+"_"+kind,it=I[id],dye=c+"_dye";if(!it||!I[dye])return;
    const srcs=(plain?[plain]:[]).concat(cols.filter(x=>x!==c).map(x=>x+"_"+kind)).filter(x=>I[x]),base=plain||"white_"+kind;
    const at0=it.rec.findIndex(r=>r.t!=="r"&&!r.gk&&r.in&&Object.keys(r.in).length===2&&r.in[dye]&&r.in[base]);if(at0<0)return; // white ones already have their list
    const tag="d9_"+id,nm=I[dye].name,gl=I[base].name.replace(/^White /,"")+" + "+nm;TAGS[tag]={n:tn,base:null,items:srcs};
    const old=it.rec.slice();
    it.rec.splice(at0,1,...srcs.map(x=>({label:I[x].name+" + "+nm,out:1,in:{[x]:1,[dye]:1},gk:"dy",gl,tg:[tag],tv:[x]})));
    const m=old.map(r=>{const j=it.rec.indexOf(r);return j<0?at0:j});if(m.some((j,i)=>j!==i))RECMIG9[id]=m};
  cols.forEach(c=>{[["wool_slab","Wool slabs"],["wool_stairs","Wool stairs"],["carpet","Carpets"],["cushion","Cushions"],["harness","Harnesses"]].forEach(([k,tn])=>add(c,k,tn));add(c,"bundle","Bundles","bundle")});
})();
// Leather: Raw Material is the main recipe (4 Rabbit Hide stays as the other option). Saved picks are mapped to the new order.
(function(){const it=I.leather;if(!it||!it.rec.length||it.rec[0].t==="r")return;
  const old=it.rec.slice(),raw=old.filter(r=>r.t==="r"),rest=old.filter(r=>r.t!=="r");if(!raw.length)return;
  it.rec=raw.concat(rest);const m=old.map(r=>it.rec.indexOf(r));if(m.some((j,i)=>j!==i))RECMIG6.leather=m})();
// Saved recipe picks from before recipe set v2 are mapped to the new recipe numbers (skipped for items whose recipes you edited yourself)
// Raw Material is the main recipe for items that are normally gathered. Saved picks are mapped once (RECMIG7, recipe version 7).
["white_wool","sandstone","red_sandstone","magma_cream","wet_sponge","terracotta","packed_ice","blue_ice","amethyst_block"].forEach(id=>{
  const it=I[id];if(!it)return;const old=it.rec.slice(),raw=old.filter(r=>r.t==="r");if(!raw.length)return;
  it.rec=raw.concat(old.filter(r=>r.t!=="r"));const m=old.map(r=>it.rec.indexOf(r));if(m.some((j,i)=>j!==i))RECMIG7[id]=m});
function migSel(id,i,rv){rv=rv||0;if(rv>=RV)return i;
  try{if(JSON.parse(localStorage.getItem("bb_over_v1")||"[]").some(x=>x.id==id&&x.ed))return i}catch(e){}
  let j=i;if(rv<2){const m=RECMIG[id];if(m&&m[j]!=null&&m[j]>=0)j=m[j]}
  if(rv<3){const m=RECMIG3[id];if(m&&m[j]!=null&&m[j]>=0)j=m[j]}
  if(rv<4){const m=RECMIG4[id];if(m&&m[j]!=null&&m[j]>=0)j=m[j]}
  if(rv<5){const m=RECMIG5[id];if(m&&m[j]!=null&&m[j]>=0)j=m[j]}
  if(rv<6){const m=RECMIG6[id];if(m&&m[j]!=null&&m[j]>=0)j=m[j]}
  if(rv<7){const m=RECMIG7[id];if(m&&m[j]!=null&&m[j]>=0)j=m[j]}
  if(rv<8){const m=RECMIG8[id];if(m&&m[j]!=null&&m[j]>=0)j=m[j]}
  if(rv<9){const m=RECMIG9[id];if(m&&m[j]!=null&&m[j]>=0)j=m[j]}
  if(rv<10){const m=RECMIG10[id];if(m&&m[j]!=null&&m[j]>=0)j=m[j]}return j}
// A recipe you pick is saved (bb_state_v1: sel + man) and stays until you press "Change back to default recipe".
const manIds=()=>Object.keys(S.man).filter(id=>S.man[id]&&I[id]);
function resetRecipe(id){delete S.sel[id];delete S.man[id];if(S.eff)delete S.eff[id]}
function updRecBtn(){const b=$("recReset");if(!b)return;const n=manIds().length;b.hidden=!n;b.textContent="Change back to default recipe"+(n>1?" ("+n+")":"")}
// Storage rules: edit here to change them
const CHEST=27,DOUBLE=54;           // slots: chest = shulker box = 27, double chest = 54
// Where the gather list fits. Inventory = 27 slots. Shulker Box or Chest = Inventory + 27 (54). Double Chests = Inventory + 54 per double chest (81 for one);
// double chests are only counted once the list is bigger than Inventory + one Shulker Box / Chest.
function storTier(slots){const INV=27,ONE=INV+CHEST,n=slots>ONE?Math.ceil((slots-INV)/DOUBLE):0;
  const k=slots<=INV?0:slots<=ONE?1:2;
  return{k,n,cap:k==0?INV:k==1?ONE:INV+n*DOUBLE,mini:k==0?"Inventory":k==1?"Chest":n+" Double Chest"+(n>1?"s":""),short:k==0?"Inventory":k==1?"Inventory + Shulker Box or Chest":"Inventory + "+n+" Double Chest"+(n>1?"s":"")}}
function storHtml(slots,out){const row=(name,sl,hint)=>{const t=storTier(sl),mk=(on,txt)=>`<i class="stor ${on?"ok":"no"}">${on?"✓":"✗"} ${txt}</i>`;
    return `<div class="storrow"><span class="stl"><b>${name}</b><small>${hint}</small></span><span class="sts"><b>${sl}</b> slot${sl==1?"":"s"}</span>${mk(t.k==0,"Inventory · 27")}${mk(t.k==1,"Shulker Box or Chest · 54")}${mk(t.k==2,"Double Chests · "+(t.k==2?t.cap:81)+(t.n>1?" ("+t.n+")":""))}</div>`};
  return `<div class="storbox"><b class="stt">Can put all material in</b>${row("Gather",slots,"base materials")}${row("Finish",out||0,"items in your build list")}</div>`}
const STACK_16=["snowball","bucket","egg","sign","honey_bottle","banner","written_book","ender_pearl","armor_stand"];
const STACK_1=["wood_pickaxe","iron_pickaxe","diamond_pickaxe","shears","iron_sword","diamond_sword","bow","shield","milk_bucket","cake","lava_bucket"];
STACK_16.forEach(id=>{if(I[id])I[id].stack=16});STACK_1.forEach(id=>{if(I[id])I[id].stack=1});
// Default stack size by item id (an item's own .stack, set above, wins): tools, armour, vehicles, beds, shulker boxes, potions, discs, buckets of liquid, stews... do not stack (1); signs, banners, eggs, pearls, snowballs, empty buckets... stack to 16
const STK1=/(_(pickaxe|axe|shovel|hoe|sword|spear|helmet|chestplate|leggings|boots|horse_armor|wolf_armor|nautilus_armor|harness|boat|raft|minecart|shulker_box|bed|bundle|banner_pattern)|^(potion|splash_potion|lingering_potion)(_.*)?|^music_disc_.*|^(elytra|shield|bow|crossbow|trident|mace|fishing_rod|carrot_on_a_stick|warped_fungus_on_a_stick|flint_and_steel|shears|brush|spyglass|saddle|totem_of_undying|cake|enchanted_book|knowledge_book|goat_horn|mushroom_stew|rabbit_stew|beetroot_soup|suspicious_stew|turtle_helmet|shulker_box|minecart|writable_book)|.+_bucket)$/;
const STK16=/(^(snowball|egg|ender_pearl|bucket|honey_bottle|armor_stand|written_book|blue_egg|brown_egg)|_(sign|hanging_sign|banner))$/;
const defStack=id=>STK16.test(id)?16:STK1.test(id)?1:64;
const stackOf=id=>(I[id]&&I[id].stack)||defStack(id);
const S={tab:0,list:{},sel:{},q:"",fuel:"coal",unit:"stack",openSel:null,man:{},auto:false,eff:{}};
// Recipe in use for an item: your own pick (S.sel), else the inventory-based recommendation (S.eff, when the switch is on), else the first recipe
// "Don't have" (saved in the browser, not part of a plan): sc = no Stonecutter -> never use a stonecutter recipe when the item can be made another way.
// bs = no Blast Furnace / Smoker -> everything smelts in a normal furnace (10 s per item). With them, ores, metals, tools and armor (Blast Furnace)
// and food (Smoker) smelt twice as fast, which also halves their fuel.
const NHK="bb_nohave_v1";
S.nh={sc:false,bf:true,sm:true}; // true = you do NOT have it (sc: Stonecutter, bf: Blast Furnace, sm: Smoker)
try{const o=JSON.parse(localStorage.getItem(NHK)||"null");if(o){S.nh.sc=!!o.sc;S.nh.bf=(o.bf!==undefined?o.bf:o.bs)!==false;S.nh.sm=(o.sm!==undefined?o.sm:o.bs)!==false}}catch(e){}
const saveNH=()=>{try{localStorage.setItem(NHK,JSON.stringify(S.nh))}catch(e){}};
const scOk=(r,id)=>{const t=recT(r,id);return t!=="s"&&t!=="r"};
const scAlt=(id,i)=>{const it=I[id];if(!S.nh.sc||!it||!it.rec[i]||recT(it.rec[i],id)!=="s")return i;
  let j=it.rec.findIndex(r=>scOk(r,id)&&!r.cy);if(j<0)j=it.rec.findIndex(r=>scOk(r,id));return j<0?i:j};
const scHide=(it,id,i)=>S.nh.sc&&recT(it.rec[i],id)==="s"&&it.rec.some(r=>scOk(r,id));
const SMOKE_IN=new Set(["potato","raw_beef","raw_porkchop","raw_chicken","raw_mutton","raw_cod","raw_salmon","rabbit","kelp"]);
const BLAST_TOOL=/^(iron|gold|golden|copper|chainmail)_(pickaxe|shovel|axe|hoe|sword|spear|helmet|chestplate|leggings|boots|horse_armor|nautilus_armor)$/;
const station=(r,id)=>{if(!r||recT(r,id)!=="f")return null;const k=Object.keys(r.in||{})[0];if(!k)return null;
  if(SMOKE_IN.has(k))return"smoker";
  if(/_ore$/.test(k)||k==="ancient_debris"||/^raw_(iron|gold|copper)$/.test(k)||BLAST_TOOL.test(k))return"blast";return null};
const fastStation=(r,id)=>{const st=station(r,id);return st&&!S.nh[st=="blast"?"bf":"sm"]?st:null};
const si=id=>{const i=(S.eff&&S.eff[id]!=null&&!S.man[id])?S.eff[id]:(S.sel[id]||0);return S.nh.sc?scAlt(id,i):i};
// Recommended recipes: for every craftable item in the plan chain that you did not pick by hand, use the recipe whose ingredients your inventory covers best
const IVK="bb_invon_v1";
S.invOn=true;try{S.invOn=localStorage.getItem(IVK)!=="0"}catch(e){}
const haveQ=id=>S.invOn?(S.have&&S.have[id])||0:0; // what the plan may use from Your Inventory
// What you own of an item, counting what it could be made from (e.g. 4 planks per log you own). Used to choose the wood for wood-type recipes.
function haveEq(k,dep){let n=haveQ(k);dep=dep||0;const it=I[k];if(dep>=2||!it||!it.rec.length||S.base[k])return n;
  const r=it.rec[0],ks=r&&r.t!=="r"?Object.keys(r.in||{}):[];if(ks.length!==1||!I[ks[0]])return n;
  return n+haveEq(ks[0],dep+1)*(r.out||1)/r.in[ks[0]]}
function recScore(r,id){if(r.t=="r"||r.cy)return 0;if(S.nh.sc&&recT(r,id)==="s")return 0; // cy = recipe that loops back on itself (ingot <-> block): never auto-picked
  if((id=="cobblestone"||id=="cobbled_deepslate")&&r.t=="s")return 0; // never auto-pick Stone→Cobblestone (Stone smelts from Cobblestone: no loop)
  const ks=Object.keys(r.in).filter(k=>I[k]);if(!ks.length)return 0;
  if(r.gk) // wood variants: also count what you could make from logs / planks you own, but prefer what you own directly
    return ks.reduce((a,k)=>a+Math.min(haveEq(k),r.in[k])/r.in[k]+.001*Math.min(haveQ(k),r.in[k])/r.in[k],0)/ks.length;
  return ks.reduce((a,k)=>a+Math.min(haveQ(k),r.in[k])/r.in[k],0)/ks.length}
function bestRec(id){const it=I[id];let b=S.sel[id]||0,bs=-1;it.rec.forEach((r,i)=>{const sc=recScore(r,id);if(sc>bs+1e-9){bs=sc;b=i}});return bs>0?b:(S.sel[id]||0)}
// Recommended recipes v2: scores each recipe by how much of the REAL quantity needed you already own (not just one craft),
// shares your stock between items (two items never both count the same stock), breaks ties by the cheaper recipe, and repeats
// until the picks stop changing (a pick changes how much of the other items is needed).
function computeEff(){S.eff={};if(!S.auto||!S.have)return;
  const eqc={},heq=k=>eqc[k]!=null?eqc[k]:(eqc[k]=haveEq(k)),roots=Object.keys(S.list);
  const cost=r=>Object.keys(r.in).reduce((a,k)=>a+r.in[k],0)/(r.out||1);
  const scoreQ=(r,id,q,res)=>{if(r.t=="r"||r.cy)return 0;if(S.nh.sc&&recT(r,id)==="s")return 0;if((id=="cobblestone"||id=="cobbled_deepslate")&&r.t=="s")return 0;
    const ks=Object.keys(r.in).filter(k=>I[k]);if(!ks.length)return 0;const crafts=Math.ceil(q/(r.out||1));
    return ks.reduce((a,k)=>{const want=crafts*r.in[k],own=Math.max(0,(r.gk?heq(k):haveQ(k))-(res[k]||0));return a+Math.min(own,want)/want+(r.gk?.001*Math.min(haveQ(k),want)/want:0)},0)/ks.length};
  for(let pass=0;pass<3;pass++){
    const before=JSON.stringify(S.eff),eff={},need={},done={},res={},depth={};
    const dep=id=>{if(depth[id]!=null)return depth[id];depth[id]=0;const it=I[id],r=it&&it.rec.length&&!S.base[id]&&it.rec[si(id)];if(!r||r.t=="r")return 0;let m=0;for(const k in r.in)if(I[k])m=Math.max(m,dep(k)+1);return depth[id]=m||1};
    roots.forEach(id=>{need[id]=S.list[id]||0});
    for(;;){
      let id=null,bd=-1;for(const k in need)if(!done[k]){const d=dep(k);if(d>bd){bd=d;id=k}}
      if(id==null)break;done[id]=1;
      const it=I[id];if(!it||!it.rec.length||S.base[id])continue;
      const q=Math.max(0,need[id]-haveQ(id));if(!q)continue;
      let i=scAlt(id,S.sel[id]||0);
      if(!S.man[id]){let bs=0,bc=0,b=-1;
        it.rec.forEach((r,j)=>{const sc=scoreQ(r,id,q,res);if(sc>bs+1e-9||(b>=0&&sc>0&&Math.abs(sc-bs)<=1e-9&&cost(r)<bc-1e-9)){bs=sc;bc=cost(r);b=j}});
        if(b>=0)i=b;eff[id]=i}
      const r=it.rec[i]||it.rec[0];if(!r||r.t=="r")continue;
      const crafts=Math.ceil(q/(r.out||1));
      for(const k in r.in){if(!I[k])continue;const want=crafts*r.in[k];need[k]=(need[k]||0)+want;res[k]=(res[k]||0)+Math.min(Math.max(0,(r.gk?heq(k):haveQ(k))-(res[k]||0)),want)}
    }
    S.eff=eff;if(JSON.stringify(eff)===before)break}
}
// ---- Alternative ingredients (v10): the game accepts more than the one item the recipe shows ----
// Stone tools, Stone Sword, Stone Spear, Brewing Stand: Cobblestone, Blackstone or Cobbled Deepslate. Painting: Wool of any of the 16 colours.
// The shown recipe stays first (the default); the other choices follow it as one group with a dropdown. Saved recipe numbers are mapped once (RECMIG10).
(function(){
  const COLS=["white","orange","magenta","light_blue","yellow","lime","pink","gray","light_gray","cyan","purple","blue","brown","green","red","black"];
  const esc=x=>x.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");
  const alt=(id,base,items,word,tn,glw)=>{const it=I[id];items=items.filter(k=>I[k]);if(!it||!I[base]||items.length<2)return;
    const at=it.rec.findIndex(r=>r.t!=="r"&&!r.gk&&r.in&&r.in[base]);if(at<0)return;
    const r=it.rec[at],old=it.rec.slice(),tag="alt_"+id;TAGS[tag]={n:tn,base:null,items};
    const gl=r.label.replace(new RegExp("\\b"+esc(word)+"\\b","g"),glw||(word==="Cobblestone"?"Stone Blocks":"Wool"));
    const vars=items.map(k=>{const inn={};for(const x in r.in)inn[x===base?k:x]=r.in[x];
      const v=Object.assign({},r,{label:r.label.replace(new RegExp("\\b"+esc(word)+"\\b","g"),I[k].name),in:inn,gk:"alt",gl,tg:[tag],tv:[k]});
      if(r.g)v.g=r.g.map(x=>x?[x[0]===base?k:x[0],x[1]]:null);return v});
    it.rec.splice(at,1,...vars);
    const m=old.map(x=>{const j=it.rec.indexOf(x);return j<0?at:j});if(m.some((j,i)=>j!==i))RECMIG10[id]=m};
  const STONE=["cobblestone","blackstone","cobbled_deepslate"];
  ["stone_pickaxe","stone_axe","stone_shovel","stone_hoe","stone_sword","stone_spear","brewing_stand"].forEach(id=>alt(id,"cobblestone",STONE,"Cobblestone","Stone blocks"));
  alt("painting","white_wool",COLS.map(c=>c+"_wool"),"Wool","Wool");
  // ---- Alternative ingredients (v10, part 2) ----
// Campfire, Soul Campfire, Smoker: any log, plus Crimson / Warped stems and hyphae (stripped or not). Cake, Pumpkin Pie: Egg, Blue Egg or Brown Egg.
  // Mushroom Stew, Suspicious Stew: each of the two mushrooms can be Red, Brown or Shelf Mushroom (Red + Brown is the default).
  alt("cake","egg",["egg","blue_egg","brown_egg"],"Egg","Eggs","Egg");
  alt("pumpkin_pie","egg",["egg","blue_egg","brown_egg"],"Egg","Eggs","Egg");
  alt("name_tag","iron_nugget",["iron_nugget","copper_nugget","gold_nugget"],"Iron Nugget","Nuggets","Nugget");
  alt("tnt","sand",["sand","red_sand"],"Sand","Sand","Sand");
  {const it=I.name_tag;if(it){const old=it.rec.slice(),raw=old.filter(r=>r.t==="r");it.rec=old.filter(r=>r.t!=="r").concat(raw); // the crafting recipe is the main one, Raw Material comes last
    const m=old.map(r=>it.rec.indexOf(r));if(m.some((j,i)=>j!==i))RECMIG10.name_tag=m;
    // alt() above already numbered the variants after Raw Material, so map through its numbering: Raw Material (0) -> last, variants (1..3) -> 0..2
    RECMIG10.name_tag=old.map((r,i)=>r.t==="r"?it.rec.length-1:i-1)}}
  const NETH=["crimson","warped"].flatMap(w=>[w+"_stem",w+"_hyphae","stripped_"+w+"_stem","stripped_"+w+"_hyphae"]).filter(k=>I[k]);
  {const rank=k=>["Logs","Wood","Stripped logs","Stripped wood"].indexOf(tagHead("logs",k));
    // stems / hyphae sit with the other logs / wood in the same four groups (stable sort keeps the wood order inside each group)
    TAGS.logsn={n:"Logs",base:null,items:TAGS.logs.items.concat(NETH).map((k,i)=>[k,i]).sort((a,b)=>rank(a[0])-rank(b[0])||a[1]-b[1]).map(x=>x[0])}}
  ["campfire","soul_campfire","smoker"].forEach(id=>{const it=I[id];if(!it)return;
    const old=it.rec.slice(),gks=[...new Set(it.rec.filter(r=>r.gk&&r.tg&&r.tg[0]==="logs").map(r=>r.gk))],out=[];
    it.rec.forEach(r=>{out.push(r);if(!(r.gk&&gks.includes(r.gk)))return;r.tg=["logsn"];
      const vs=it.rec.filter(x=>x.gk===r.gk);if(r!==vs[vs.length-1])return;const tpl=vs[0],b=tpl.tv[0];
      NETH.forEach(k=>{const inn={};for(const x in tpl.in)inn[x===b?k:x]=tpl.in[x];
        const v=Object.assign({},tpl,{label:tpl.label.replace(/Oak Logs?/,m=>I[k].name+(m.endsWith("s")&&!/Hyphae$/.test(I[k].name)?"s":"")),in:inn,tv:[k],tg:["logsn"]});
        if(tpl.g)v.g=tpl.g.map(x=>x?[x[0]===b?k:x[0],x[1]]:null);out.push(v)})});
    it.rec=out;const m=old.map(r=>it.rec.indexOf(r));if(m.some((j,i)=>j!==i))RECMIG10[id]=m});
  // mushrooms
  const MU=["red_mushroom","brown_mushroom","shelf_mushroom"].filter(k=>I[k]);
  if(MU.length<2)return;
  const pairs=[];MU.forEach(a=>MU.forEach(b=>pairs.push([a,b])));
  pairs.sort((x,y)=>(y[0]==="red_mushroom"&&y[1]==="brown_mushroom")-(x[0]==="red_mushroom"&&x[1]==="brown_mushroom"));
  const mush=(id,flowerTag,gl)=>{const it=I[id];if(!it)return;
    const isMu=r=>r.t!=="r"&&!r.gk&&r.in&&r.in.red_mushroom&&r.in.brown_mushroom&&r.in.bowl;
    const olds=it.rec.filter(isMu);if(!olds.length)return;
    const old=it.rec.slice(),at=it.rec.indexOf(olds[0]);
    const fl=olds.map(r=>Object.keys(r.in).find(k=>!["red_mushroom","brown_mushroom","bowl"].includes(k)));
    const t1="mu1_"+id,t2="mu2_"+id,tf="fl_"+id;
    TAGS[t1]={n:"Mushroom 1",base:null,items:MU};TAGS[t2]={n:"Mushroom 2",base:null,items:MU};
    const flowers=fl.every(Boolean)?fl:[null];if(flowerTag&&fl.every(Boolean))TAGS[tf]={n:"Flower",base:null,items:fl};
    const vars=[],first={};
    flowers.forEach(f=>pairs.forEach(([a,b],pi)=>{const inn={};inn[a]=1;inn[b]=(inn[b]||0)+1;inn.bowl=1;if(f)inn[f]=1;
      const v=Object.assign({},olds[0],{label:(f?"Bowl + ":"")+I[a].name+" + "+I[b].name+(f?" + "+I[f].name:" + Bowl"),in:inn,gk:"mu",gl,tg:f?[t1,t2,tf]:[t1,t2],tv:f?[a,b,f]:[a,b]});
      if(pi===0)first[f]=vars.length;vars.push(v)}));
    it.rec=old.filter(r=>!olds.includes(r));it.rec.splice(at,0,...vars);
    const m=old.map(r=>{const j=it.rec.indexOf(r);if(j>=0)return j;const f=fl[olds.indexOf(r)];return at+(first[fl.every(Boolean)?f:null]||0)});
    if(m.some((j,i)=>j!==i))RECMIG10[id]=m};
  mush("mushroom_stew",false,"2 Mushrooms + Bowl");
  mush("suspicious_stew",true,"Bowl + 2 Mushrooms + Flower");
})();
// ---- Dropdown for every repeated recipe (v10) ----
// Any item with 2 or more Stonecutter / Smelting / Tool recipes (single ingredient each, amount made may differ), or other recipes of the SAME kind (same type, tool, amount made, amounts and layout) that differ only in ONE
// ingredient (Stonecutter from Cobblestone / Stone, Smelt Coal Ore / Deepslate Coal Ore, ...) shows ONE recipe with a dropdown,
// exactly like the planks dropdown. Variants stay separate recipes in it.rec, so recipe numbers, saved picks and share links do not change.
(function(){
  const gsig=(r,k)=>r.g?JSON.stringify(r.g.map(x=>x?(x[0]===k?["*",x[1]]:x):null)):"";
  const strip=l=>l.replace(/\s*\([^)]*\)\s*$/,"");
  Object.keys(I).forEach(id=>{const it=I[id];if(!it||!it.rec||it.rec.length<2)return;
    const cand=it.rec.map(r=>{if(r.gk||r.t==="r"||!r.in)return[];const ks=Object.keys(r.in).filter(k=>I[k]);if(!ks.length||ks.length!==Object.keys(r.in).length)return[];
      const ty=r.t||(/^Smelt/i.test(r.label)?"f":/^Strip/i.test(r.label)?"i":"c");
      if(ks.length===1&&(ty==="s"||ty==="f"||ty==="i"))return[{k:ks[0],sig:"L|"+ty+"|"+(r.tool||"")}]; // same kind (Stonecutter / Smelting / Tool) with a single ingredient: group even when the amount made differs
      return ks.map(k=>({k,sig:[r.t||"",r.tool||"",r.out,r.in[k],ks.filter(x=>x!==k).sort().map(x=>x+":"+r.in[x]).join(","),gsig(r,k)].join("|")}))});
    const cnt={};cand.forEach(a=>a.forEach(c=>{(cnt[c.sig]=cnt[c.sig]||new Set()).add(c.k)}));
    const used=new Set(),groups=[];
    it.rec.forEach((r,i)=>{if(used.has(i))return;
      let best=null;cand[i].forEach(c=>{const ks=cnt[c.sig];if(ks.size>=2&&(!best||ks.size>cnt[best.sig].size))best=c});
      if(!best)return;
      const idx=[];it.rec.forEach((x,j)=>{if(used.has(j))return;const c=cand[j].find(y=>y.sig===best.sig);if(c)idx.push([j,c.k])});
      // one variant per ingredient (the first one found)
      const seen=new Set(),pick=idx.filter(([j,k])=>seen.has(k)?false:(seen.add(k),true));
      if(pick.length<2)return;pick.forEach(([j])=>used.add(j));groups.push(pick)});
    groups.forEach((pick,gi)=>{
      const items=pick.map(([j,k])=>k),vs=pick.map(([j])=>it.rec[j]);
      const labs=vs.map((v,n)=>strip(v.label).replace(new RegExp(I[items[n]].name.replace(/[.*+?^${}()|[\]\\]/g,"\\$&").replace(/s$/,"s?"),"i"),"Ingredient"));
      let gl=labs.every(l=>l===labs[0])?labs[0]:"";
      if(!gl){const w=vs.map(v=>strip(v.label).split(" "));let n=0;while(w.every(x=>x[n]!==undefined&&x[n]===w[0][n]))n++;gl=w[0].slice(0,n).join(" ").trim()}
      gl=gl.replace(/[\s,+]+$/,"");{const g2=gl.replace(/[\s,+]*Ingredient$/,"").replace(/[\s,+]+$/,"");if(/[A-Za-z]/.test(g2))gl=g2} // "Smelt Ingredient" -> "Smelt" (the dropdown sits right after the label)
      if(!gl||gl==="Ingredient")gl=vs[0].t==="s"?"Stonecutter":vs[0].t==="f"?"Smelting":"Any ingredient";
      const tag="ag_"+id+"_"+gi;TAGS[tag]={n:"Ingredients",base:null,items};
      pick.forEach(([j,k],n)=>{const v=it.rec[j];v.gk="ag"+gi;v.gl=gl;v.tg=[tag];v.tv=[k]})})});
})();
// Recipe types. Outline colours: crafting = green, stonecutter = cyan, smelting = orange
const TYPES={c3:{n:"Crafting",k:"c"},s:{n:"Stonecutter",k:"s"},f:{n:"Smelting",k:"f"},i:{n:"Tool",k:"i"},r:{n:"Raw material",k:"r"},b:{n:"Brewing",k:"b"},m:{n:"Smithing",k:"m"}};
const EX3=/_slab$|_sword$|^arrow$|^bread$|^cookie$|^bucket$/; // 3-in-a-row recipes are laid out in a row (small recipes without a saved grid use the top-left 2x2 slots)
function recT(r,id){if(r.t=="c2")return"c3"; /* old 2x2 recipes are normal crafting now */if(r.t=="h")return"i"; /* old "Shears" type is now a Tool */if(r.t&&TYPES[r.t])return r.t;if(/^Strip/i.test(r.label))return"i";if(/^Smelt/i.test(r.label))return"f";
  return"c3"}
const SAW='<svg class="ti" viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><circle cx="8" cy="8" r="6" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="3 1.6"/><circle cx="8" cy="8" r="1.6" fill="currentColor"/></svg>';
const FLAME='<svg class="ti" viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M8 1C9 4 12 5 12 9.500A4 4 0 0 1 4 9.500C4 8 4.800 6.800 5.500 6 6 7 6.800 7.300 7 6 7.200 4 7.500 2.500 8 1z" fill="currentColor"/></svg>';
// Tool icons: the Minecraft textures (16×16) filled with one flat Tool colour (# = filled pixel). Water = water bucket, water surface left open
const TOOLPX={
  Axe:["................",".........##.....","........####....",".......#####....","......#######...","......#######...",".......#######..","........######..",".......###.##...","......###.......",".....###........","....###.........","...###..........","..###...........","..##............","................"],
  Shovel:["................","................","...........###..","..........#####.",".........######.","........#######.",".........#####..","........#####...",".......###.#....","......###.......",".....###........","....###.........","..####..........","..###...........","...##...........","................"],
  Hoe:["................",".......###......","......#####.....",".......#######..",".........#####..","..........####..",".........####...","........###.....",".......###......","......###.......",".....###........","....###.........","...###..........","..###...........","..##............","................"],
  Shears:["................","................","........#####...",".......#####.#..","......#####.##..",".....#####.###..","....#####.####..","....###..#####..","...###...####...","...###..####....","...########.....","..#..#####......","..#..###........","...##...........","................","................"],
  Bucket:["................",".....######.....","...##########...","..##........##..","..#..........#..","..###......###..","..############..","..############..","..############..","..############..","..############..","...##########...","...##########...","....########....",".....######.....","................"],
  Water:["................",".....######.....","...##########...","..##........##..","..#..........#..","..###......###..","..############..","..############..","..############..","..############..","..############..","...##########...","...##########...","....########....",".....######.....","................"]};
const toolIco=t=>{const g=TOOLPX[t];if(!g)return"";
  const d=g.map((row,y)=>[...row.matchAll(/#+/g)].map(m=>`M${m.index} ${y}h${m[0].length}v1h-${m[0].length}z`).join("")).join("");
  return `<svg class="tico" viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true"><path d="${d}" fill="currentColor"/></svg>`};
const recRow=(r,id)=>{const t=recT(r,id);
  const ins=Object.entries(r.in).filter(([k])=>I[k]).map(([k,v])=>`<span class="rvi" title="${I[k].name}">${icon(I[k])}<em>${v}</em></span>`).join('<span class="pl">+</span>');
  return `<div class="rv">${ins}${(t=="i"||t=="h")&&recTool(r)?`<span class="pl">with</span><span class="tool">${toolIco(recTool(r))||POINT} ${recTool(r)}</span>`:""}${t=="r"?"":`<span class="ar">→</span>`}<span class="rvi" title="${I[id].name}">${icon(I[id])}<em>${r.out}</em></span></div>`};
// Recipe as a Minecraft screen (Crafting, Furnace, Stonecutter, Brewing Stand). Slot positions are in pixels of the 176-wide GUI textures in textures/gui/
// (the player-inventory part of the screens is cropped away). The size is set by --g (1 = 176px wide, 2 = 352px wide) in the CSS.
const G3=[0,1,2].flatMap(y=>[0,1,2].map(x=>[30+18*x,17+18*y]));
const GUI={
  c3:{img:"crafting3",w:176,h:79,ins:G3,out:[120,31,24]},
  f:{img:"furnace",w:176,h:79,ins:[[56,17]],fuel:[56,53],out:[112,31,24]},
  s:{img:"stonecutter",w:176,h:79,ins:[[56,35]],out:[112,31,24]},
  b:{img:"brewing",w:176,h:82,ins:[[79,17]],bot:[[56,51],[79,58],[102,51]],fuel:[17,17]},
  m:{img:"smithing",w:176,h:79,ins:[[20,35],[38,35],[56,35]],out:[112,31,24]}};
const isPotion=k=>/^(splash_|lingering_)?potion(_|$)/.test(k);
const gs=(pos,z,id,n)=>{const it=I[id];return `<span class="gs${z>16?" big":""}" style="left:calc(${pos[0]}px*var(--g));top:calc(${pos[1]}px*var(--g));width:calc(${z}px*var(--g));height:calc(${z}px*var(--g))" title="${it.name}">${icon(it)}${n>1?`<em>${n}</em>`:""}</span>`};
// Items go into the grid slots in order. The recipe only stores amounts (not the shape), so the layout is approximate. If the total fits in the grid each item gets its own slot, otherwise one slot per item with a count.
function guiSlots(r,cap){const e=Object.entries(r.in).filter(([k])=>I[k]),tot=e.reduce((a,[,v])=>a+v,0);
  if(tot<=cap)return e.flatMap(([k,v])=>Array.from({length:v},()=>[k,1]));return e.slice(0,cap)}
function recGui(r,id,t){const g=GUI[t],ents=Object.entries(r.in).filter(([k])=>I[k]);let h="";
  if(t==="b"){let ing=r.g?r.g[0]:null,pot=r.g?r.g[1]:null;
    if(!r.g){const a=ents.find(([k])=>!isPotion(k)),b=ents.find(([k])=>isPotion(k));ing=a&&[a[0],1];pot=b&&[b[0],1]}
    if(ing)h+=gs(g.ins[0],16,ing[0],ing[1]);
    if(pot)g.bot.forEach(p=>{h+=gs(p,16,pot[0],pot[1])});
    if(I.blaze_powder)h+=gs(g.fuel,16,"blaze_powder",1)}
  else{let sl=r.g||guiSlots(r,g.ins.length);
    if(r.g&&t==="c3")sl=g9(r.g);
    if(!r.g&&t==="c3"&&(sl.length===1||(sl.length>1&&sl.length<=4&&!EX3.test(id))))sl=smallGrid(sl); // small recipes without a saved shape: see SMALLPOS
    sl.forEach((x,i)=>{if(x&&I[x[0]]&&g.ins[i])h+=gs(g.ins[i],16,x[0],x[1])});
    if(t==="f"&&I[S.fuel])h+=gs(g.fuel,16,S.fuel,1);
    if(g.out)h+=gs(g.out,g.out[2],id,r.out)}
  return `<div class="gui gui-${g.img}" style="width:calc(${g.w}px*var(--g));height:calc(${g.h}px*var(--g))">${h}</div>`}
const recVis=(r,id)=>{const t=recT(r,id);return GUI[t]?`<div class="guiw">${recGui(r,id,t)}</div>`+(t==="b"?`<div class="gout">Result: ${icon(I[id])}<b>${I[id].name}</b></div>`:""):recRow(r,id)};
function qty(n,id,short){const u=S.unit,z=stackOf(id);if(u=="single"||isMob(id))return""+n;
  const parts=[];let r=n;
  if(u=="double"||u=="shulker"){const cap=(u=="double"?DOUBLE:CHEST)*z,b=Math.floor(r/cap);
    if(b){parts.push(short?b+(u=="double"?" D.C.":" S.B."):b+(u=="double"?" double chest":" shulker box")+(b>1?(u=="double"?"s":"es"):""));r-=b*cap}}
  const st=z>1?Math.floor(r/z):0;if(st){parts.push(st+" stack"+(st>1?"s":""));r-=st*z}
  if(r||!parts.length)parts.push(""+r);return parts.join(" + ")}
const subTxt=(n,id)=>isMob(id)?"Mob":S.unit=="single"?stk(n,id):n+" items";
// ---- Wood dropdown (planks / wooden slabs / logs): UI helpers ----
const gOf=(it,i)=>{const r=it.rec[i];if(!r||!r.gk)return null;const a=[];it.rec.forEach((x,j)=>{if(x.gk===r.gk)a.push(j)});return a};
// What the recipe window lists: one entry per plain recipe and one per wood group (shown with the chosen variant, else the first)
function recEntries(it,sel){const seen={},out=[];
  it.rec.forEach((r,i)=>{if(!r.gk){out.push({i,gk:null,idx:[i]});return}
    if(seen[r.gk])return;seen[r.gk]=1;const idx=gOf(it,i);out.push({i:idx.includes(sel)?sel:idx[0],gk:r.gk,idx})});
  return out}
const findVar=(it,gk,tv)=>it.rec.findIndex(x=>x.gk===gk&&x.tv.every((v,k)=>v===tv[k]));
const tagBtn=(id,i,k)=>{const r=I[id].rec[i],cur=r.tv[k];
  return `<button type="button" class="tpb" data-tp="${id}|${i}|${k}" aria-haspopup="listbox" aria-expanded="false" title="Choose the ${TAGS[r.tg[k]].n.toLowerCase()} to use">${icon(I[cur])}<span>${I[cur].name}</span><i>▾</i></button>`};
const tagBar=(id,i)=>{const r=I[id].rec[i];return `<span class="tps">${r.tg.map((t,k)=>(r.tg.length>1?`<em>${TAGS[t].n}</em>`:"")+tagBtn(id,i,k)).join("")}</span>`};
let TP=null;
function tpClose(){const p=document.getElementById("tpop");if(p)p.remove();TP=null;document.querySelectorAll(".tpb[aria-expanded=true]").forEach(b=>b.setAttribute("aria-expanded","false"))}
function tpOpen(btn){tpClose();const [id,i,k]=btn.dataset.tp.split("|"),it=I[id],r=it.rec[+i];if(!r||!r.tg)return;
  const tag=r.tg[+k],cur0=r.tv[+k];let h="",last=null;
  TAGS[tag].items.forEach(x=>{const hd=tagHead(tag,x);if(hd!==last){last=hd;if(hd)h+=`<div class="tph">${hd}</div>`}
    const own=haveQ(x);
    h+=`<button type="button" role="option" class="tpo${x===cur0?" on":""}" aria-selected="${x===cur0}" data-tv="${x}">${icon(I[x])}<span>${I[x].name}</span>${own?`<small>${own} owned</small>`:""}</button>`});
  const p=document.createElement("div");p.id="tpop";p.className="tpop";p.setAttribute("role","listbox");p.innerHTML=h;
  (btn.closest("dialog")||document.body).appendChild(p);
  const b=btn.getBoundingClientRect();p.style.minWidth=Math.max(b.width,230)+"px";
  const pw=p.offsetWidth,left=Math.max(8,Math.min(b.left,innerWidth-pw-8)),below=innerHeight-b.bottom-10,above=b.top-10,up=below<240&&above>below;
  p.style.maxHeight=Math.max(140,Math.min(380,up?above:below))+"px";p.style.left=left+"px";
  if(up)p.style.bottom=(innerHeight-b.top+4)+"px";else p.style.top=(b.bottom+4)+"px";
  TP={id,i:+i,k:+k};btn.setAttribute("aria-expanded","true");
  const on=p.querySelector(".tpo.on");if(on)p.scrollTop=Math.max(0,on.offsetTop-p.clientHeight/2+on.offsetHeight/2);
  (on||p.querySelector(".tpo")).focus({preventScroll:true})}
function tpPick(val){if(!TP)return;const {id,i,k}=TP,it=I[id],r=it.rec[i];if(!r)return tpClose();
  const tv=r.tv.slice();tv[k]=val;const j=findVar(it,r.gk,tv);tpClose();if(j<0)return;
  S.sel[id]=j;S.man[id]=true;
  if(r.gk==='mu'&&window.MUNDANE_LINK&&MUNDANE_LINK.includes(id))MUNDANE_LINK.forEach(o=>{const q=findVar(I[o],'mu',tv);if(q>=0){S.sel[o]=q;S.man[o]=true}}); // same ingredient for Potion, Splash and Lingering
  S.openSel=null;refresh();if($("dlg").open&&cur===id)drawRec()}
const recOpt=(r,id,i,sel,grp)=>`<button type="button" class="rec pk t-${TYPES[recT(r,id)].k} ${sel?"sel":""}" data-pick="${id}|${i}"><b>${grp&&r.gl?r.gl:r.label}</b><span class="tb">${isWait(r,id)?CLOCK:typeIcon(recT(r,id),recTool(r))} ${typeName(r,id)}</span>${recVis(r,id)}</button>`;
const recPicker=id=>{const it=I[id],sel=si(id),open=S.openSel==id;
  return `<div class="rsw"><button class="btn rsb" type="button" data-rs="${id}" aria-expanded="${open}">Recipe: ${it.rec[sel].label}${S.auto&&!S.man[id]&&it.rec.length>1?" (auto)":""} ${open?"▴":"▾"}</button>${open?`<div class="rsl">${recEntries(it,sel).filter(e=>!scHide(it,id,e.i)).map(({i,gk,idx})=>recOpt(it.rec[i],id,i,gk?idx.includes(sel):i==sel,gk)).join("")}</div>`:""}</div>`};
const recTool=r=>r.tool==="none"?"":r.t=="h"?"Shears":r.t=="r"?"":(r.tool||"Axe");
// Recipes that just happen over time (copper weathering, coral drying out): shown as "Time" with a clock, not as a Tool
const isWait=(r,id)=>recT(r,id)=="i"&&r.tool==="none"&&/^(Weathers over time|Dries out)$/.test(r.glab||r.label);
const CLOCK='<svg class="ti" viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><circle cx="8" cy="8" r="6.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M8 4.5V8l2.5 1.8" fill="none" stroke="currentColor" stroke-width="2"/></svg>';
const typeName=(r,id)=>{const t=recT(r,id);if(isWait(r,id))return"Time";if(t=="f"){const st=fastStation(r,id);if(st)return"Smelting · "+(st=="blast"?"Blast Furnace":"Smoker")}return t=="i"?"Tool"+(recTool(r)?" · "+recTool(r)+(recTool(r)=="Water"?"":recTool(r)=="Shears"?" · left-click":" · right-click"):""):TYPES[t].n};
const POINT='<svg class="ti" viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M4 1l8 7-3.500.600 2 4-1.800.900-2-4L4 12z" fill="currentColor"/></svg>';
const PICK='<svg class="ti" viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M1.500 6C4.500 2.500 11.500 2.500 14.500 6l-1.600 1C10.800 4.800 5.200 4.800 3.100 7zM7 6.500h2L10.200 15H5.800z" fill="currentColor"/></svg>';
const BREW='<svg class="ti" viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M6 1h4v1H9v3l3.500 7.500A2 2 0 0 1 10.700 15H5.300a2 2 0 0 1-1.800-2.500L7 5V2H6z" fill="currentColor"/></svg>';
const ANVIL='<svg class="ti" viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M1 2h14v4h-3c-.5 1.500-1.500 2-3 2.500V11h3v3H4v-3h3V8.500C5 8 4.200 7 3.800 6H1z" fill="currentColor"/></svg>';
const typeIcon=(t,tool)=>t=="i"||t=="h"?toolIco(tool)||POINT:t=="r"?PICK:t=="s"?SAW:t=="f"?FLAME:t=="b"?BREW:t=="m"?ANVIL:`<span class="gi g${t[1]}">${"<i></i>".repeat(t[1]*t[1])}</span>`;
// Fuel: 1 fuel item smelts this many items. Fuel is counted as one unit in the plan.
S.rcol={};try{S.rcol=JSON.parse(localStorage.getItem("bb_rcol_v1")||"{}")||{}}catch(e){}
S.steps=true;try{var _sv=localStorage.getItem("bb_steps_v1");if(_sv!==null)S.steps=_sv=="1"}catch(e){}
const FUEL={coal:{burn:8},charcoal:{burn:8},coal_block:{burn:80},dried_kelp_block:{burn:20},blaze_rod:{burn:12},lava_bucket:{burn:100},oak_log:{burn:1.5},oak_planks:{burn:1.5},bamboo_block:{burn:1.5},oak_slab:{burn:.75},stick:{burn:.5},bamboo:{burn:.25}};
function setFuel(k){S.fuel=k;const b=I[k];I.__fuel={id:"__fuel",name:"Fuel: "+b.name,tab:-1,col:b.col,img:"textures/items/fuel.png",rec:[],stack:b.stack||64}}
setFuel("coal");S.ufuel="coal";S.fuelMan=false;S.fauto=false;
// Recommended fuel: the one your inventory covers best; on a tie, the least wasted burn. null = you own no fuel
function bestFuel(smelts,own){let best=null,bc=0,bw=0;
  for(const k in FUEL){const o=own(k);if(o<=0||!I[k])continue;const need=Math.ceil(smelts/FUEL[k].burn),c=Math.min(o,need)/need,w=need*FUEL[k].burn-smelts;
    if(c>bc+1e-9||(c>bc-1e-9&&w<bw)){best=k;bc=c;bw=w}}
  return best}
const fmt=x=>Math.round(x*10)/10; // list: id->amount, sel: id->recipe index
// Both pages share this file. Elements that exist only on the other page become harmless detached stand-ins.
const GH={};const $=id=>document.getElementById(id)||(GH[id]||(GH[id]=(()=>{const g=document.createElement("dialog");g.showModal=g.close=()=>{};return g})()));
const ab=n=>n.name.split(" ").map(w=>w[0]).join("").slice(0,2).toUpperCase();
const icon=(it,c="ico")=>it.img?`<img class="${c} tex" src="${it.img}" alt="" loading="lazy" decoding="async">`:`<span class="${c}" style="background:${it.col};color:${lum(it.col)>150?'#111':'#fff'}">${ab(it)}</span>`;
function lum(h){const n=parseInt(h.slice(1),16);return .3*(n>>16)+.59*((n>>8)&255)+.11*(n&255)}
const stackTxt=(n,id)=>{if(isMob(id))return'';const z=stackOf(id);if(z==1)return n>1?`${n} slots (does not stack)`:'';return n>=z?`${Math.floor(n/z)} stack${n>=2*z?'s':''}${z!=64?' of '+z:''}${n%z?' + '+n%z:''}`:''};

const AZK="bb_az_v1",OK2="bb_order_v2",SVK="bb_surv_v1";
// Items you cannot get as an item in normal Survival (creative/operator only, or never drops). Everything else stays.
// Potion of Luck (and its splash / lingering / arrow forms) cannot be brewed or found, so it is Creative-only. Potion of Infestation CAN be brewed (Awkward Potion + Stone), so it stays.
const NOSURV=new Set("mob_giant mob_illusioner bedrock barrier structure_void structure_block jigsaw command_block chain_command_block repeating_command_block command_block_minecart debug_stick knowledge_book light spawner trial_spawner vault reinforced_deepslate end_portal_frame budding_amethyst petrified_oak_slab suspicious_sand suspicious_gravel frogspawn farmland dirt_path player_head test_block test_instance_block test_block_accept test_block_fail test_block_log".split(" "));
const notSurv=id=>{const it=I[id];if(!it||it.custom)return false;return it.tab==10||NOSURV.has(id)||/_spawn_egg$/.test(id)||/^infested_|^light_\d+$|^test_block/.test(id)||/^(splash_potion_|lingering_potion_|tipped_arrow_|potion_)luck$/.test(id)};
S.surv=true;try{S.surv=localStorage.getItem(SVK)!="0"}catch(e){}
// Category tabs on the item board: -1 = All, 0..10 = the creative tabs in TABS, TABS.length = Mobs (see MOB_LIST)
const CATK="bb_cat_v1",CATS=["All",...TABS,"Mobs"];
S.cat=-1;try{const c=localStorage.getItem(CATK);if(c!==null&&+c>=-1&&+c<=TABS.length)S.cat=+c}catch(e){}
function boardIds(){
  const q=S.q.trim().toLowerCase(),cat=q?-1:S.cat; // while you type in the search box it looks through every tab
  const ok=id=>I[id]&&!id.startsWith("__")&&!HID.has(id)&&!(S.surv&&notSurv(id))&&(!q||bbFind(I[id].name,q));
  const inB=new Set(BOARD);
  // A tab shows its own list in the in-game order (T[cat]); an item that belongs to several tabs (Oak Log, Oak Door...) shows up in each.
  // "All" and the search show every item once.
  let ids=cat>=0?[...new Set(T[cat]||[])].filter(ok):BOARD.filter(ok).concat(q?Object.keys(I).filter(id=>!inB.has(id)&&ok(id)):[]); // search also finds items that are not on the board
  if(S.az)ids=ids.slice().sort((a,b)=>I[a].name.localeCompare(I[b].name,undefined,{numeric:true}));
  return ids; // items stay in place when they get an amount
}
/* redraw the board when which items have an amount changes, but never between press and release (the click would miss) */
let PD=false,gridKey="";
const listKey=()=>Object.keys(S.list).sort().join();
addEventListener("pointerdown",()=>{PD=true},true);
["pointerup","pointercancel"].forEach(t=>addEventListener(t,()=>{PD=false;setTimeout(regroup,0)},true));
function regroup(){
  if(PD||PAGE!="board"||listKey()===gridKey)return;
  drawGrid();
  if(ED&&slotOf(ED)){slotOf(ED).classList.add("sel");placeInl()}
}
const slotNm=id=>`<span class="sname">${I[id].name}</span>`;
function drawGrid(){
  if(PAGE!="board")return;
  const q=S.q.trim(),ids=boardIds();gridKey=listKey();
  const cs=$("catSeg");if(cs){if(!cs.children.length)cs.innerHTML=CATS.map((n,i)=>`<button class="tab" type="button" data-cat="${i-1}" aria-selected="false">${n.replace(/&/g,"&amp;")}</button>`).join("");
    cs.classList.toggle("searching",!!q);cs.querySelectorAll("[data-cat]").forEach(b=>b.setAttribute("aria-selected",String(+b.dataset.cat===S.cat)))}
  const emptyMsg=q?`No items match "${q.replace(/[<>&"]/g,"")}".`:S.surv&&(S.cat===9||S.cat===10)?`${CATS[S.cat+1]} are not Survival items. Turn off "Survival items only" to see them.`:"No items in this tab.";
  $("grid").innerHTML=ids.length?ids.map(id=>{const it=I[id];return `<button class="slot named${S.list[id]?' has':''}" data-id="${id}" aria-label="${it.name}">${icon(it)}${slotNm(id)}${S.list[id]?`<span class="cnt">${S.list[id]}</span>`:''}${S.del?'<span class="dx" aria-hidden="true">×</span>':''}</button>`}).join(""):`<p class="empty big">${emptyMsg}</p>`;
  const bc=$("boardCount");bc.textContent=ids.length+(!q&&S.cat===TABS.length?" mob":" item")+(ids.length==1?"":"s");
  if(!q&&S.surv&&S.cat>=0&&T[S.cat]){const hid=new Set(T[S.cat].filter(id=>I[id]&&!id.startsWith("__")&&!HID.has(id)&&notSurv(id))).size;if(hid)bc.textContent+=` · ${hid} hidden by "Survival items only"`}
  const sv=$("survToggle");if(sv)sv.checked=!!S.surv;
  document.querySelectorAll("#sortSeg [data-sort]").forEach(b=>b.setAttribute("aria-selected",String((b.dataset.sort=="az")==!!S.az)));
}
function calc(){
  computeEff();const raw={};
  const go=(id,q,P)=>{const it=I[id];if(!it)return;if(!it.rec.length||(it.rec[si(id)]||{}).t=="r"||(P&&P[id])){raw[id]=(raw[id]||0)+q;return} // P: items above in this chain (a recipe loop counts the item as raw)
    const r=it.rec[si(id)];const n=Math.ceil(q/r.out),P2=Object.assign({},P,{[id]:1});
    for(const k in r.in)go(k,n*r.in[k],P2)};
  for(const id in S.list)go(id,S.list[id]);
  return raw;
}
// Materials plan page: show a recipe as ingredient chips with the total needed for the amount in the list
function recChips(id,r){const e=Object.entries(r.in||{});if(r.t=="r"||!e.length)return"";const n=Math.ceil(S.list[id]/r.out);
  return e.map(([k,q])=>`<span class="lci">${icon(I[k])}<b>${q*n}</b> ${I[k].name}</span>`).join("")}
function drawSide(){
  computeEff();setTimeout(regroup,0);
  const allIds=Object.keys(S.list),lq=(S.lq||"").trim().toLowerCase(),ids=lq?allIds.filter(id=>bbFind(I[id].name,lq)):allIds;
  const lqi=document.getElementById("lq");if(lqi)lqi.hidden=!allIds.length;
  document.querySelectorAll("#grid .slot[data-id]").forEach(s=>s.classList.toggle("has",!!S.list[s.dataset.id]));
  $("list").innerHTML=ids.length?ids.map(id=>{const it=I[id];const r=it.rec[si(id)];
    return `<div class="row">${icon(it)}<div class="t">${it.name}${r?((c)=>c?`<div class="lcis">${c}${it.rec.length>1?`<button class="lnk" type="button" data-rec="${id}" aria-label="Change recipe for ${it.name}" title="${r.label}">Change ▾</button>`:""}</div>`:`<small>${it.rec.length>1?`<button class="lnk" type="button" data-rec="${id}">${r.label} ▾</button>`:r.label}</small>`)(PAGE=="plan"?recChips(id,r):""):''}</div><input class="qn" type="number" min="0" value="${S.list[id]}" data-set="${id}" aria-label="Amount of ${it.name}"><button class="x" data-rm="${id}" aria-label="Remove ${it.name}">×</button></div>`}).join(""):`<p class="empty">${allIds.length?"No items in your list match your search.":"Nothing yet. Click an item to add it."}</p>`;
  const hd=document.querySelector("aside h2");if(hd)hd.innerHTML="Build list"+(allIds.length?` <span class="bcount">(${allIds.length} ${allIds.length==1?"item":"items"})</span>`:"");
  const pc=document.getElementById("planCount");if(pc)pc.textContent=allIds.length?"("+allIds.length+")":"";
  const raw=calc();const rk=Object.keys(raw).sort((a,b)=>raw[b]-raw[a]);
  if($("raw"))$("raw").innerHTML=rk.length?rk.map(id=>{const it=I[id];return `<div class="row">${icon(it)}<div class="t">${it.name}<small>${stackTxt(raw[id],id)}</small></div><b>${raw[id]}</b></div>`}).join(""):`<p class="empty">Your totals show up here.</p>`;
}
function refresh(){drawGrid();drawSide();plan()}

let cur=null;
function openDlg(id){
  cur=id;RE.on=false;const it=I[id];
  $("dIco").outerHTML=icon(it).replace('class="ico','id="dIco" class="ico');
  $("dName").textContent=it.name;
  $("dSub").textContent=it.mob?"Mob":it.rec.length?"Choose a recipe":"Raw material";
  drawRec();
  if(!$("dlg").open)$("dlg").showModal();
}
function drawRec(){
  if(RE.on){RE.draw();return}
  const it=I[cur];const bar=`<div class="edbar"><button class="btn" type="button" data-ed="edit">✎ Edit recipes</button><span class="hint" style="margin:0">Fix a recipe by clicking its slots.</span>${S.man[cur]?`<button class="btn" type="button" data-defrec="${cur}" title="Forget your pick and use the default recipe again">Change back to default recipe</button>`:""}</div>`;let html="";
  if(!it.rec.length){html=`<p>${it.name} is a raw material. There is no recipe, so you gather it directly.</p>`}
  else{
    const sel=si(cur);
    const txt=r=>Object.keys(r.in).length?Object.entries(r.in).map(([k,v])=>`${v} × ${I[k]?I[k].name:k}`).join(", ")+` → ${r.out} × ${it.name}`:`${r.out} × ${it.name}`;
    html=recEntries(it,sel).map(({i,gk,idx})=>{const r=it.rec[i];return `<label class="rec t-${TYPES[recT(r,cur)].k}"><input type="radio" name="rc" value="${i}" ${(gk?idx.includes(sel):i==sel)?'checked':''}><b>${gk?r.gl:r.label}</b>${gk?tagBar(cur,i):""}<span class="tb">${isWait(r,cur)?CLOCK:typeIcon(recT(r,cur),recTool(r))} ${typeName(r,cur)}</span>${recVis(r,cur)}<small>${txt(r)}</small></label>`}).join("")+(it.rec.length<2?`<p class="stack">This item has only one recipe.</p>`:"");
  }
  if(it.custom)html+=`<button class="btn del" id="delC" type="button">Delete this custom item</button>`;
  $("pRec").innerHTML=it.mob?`<p>${it.name} is a mob. Catch or farm it; it has no recipe.</p>`:bar+html;
  const b=$("delC");if(b)b.onclick=()=>delCustom(cur);
}
$("q").oninput=e=>{S.q=e.target.value;drawGrid()};
if($("catSeg"))$("catSeg").onclick=e=>{const b=e.target.closest("[data-cat]");if(!b)return;S.cat=+b.dataset.cat;try{localStorage.setItem(CATK,String(S.cat))}catch(x){}drawGrid();const g=document.getElementById("gw");if(g)g.scrollTop=0};
$("sortSeg").onclick=e=>{const b=e.target.closest("[data-sort]");if(!b)return;S.az=b.dataset.sort=="az";try{localStorage.setItem(AZK,S.az?"1":"0")}catch(x){}drawGrid()};
const grid=$("grid");
grid.onclick=e=>{const s=e.target.closest(".slot");if(s){if(S.del)hideItem(s.dataset.id);else openEdit(s.dataset.id)}};
grid.oncontextmenu=e=>{const s=e.target.closest(".slot");if(!s)return;e.preventDefault();if(!S.del){commitEdit();openDlg(s.dataset.id)}};

$("pRec").onchange=e=>{if(e.target.name=="rc"){S.sel[cur]=+e.target.value;S.man[cur]=true;refresh();$("dlg").close()}};
// ---- Wood dropdown events ----
document.addEventListener("click",e=>{const b=e.target.closest(".tpb");
  if(b){e.preventDefault();const was=b.getAttribute("aria-expanded")==="true";tpClose();if(!was)tpOpen(b);return}
  const o=e.target.closest(".tpo");if(o){tpPick(o.dataset.tv);return}
  if(TP&&!e.target.closest("#tpop"))tpClose()});
document.addEventListener("keydown",e=>{if(!TP)return;
  if(e.key==="Escape"){e.preventDefault();e.stopPropagation();tpClose();return}
  if(e.key==="ArrowDown"||e.key==="ArrowUp"){const o=[...document.querySelectorAll("#tpop .tpo")],i=o.indexOf(document.activeElement);
    if(o.length){e.preventDefault();o[Math.max(0,Math.min(o.length-1,i+(e.key==="ArrowDown"?1:-1)))].focus()}}},true);
addEventListener("resize",tpClose);
document.addEventListener("scroll",e=>{if(TP&&!(e.target.closest&&e.target.closest("#tpop")))tpClose()},true);


// ---- Recipe editor (v9): used by the recipe window and by Add a block/item ----
// Click a slot: choose an item. Right-click: amount. Drag a filled slot: move / swap. Double-click: duplicate into the next empty slot. Small red x: clear the slot.
const EDTY=[["c3","Crafting"],["f","Smelting"],["s","Stonecutter"],["b","Brewing"],["m","Smithing"],["i","Tool"],["r","Raw material"]];
const CAPG={c3:9,f:1,s:1,b:2,m:3,i:1,r:0};
const inFromG=c=>{const m={};(c.g||[]).forEach(x=>{if(x&&I[x[0]]&&x[1]>0)m[x[0]]=(m[x[0]]||0)+x[1]});return m};
function layoutG(items,t,id){ // put a flat list of [id,n] into the slots of type t
  const cap=CAPG[t];if(t==="b"){const ing=items.find(x=>!isPotion(x[0])),pot=items.find(x=>isPotion(x[0]));return[ing||null,pot||null]}
  const a=Array(cap).fill(null);if(t==="c3"&&(items.length===1||(items.length>1&&items.length<=4&&!(id&&EX3.test(id)))))return smallGrid(items);else items.slice(0,cap).forEach((x,i)=>a[i]=x);return a}
function toWork(r,id){const t=recT(r,id),c={label:r.label,out:r.out||1,t,tool:r.t==="h"?"Shears":r.tool};
  if(r.g){c.g=r.g.map(x=>x?[x[0],x[1]]:null);if(t==="c3")c.g=g9(c.g)}
  else if(t==="b"){const e=Object.entries(r.in),a=e.find(([k])=>!isPotion(k)),b=e.find(([k])=>isPotion(k));c.g=[a?[a[0],a[1]]:null,b?[b[0],b[1]]:null]}
  else if(t==="r")c.g=[];
  else c.g=layoutG(guiSlots(r,Math.max(CAPG[t],1)).map(x=>[x[0],x[1]]),t,id);
  return c}
// recipe name used when the name box is left empty, e.g. "4 Planks, 2 Sticks"
const autoLabel=(c,inp,n)=>c.t==="r"?"Raw material":Object.keys(inp).length?Object.entries(inp).map(([k,v])=>v+" "+(v>1&&!/s$/i.test(I[k].name)?I[k].name+"s":I[k].name)).join(", "):"Recipe "+(n+1);
function amtInput(el,cur0,done){const host=el.closest(".gui,.rv")||el.parentElement,old=host.querySelector(".amt");if(old)old.remove();
  const inp=document.createElement("input");inp.type="number";inp.min="0";inp.className="amt";inp.value=cur0;inp.setAttribute("aria-label","Amount");
  const hr=host.getBoundingClientRect(),er=el.getBoundingClientRect();
  inp.style.left=(er.left-hr.left)+"px";inp.style.top=(er.top-hr.top)+"px";inp.style.width=Math.max(er.width,44)+"px";inp.style.height=Math.max(er.height,24)+"px";
  host.appendChild(inp);inp.focus();inp.select();let fin=false;
  const end=ok=>{if(fin)return;fin=true;const v=Math.floor(+inp.value);inp.remove();if(ok&&inp.value!==""&&!isNaN(v))done(v)};
  inp.onkeydown=e=>{if(e.key==="Enter"){e.preventDefault();end(true)}else if(e.key==="Escape"){e.preventDefault();e.stopPropagation();end(false)}};
  inp.onblur=()=>end(true)}
let pkAt=0; // when the item picker last opened (a double-click must not pick an item by accident)
// cfg: item() = the result item (object with name/col/img), saveLabel, canReset(), onSave(recipes), onCancel(), onReset(), allowEmpty()
function mkEditor(host,cfg){
  const E={host,on:false,recs:[],msg:"",t:0},esc=s=>(s||"").replace(/"/g,"&quot;");
  const pos=(p,z)=>`left:calc(${p[0]}px*var(--g));top:calc(${p[1]}px*var(--g));width:calc(${z}px*var(--g));height:calc(${z}px*var(--g))`;
  const cell=x=>x&&I[x[0]]?icon(I[x[0]])+(x[1]>1?`<em>${x[1]}</em>`:""):"";
  const xbtn=(i,s,x)=>`<b class="sx" role="button" tabindex="0" data-ed="clr" data-i="${i}" data-s="${s}" title="Remove ${I[x[0]].name}" aria-label="Remove ${I[x[0]].name}">×</b>`;
  const slot=(p,z,i,s,x,kind,drag)=>{kind=kind||"slot";const o=kind==="out",has=!o&&x&&I[x[0]];
    const title=o?"Result · click to change how many it makes":has?`${I[x[0]].name} · click: change item · right-click: amount${drag?" · drag: move · double-click: duplicate":""}`:"Empty slot · click to choose an item";
    return `<span class="gs ed${z>16?" big":""}${has?" full":""}${has&&drag?" mv":""}" role="button" tabindex="0" data-ed="${kind}" data-i="${i}" data-s="${s}" style="${pos(p,z)}" title="${title}">${o?icon(cfg.item())+(x[1]>1?`<em>${x[1]}</em>`:""):cell(x)}${has?xbtn(i,s,x):""}</span>`};
  const chip=(i,s,x,kind,label)=>{const has=kind==="slot"&&x&&I[x[0]];
    return `<span class="rvi ed${has?" full":""}" role="button" tabindex="0" data-ed="${kind}" data-i="${i}" data-s="${s}" title="${label}">${kind==="out"?icon(cfg.item())+(x[1]>1?`<em>${x[1]}</em>`:""):has?cell(x):`<span class="ico emp">+</span>`}${has?xbtn(i,s,x):""}</span>`};
  function body(c,i){const t=c.t,g=GUI[t];
    if(g){let h="";
      if(t==="b"){h+=slot(g.ins[0],16,i,0,c.g[0],"slot",false);g.bot.forEach(p=>{h+=slot(p,16,i,1,c.g[1],"slot",false)});if(I.blaze_powder)h+=gs(g.fuel,16,"blaze_powder",1)}
      else{g.ins.forEach((p,k)=>{h+=slot(p,16,i,k,c.g[k],"slot",true)});if(t==="f"&&I[S.fuel])h+=gs(g.fuel,16,S.fuel,1);h+=slot(g.out,g.out[2],i,0,[null,c.out],"out")}
      return `<div class="guiw${t==="c2"?" sm":""}"><div class="gui gui-${g.img}" style="width:calc(${g.w}px*var(--g));height:calc(${g.h}px*var(--g))">${h}</div></div>`+(t==="b"?`<div class="gout">Result: ${icon(cfg.item())}<b>${cfg.item().name}</b></div>`:"")}
    const tools=["Axe","Shovel","Hoe","Shears","Water","Bucket","none"];
    return `<div class="rv ed">${t==="i"?chip(i,0,c.g[0],"slot","Click to choose an item · right-click for amount")+`<span class="pl">with</span>${toolIco(c.tool||"Axe")}<select class="rtool" data-ed="tool" data-i="${i}" aria-label="Tool">${tools.map(x=>`<option value="${x}" ${(c.tool||"Axe")===x?"selected":""}>${x==="none"?"No tool":x}</option>`).join("")}</select>`:""}${t==="r"?"":`<span class="ar">→</span>`}${chip(i,0,[null,c.out],"out","Click to change how many it makes")}</div>`+(t==="r"?`<p class="hint" style="margin:4px 0 0">No ingredients: you gather it directly (for example with Silk Touch).</p>`:"")}
  E.draw=()=>{
    const html=`<div class="edbar"><b>${cfg.title||"Editing recipes"}</b><span class="hint" style="margin:0">Left-click a slot: choose an item. Right-click: change the amount (0 clears it). Hold and drag an item to move it. Double-click to duplicate. × clears a slot.</span></div>`+
     E.recs.map((c,i)=>`<div class="rec ed t-${TYPES[c.t].k}" data-i="${i}"><div class="rbh"><input class="rl" data-ed="label" data-i="${i}" value="${esc(c.label)}" placeholder="Recipe name (empty = filled in for you)" aria-label="Recipe name"><button class="x" type="button" data-ed="del" data-i="${i}" aria-label="Delete recipe" title="Delete this recipe">×</button></div>
       <div class="rtys" role="group" aria-label="Recipe type">${EDTY.map(([k,n])=>`<button type="button" class="rty${k===c.t?" on":""}" data-ed="type" data-i="${i}" data-t="${k}">${n}</button>`).join("")}</div>${body(c,i)}</div>`).join("")+
     (E.msg?`<p class="edmsg" role="alert">${E.msg}</p>`:"")+
     `<div class="edfoot"><button class="btn" type="button" data-ed="add">+ Add a recipe</button>${cfg.canReset&&cfg.canReset()?`<button class="btn" type="button" data-ed="reset" title="Go back to the built-in recipes">Reset to default</button>`:""}<span class="sp"></span><button class="btn" type="button" data-ed="cancel">Cancel</button><button class="btn pri" type="button" data-ed="save">${cfg.saveLabel||"Save recipes"}</button></div>`;
    const sc=host.closest(".nb")||host.closest("dialog"),keep=sc?sc.scrollTop:0;host.innerHTML=html;if(sc)sc.scrollTop=keep};
  E.start=recs=>{E.recs=recs;E.msg="";E.on=true;E.draw()};
  E.collect=()=>{const out=[];
    for(const[n,c]of E.recs.entries()){const inp=inFromG(c);
      if(c.t!=="r"&&!Object.keys(inp).length){E.msg=`"${c.label||"Recipe "+(n+1)}" has no ingredients. Click a slot to add one.`;E.draw();return null}
      const r={label:(c.label||"").trim()||autoLabel(c,inp,n),out:Math.max(1,Math.floor(+c.out)||1),in:c.t==="r"?{}:inp,t:c.t};
      if(c.t==="i")r.tool=c.tool||"Axe";
      if(GUI[c.t])r.g=c.g.map(x=>x&&x[0]&&x[1]>0?[x[0],x[1]]:null);
      if(c.gk&&c.snap===JSON.stringify([c.t,c.out,c.tool||"",c.g])){r.gk=c.gk;r.glab=r.label}
      out.push(r)}
    if(!out.length&&!(cfg.allowEmpty&&cfg.allowEmpty())){E.msg=cfg.emptyMsg||"Keep at least one recipe.";E.draw();return null}
    return out};
  // double-click: copy the item into the next empty slot
  E.dup=(i,k)=>{const c=E.recs[i],x=c&&c.g&&c.g[k],n=c?CAPG[c.t]:0;if(!x||!n||c.t==="b"||c.t==="i"||c.t==="m")return;
    for(let d=1;d<n;d++){const j=(k+d)%n;if(!c.g[j]){c.g[j]=[x[0],x[1]];E.msg="";E.draw();return}}
    E.msg="No empty slot left to copy into.";E.draw()};
  // drag a filled slot onto another slot: move it, or swap when the other slot is full
  E.move=(i1,k1,i2,k2)=>{const a=E.recs[i1],b=E.recs[i2];if(!a||!b||(i1===i2&&k1===k2))return;
    const x=a.g[k1]||null,y=b.g[k2]||null;b.g[k2]=x;a.g[k1]=y;E.msg="";E.draw()};
  E.act=(a,kind)=>{const act=a.dataset.ed,i=+a.dataset.i,sI=+a.dataset.s,c=E.recs[i];if(act!=="slot")clearTimeout(E.t);
    if(act==="cancel"){E.on=false;cfg.onCancel();return}
    if(act==="save"){if(cfg.check&&!cfg.check())return;const out=E.collect();if(out)cfg.onSave(out);return}
    if(act==="add"){E.recs.push({label:"",out:1,t:"c3",g:Array(9).fill(null)});E.msg="";E.draw();return}
    if(act==="reset"){cfg.onReset();return}
    if(!c)return;
    if(act==="del"){E.recs.splice(i,1);E.msg="";E.draw();return}
    if(act==="clr"){c.g[sI]=null;E.msg="";E.draw();return}
    if(act==="type"){const nt=a.dataset.t;if(nt!==c.t){const items=(c.g||[]).filter(x=>x&&x[0]);c.g=nt==="r"?[]:layoutG(items.map(x=>[x[0],x[1]]),nt);
        const dropped=items.length-(c.g||[]).filter(Boolean).length;c.t=nt;if(nt==="i"&&!c.tool)c.tool="Axe";E.msg=dropped>0&&nt!=="b"?"Some items did not fit in the new layout and were removed.":""}E.draw();return}
    if(act==="slot"){
      if(kind==="ctx"){const x=c.g[sI];if(!x)return;amtInput(a,x[1],v=>{c.g[sI]=v>0?[x[0],v]:null;E.draw()});return}
      pkAt=performance.now();openPickCb(id=>{const x=c.g[sI];c.g[sI]=id?[id,x?x[1]:1]:null;E.msg="";E.draw()},!!c.g[sI]);return}
    if(act==="out"){amtInput(a,c.out,v=>{c.out=Math.max(1,v);E.draw()});return}}
  host.addEventListener("click",e=>{if(!E.on||e.target.closest("input,select"))return;
    if(E.noClick){e.preventDefault();return}
    const a=e.target.closest("[data-ed]");if(!a)return;e.preventDefault();
    if(a.dataset.ed==="slot"&&a.classList.contains("full")){ // wait a moment: a second click means "duplicate", not "choose an item"
      if(e.detail>1)return;clearTimeout(E.t);E.t=setTimeout(()=>{if(a.isConnected)E.act(a,"click")},320);return}
    E.act(a,"click")});
  host.addEventListener("dblclick",e=>{if(!E.on||e.target.closest(".sx"))return;const a=e.target.closest(".gs.ed.mv[data-ed=slot]");if(!a)return;
    clearTimeout(E.t);e.preventDefault();E.dup(+a.dataset.i,+a.dataset.s)});
  host.addEventListener("contextmenu",e=>{const a=e.target.closest("[data-ed=slot],[data-ed=out]");if(E.on&&a){e.preventDefault();E.act(a,"ctx")}});
  host.addEventListener("keydown",e=>{if(!E.on||!e.target.matches)return;
    if((e.key==="Enter"||e.key===" ")&&e.target.matches("[role=button][data-ed]")){e.preventDefault();E.act(e.target,"click")}
    else if((e.key==="Delete"||e.key==="Backspace")&&e.target.matches(".gs.ed.full[data-ed=slot]")){e.preventDefault();const c=E.recs[+e.target.dataset.i];if(c){c.g[+e.target.dataset.s]=null;E.msg="";E.draw()}}});
  host.addEventListener("input",e=>{const t=e.target;if(E.on&&t.dataset&&t.dataset.ed==="label")E.recs[+t.dataset.i].label=t.value});
  host.addEventListener("change",e=>{const t=e.target;if(E.on&&t.dataset&&t.dataset.ed==="tool"){E.recs[+t.dataset.i].tool=t.value;E.draw()}});
  // ---- hold and drag ----
  host.addEventListener("dragstart",e=>e.preventDefault()); // the item images must not start the browser's own image drag
  let dr=null;
  const endDrag=()=>{if(!dr)return;document.removeEventListener("pointermove",mv);document.removeEventListener("pointerup",up);document.removeEventListener("pointercancel",stop);document.removeEventListener("keydown",kd,true);
    if(dr.g)dr.g.remove();if(dr.tg)dr.tg.classList.remove("drop");if(dr.s)dr.s.classList.remove("dragging");document.body.classList.remove("edrag");const d=dr;dr=null;return d};
  const quiet=()=>{E.noClick=true;setTimeout(()=>{E.noClick=false},0)};
  function mv(e){if(!dr)return;
    if(!dr.on){if(Math.hypot(e.clientX-dr.x,e.clientY-dr.y)<6)return;dr.on=true;clearTimeout(E.t);
      const g=document.createElement("div");g.className="gs dragghost"+(dr.s.classList.contains("big")?" big":"");g.innerHTML=dr.s.innerHTML;g.querySelectorAll(".sx").forEach(x=>x.remove());
      const r=dr.s.getBoundingClientRect();g.style.width=r.width+"px";g.style.height=r.height+"px";g.style.setProperty("--g",getComputedStyle(dr.s).getPropertyValue("--g")||"1");
      (host.closest("dialog")||document.body).appendChild(g);dr.g=g;dr.s.classList.add("dragging");document.body.classList.add("edrag")}
    dr.g.style.left=e.clientX+"px";dr.g.style.top=e.clientY+"px";
    const el=document.elementFromPoint(e.clientX,e.clientY),t=el&&el.closest?el.closest(".gs.ed.mv, .gs.ed[data-ed=slot]"):null;
    const ok=t&&host.contains(t)&&E.recs[+t.dataset.i]&&E.recs[+t.dataset.i].t!=="b"&&t!==dr.s?t:null;
    if(ok!==dr.tg){if(dr.tg)dr.tg.classList.remove("drop");if(ok)ok.classList.add("drop");dr.tg=ok}}
  function up(){const d=endDrag();if(!d||!d.on)return;quiet();if(d.tg)E.move(d.i,d.k,+d.tg.dataset.i,+d.tg.dataset.s)}
  function stop(){const d=endDrag();if(d&&d.on)quiet()}
  function kd(e){if(e.key==="Escape"){e.preventDefault();e.stopPropagation();stop()}}
  host.addEventListener("pointerdown",e=>{if(!E.on||e.button!==0||e.target.closest(".sx"))return;
    const s=e.target.closest(".gs.ed.mv[data-ed=slot]");if(!s)return;
    dr={s,i:+s.dataset.i,k:+s.dataset.s,x:e.clientX,y:e.clientY,on:false,g:null,tg:null};
    document.addEventListener("pointermove",mv);document.addEventListener("pointerup",up);document.addEventListener("pointercancel",stop);document.addEventListener("keydown",kd,true)});
  return E}
// ---- recipe window ----
function persistRecs(id){const it=I[id];
  if(it.custom){const a=loadC(),c=a.find(x=>x.id==id);if(c){c.rec=it.rec;saveC(a)}return}
  const old=loadO(),o=old.find(x=>x.id==id)||{},a=old.filter(x=>x.id!=id);a.push(Object.assign({},o,{id,tab:it.tab,rec:it.rec,ed:true}));saveO(a)}
const RE=mkEditor($("pRec"),{
  item:()=>I[cur],saveLabel:"Save recipes",canReset:()=>!!I[cur].rec0,allowEmpty:()=>!I[cur].rec.length,emptyMsg:"Keep at least one recipe, or use Reset to default.",
  onCancel:()=>drawRec(),
  onSave:out=>{const it=I[cur];if(!it.rec0&&!it.custom)it.rec0=it.rec;
    // a wood recipe you did not touch goes back to its full set of woods; one you changed becomes a plain recipe
    out=out.reduce((a,r)=>{if(!r.gk)return a.concat([r]);const vs=it.rec.filter(x=>x.gk===r.gk);
      if(!vs.length){delete r.gk;delete r.glab;return a.concat([r])}
      if(r.glab&&r.glab!==vs[0].gl)vs.forEach(v=>{v.gl=r.glab});return a.concat(vs)},[]);
    it.rec=out;ensureRaw(it);persistRecs(cur);
    if((S.sel[cur]||0)>=out.length)S.sel[cur]=0;RE.on=false;refresh();drawRec()},
  onReset:()=>{const it=I[cur];if(it.rec0){it.rec=it.rec0;delete it.rec0}
    const o=loadO().filter(x=>x.id!=cur||x.img).map(x=>{if(x.id==cur){delete x.rec;delete x.ed}return x});saveO(o);
    RE.on=false;S.sel[cur]=0;refresh();drawRec()}});
$("pRec").addEventListener("click",e=>{const b=e.target.closest("[data-ed=edit]");if(b&&!RE.on){e.preventDefault();const it=I[cur];RE.start(recEntries(it,si(cur)).map(({i})=>{const r=it.rec[i],c=toWork(r,cur);if(r.gk){c.label=r.gl;c.gk=r.gk;c.snap=JSON.stringify([c.t,c.out,c.tool||"",c.g])}return c}))}});
$("pRec").addEventListener("click",e=>{const b=e.target.closest("[data-defrec]");if(!b||RE.on)return;resetRecipe(b.dataset.defrec);refresh();drawRec()});
$("dlg").addEventListener("close",()=>{RE.on=false});
$("dClose").onclick=()=>$("dlg").close();
let bdDown=null;document.addEventListener("pointerdown",e=>{bdDown=e.target},true);
$("dlg").addEventListener("click",e=>{if(e.target==$("dlg")&&bdDown==$("dlg"))$("dlg").close()});
$("lq").oninput=e=>{S.lq=e.target.value;drawSide()};
$("list").onclick=e=>{const rb=e.target.closest("[data-rec]");if(rb){openDlg(rb.dataset.rec);return}const b=e.target.closest("[data-rm]");if(b){delete S.list[b.dataset.rm];refresh()}};
$("clear").onclick=()=>{S.list={};
  // the example's inventory goes away with it: every item the example put in "Your Inventory" is removed
  // (also for an example loaded before this was tracked: those items still sit at exactly the example's amounts)
  const DEMO_HAVE={cobblestone:64,oak_log:20,iron_ingot:12,charcoal:20,bamboo:64};
  if(S.demoHave){for(const id in DEMO_HAVE)delete S.have[id];S.demoHave=null}
  else if(Object.keys(DEMO_HAVE).every(id=>S.have[id]===DEMO_HAVE[id]))for(const id in DEMO_HAVE)delete S.have[id];
  refresh()};
$("recReset").onclick=()=>{const n=manIds().length;if(!n)return;if(!confirm(n==1?"Change the recipe you picked back to its default?":"Change all "+n+" recipes you picked back to their defaults?"))return;S.sel={};S.man={};S.eff={};refresh()};
// ---- Custom items (Add a block/item) ----
const CK="bb_custom_v1";
const loadC=()=>{try{return JSON.parse(localStorage.getItem(CK)||"[]")}catch(e){return[]}};
const saveC=a=>{try{localStorage.setItem(CK,JSON.stringify(a));return true}catch(e){return false}};
function regC(c){d(c.id,c.name,c.tab==null?10:c.tab,c.col,c.rec);ensureRaw(I[c.id]);if(!BOARD.includes(c.id))BOARD.push(c.id);I[c.id].custom=true;if(c.img)I[c.id].img=c.img}
const nd=$("nd");let nImg="";
const ingBtn=id=>`${icon(I[id])}<span>${I[id].name}</span>`;
// Add a block/item uses the same recipe editor as the recipe window (slots, drag, x, double-click)
const newItem=()=>({name:$("nName").value.trim()||"New item",col:"#8a8a8a",img:nImg});
const NE=mkEditor($("nRecList"),{title:"Recipes",item:newItem,saveLabel:"Save item",emptyMsg:"Add at least one recipe.",
  check:()=>{if($("nName").value.trim())return true;$("nErr").textContent="Please enter a name.";$("nName").focus();return false},
  onCancel:()=>nd.close(),onSave:out=>saveNew(out)});
$("nName").addEventListener("input",()=>{if(NE.on)NE.draw()});
function openNew(){
  $("nName").value="";$("nErr").textContent="";$("nFile").value="";nImg="";$("nPrev").innerHTML="";
  NE.start([{label:"",out:1,t:"c3",g:Array(9).fill(null)}]);
  nd.showModal();$("nName").focus();
}
function readImg(f){
  if(!f)return;const r=new FileReader();
  r.onload=()=>{const im=new Image();im.onload=()=>{const c=document.createElement("canvas");c.width=c.height=96;const x=c.getContext("2d");const s=Math.min(96/im.width,96/im.height);x.drawImage(im,(96-im.width*s)/2,(96-im.height*s)/2,im.width*s,im.height*s);nImg=c.toDataURL("image/png");NE.draw();$("nPrev").innerHTML=`<img src="${nImg}" alt="">`};im.onerror=()=>{$("nErr").textContent="That file could not be read as an image."};im.src=r.result};
  r.readAsDataURL(f);
}
function saveNew(out){
  const nameErr=m=>{$("nErr").textContent=m;$("nName").focus()};
  const saveErr=m=>{NE.msg=m;NE.draw()};
  $("nErr").textContent="";
  const name=$("nName").value.trim();if(!name)return nameErr("Please enter a name.");
  const dup=Object.values(I).find(i=>i.id[0]!="_"&&!i.mob&&i.name.toLowerCase()==name.toLowerCase());
  if(dup&&!HID.has(dup.id))return nameErr("An item with that name already exists.");
  let rec=out;
  if(rec.every(r=>r.t=="r"))rec=[]; // only Raw Material: a plain raw item
  if(dup){ // same name as a deleted item: update that item and bring it back
    const o={id:dup.id,tab:dup.tab,img:nImg||"",rec};const a=loadO().filter(x=>x.id!=o.id);a.push(o);
    if(!saveO(a))return saveErr("Could not save. The texture may be too large for browser storage.");
    applyO(o);HID.delete(dup.id);saveH();nd.close();drawDel();refresh();return;
  }
  let id="c_"+(name.toLowerCase().replace(/[^a-z0-9]+/g,"_").replace(/^_|_$/g,"")||"item"),k=2,base=id;while(I[id])id=base+"_"+k++;
  const c={id,name,tab:10,col:"#8a8a8a",img:nImg,rec};
  const all=loadC();all.push(c);
  if(!saveC(all))return saveErr("Could not save. The texture may be too large for browser storage.");
  regC(c);nd.close();refresh();
}
function delCustom(id){
  const a=loadC().filter(c=>c.id!=id);saveC(a);
  T[I[id].tab]=T[I[id].tab].filter(x=>x!=id);delete I[id];delete S.list[id];delete S.sel[id];
  $("dlg").close();refresh();
}
// ---- Ingredient picker: a pop-up with the main item board ----
const pk=$("pk");let pkRow=null,pkQ="";
function drawPick(){
  const q=pkQ.trim().toLowerCase(),inB=new Set(BOARD),ok=id=>I[id]&&!isMob(id)&&!id.startsWith("__")&&!HID.has(id)&&(!q||bbFind(I[id].name,q));
  const ids=BOARD.filter(ok).concat(q?Object.keys(I).filter(id=>!inB.has(id)&&ok(id)):[]);
  $("pGrid").innerHTML=ids.length?ids.map(id=>`<button class="slot named" type="button" data-id="${id}" aria-label="${I[id].name}">${icon(I[id])}${slotNm(id)}</button>`).join(""):`<p class="empty big">No items found.</p>`;
}
let pkCb=null;
function openPickCb(cb,canClear){pkRow=null;pkCb=cb;pkQ="";$("pq").value="";$("pkClear").hidden=!canClear;drawPick();pk.showModal();$("pq").focus()}
function openPick(row){pkRow=row;pkCb=null;$("pkClear").hidden=true;pkQ="";$("pq").value="";drawPick();pk.showModal();$("pq").focus()}
$("pq").oninput=e=>{pkQ=e.target.value;drawPick()};
$("pGrid").onclick=e=>{const b=e.target.closest(".slot");if(!b||performance.now()-pkAt<350)return;if(pkCb){const f=pkCb;pkCb=null;pk.close();f(b.dataset.id);return}if(!pkRow)return;const btn=pkRow.querySelector(".ingsel");btn.dataset.id=b.dataset.id;btn.innerHTML=ingBtn(b.dataset.id);pk.close();updAll()};
$("pkClose").onclick=()=>{pkCb=null;pk.close()};
$("pkClear").onclick=()=>{const f=pkCb;pkCb=null;pk.close();if(f)f(null)};
pk.addEventListener("click",e=>{if(e.target==pk)pk.close()});
nd.addEventListener("click",e=>{if(e.target==nd&&bdDown==nd)nd.close()});
nd.addEventListener("close",()=>{NE.on=false});
$("nFile").onchange=e=>readImg(e.target.files[0]);
$("nClose").onclick=()=>nd.close();
$("addItem").onclick=openNew;
// ---- Step-by-step materials plan ----
Object.assign(S,{base:{},done:{},have:{},view:"flow",focus:null});
const selRec=id=>I[id].rec[si(id)]||I[id].rec[0];
const rawRec=id=>!!I[id].rec.length&&selRec(id).t=="r"; // chosen recipe is "mine it directly" (e.g. Silk Touch)
const isRaw=id=>!I[id].rec.length||S.base[id]||rawRec(id);
let PL={nodes:{},edges:[]};
function build(){
  computeEff();const depth={};
  const dep=id=>{if(depth[id]!=null)return depth[id];depth[id]=0;if(isRaw(id))return 0;const r=I[id].rec[si(id)];let m=0;for(const k in r.in){if(I[k])m=Math.max(m,dep(k)+1)}return depth[id]=m||1};
  const nodes={};
  const visit=id=>{if(!I[id]||nodes[id])return;nodes[id]={id,d:dep(id),build:S.list[id]||0,need:0};if(!isRaw(id))for(const k in I[id].rec[si(id)].in)visit(k)};
  Object.keys(S.list).forEach(visit);
  Object.values(nodes).forEach(n=>n.need=n.build);
  const edges=[];
  Object.values(nodes).sort((a,b)=>b.d-a.d).forEach(n=>{
    n.total=n.need;n.have=Math.min(haveQ(n.id),n.need);n.need-=n.have;if(isRaw(n.id))return;const r=I[n.id].rec[si(n.id)];
    n.crafts=Math.ceil(n.need/r.out);n.left=n.crafts*r.out-n.need;n.ins=[];
    for(const k in r.in){if(!nodes[k])continue;const q=n.crafts*r.in[k];nodes[k].need+=q;n.ins.push([k,q]);edges.push([k,n.id])}
  });
  let smelts=0,eff=0,slow=0;const smelting=Object.values(nodes).filter(n=>!isRaw(n.id)&&recT(I[n.id].rec[si(n.id)],n.id)=="f");
  smelting.forEach(n=>{const fast=!!fastStation(I[n.id].rec[si(n.id)],n.id);n.fx=fast?n.crafts/2:n.crafts;smelts+=n.crafts;eff+=n.fx;if(!fast&&n.crafts>0)slow+=n.crafts});
  const own=k=>haveQ(k)-((nodes[k]&&nodes[k].have)||0); // inventory left over after the plan's own use of that item
  const bf=S.auto&&!S.fuelMan&&smelts?bestFuel(eff,own):null;S.fauto=!!bf;setFuel(bf||S.ufuel);const F=FUEL[S.fuel];
  smelting.forEach(n=>n.fuelUse=n.fx/F.burn);
  if(smelts){const total=Math.ceil(eff/F.burn),have=Math.max(0,Math.min(own(S.fuel),total));nodes.__fuel={id:"__fuel",d:0,build:0,total,have,need:total-have,smelts,eff,slow,burn:F.burn};Object.values(nodes).forEach(n=>{if(n.fuelUse)edges.push(["__fuel",n.id])})}
  PL={nodes,edges};
}
let HV=null;                       // card under the mouse (hover preview)
S.pq="";
const pHit=id=>bbMatch(id=="__fuel"?"Fuel: "+I[S.fuel].name:I[id].name,S.pq);
// the plan search lights up the chain of every matching card, the same as hovering it
function hlSet(){const e=eff();if(e)return chain(e);if(!S.pq.trim())return null;
  const s=new Set();Object.keys(PL.nodes).forEach(id=>{if(pHit(id))s.add(id)});return s} // search lights up only the matching cards, not their chains
const searchOnly=()=>!eff()&&!!S.pq.trim(); // searching: no chain lines are lit
const eff=()=>S.focus||(S.pq.trim()?null:HV)||S.only; // (hover preview is off while a search is active) pinned card > hover > focus-mode chain (whole chain lit when nothing is hovered or pinned)
// Open every closed column that holds a card related to this one, so the whole line can be seen
function openChain(id){const ch=chain(id);let changed=false;
  $("flow").querySelectorAll(".col.closed").forEach(col=>{
    if(![...col.querySelectorAll(".card")].some(c=>ch.has(c.dataset.id)))return;
    delete S.rcol["f"+col.dataset.col];changed=true;col.classList.remove("closed");col.querySelector("[data-fcol]").setAttribute("aria-expanded","true")});
  if(!changed)return;
  try{localStorage.setItem("bb_rcol_v1",JSON.stringify(S.rcol))}catch(e){}
  const t0=performance.now(),tick=()=>{arrows();if(performance.now()-t0<400)requestAnimationFrame(tick)};requestAnimationFrame(tick)}
function chain(id){
  const s=new Set([id]);
  const up=x=>PL.edges.forEach(([a,b])=>{if(b==x&&!s.has(a)){s.add(a);up(a)}});
  const dn=x=>PL.edges.forEach(([a,b])=>{if(a==x&&!s.has(b)){s.add(b);dn(b)}});
  up(id);dn(id);return s;
}
const outs=id=>PL.edges.some(e=>e[0]==id);
const isDirect=n=>isRaw(n.id)&&!isMob(n.id)&&n.id!="__fuel"&&!outs(n.id); // base item only placed in the build, never used to craft
const colName=d=>d=="P"?"PLACE IN BUILD":d?"CRAFT · ROUND "+d:"GATHER";
const stk=(n,id)=>{const t=stackTxt(n,id);return t?"▤ "+t:""};
// "Extras you'll end up with": what is left over after every craft (crafts x amount made - amount needed)
const XK="bb_xhide_v1";let xHide=false;try{xHide=localStorage.getItem(XK)==="1"}catch(e){}
function drawExtras(crafts){const el=$("extras");if(!el)return;
  const ex=crafts.filter(n=>n.left>0).sort((a,b)=>b.left-a.left);
  el.hidden=!ex.length;if(!ex.length)return;
  el.innerHTML=xHide?`<button class="xbtn" type="button" data-x="1">Show extras (${ex.length})</button>`
   :`<span class="xl">Extras you'll end up with:</span>`+ex.map(n=>`<span class="xchip" title="${I[n.id].name}: ${n.left} left over">${icon(I[n.id])}<b>+${n.left}</b><span>${I[n.id].name}</span></span>`).join("")+`<button class="xbtn" type="button" data-x="1">Hide</button>`}
if($("extras"))$("extras").onclick=e=>{if(!e.target.closest("[data-x]"))return;xHide=!xHide;try{localStorage.setItem(XK,xHide?"1":"0")}catch(x){}plan()};
function plan(){
  saveS();updRecBtn();if(!document.getElementById("flow"))return;{const pe=document.getElementById("planEmpty");if(pe)pe.hidden=!!Object.keys(S.list).length}build();if(S.fshown!==S.fuel+S.fauto)fuelRender();const N=Object.values(PL.nodes);
  const hasItems=N.length>0;
  $("plan").hidden=!hasItems;if(!hasItems)return;
  const raws=N.filter(n=>isRaw(n.id)),crafts=N.filter(n=>!isRaw(n.id));
  const dn=a=>a.filter(n=>S.done[n.id]).length;
  const extras=crafts.filter(n=>n.left>0).length;
  const tools=[...new Set(N.filter(n=>n.id!="__fuel"&&I[n.id].rec.length&&!S.base[n.id]&&["i","h"].includes(recT(selRec(n.id),n.id))).map(n=>recTool(selRec(n.id))))].filter(Boolean);
  const slots=raws.reduce((t,n)=>t+slotsOf(n.need,n.id),0),mobs=raws.filter(n=>isMob(n.id)).length;
  $("stats").innerHTML=`<span><b>${raws.length-mobs}</b> base materials</span>${mobs?`<span><b>${mobs}</b> mob${mobs>1?"s":""} to get</span>`:""}<span><b>${crafts.length}</b> crafting steps</span><span><b>${dn(raws)}/${raws.length}</b> gathered</span><span><b>${dn(crafts)}/${crafts.length}</b> crafted</span>${extras?`<span><b>${extras}</b> with leftovers</span>`:""}${tools.length?`<span>Tools needed: <b>${tools.map(x=>toolIco(x)+" "+x).join(", ")}</b></span>`:""}${storHtml(slots,Object.keys(S.list).reduce((t,id)=>t+(S.list[id]>0?slotsOf(S.list[id],id):0),0))}`;
  drawExtras(crafts);
  document.querySelectorAll("#units [data-u]").forEach(b=>b.setAttribute("aria-selected",b.dataset.u==S.unit));
  $("vFlow").setAttribute("aria-selected",S.view=="flow");$("vFlow").innerHTML=`<span>${S.steps?"Step-by-Step":"Flow"}</span><span class="mini" data-on="${S.steps?1:0}" aria-hidden="true"><i></i></span>`;$("vFlow").title=S.view=="flow"?"Click to switch between Flow (0) and Step-by-Step (1)":"Open Flow / Step-by-Step";$("vList").setAttribute("aria-selected",S.view=="list");$("vHave").setAttribute("aria-selected",S.view=="have");
  const fb=$("focusBar");if(S.focus&&!PL.nodes[S.focus])S.focus=null;
  if(S.only&&!PL.nodes[S.only])S.only=null;
  fb.hidden=S.steps||!(S.focus||S.only);
  if(S.only)fb.innerHTML=`<span>Focus mode: only the <b>${I[S.only].name}</b> chain is shown.</span><button class="btn" data-eyeoff="1">Show everything</button>`;
  else if(S.focus)fb.innerHTML=`<span>Following the <b>${I[S.focus].name}</b> chain. Click the card again to release.</span><button class="btn" data-clear="1">Clear</button>`;
  $("havePanel").hidden=S.view!="have";$("fw").hidden=S.view=="have";
  if(S.view=="have"){drawHave();return}
  const max=Math.max(0,...N.map(n=>n.d));const cols=[];
  for(let d=0;d<=max;d++){const a=N.filter(n=>n.d==d&&!isDirect(n)).sort((x,y)=>y.need-x.need);if(a.length)cols.push([d,a])}
  const last=N.filter(isDirect).sort((x,y)=>y.need-x.need);if(last.length)cols.push(["P",last]);
  if(S.view=="list"){
    $("flow").className="cl";$("flow").style.minWidth="0";
    $("flow").innerHTML=cols.filter(([d])=>d!==0).map(([d,a])=>`<h4>${colName(d)}</h4>`+a.map(n=>`<label class="${S.done[n.id]?"done":""}${pHit(n.id)?"":" dim"}"><input type="checkbox" data-chk="${n.id}" ${S.done[n.id]?"checked":""}>${icon(I[n.id])}<span class="n">${I[n.id].name}${n.d?` <small>(${n.crafts} craft${n.crafts>1?"s":""})</small>`:""}</span><b>${qty(n.need,n.id)}</b><small>${subTxt(n.need,n.id)}</small></label>`).join("")).join("");
    return;
  }
  if(S.view=="flow"&&S.steps){
    // Step-by-Step Instruction mode of the Flow tab: same data and same done-checkboxes as Flow (gather, then craft round by round)
    $("flow").className="cl ins";$("flow").style.minWidth="0";
    const esc=s=>String(s).replace(/[<>&]/g,"");
    // chip: icon + amount in the chosen unit (Single / Stacks / Shulker Boxes / Double Chests) + name
    const chip=(q,id,label)=>{const key=id||"__fuel",it=I[key];
      const st=S.unit=="single"&&id&&stackOf(id)>1?Math.floor(q/stackOf(id)):0,rem=st?q-st*stackOf(id):0;
      return `<span class="ci">${icon(it)}<b>${id?qty(q,id):q}</b>${st?`<small>(${st} Stack${st>1?"s":""}${rem?" + "+rem:""})</small>`:""} <span class="cn">${esc(label||it.name)}</span></span>`};
    const join=a=>a.length<2?a.join(""):a.slice(0,-1).join('<span class="w">, </span>')+'<span class="w"> and </span>'+a[a.length-1];
    const w=t=>`<span class="w">${t}</span>`;
    const chk=n=>`<input type="checkbox" data-chk="${n.id}" ${S.done[n.id]?"checked":""} aria-label="Done">`;
    const gather=N.filter(n=>isRaw(n.id)&&n.id!="__fuel"&&n.need>0&&!isDirect(n)).sort((a,b)=>b.need-a.need);
    const place=N.filter(n=>isDirect(n)&&n.need>0).sort((a,b)=>b.need-a.need);
    const dm=n=>pHit(n.id)?"":" dim";
    const gcard=n=>`<div class="sc raw${isMob(n.id)?" mob":""}${S.done[n.id]?" done":""}${dm(n)}">${chk(n)}${icon(I[n.id])}<div class="sn"><b>${I[n.id].name}</b><small>${subTxt(n.need,n.id)||"&nbsp;"}</small></div><span class="pill">${qty(n.need,n.id)}</span></div>`;
    const row=(n,html,tk,rt)=>{const x=[n.build>0?`<span class="g">● ${qty(n.build,n.id)} for the build</span>`:"",n.left>0?`<span class="o">● +${qty(n.left,n.id)} leftover</span>`:""].join("");
      return `<div class="sc st${tk?" t-"+tk:""}${S.done[n.id]?" done":""}${dm(n)}"${hasPic(n.id)?` data-show="${n.id}"`:""}>${chk(n)}${rt?`<div class="tb">${rt.name=="Time"?CLOCK:typeIcon(rt.t,rt.tool)} ${rt.name}</div>`:""}<div class="sb"><div class="sl">${html}</div></div>${x?`<div class="sx">${x}</div>`:""}${hasPic(n.id)?`<button class="lnk srb" type="button" aria-expanded="${!!RO[n.id]}">${RO[n.id]?"Hide recipe ▴":"Show recipe ▾"}</button>${RO[n.id]?`<div class="srec">${recVis(selRec(n.id),n.id)}</div>`:""}`:""}</div>`};
    const fu=PL.nodes.__fuel,max2=Math.max(0,...N.map(n=>n.d));const secs=[];
    for(let d=1;d<=max2;d++){
      const a=N.filter(n=>n.d==d&&!isRaw(n.id)&&n.crafts>0);const out=[];
      if(d==1&&fu&&fu.total>0)out.push(row(fu,w("Treat")+chip(fu.total,S.fuel)+w("as")+chip(fu.total*fu.burn,null,"Fuel"),"f",{name:"Fuel",t:"f"}));
      a.forEach(n=>{
        const r=selRec(n.id),t=recT(r,n.id),tool=recTool(r),ins=n.ins.filter(x=>x[1]>0).map(([k,q])=>chip(q,k)),o=chip(n.crafts*r.out,n.id),I2=join(ins);
        let h;
        if(t=="f")h=w("Smelt")+I2+w("into")+o+w("using")+chip(n.crafts,null,"Fuel");
        else if(t=="s")h=w("Use a stonecutter to cut")+I2+w("into")+o;
        else if(t=="b")h=w("Brew")+I2+w("into")+o;
        else if(t=="m")h=w("Use a smithing table to upgrade")+I2+w("into")+o;
        else if(t=="i"&&/^Strip/i.test(r.label))h=w("Right click on")+I2+w("with an")+toolIco(tool||"Axe")+w(esc(tool||"Axe")+" to strip it into")+o;
        else if(t=="i"&&tool=="Bucket"&&BUCKET_FROM[n.id]){const f=BUCKET_FROM[n.id];h=w("Right click into")+`<span class="ci${f.mob?" mob":""}">${icon(f)} <span class="cn">${esc(f.name)}</span></span>`+w(n.ins.reduce((t,x)=>t+x[1],0)==1?"while holding a":"while holding")+I2+w("to turn into")+o}
        else if(t=="i"&&tool=="Bucket")h=w("Right click while holding a bucket to turn")+I2+w("into")+o;
        else if(t=="i"&&tool=="Water")h=w("Put")+I2+w("in")+toolIco(tool)+w("water to get")+o;
        else if(t=="i"&&tool)h=w((tool=="Shears"?"Left click on":"Right click on"))+I2+w("with "+(/^[AEIOU]/i.test(tool)?"an":"a"))+toolIco(tool)+w(esc(tool)+" to get")+o;
        else if(isWait(r,n.id))h=w("Wait")+I2+w("to turn into")+o;
        else h=w("Craft")+I2+w("into")+o;
        out.push(row(n,h,TYPES[t].k,{name:typeName(r,n.id),t,tool}));
      });
      if(out.length){const cl=!!S.rcol[d];secs.push(`<div class="rnd${cl?" closed":""}"><button type="button" class="rh" data-rnd="${d}" aria-expanded="${!cl}"><span><i class="chev" aria-hidden="true">▾</i> ${colName(d)}</span><span>${out.length}</span></button><div class="rbody"${cl?" hidden":""}>${out.join("")}</div></div>`)}
    }
    $("flow").innerHTML=`<div class="insgrid"><section class="inscol"><h3 class="inh">Gather <span>${gather.length}</span></h3>${gather.map(gcard).join("")||'<p class="hint">Nothing to gather.</p>'}${place.length?`<h3 class="inh" style="margin-top:14px">Place in build <span>${place.length}</span></h3>`+place.map(gcard).join(""):""}</section><section class="inscol"><h3 class="inh">Instructions <span>${secs.length?N.filter(n=>!isRaw(n.id)&&n.crafts>0).length+(fu&&fu.total>0?1:0):0}</span></h3>${secs.join("")||'<p class="hint">Nothing to craft.</p>'}</section></div>`;
    return;
  }
  $("flow").className="flow"+(S.only?" fmode":"")+(S.anim?" enter":"");$("flow").style.minWidth="";
  if(S.only){const oc=chain(S.only);for(let i=cols.length-1;i>=0;i--){cols[i][1]=cols[i][1].filter(n=>oc.has(n.id));if(!cols[i][1].length)cols.splice(i,1)}}
  if(S.anim){S.anim=false;clearTimeout(S.animT);S.animT=setTimeout(()=>{const f=$("flow");f&&f.classList.remove("enter")},600)}
  const ch=hlSet();
  const card=n=>{
    const it=I[n.id],raw=isRaw(n.id),later=n.total-n.build,rt=raw?null:recT(it.rec[si(n.id)],n.id);
    return `<div class="card ${raw?"raw":"cr t-"+TYPES[rt].k}${isMob(n.id)?" mob":""} ${n.need==0?"got":""} ${S.done[n.id]?"done":""} ${ch&&!ch.has(n.id)?"dim":""} ${S.focus==n.id?"on":""}" data-id="${n.id}"><button class="eye${S.only==n.id?" act":""}" type="button" data-eye="${n.id}" aria-pressed="${S.only==n.id}" title="${S.only==n.id?"Show everything again":"Focus mode: show only this chain"}" aria-label="Focus mode"><svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M1.5 12S5.500 5 12 5s10.500 7 10.500 7-4 7-10.500 7S1.500 12 1.500 12z" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="3.200" fill="currentColor"/>${S.only==n.id?'<path d="M3 3l18 18" stroke="currentColor" stroke-width="2.400"/>':''}</svg></button>
${raw||((rt=="i"||rt=="h")&&recTool(it.rec[si(n.id)]))?"":`<div class="tb">${isWait(it.rec[si(n.id)],n.id)?CLOCK:typeIcon(rt,recTool(it.rec[si(n.id)]))} ${typeName(it.rec[si(n.id)],n.id)}</div>`}
<div class="ch${S.unit=="single"?"":" long"}"><input type="checkbox" data-chk="${n.id}" ${S.done[n.id]?"checked":""} aria-label="Done">${raw||!hasPic(n.id)?`${icon(it)}<b>${n.id=="__fuel"?`Fuel: ${icon(I[S.fuel],"ico fmini")} ${I[S.fuel].name}`:it.name}</b>`:`<button class="shr" type="button" data-show="${n.id}" title="Show recipe">${icon(it)}<b>${it.name}</b></button>`}<span class="pill">${qty(n.need,n.id,1)}</span></div>
<small>${[subTxt(n.need,n.id),raw?"":`${n.crafts} craft${n.crafts>1?"s":""}`].filter(Boolean).join(" · ")||"&nbsp;"}</small>
${n.have?`<div class="bl"><span class="hv">● ${n.have} already have${n.need==0?" (covered)":""}</span></div>`:""}
${isDirect(n)?`<div class="bl"><span class="g">● all placed in the build</span></div>`:""}
${raw?"":`<div class="chips">${n.ins.filter(x=>x[1]>0).map(([k,q])=>`<span class="chip">${icon(I[k])}<b>${q}</b> ${I[k].name}</span>`).join("")}</div>`}
${raw?"":`<div class="bl">${n.build?`<span class="g">● ${qty(n.build,n.id,1)} for the build</span>`:""}${n.left?`<span class="o">● +${qty(n.left,n.id,1)} leftover</span>`:""}${rt=="f"?`<span class="fu">● ${n.crafts} smelts ≈ ${fmt(n.fuelUse)} ${I.__fuel.name.slice(6)}</span>`:""}</div>`}
${n.id=="__fuel"?`<div class="bl"><span>● ${n.smelts} smelts in total</span>${n.eff<n.smelts?`<span>● Blast Furnace / Smoker: half the fuel for ${n.smelts-n.slow}</span>`:""}<span>● 1 burns ${n.burn} smelts</span></div>`:""}
<div class="ca">${it.rec.length>1&&!S.base[n.id]?recPicker(n.id):""}${raw&&S.base[n.id]?`<button class="btn" data-unbase="${n.id}">Break down</button>`:""}</div></div>`;
  };
  $("flow").innerHTML=`<svg class="arrows" id="arr"></svg>`+cols.map(([d,a])=>{const cl=!!S.rcol["f"+d];return `<div class="col${cl?" closed":""}" data-col="${d}"><h4><button type="button" class="fh" data-fcol="${d}" aria-expanded="${!cl}"><span><i class="chev" aria-hidden="true">▾</i> ${colName(d)}</span><span>${a.length}</span></button></h4><div class="cbody"><div class="cin">${a.map(card).join("")}</div></div></div>`}).join("");
  requestAnimationFrame(arrows);
}
if($("planQ"))$("planQ").oninput=e=>{S.pq=e.target.value;if(S.view=="flow"&&!S.steps)applyHL();else plan()};
function applyHL(){
  const f=$("flow");if(!f||S.view!="flow")return;const ch=hlSet();
  f.querySelectorAll(".card").forEach(c=>{c.classList.toggle("dim",!!ch&&!ch.has(c.dataset.id));c.classList.toggle("on",S.focus==c.dataset.id)});
  f.querySelectorAll("svg.arrows path").forEach(p=>{p.setAttribute("class",ch?(!searchOnly()&&ch.has(p.dataset.a)&&ch.has(p.dataset.b)?"hl":"fd"):"")});
}
function arrows(){
  const f=$("flow"),svg=$("arr");if(!svg)return;
  svg.setAttribute("width",f.scrollWidth);svg.setAttribute("height",f.scrollHeight);
  const ch=hlSet();let p="";
  PL.edges.forEach(([a,b])=>{
    const A=f.querySelector(`[data-id="${a}"]`),B=f.querySelector(`[data-id="${b}"]`);if(!A||!B||A.closest(".col.closed")||B.closest(".col.closed"))return;
    const x1=A.offsetLeft+A.offsetWidth,y1=A.offsetTop+A.offsetHeight/2,x2=B.offsetLeft,y2=B.offsetTop+B.offsetHeight/2;
    const c=ch?(!searchOnly()&&ch.has(a)&&ch.has(b)?"hl":"fd"):"";
    p+=`<path data-a="${a}" data-b="${b}" class="${c}" d="M${x1} ${y1}C${x1+36} ${y1} ${x2-36} ${y2} ${x2} ${y2}"/>`;
  });
  svg.innerHTML=p;
}
addEventListener("resize",()=>{if(S.view=="flow")arrows()});
const RO={}; // Step-by-Step lines whose recipe is open
const hasPic=id=>id!="__fuel"&&!!GUI[recT(selRec(id),id)]; // only recipes with a picture (not Tool or Time)
function showRecipe(id){const r=selRec(id),d=document.createElement("dialog");d.className="rshow";
  d.innerHTML=`<div class="mh">${icon(I[id])}<div><h3>${I[id].name}</h3><small>${r.label}</small></div><button class="x close" type="button" aria-label="Close">×</button></div><div class="mb">${recVis(r,id)}</div>`;
  d.onclick=e=>{if(e.target===d||e.target.closest(".close"))d.close()};d.onclose=()=>d.remove();document.body.appendChild(d);d.showModal()}
$("flow").addEventListener("click",e=>{
  const t=e.target;
  if(t.closest("[data-chk]")||t.closest("select")||t.closest(".tps"))return;
  const rn=t.closest("[data-rnd]");if(rn){const d=rn.dataset.rnd;if(S.rcol[d])delete S.rcol[d];else S.rcol[d]=1;try{localStorage.setItem("bb_rcol_v1",JSON.stringify(S.rcol))}catch(e){}plan();return}
  const fc=t.closest("[data-fcol]");if(fc){const k="f"+fc.dataset.fcol,col=fc.closest(".col"),cl=!S.rcol[k];
    if(cl)S.rcol[k]=1;else delete S.rcol[k];try{localStorage.setItem("bb_rcol_v1",JSON.stringify(S.rcol))}catch(e){}
    col.classList.toggle("closed",cl);fc.setAttribute("aria-expanded",!cl);
    const t0=performance.now(),tick=()=>{arrows();if(performance.now()-t0<400)requestAnimationFrame(tick)};requestAnimationFrame(tick);return}
  const ey=t.closest("[data-eye]");if(ey){const id=ey.dataset.eye;S.only=S.only==id?null:id;S.focus=null;S.anim=true;HV=null;plan();if(S.only)openChain(S.only);return}
  const rs=t.closest("[data-rs]");if(rs){openDlg(rs.dataset.rs);return}
  const dr=t.closest("[data-defrec]");if(dr){resetRecipe(dr.dataset.defrec);S.openSel=null;refresh();return}
  const pk=t.closest("[data-pick]");if(pk){const [pid,pi]=pk.dataset.pick.split("|");S.sel[pid]=+pi;S.man[pid]=true;S.openSel=null;refresh();return}
  const b=t.closest("[data-base]");if(b){S.base[b.dataset.base]=true;plan();return}
  const u=t.closest("[data-unbase]");if(u){delete S.base[u.dataset.unbase];plan();return}
  const sh=t.closest("[data-show]");if(sh){const id=sh.dataset.show;if(S.steps){if(RO[id])delete RO[id];else RO[id]=1;plan()}else showRecipe(id);return}
  const c=t.closest(".card");if(c){S.focus=S.focus==c.dataset.id?null:c.dataset.id;HV=S.focus?null:c.dataset.id;fbar();applyHL();if(S.focus&&!t.closest("input"))openChain(S.focus)}
});
$("flow").addEventListener("change",e=>{
  const t=e.target;
  if(t.dataset.chk){if(t.checked)S.done[t.dataset.chk]=true;else delete S.done[t.dataset.chk];plan()}
  else if(t.dataset.sel){S.sel[t.dataset.sel]=+t.value;S.man[t.dataset.sel]=true;refresh()}
});
$("focusBar").onclick=e=>{if(e.target.dataset.clear){S.focus=null;plan()}else if(e.target.dataset.eyeoff){S.only=null;S.anim=true;plan()}};
/* Following a chain: a click on empty space (anywhere that is not a card, a column header, the bar itself, a dialog or a menu) releases it, same as the Clear button */
document.addEventListener("click",e=>{
  if(!S.focus||S.only)return;
  const t=e.target;if(!(t instanceof Element)||!t.isConnected)return;
  if(t.closest(".card,.sc,.rt-row,[data-fcol],[data-eye],#focusBar,dialog,.sg,.fpick,select,option"))return;
  S.focus=null;HV=null;fbar();applyHL();
});
function fbar(){const fb=$("focusBar");if(S.only)return;fb.hidden=!S.focus;if(S.focus)fb.innerHTML=`<span>Following the <b>${I[S.focus].name}</b> chain. Click the card again to release.</span><button class="btn" data-clear="1">Clear</button>`}
// hover preview: lines and cards light up smoothly while the mouse is over a card (click pins it)
$("flow").addEventListener("mouseover",e=>{const c=e.target.closest&&e.target.closest(".card"),id=c?c.dataset.id:null;if(id!==HV){HV=id;if(!S.focus)applyHL()}});
$("flow").addEventListener("mouseleave",()=>{if(HV){HV=null;if(!S.focus)applyHL()}});
$("vFlow").onclick=()=>{if(S.view=="flow")S.steps=!S.steps;S.view="flow";try{localStorage.setItem("bb_steps_v1",S.steps?"1":"0")}catch(e){}plan()};$("vList").onclick=()=>{S.view="list";plan()};
$("resetP").onclick=()=>{S.done={};S.base={};S.focus=null;S.only=null;plan()};
loadC().forEach(regC);
const SK="bb_state_v1";
function saveS(){try{localStorage.setItem(SK,JSON.stringify({list:S.list,sel:S.sel,base:S.base,done:S.done,fuel:S.ufuel,fm:S.fuelMan,unit:S.unit,have:S.have,dh:S.demoHave,man:S.man,auto:S.auto,rv:RV}))}catch(e){}}
// Recipe-book layout: a vertical line of ingredients (swords, shovels, arrow, torches, chains, ...) sits in the MIDDLE column, and Cookie / Cut Copper Slab / Snow (3 in a row) sit in the MIDDLE row.
(function(){
  const MIDROW=new Set(["cookie","cut_copper_slab","snow"]);
  Object.keys(I).forEach(id=>(I[id].rec||[]).forEach(r=>{
    let t,g;try{t=recT(r,id);if(t!=="c3")return;g=toWork(r,id).g}catch(e){return}
    if(!g||g.length!==9)return;
    const occ=[];g.forEach((x,k)=>{if(x)occ.push(k)});if(!occ.length)return;
    const cols=new Set(occ.map(k=>k%3)),rows=new Set(occ.map(k=>Math.floor(k/3)));
    let sh=0;
    if(cols.size===1&&cols.has(0)&&rows.size>=2)sh=1;
    else if(MIDROW.has(id)&&rows.size===1&&rows.has(0)&&cols.size===3)sh=3;
    if(!sh)return;
    const n=Array(9).fill(null);occ.forEach(k=>{n[k+sh]=g[k]});r.g=n}))})();
(function loadS(){try{const o=JSON.parse(localStorage.getItem(SK)||"{}");
  for(const k of ["list","sel","base","done"]){const src=o[k]||{};for(const id in src){if(!I[id])continue;
    if(k=="list"){const n=Math.floor(+src[id]);if(n>0)S.list[id]=n}
    else if(k=="sel"){const j=migSel(id,+src[id],o.rv);if(I[id].rec[j])S.sel[id]=j}
    else S[k][id]=true}}
  if(o.fuel&&FUEL[o.fuel]){setFuel(o.fuel);S.ufuel=o.fuel}S.fuelMan=!!o.fm;if(["double","shulker","stack","single"].includes(o.unit))S.unit=o.unit}catch(e){}})();
$("fuelSel").innerHTML=Object.keys(FUEL).map(k=>`<option value="${k}">${I[k].name} (${FUEL[k].burn} smelts)</option>`).join("");$("fuelSel").value=S.fuel;
$("units").onclick=e=>{const b=e.target.closest("[data-u]");if(b){S.unit=b.dataset.u;plan()}};
$("fuelIco").innerHTML='<img class="ico tex" src="textures/items/fuel.png" alt="">';
const fuelTxt=k=>`${I[k].name} (${FUEL[k].burn} smelts)`;
const fuelRender=()=>{S.fshown=S.fuel+S.fauto;$("fuelSel").value=S.fuel;$("fuelPick").innerHTML=`<button type="button" class="fbtn" aria-haspopup="listbox" aria-expanded="false">${icon(I[S.fuel])}<span>${fuelTxt(S.fuel)}${S.fauto?" (auto)":""}</span><i>▾</i></button><div class="flist" role="listbox" hidden>${Object.keys(FUEL).map(k=>`<button type="button" role="option" aria-selected="${k==S.fuel}" data-fk="${k}" class="${k==S.fuel?"on":""}">${icon(I[k])}<span>${fuelTxt(k)}</span></button>`).join("")}</div>`};
// ---- "Don't have" dropdown (Materials plan): stations you do not own ----
function dhRender(){const box=$("dhSel");if(!box)return;const open=box.querySelector(".dhl")&&!box.querySelector(".dhl").hidden;
  const hasSC=!S.nh.sc,hasBF=!S.nh.bf,hasSM=!S.nh.sm,ic=k=>I[k]?icon(I[k]):"";
  const names=[hasSC?"Stonecutter":"",hasBF?"Blast Furnace":"",hasSM?"Smoker":""].filter(Boolean).join(", ")||"nothing yet";
  const row=(k,id,on,name,note)=>`<label class="dho"><input type="checkbox" data-nh="${k}"${on?" checked":""}>${ic(id)}<span>${name}<small>${note}</small></span></label>`;
  box.innerHTML=`<span>I have</span><div class="fpick"><button type="button" class="fbtn dhb" aria-haspopup="true" aria-expanded="${!!open}" title="Stations you own: ${names}" aria-label="I have: ${names}"><span class="dhi${hasSC?"":" off"}">${ic("stonecutter")}</span><span class="dhi${hasBF?"":" off"}">${ic("blast_furnace")}</span><span class="dhi${hasSM?"":" off"}">${ic("smoker")}</span><i>▾</i></button>`+
   `<div class="flist dhl"${open?"":" hidden"}>`+row("sc","stonecutter",hasSC,"Stonecutter","Unticked: the plan uses crafting instead of cutting")+
   row("bf","blast_furnace",hasBF,"Blast Furnace","Ticked: ores, raw metals, tools and armor smelt 2× faster")+
   row("sm","smoker",hasSM,"Smoker","Ticked: food smelts 2× faster")+`</div></div>`}
(function(){const box=$("dhSel");if(!box)return;dhRender();
  box.addEventListener("click",e=>{e.stopPropagation();const b=e.target.closest(".dhb");if(!b)return;const l=box.querySelector(".dhl");l.hidden=!l.hidden;b.setAttribute("aria-expanded",!l.hidden)});
  box.addEventListener("change",e=>{const c=e.target.closest("[data-nh]");if(!c)return;S.nh[c.dataset.nh]=!c.checked;saveNH();dhRender();refresh()});
  document.addEventListener("click",e=>{const l=box.querySelector(".dhl");if(l&&!l.hidden&&!box.contains(e.target)){l.hidden=true;box.querySelector(".dhb").setAttribute("aria-expanded","false")}});
  document.addEventListener("keydown",e=>{const l=box.querySelector(".dhl");if(e.key==="Escape"&&l&&!l.hidden){l.hidden=true;box.querySelector(".dhb").setAttribute("aria-expanded","false")}})})();
const fuelClose=()=>{const l=$("fuelPick").querySelector(".flist");if(l&&!l.hidden){l.hidden=true;$("fuelPick").querySelector(".fbtn").setAttribute("aria-expanded","false")}};
fuelRender();
$("fuelPick").onclick=e=>{e.stopPropagation();const o=e.target.closest("[data-fk]");
 if(o){pickFuel(o.dataset.fk);return}
 if(e.target.closest(".fbtn")){const l=$("fuelPick").querySelector(".flist"),open=l.hidden;l.hidden=!open;$("fuelPick").querySelector(".fbtn").setAttribute("aria-expanded",open)}};
document.addEventListener("click",fuelClose);document.addEventListener("keydown",e=>{if(e.key=="Escape")fuelClose()});
function pickFuel(k){S.ufuel=k;S.fuelMan=true;S.fauto=false;setFuel(k);fuelRender();refresh()}
$("fuelSel").onchange=e=>pickFuel(e.target.value);
// ---- sidebar amounts ----
$("list").onchange=e=>{const i=e.target.closest("[data-set]");if(!i)return;const v=Math.max(0,Math.floor(+i.value)||0);if(v)S.list[i.dataset.set]=v;else delete S.list[i.dataset.set];refresh()};
// ---- "I have" inventory (subtracts from the plan) ----
try{const o=JSON.parse(localStorage.getItem(SK)||"{}");for(const id in o.have||{}){const n=Math.floor(+o.have[id]);if(I[id]&&n>0)S.have[id]=n}S.auto=!!o.auto;if(o.dh){const d={};for(const id in o.dh){const n=Math.floor(+o.dh[id]);if(I[id]&&n>0)d[id]=n}S.demoHave=d}for(const id in o.man||{})if(I[id]&&o.man[id])S.man[id]=true}catch(e){}
$("vHave").onclick=()=>{S.view="have";plan()};
const needT=n=>{const t=S.unit=="single"?stackTxt(n.total,n.id):"";return qty(n.total,n.id)+(t?(t.includes("(")?" · "+t:" ("+t+")"):"")};
const haveT=id=>{const h=S.have[id]||0;if(!h)return"0";const t=stackTxt(h,id);return t||String(h)};
function drawHave(){
  const p=$("havePanel"),N=Object.values(PL.nodes).filter(n=>n.id!="__fuel").sort((a,b)=>I[a.id].name.localeCompare(I[b.id].name)),key=N.map(n=>n.id).join()+"|"+(S.invOn?1:0);
  if(p.dataset.k==key){N.forEach(n=>{const e=p.querySelector(`[data-need="${n.id}"]`);if(e)e.textContent=needT(n);const h=p.querySelector(`[data-hst="${n.id}"]`);if(h)h.textContent=haveT(n.id);const r=h&&h.closest(".row");if(r){const hv=S.have[n.id]||0;r.classList.toggle("own",hv>0);r.classList.toggle("cov",hv>=n.total)}});haveSum(p,N);return}
  p.dataset.k=key;
  p.innerHTML=`<div class="hbar ${S.invOn?"on":"off"}"><div class="hmsg"><span class="hdot" aria-hidden="true"></span><div><b>${S.invOn?"Your inventory is on":"Your inventory is off"}</b><small>${S.invOn?"What you enter here is subtracted from the plan.":"Nothing you enter here is subtracted until you turn it on."}</small></div></div><div class="hbtns">${S.invOn?"":'<button class="btn pri" data-invon="1" type="button">Turn it on</button>'}<a class="btn ${S.invOn?"pri":""}" href="inventory.html">Open Your Inventory →</a></div></div><div class="hclr"><p class="hsum" id="hsum"></p><button class="btn" data-clrhave="1" type="button">Clear what I have</button></div>`+`<p class="hint">Enter what you already own (chests or inventory). The plan subtracts it, and anything you have of a crafted item removes the work needed to make it. To manage everything you own, or to paste a list or upload a screenshot, open <a href="inventory.html">Your Inventory</a>.</p>`+
    (()=>{const row=n=>`<div class="row${(S.have[n.id]||0)>0?" own":""}${(S.have[n.id]||0)>=n.total?" cov":""}">${icon(I[n.id])}<div class="t">${I[n.id].name}<small class="nh"><span class="nl">Needs <span data-need="${n.id}">${needT(n)}</span></span><span class="hv">Have <span data-hst="${n.id}">${haveT(n.id)}</span></span></small></div><input class="qn" type="number" min="0" value="${S.have[n.id]||0}" data-have="${n.id}" aria-label="Already have ${I[n.id].name}"></div>`,sec=(t,a)=>a.length?`<h3 class="inh hsec">${t} <span>${a.length}</span></h3><div class="hl">${a.map(row).join("")}</div>`:"";
      return sec("Raw resources &amp; build-in-place items",N.filter(n=>isRaw(n.id)))+sec("Ingredients (crafted, smelted, etc.)",N.filter(n=>!isRaw(n.id)))})();
  haveSum(p,N);
}
function haveSum(p,N){const e=p.querySelector("#hsum");if(!e)return;const own=N.filter(n=>(S.have[n.id]||0)>0).length,cov=N.filter(n=>(S.have[n.id]||0)>=n.total).length;e.innerHTML=own?`<b>${own}</b> of ${N.length} items you own · <b>${cov}</b> fully covered`:`Enter what you own below. Items you own light up green.`}
$("havePanel").onchange=e=>{const t=e.target;if(!t.dataset.have)return;const v=Math.max(0,Math.floor(+t.value)||0);if(v)S.have[t.dataset.have]=v;else delete S.have[t.dataset.have];t.value=v;const h=t.closest(".row").querySelector("[data-hst]");if(h)h.textContent=haveT(t.dataset.have);plan()};
$("havePanel").onclick=e=>{if(e.target.dataset.invon){const sw=$("ivUse");if(sw)sw.click();setTimeout(()=>{$("havePanel").dataset.k="";plan()},50);return}if(e.target.dataset.clrhave){S.have={};S.demoHave=null;$("havePanel").dataset.k="";plan()}};
// ---- Confirm Ending: close the finished plan and update Your Inventory ----
function finishPlan(){
  build();const N=Object.values(PL.nodes),have=Object.assign({},S.have);let used=0,added=0;
  // the inventory only changes when it is on: used items come out (n.have is 0 when off), extras go in
  N.forEach(n=>{if(n.have>0){const id=n.id=="__fuel"?S.fuel:n.id;have[id]=(have[id]||0)-n.have;used+=n.have}});
  N.forEach(n=>{if(S.invOn&&n.left>0){have[n.id]=(have[n.id]||0)+n.left;added+=n.left}});
  for(const id in have)if(!(have[id]>0))delete have[id];
  S.have=have;S.demoHave=null;S.list={};S.base={};S.done={};S.focus=null;S.only=null;S.fuelMan=false;S.view="flow";
  $("havePanel").dataset.k="";refresh();
  return{used,added};
}
// ---- Delete mode (items are hidden, never lost; Restore brings them back) ----
// permanently deleted built-in items
const KP="bb_purged_v1";
const loadP=()=>{try{return JSON.parse(localStorage.getItem(KP)||"[]")}catch(e){return[]}};
loadP().forEach(id=>{const it=I[id];if(it&&!FUEL[id]){T[it.tab]=T[it.tab].filter(x=>x!=id);delete I[id]}});
const HK="bb_hidden_v1",HID=new Set();S.del=false;
try{JSON.parse(localStorage.getItem(HK)||"[]").forEach(id=>{if(I[id])HID.add(id)})}catch(e){}
const saveH=()=>{try{localStorage.setItem(HK,JSON.stringify([...HID]))}catch(e){}};
const dd=$("dd");
function drawDel(){
  $("dHid").innerHTML=HID.size?[...HID].map(id=>`<div class="row dr">${icon(I[id])}<div class="t">${I[id].name}</div><button class="btn" data-rest="${id}" type="button">Restore</button></div>`).join(""):`<p class="stack">Nothing deleted.</p>`;
  $("dAll").disabled=$("dDelAll").disabled=!HID.size;
  $("restoreBtn").textContent=`Restore deleted (${HID.size})`;
  // the bar shows only while something is deleted; Restore all / Delete all empties HID, so it disappears
  $("delBar").hidden=!HID.size;
  $("delMsg").textContent=S.del?"Delete mode: click an item's × to remove it from the board.":`${HID.size} item${HID.size>1?"s":""} deleted from the board.`;
  $("delDone").hidden=!S.del;
}
function purge(id){
  const it=I[id];if(!it||FUEL[id])return;
  T[it.tab]=T[it.tab].filter(x=>x!=id);delete I[id];HID.delete(id);saveH();
  delete S.list[id];delete S.have[id];delete S.base[id];delete S.done[id];delete S.sel[id];delete S.man[id];
  if(it.custom)saveC(loadC().filter(c=>c.id!=id));else{const a=loadP();if(!a.includes(id)){a.push(id);try{localStorage.setItem(KP,JSON.stringify(a))}catch(e){}}}
  saveO(loadO().filter(o=>o.id!=id));
}
function setDel(on){S.del=on;$("delItem").textContent=on?"Exit delete mode":"Delete a block/item";$("grid").classList.toggle("delmode",on);drawDel();drawGrid()}
function hideItem(id){delete S.list[id];delete S.have[id];delete S.base[id];delete S.done[id];HID.add(id);saveH();drawDel();refresh()}
$("delItem").onclick=()=>setDel(!S.del);$("delDone").onclick=()=>setDel(false);
$("restoreBtn").onclick=()=>{drawDel();dd.showModal()};
$("dClose2").onclick=()=>dd.close();
dd.addEventListener("click",e=>{if(e.target==dd)return dd.close();const b=e.target.closest("[data-rest]");if(b){HID.delete(b.dataset.rest);saveH();drawDel();refresh()}});
$("dAll").onclick=()=>{HID.clear();saveH();drawDel();refresh()};
$("dDelAll").onclick=()=>{[...HID].forEach(purge);drawDel();refresh()};
drawDel();
// keep the build list at 15 visible rows, then scroll
const rowH=()=>{const r=document.querySelector("#list .row");if(r)document.documentElement.style.setProperty("--rowh",(r.offsetHeight)+"px")};
new MutationObserver(rowH).observe($("list"),{childList:true});
// ---- updates to existing items (texture/tab/recipes), used when re-adding a deleted item ----
const KO="bb_over_v1";
const loadO=()=>{try{return JSON.parse(localStorage.getItem(KO)||"[]")}catch(e){return[]}};
const saveO=a=>{try{localStorage.setItem(KO,JSON.stringify(a));return true}catch(e){return false}};
function applyO(o){const it=I[o.id];if(!it)return;if(o.img)it.img=o.img;
  if(o.tab!=it.tab){T[it.tab]=T[it.tab].filter(x=>x!=o.id);T[o.tab].push(o.id);it.tab=o.tab}
  if(Array.isArray(o.rec)&&(o.rec.length||o.ed)){if(!it.rec0)it.rec0=it.rec;it.rec=o.rec;ensureRaw(it)}}
loadO().forEach(applyO);
// ---- amount editor inside the item box ----
let ED=null;
const slotOf=id=>$("grid").querySelector(`.slot[data-id="${id}"]`);
function placeInl(){const s=ED&&slotOf(ED),i=$("inl");if(!s){i.hidden=true;return}
  i.hidden=false;i.style.left=s.offsetLeft+3+"px";i.style.top=s.offsetTop+s.offsetHeight-27+"px";i.style.width=s.offsetWidth-6+"px"}
function openEdit(id){
  commitEdit();ED=id;const i=$("inl");slotOf(id).classList.add("sel");
  i.value=S.list[id]||0;placeInl();i.focus();i.select();
}
function closeEdit(){const s=ED&&slotOf(ED);if(s)s.classList.remove("sel");ED=null;$("inl").hidden=true}
function commitEdit(){
  if(!ED)return;const id=ED,raw=$("inl").value,s=slotOf(id);closeEdit();if(raw==="")return;
  const v=Math.max(0,Math.floor(+raw)||0);if(v)S.list[id]=v;else delete S.list[id];
  if(s){let c=s.querySelector(".cnt");if(v){if(!c){c=document.createElement("span");c.className="cnt";s.appendChild(c)}c.textContent=v;c.classList.remove("pop");void c.offsetWidth;c.classList.add("pop")}else if(c)c.remove()}
  drawSide();plan();if(v)flashRow(id);
}
function flashRow(id){const L=$("list");if(!L)return;const i=L.querySelector('[data-set="'+id+'"]'),r=i&&i.closest(".row");if(!r)return;
  const t=r.offsetTop-L.offsetTop,top=L.scrollTop,h=L.clientHeight;
  if(t<top)L.scrollTo({top:Math.max(0,t-8),behavior:"smooth"});else if(t+r.offsetHeight>top+h)L.scrollTo({top:t+r.offsetHeight-h+8,behavior:"smooth"});
  r.classList.add("flash");setTimeout(()=>r.classList.remove("flash"),1000)}
$("inl").onkeydown=e=>{if(e.key=="Enter"){e.preventDefault();commitEdit()}else if(e.key=="Escape"){e.preventDefault();closeEdit()}};
document.addEventListener("pointerdown",e=>{if(ED&&e.target!=$("inl"))commitEdit()},true);
addEventListener("resize",placeInl);
$("copyP").onclick=()=>{
  build();const N=Object.values(PL.nodes);if(!N.length)return;
  const line=n=>`${n.need} × ${I[n.id].name}`;
  const maxD=Math.max(...N.map(n=>n.d));let t="Minecraft Resource Calculator materials list\n\n";
  const sec=(h,a)=>{a=a.filter(n=>n.need>0);if(a.length)t+=h+"\n"+a.sort((x,y)=>y.need-x.need).map(n=>"  "+line(n)).join("\n")+"\n\n"};
  for(let d=0;d<=maxD;d++)sec(d?"Craft · round "+d:"Gather",N.filter(n=>n.d==d&&!isDirect(n)));
  sec("Place in build",N.filter(isDirect));
  const b=$("copyP"),orig=b.textContent;
  const done=m=>{b.textContent=m;setTimeout(()=>b.textContent=orig,1500)};
  try{navigator.clipboard.writeText(t.trim()).then(()=>done("Copied!"),()=>done("Copy blocked"))}catch(e){done("Copy blocked")}
};
// One board for every item (each item once). Order = the old tab order, one after another. Saved in this browser (bb_order_v2).
function initBoard(){
  const seen=new Set(),out=[];
  T.forEach(a=>a.forEach(id=>{if(I[id]&&!id.startsWith("__")&&!seen.has(id)){seen.add(id);out.push(id)}}));
  let saved=null;try{saved=JSON.parse(localStorage.getItem(OK2)||"null")}catch(e){}
  if(Array.isArray(saved)){const keep=[...new Set(saved)].filter(id=>seen.has(id)),ks=new Set(keep);BOARD=keep.concat(out.filter(id=>!ks.has(id)))}else BOARD=out;
  try{S.az=localStorage.getItem(AZK)=="1"}catch(e){}
}
// only needed by people who rearranged the board before dragging was removed
(function(){const ro=$("resetOrder");if(!ro)return;let saved=null;try{saved=localStorage.getItem(OK2)}catch(e){}
  ro.hidden=!saved;ro.onclick=()=>{if(confirm("Reset the item order to the default?")){try{localStorage.removeItem(OK2)}catch(e){}location.reload()}};})();
initBoard();refresh();drawDel();

$("demo").onclick=()=>{
  // "Starter village house": a full example that touches most parts of the planner (wood, stone, glass, colour, redstone, tools, food, fuel, inventory)
  S.list={oak_planks:128,oak_stairs:24,oak_slab:32,oak_door:2,oak_fence:16,oak_trapdoor:6,stone_bricks:96,stone_brick_stairs:16,stone_brick_slab:12,glass_pane:24,torch:24,lantern:4,
    crafting_table:1,furnace:3,chest:4,barrel:2,bookshelf:6,enchanting_table:1,red_bed:2,red_carpet:8,item_frame:4,flower_pot:3,
    piston:2,redstone_lamp:4,repeater:2,iron_door:1,iron_pickaxe:1,diamond_pickaxe:1,bucket:2,bread:16,steak:16,
    stripped_oak_log:8,white_concrete:16,carved_pumpkin:2,oxidized_copper:4,dead_tube_coral:2,potion_awkward:3};
  const DH={cobblestone:64,oak_log:20,iron_ingot:12,charcoal:20,bamboo:64};S.have=S.have||{};S.demoHave=S.demoHave||{};
  for(const id in DH){S.have[id]=(S.have[id]||0)+DH[id];S.demoHave[id]=(S.demoHave[id]||0)+DH[id]}
  S.auto=false; // left off so that turning on "Recommended recipes" shows the Old -> New window
  S.done={};
  refresh();location.href="plan.html"};

// ---- Minecraft-style hover tooltip (item name) ----
// Used on item tiles AND on the items drawn inside recipe pictures (crafting grid, furnace, brewing...), so the
// plain browser tooltip never shows. Edit-mode slots (.ed) keep their normal title because it holds instructions.
(function(){
  const tip=document.createElement("div");tip.id="mctip";tip.hidden=true;
  if(tip.showPopover)tip.setAttribute("popover","manual"); // top layer: stays visible above open dialogs
  document.body.appendChild(tip);
  const SEL=".gs:not(.ed),.rvi:not(.ed),.xchip";
  let cur=null;
  const show=()=>{tip.hidden=false;if(tip.showPopover&&!tip.matches(":popover-open")){try{tip.showPopover()}catch(_){}}};
  const hide=()=>{cur=null;tip.hidden=true;if(tip.hidePopover&&tip.matches(":popover-open")){try{tip.hidePopover()}catch(_){}}};
  const place=e=>{const w=tip.offsetWidth,h=tip.offsetHeight;let x=e.clientX+14,y=e.clientY-h-6;
    if(x+w>innerWidth-4)x=Math.max(4,e.clientX-w-10);if(y<4)y=e.clientY+22;tip.style.left=x+"px";tip.style.top=y+"px"};
  document.addEventListener("mouseover",e=>{const s=e.target.closest&&e.target.closest(SEL);
    if(!s){if(cur)hide();return}
    if(s.hasAttribute("title")){s.dataset.n=s.getAttribute("title");s.removeAttribute("title")}
    const n=s.dataset.n||s.getAttribute("aria-label");if(!n){if(cur)hide();return}
    cur=s;tip.textContent=n;show();place(e)});
  document.addEventListener("mousemove",e=>{if(cur)place(e)});
  document.addEventListener("mouseleave",hide);
  document.addEventListener("pointerdown",hide,true);
})();

// coming back with the Back button: reload so the page shows what the other page saved
addEventListener("pageshow",e=>{if(e.persisted)location.reload()});

// ---- Paste a list: type or paste a material list (or drop a .txt) and import it into the Build list ----
(function(){
  const dlg=$("pl"),ta=$("plText"),prev=$("plPrev"),cnt=$("plCount"),sum=$("plSum"),acts=$("plActs");
  let found=[],miss=[],idx=null;
  const norm=s=>s.toLowerCase().replace(/[’']/g,"").replace(/[^a-z0-9]+/g," ").trim();
  const sing=w=>w.replace(/ies$/,"y").replace(/(ch|sh|x|s)es$/,"$1").replace(/s$/,"");
  function index(){idx={};Object.keys(I).sort((a,b)=>isMob(a)-isMob(b)).forEach(id=>{if(id.startsWith("__"))return;const it=I[id];[it.name,id].forEach(k=>{const n=norm(k);if(!idx[n])idx[n]=id;const s=n.split(" ").map((w,i,a)=>i==a.length-1?sing(w):w).join(" ");if(!idx[s])idx[s]=id})})}
  function find(name){if(!idx)index();let n=norm(name);if(!n)return null;
    if(idx[n])return idx[n];const w=n.split(" ");w[w.length-1]=sing(w[w.length-1]);n=w.join(" ");
    return idx[n]||idx[n.replace(/^(a|an|the|of) /,"")]||null}
  function parseLine(raw){
    let l=raw.trim();if(!l||/^[+\-=|\s]+$/.test(l)||/^(\/\/|#|material list)/i.test(l))return null;
    if(l[0]=="|"){const c=l.split("|").map(x=>x.trim()).filter((x,i,a)=>!(i==0&&x==""));
      if(/^(item|material|name)$/i.test(c[0])||/^material list\b/i.test(c[0])||/\(\d+ of \d+ regions?\)\s*$/i.test(c[0]))return null;return{name:c[0],n:parseInt((c[1]||"").replace(/[, ]/g,""),10)||1,raw:l}}
    l=l.replace(/^[\-*•\[\]x ]+(?=\d|[a-z])/i,m=>/^\[/.test(m)?"":m);
    let m,name,n=1,stack=false;
    if(m=l.match(/^(\d[\d,]*)\s*(?:stacks?|stx)\s*(?:of\s+)?(.+?)(?:\s*\+\s*(\d+))?$/i)){name=m[2];n=+m[1].replace(/,/g,"");stack=true;var extra=+(m[3]||0)}
    else if(m=l.match(/^(\d[\d,]*)\s*[x×]?\s+(.+)$/i)||l.match(/^(\d[\d,]*)[x×]\s*(.+)$/i)){n=+m[1].replace(/,/g,"");name=m[2]}
    else if(m=l.match(/^(.+?)\s*(?:[x×:,;=\t]|\s-\s)\s*(\d[\d,]*)\s*(?:stacks?)?$/i)){name=m[1];n=+m[2].replace(/,/g,"");stack=/stacks?$/i.test(l)}
    else if(m=l.match(/^(.+?)\s+(\d[\d,]*)$/)){name=m[1];n=+m[2].replace(/,/g,"")}
    else name=l;
    return{name:name.replace(/\s*\(.*?\)\s*$/,"").trim(),n:Math.max(1,n),stack,extra:extra||0,raw:l}}
  function parse(){
    const map={};found=[];miss=[];
    ta.value.split(/\r?\n/).forEach(r=>{const p=parseLine(r);if(!p)return;const id=find(p.name);
      if(!id){miss.push(p.raw);return}
      const q=p.stack?p.n*stackOf(id)+p.extra:p.n;map[id]=(map[id]||0)+q});
    found=Object.keys(map).map(id=>({id,n:map[id]}));
  }
  const box=prev.parentElement;
  function edge(){if(!box)return;box.classList.toggle("fade-t",box.scrollTop>2);box.classList.toggle("fade-b",box.scrollTop+box.clientHeight<box.scrollHeight-2)}
  if(box)box.addEventListener("scroll",edge); // box is null on the Plan / Inventory pages (the dialog is only on the board)
  function draw(){
    parse();const has=Object.keys(S.list).length>0;
    cnt.textContent="Found "+found.length+(found.length==1?" material":" materials");
    sum.textContent=found.length?found.reduce((a,b)=>a+b.n,0).toLocaleString()+" pieces":"";
    prev.innerHTML=(found.length?found.map(f=>`<div class="row">${icon(I[f.id])}<div class="t">${I[f.id].name}</div><b>${f.n}</b></div>`).join(""):`<p class="empty">${ta.value.trim()?"Nothing recognised yet.":"Your items show up here as you paste."}</p>`)
      +(miss.length?`<div class="plmiss"><b>Not recognised (${miss.length}):</b><br>${miss.map(m=>m.replace(/[<>&]/g,"")).join("<br>")}</div>`:"");
    requestAnimationFrame(edge);
    $("plAsk").hidden=!(has&&found.length);
    $("plFresh").hidden=!(has&&found.length);
    $("plAdd").textContent=has?"Add to my list":"Add to list";
    $("plAdd").disabled=$("plFresh").disabled=!found.length;
  }
  window.BBParse={find,parseText(t){const map={},miss=[];t.split(/\r?\n/).forEach(r=>{const p=parseLine(r);if(!p)return;const id=find(p.name);if(!id){miss.push(p.raw);return}map[id]=(map[id]||0)+(p.stack?p.n*stackOf(id)+p.extra:p.n)});return{found:Object.keys(map).map(id=>({id,n:map[id]})),miss}}};
  function apply(fresh){
    if(!found.length)return;if(fresh){S.list={};S.done={}}
    found.forEach(f=>{S.list[f.id]=(S.list[f.id]||0)+f.n});
    dlg.close();ta.value="";refresh();
  }
  function readFile(f){if(!f)return;const r=new FileReader();r.onload=()=>{ta.value=(ta.value?ta.value+"\n":"")+r.result;draw()};r.readAsText(f)}
  $("plOpen").onclick=()=>{dlg.showModal();draw();ta.focus()};
  $("plClose").onclick=$("plCancel").onclick=()=>dlg.close();
  ta.oninput=draw;
  $("plFile").onchange=e=>{readFile(e.target.files[0]);e.target.value=""};
  $("plAdd").onclick=()=>apply(false);$("plFresh").onclick=()=>apply(true);
  ["dragover","dragenter"].forEach(ev=>dlg.addEventListener(ev,e=>{e.preventDefault();dlg.classList.add("drop")}));
  ["dragleave","drop"].forEach(ev=>dlg.addEventListener(ev,e=>{e.preventDefault();dlg.classList.remove("drop")}));
  dlg.addEventListener("drop",e=>readFile(e.dataTransfer.files&&e.dataTransfer.files[0]));
  // survival switch
  $("survToggle").onchange=e=>{S.surv=e.target.checked;try{localStorage.setItem(SVK,S.surv?"1":"0")}catch(x){}
    const g=$("grid");g.classList.add("swap");clearTimeout(g._sw);g._sw=setTimeout(()=>{drawGrid();g.scrollTop=0;requestAnimationFrame(()=>g.classList.remove("swap"))},150)};
})();

// Build list edge fade (only where there is more to scroll)
(function(){const L=$("list");if(!L)return;
  const f=()=>{L.classList.toggle("fade-t",L.scrollTop>2);L.classList.toggle("fade-b",L.scrollTop+L.clientHeight<L.scrollHeight-2)};
  L.addEventListener("scroll",f,{passive:true});addEventListener("resize",f);
  new MutationObserver(f).observe(L,{childList:true});f()})();

// Inventory on/off switch inside the "Your Inventory" tab
(function(){const sw=document.getElementById("ivUse");if(!sw)return;sw.checked=S.invOn;
  sw.onchange=()=>{S.invOn=sw.checked;try{localStorage.setItem(IVK,S.invOn?"1":"0")}catch(e){}$("havePanel").dataset.k="";plan()}})();

// "Recommended recipes" switch (Materials plan page)
(function(){const sw=document.getElementById("planAuto");if(!sw)return;sw.checked=!!S.auto;
  const apply=on=>{S.auto=on;if(on)S.fuelMan=false;sw.checked=on;saveS();refresh()};
  sw.onchange=()=>{if(!sw.checked)return apply(false);
    // Preview: work out what would change, then put everything back until the player confirms
    const fm=S.fuelMan,oldFuel=(build(),S.fuel);S.auto=true;S.fuelMan=false;build();
    const ch=Object.keys(S.eff).filter(id=>S.eff[id]!==scAlt(id,S.sel[id]||0)),next=Object.assign({},S.eff),newFuel=S.fuel;
    S.auto=false;S.fuelMan=fm;build();sw.checked=false;
    const side=(id,i)=>{const r=I[id].rec[i]||I[id].rec[0];return `<div class="rec t-${TYPES[recT(r,id)].k}"><b>${r.label}</b><span class="tb">${isWait(r,id)?CLOCK:typeIcon(recT(r,id),recTool(r))} ${typeName(r,id)}</span>${recVis(r,id)}</div>`};
    const X=id=>`<button class="rcx" type="button" data-skip="${id}" title="Don't recommend this recipe" aria-label="Don't recommend this recipe">×</button>`;
    const skip=new Set(),oldIdx={};ch.forEach(id=>oldIdx[id]=scAlt(id,S.sel[id]||0));
    const rows=ch.map(id=>`<div class="rcit" data-it="${id}"><h4>${I[id].name}${X(id)}</h4><div class="rcrow">${side(id,scAlt(id,S.sel[id]||0))}<span class="rcar" aria-label="changes to">→</span>${side(id,next[id])}</div></div>`).join("")
      +(newFuel!==oldFuel?`<div class="rcit" data-it="__fuel"><h4>Fuel${X("__fuel")}</h4><div class="rcrow"><div class="rec">${icon(I[oldFuel])} ${I[oldFuel].name}</div><span class="rcar" aria-label="changes to">→</span><div class="rec">${icon(I[newFuel])} ${I[newFuel].name}</div></div></div>`:"");
    const d=document.createElement("dialog");d.className="wide rcdlg";
    d.innerHTML=`<div class="mh"><h3>Recommended recipes</h3></div><div class="mb">${rows?`<div class="rcrow rchead"><b>Old</b><span></span><b>New</b></div>${rows}`:"<p>No recipes will change right now.</p>"}</div><div class="rcfoot"><button class="btn" type="button" value="no">Cancel</button><button class="btn pri" type="button" value="yes">Turn on</button></div>`;
    d.onclick=e=>{const k=e.target.closest(".rcx");
      if(k){skip.add(k.dataset.skip);const it=k.closest(".rcit");if(it)it.remove();
        if(!d.querySelector(".rcit")){const mb=d.querySelector(".mb");mb.innerHTML="<p>No recipes will change right now.</p>"}return}
      const x=e.target.closest(".rcfoot button");if(x)d.close(x.value)};
    d.onclose=()=>{if(d.returnValue==="yes"){
      // X = keep the old recipe (or fuel) for that item, as if you had picked it yourself
      skip.forEach(id=>{if(id==="__fuel"){S.ufuel=oldFuel;S.fuelMan=true;return}S.sel[id]=oldIdx[id];S.man[id]=true});
      apply(true);if(skip.has("__fuel")){S.fuelMan=true;saveS();refresh()}}d.remove()};
    document.body.appendChild(d);d.showModal()}})();

// Item board: the grid scrolls on its own, with the same edge fade as the Build list
(function(){const g=$("grid");if(!g||document.body.dataset.page!=="board")return;const G=g.parentElement;
  const f=()=>{G.classList.toggle("fade-t",G.scrollTop>2);G.classList.toggle("fade-b",G.scrollTop+G.clientHeight<G.scrollHeight-2)};
  G.addEventListener("scroll",f,{passive:true});addEventListener("resize",f);
  new MutationObserver(f).observe(g,{childList:true});
  const q=$("q");if(q)q.addEventListener("input",()=>{G.scrollTop=0});
  const so=$("sortSeg");if(so)so.addEventListener("click",()=>setTimeout(()=>{G.scrollTop=0;f()},200));
  f();setTimeout(f,300)})();

// Materials plan: drag the flow with the mouse to move around. Clicks still work; a drag does not count as a click.
(function(){const fw=document.getElementById("fw");if(!fw)return;
  let d=null,moved=false;const de=document.documentElement;
  fw.addEventListener("pointerdown",e=>{if(e.pointerType!=="mouse"||e.button!==0||e.target.closest("input,select,button,a,label,textarea"))return;
    d={x:e.clientX,y:e.clientY,l:fw.scrollLeft,t:fw.scrollTop,py:window.scrollY};moved=false});
  addEventListener("pointermove",e=>{if(!d)return;const dx=e.clientX-d.x,dy=e.clientY-d.y;
    if(!moved){if(Math.abs(dx)+Math.abs(dy)<5)return;moved=true;fw.classList.add("panning");de.style.scrollBehavior="auto";fw.style.scrollBehavior="auto";try{getSelection().removeAllRanges()}catch(_){}}
    fw.scrollLeft=d.l-dx;
    if(fw.scrollHeight>fw.clientHeight+1)fw.scrollTop=d.t-dy;else window.scrollTo(0,d.py-dy);
    e.preventDefault()});
  const end=()=>{if(!d)return;d=null;fw.classList.remove("panning");de.style.scrollBehavior="";fw.style.scrollBehavior="";setTimeout(()=>{moved=false},0)};
  addEventListener("pointerup",end);addEventListener("pointercancel",end);
  fw.addEventListener("click",e=>{if(moved){e.stopPropagation();e.preventDefault()}},true);
})();

// Scroll marks instead of scrollbars (item board only): the item grid and the Build list hide their scrollbar and get an up mark
// (top, centered) and a down mark (bottom, centered). Click = one page step, hold = keeps scrolling. They show only when there is more to scroll.
(function(){
  if(document.body.dataset.page!=="board")return;
  function setup(sc,key){
    if(!sc||sc.dataset.sb)return;sc.dataset.sb="1";
    const w=document.createElement("div");w.className="sbw sbw-"+key;
    sc.parentNode.insertBefore(w,sc);w.appendChild(sc);
    const mkb=(cls,txt,label)=>{const b=document.createElement("button");b.type="button";b.className="sbtn "+cls;b.textContent=txt;b.setAttribute("aria-label",label);return b};
    const up=mkb("up","▲","Scroll up"),dn=mkb("dn","▼","Scroll down");w.append(up,dn);
    // "can" compares the content with the whole wrapper (not the scroller), so showing the marks never flips it back
    const upd=()=>{const can=sc.scrollHeight>w.clientHeight+2;w.classList.toggle("can",can);up.disabled=!can||sc.scrollTop<=2;dn.disabled=!can||sc.scrollTop+sc.clientHeight>=sc.scrollHeight-2};
    let raf=0;const sched=()=>{if(!raf)raf=requestAnimationFrame(()=>{raf=0;upd()})};
    sc.addEventListener("scroll",sched,{passive:true});addEventListener("resize",sched);
    if(window.ResizeObserver){const ro=new ResizeObserver(sched);ro.observe(sc);ro.observe(w)}
    new MutationObserver(sched).observe(sc,{childList:true,subtree:true});
    const hold=(b,dir)=>{let t=0,run=0;
      const step=()=>sc.scrollBy({top:dir*Math.max(60,sc.clientHeight*.8),behavior:"smooth"});
      const stop=()=>{clearTimeout(t);cancelAnimationFrame(run);t=run=0};
      const go=()=>{sc.scrollTop+=dir*14;run=requestAnimationFrame(go)};
      b.addEventListener("pointerdown",e=>{if(b.disabled)return;e.preventDefault();step();t=setTimeout(()=>{sc.scrollTo({top:sc.scrollTop});go()},350)});
      b.addEventListener("click",e=>{if(e.detail===0&&!b.disabled)step()});
      ["pointerup","pointerleave","pointercancel","blur"].forEach(ev=>b.addEventListener(ev,stop))};
    hold(up,-1);hold(dn,1);sched();setTimeout(sched,300);
  }
  setup(document.getElementById("list"),"list");
  setup(document.getElementById("gw"),"gw");
})();

// Item board: the Build list sits at the same level as the item grid (same top and bottom edge).
(function(){
  if(document.body.dataset.page!=="board")return;
  const gw=document.getElementById("gw"),main=document.querySelector("main");if(!gw||!main)return;
  const root=document.documentElement.style;
  const m=()=>{const a=main.getBoundingClientRect(),g=gw.getBoundingClientRect();
    root.setProperty("--gtop",Math.max(0,Math.round(g.top-a.top))+"px");root.setProperty("--gbot",Math.max(0,Math.round(a.bottom-g.bottom))+"px")};
  addEventListener("resize",m);if(window.ResizeObserver){const ro=new ResizeObserver(m);ro.observe(main);ro.observe(gw);[".toolbar","#delBar","main>.hint"].forEach(q=>{const e=document.querySelector(q);e&&ro.observe(e)})}
  m();setTimeout(m,300);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(m);
})();
