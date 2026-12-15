# Minecraft Resource Calculator

Open `index.html` in a browser, or upload the whole folder to any static host (GitHub Pages, Netlify, etc.).

## Two pages
- `index.html` is the **Item board**: one board with every item once (no section tabs), the name under each icon, search, a Game order / A–Z switch, and the Build list.
- `plan.html` is the **Materials plan** (Flow, Checklist, Collected Resource, fuel, units) with the Build list above it.
Both pages share `js/app.js` and the same saved data, so the plan always shows what you picked on the board. "Try an example" fills the list and opens the plan.
The old tabs are gone: the board is the old tabs one after another (Building, Colored, Natural, Functional, Redstone, Tools, Combat, Food, Ingredients, Spawn Eggs, Operator), and an item that used to appear in several tabs now appears once, at its first spot (1,890 items). The `*_ORDER` lists below still decide that order. A–Z choice is saved in `bb_az_v1`. The old per-tab order (`bb_order_v1`) is ignored. New custom items go to the end of the board.

```
css/transition.css     page-to-page morph (View Transitions): top bar fixed, Build list glides, rest fades
index.html           item board
plan.html            materials plan
css/style.css
js/app.js            items, recipes, calculator, UI
js/shot.js           screenshot import (Item board and Your Inventory)
textures/building/   one PNG per item, named by item id (e.g. oak_planks.png)
textures/items/      same, for all other items (96×96, resized from the 256px icon set)
```

## Adding a texture
1. Put a PNG (transparent background, ~96×96 or larger) in `textures/<tab>/`, named with the item id.
2. In `js/app.js`, add the id to the `TEX` map, e.g. `"cherry_planks":"textures/building/cherry_planks.png"`.

## Adding an item
Add a line like `d("cherry_planks","Cherry Planks",0,"#e2b3b0",[R("From Cherry Log",4,{cherry_log:1})]);`
(`0` = tab index; recipes list inputs as `{item_id:amount}`).

## Add a block/item (in the app)
Click **+ Add a block/item** in the header. Type a name, optionally add a texture, then build the recipes with the same slot editor as
the recipe window (see "Recipe editor v9" below): pick Raw material, or Crafting / Smelting / Stonecutter / Brewing / Tool and fill the slots. Custom items are stored in your browser (localStorage) and can be
deleted from the Recipe tab of the item's window. To make an item permanent for everyone, add it to `js/app.js` instead.

## Materials plan (step by step)
Below the item grid, the plan shows **Gather** (base materials) on the left and **Craft · Round 1, 2, 3…** to the right.
Each card shows the total needed, number of crafts, ingredients, how much goes into the build vs later crafts, and leftovers.
Base items that are only placed in the build (never used to craft anything) get their own last column, **Place in build**. Click a card to light up its chain, tick cards off as you go, switch recipes with the card's dropdown, and use
**I have** (next to Fuel, shown as station icons) lists the stations you own: **Stonecutter** (ticked by default; untick it to plan with crafting recipes instead of stonecutter ones) and **Blast Furnace** (unticked by default; tick it for 2× faster smelting and half the fuel for ores, raw metals, tools and armor) and **Smoker** (unticked by default; the same for food). The choice is saved in `bb_nohave_v1`. **Checklist** is the plain list view.

## Saved data (in the visitor's browser, localStorage)
Build list, amounts, "I have" inventory, recipe choices, fuel: `bb_state_v1`. Custom items: `bb_custom_v1`.
Deleted (hidden) items: `bb_hidden_v1`. Permanently deleted built-ins: `bb_purged_v1`. Texture/tab/recipe updates to existing items: `bb_over_v1`.
Data stays on that browser and device. To make something permanent for everyone, add it to `js/app.js`.

## Using it
Click an item to type its amount inside its box (Enter or a click elsewhere confirms). Right-click an item to see or change its recipe.
Delete mode: red button, then click the x on an item. Restore all / Delete all are in the Restore box.
Materials plan tabs: Flow, Checklist, and Collected Resource (subtracts what you already own).

## Recipe types: Raw material (Silk Touch) and Shears
Besides Crafting, Stonecutter, Smelting and Right-click, a recipe can be:
- **Raw Material**: no ingredients, the block is gathered directly (e.g. mined with Silk Touch), e.g. `R("Raw Material",1,{},"r")`. When it is the chosen recipe the item is treated as a raw material in the plan. Stone, Glass and Dirt Path have one.
- **Tool**: one block used with a tool that is not used up (Axe, Shovel, Hoe use right-click; Shears is the only tool used with left-click), e.g. `R("Shears on Pumpkin",1,{pumpkin:1},"i","Shears")`.
In **+ Add a block/item** every item is built from recipes: pick Raw Material (first button) for a plain raw item, or add crafting/tool recipes. Ingredients are chosen from a pop-up of the item board.

## Catalogue (v2)
About 940 items across 9 tabs (v4 adds ores, netherite, prismarine, tuff, resin, purpur, soul items, copper tools and armour, chest boats, plants, mob drops and utility items) (v3 adds cherry, pale oak, crimson, warped and bamboo wood, granite/diorite/andesite, deepslate, blackstone, nether, quartz, mud, end stone, copper, concrete, glazed terracotta, candles, beds, banners, boats, signs, minecarts and more). v2 covered: all wood sets, stone/brick/sandstone variants, the 16 dyes with wool, carpet, terracotta and stained glass,
every tool and armour tier, functional and redstone blocks, rails, and cooked food. All items now have a PNG (96px, resized from the 256px pack); a custom item without one shows as a coloured
tile. To add a texture, follow "Adding a texture" above.
The v2 items live in one block in `js/app.js` titled "Expanded catalogue", ahead of the "Storage rules" section.

## Icon-pack catalogue (v5)
All 1,685 icons from the 256px pack now have an item (1,685 items). The 746 added items live in one block in `js/app.js` titled
"Icon pack catalogue", just before "Storage rules": poplar wood set, hanging signs and shelves for every wood, sulfur / cinnabar / calcite /
snow-brick / packed-ice-brick families, wool and concrete slabs and stairs, cushions, bundles, harnesses, shulker boxes, exposed / weathered /
oxidized / waxed copper, spears, netherite tools and armour, horse and nautilus armour, spawn eggs, pottery sherds, armour trims, music discs,
banner patterns, corals, sculk, heads, buckets and more. Pack names that duplicated an existing item under another id (beef, golden_*, wooden_*,
cocoa_beans, hay_block) were not added again. Spawn eggs, sherds, trims, discs, maps, chainmail and other loot-only items are raw materials.
Recipes for the newest items (cushion, harness, spears, nautilus armour, sulfur/cinnabar/calcite/snow-brick shapes, shelf) are best estimates
and may need adjusting if the game changes them.

## Building Blocks order (matches the game)
The Building Blocks tab follows the in-game order (screenshots 1-12): oak to warped wood sets, stone, cobblestone, stone bricks,
granite / diorite / andesite, deepslate, tuff, brick, mud, resin, sandstone, cinnabar, sulfur, ice, snow, calcite, prismarine, nether,
basalt, blackstone, end stone, purpur, quartz, metal blocks, then copper (unwaxed set, followed by the waxed set).
The order is the `BB_ORDER` list in `js/app.js`, just before "Storage rules". Items in that list are moved into the Building Blocks
tab if they were in another tab (logs, stone, cobblestone, ore blocks, doors/trapdoors/bulbs/chains of copper and iron, ...).
Building Blocks items that are not in the list (glass, glass pane, tinted glass, hay bale, blue ice, bone block, dried kelp block,
raw iron/gold/copper blocks, resin block, honeycomb block, honey block, chiseled soulshale) stay at the end of the tab.

## Smithing recipes (Netherite upgrades)
New recipe type **Smithing** (`"m"`, purple outline, anvil icon) drawn on a Smithing Table screen (`textures/gui/smithing.png`): Template, Base item and Addition, then the result.
It is also in the recipe editor (3 slots, pick it from the recipe type buttons) and in the plan steps ("Use a smithing table to upgrade ...").
All Netherite upgrades use it instead of a crafting grid: Spear, Axe, Hoe, Pickaxe, Shovel, Sword, Helmet, Chestplate, Leggings, Boots, Horse Armor and Nautilus Armor
(Netherite Upgrade Smithing Template + the Diamond version + Netherite Ingot; the template is used up). Each still has the extra Raw Material recipe after it.
The helper is `SM(baseId,label)` in `js/app.js`, just before the Netherite Upgrade Smithing Template item. Duplicating the template stays a crafting recipe.

## Bucket tool (Water Bucket, Lava Bucket)
Tool recipes have a new tool, **Bucket** (pick it in the recipe editor's tool list). The held item is the input, so Water Bucket and Lava Bucket are each `1 Bucket` with tool Bucket.
The plan step reads "Right click while holding a bucket to turn 1 Bucket into 1 Water Bucket". Both items still have the Raw Material option after it.

## Materials plan: Compact and Full screen
Two buttons in the plan's search row (`js/plan-plus.js`, styles at the end of `css/plan-plus.css`):
- **Compact** makes the cards smaller (narrower columns, smaller text and icons, no "items · crafts" line). The button then reads "Roomy cards". Saved in `bb_compact_v1`.
- **Full screen** makes the plan fill the whole window (browser full screen where supported, otherwise a full-window overlay). The header stays pinned and the plan scrolls inside it. Press Esc or the button again to leave.

## Item board layout: full width, scroll marks
- The page is full width (no 1440px cap in `css/redesign.css`).
- The Build list lines up with the item grid: same top edge and same bottom edge. `js/app.js` measures the toolbar above the grid and sets `--gtop` / `--gbot` on the page.
- The item grid and the Build list have no scrollbar. Each has an up mark (▲) centered at its top and a down mark (▼) centered at its bottom. Click = one page step, hold = keep scrolling, and the mouse wheel still works. The marks show only when there is more to scroll; the one at the end of the list is dimmed. Board page only.
- The item board's Build list rows no longer show the green recipe line ("From Oak Log", "6 Planks"). The Materials plan keeps it. One CSS rule at the end of `css/redesign.css`.
- The wrapper class for the marks is `sbw` on purpose: `.sw` is already the on/off switch style.

## Item board: category tabs
A tab row sits above the item grid: All, Building Blocks, Colored Blocks, Natural Blocks, Functional Blocks, Redstone Blocks, Tools & Utilities, Combat, Food & Drinks, Ingredients, Spawn Eggs, Operator Utilities, Mobs.
- The tabs use each item's `tab` number (the `TABS` list at the top of `js/app.js`), so moving an item to another tab there moves it on the board. **Mobs** is a made-up last tab for mobs to catch or farm (`MOB_LIST` in `js/app.js`, textures in `textures/mobs/`). Order follows Spawn Eggs, then the babies. Mobs have no recipes, take no chest space, and come last on the All tab.
- Game order / A-Z, "Survival items only" and the item count all work inside the chosen tab. Spawn Eggs and Operator Utilities show a hint when "Survival items only" is on, because those are not Survival items.
- Typing in the search box searches every tab (the selected tab is dimmed while you type). The chosen tab is remembered (`bb_cat_v1`).

## Item order
Dragging items on the board was removed. An order saved earlier (`bb_order_v2`) is still used; **Reset item order** (shown only then) goes back to the default.

## Font
Text uses Monocraft (https://github.com/IdreesInc/Monocraft, SIL Open Font License 1.1), embedded in `css/style.css`. Copyright (c) 2022 Idrees Hassan.

## Colored Blocks order
Grouped by type, each in the colour order white to pink. See `CB_COLORS` / `CB_ORDER` in `js/app.js`.

## Natural Blocks order
See `NB_ORDER` in `js/app.js`. Items can appear in this tab and another one; search shows them once.

## Functional Blocks order
Matches the in-game tab (screenshots 1-6): torches, lanterns, chains, lamps and bulbs, froglights, workstations, lightning rods,
pots and frames, bookshelves and shelves, signs and hanging signs, chests, shulker boxes, beds, candles, banners, heads,
copper golem statues, then the infested blocks. See `FB_ORDER` in `js/app.js` (just before "Storage rules").
Copper sets list unwaxed first, then waxed. Like Natural Blocks, items from other tabs (copper, shulker boxes, beds, banners, heads,
froglights, infested blocks, ...) show here too but stay in their own tab, and search lists each item once.
The painting variants crossed out in the screenshot are not included. Carved Pumpkin and Jack o'Lantern stay at the end.

## Redstone Blocks order
Matches the in-game tab (screenshots 1-2): redstone, torch, repeater/comparator, target, copper bulbs, lever, buttons and pressure plates,
sculk sensors, amethyst, wool, tripwire, lectern, daylight detector, lightning rod, pistons, slime/honey, dispenser/dropper/crafter/hopper,
chests and other containers, observer, note block, composter, cauldron, rails, minecarts and chest boats, doors, trapdoors, TNT, lamp,
bell, dripleaf, armor stand, redstone ore. See `RB_ORDER` in `js/app.js`.
Only the unwaxed copper bulbs and the plain lightning rod are in this tab; Glowstone and the other lightning rods are Functional Blocks only.
Other items shown here stay in their own tab too, and search lists each item once.

## Tools & Utilities order
Matches the in-game tab (screenshots 1-4): tools by material (wood, stone, copper, iron, gold, diamond, netherite), buckets, fishing rod,
flint and steel, fire charge, cobweb, shears, brush, name tag, lead, bundles, compasses, clock, spyglass, map, book, wind charge,
ender pearl / eye, elytra, firework, saddle, harnesses, sticks, boats and chest boats, rails, minecarts, one Goat Horn, then the music discs.
See `TU_ORDER` in `js/app.js`. Items from other tabs show here too but stay in their own tab. Items that are not in the in-game tab
(sticks, spawn eggs, maps, enchanted books, ...) stay at the end of this tab. The crossed-out slots in the screenshots are not included,
and the three firework rocket icons are one Firework Rocket item.

## Combat order
Matches the in-game tab (screenshots 1-2): swords, spears, axes, trident, mace, shield, armour sets (leather, copper, chainmail, iron, gold,
diamond, netherite), turtle helmet, horse / wolf / nautilus armour, totem, TNT, end crystal, snowball, ice crystal, eggs, wind charge,
bow, crossbow, firework rocket, arrows. See `CM_ORDER` in `js/app.js`.
Axes, TNT, end crystal and eggs show here too but stay in their own tab. Harnesses, Elytra and the netherite shovel / pickaxe / hoe are
Tools & Utilities only. The three firework rocket icons are one Firework Rocket item; the crossed-out arrow slots are not included.

## Food & Drinks order
Matches the in-game tab (screenshots 1-2): fruit, vegetables, raw and cooked meat, fish, bread and sweets, spider eye, stews, milk bucket,
honey bottle, ominous bottle, then Potion, Splash Potion and Lingering Potion. See `FD_ORDER` in `js/app.js`.
Items from other tabs (potato, carrot, chorus fruit, potions, ...) show here too but stay in their own tab. Egg is Combat only.
The suspicious stew icons are one item; the crossed-out potion and bottle slots are not included. Glistering Melon Slice stays at the end.

## Ingredients order
Matches the in-game tab (screenshots 1-4): coal, charcoal, raw ores, gems, nuggets and ingots, netherite scrap / ingot, stick, flint, wheat, bone,
string, feather, snowball, ice ball, eggs, leather, hides, honeycomb, resin clump, ink sacs, scutes, slime ball, clay ball, prismarine, nautilus shell,
heart of the sea, then fire charge, rods, heavy core, nether star, ender pearl / eye, shulker shell, popped chorus fruit, echo shard, disc fragment,
the 16 dyes, bowl, bricks, paper, book, firework star, glass bottle, nether wart, brewing items, banner patterns, pottery sherds, smithing templates,
experience bottle, trial keys and the Enchanted Book (last). See `IN_ORDER` in `js/app.js` (just before "Storage rules").
Items from other tabs (raw iron / gold, ancient debris, stick, eggs, dyes, redstone, pufferfish, golden carrot, turtle shell, enchanted book, ...) show here
too but stay in their own tab, and search lists each item once. Items that used to be in Ingredients but are not in the in-game tab (seeds, cocoa,
potions, chorus fruit, lava bucket, ice crystal, ominous bottle, music discs) now belong to the tab that already lists them.

## Spawn Eggs order
Matches the in-game tab (screenshots 1-2): Spawner, Trial Spawner, Creaking Heart, then the eggs for passive mobs, aquatic mobs, golems and villagers,
undead and other hostile mobs, the Nether mobs (Ghast then Happy Ghast) and finally Enderman, Endermite and Shulker. See `SE_ORDER` in `js/app.js`.
All spawn eggs in that list now live in this tab (they used to be at the end of Tools & Utilities). Spawner, Trial Spawner and Creaking Heart show here too
but stay in their own tab. Ender Dragon and Wither spawn eggs are not in the in-game tab, so they stay in Tools & Utilities.

## Operator Utilities order
Matches the in-game tab (screenshot): command blocks, command block minecart, jigsaw, structure block, structure void, barrier, debug stick,
test instance block, test blocks, light. See `OP_ORDER` in `js/app.js`. These items used to sit in Natural Blocks / Tools & Utilities and now live here.
Light now has all 16 levels (15 down to 0, see v6 below); the paintings are not included.
Test Block (Log), Test Block (Fail) and Test Block (Accept) now use the real icons from the 256px pack (`textures/items/test_block_*.png`).

## Cleanup pass (items removed from tabs)
Removed from the tab where they were crossed out (the items still exist, they just no longer show in that tab):
- Building Blocks: hay bale, blue ice, bone block, dried kelp block, raw iron / gold / copper blocks, resin block, honeycomb block, honey block (they live in Natural Blocks).
- Colored Blocks: the 16 dyes (they live in Ingredients).
- Natural Blocks: clay ball, beetroot, raw iron / gold, potato, carrot, melon slice, heavy core, blue / brown egg, creaking heart, dragon egg, end portal frame,
  golden dandelion, the 7 infested blocks, trial key, ominous trial key, trial spawner, vault, warped fungus on a stick (each stays in the tab that lists it).
- Functional Blocks: carved pumpkin and jack o'lantern (they live in Natural Blocks).
- Tools & Utilities: stick, enchanted book, written book, firework star and the 7 heads (heads live in Functional Blocks).
Sent to Operator Utilities: knowledge book, petrified oak slab, spawner, suspicious gravel, suspicious sand (after Light).
Ender Dragon and Wither spawn eggs now sit at the end of Spawn Eggs.
Maps: Filled Map and all explorer maps now come right after the Map item in Tools & Utilities.
Vault and Written Book are not listed in any tab now; they are still found by search and used by recipes.
The removals are the `RM` object in `js/app.js` (just before "Storage rules"); edit it to bring an item back.

## Combat / Food fixes
Combat shows Ice Ball (after Snowball) instead of Ice Crystal; Ice Crystal lives in Natural Blocks. Glistering Melon Slice was removed from Food & Drinks (it lives in Ingredients).

## v6 update (potions, tipped arrows, light levels, fuel)
Everything for this update is one block in `js/app.js` titled "v6: all potions, splash / lingering potions, tipped arrows, light levels", just before "Storage rules".
- **Potions (Food & Drinks):** Water Bottle (the old "Potion" item, now craftable from a Glass Bottle), Awkward, Mundane, Thick and every effect potion with its Long and Strong versions
  (Night Vision, Invisibility, Leaping, Fire Resistance, Swiftness, Slowness, Turtle Master, Water Breathing, Healing, Harming, Poison, Regeneration, Strength, Weakness, Slow Falling,
  Wind Charging, Weaving, Oozing, Infestation, Freezing, Luck). Each comes as Potion, Splash and Lingering (48 x 3 items).
- **Tipped arrows (Combat):** one for every potion (48), crafted as 8 Arrows + a Lingering Potion. They sit right after the generic Tipped Arrow.
- **Brewing** is a new recipe type (pink outline, flask icon). Chain: Water Bottle > Awkward (+ Nether Wart) > effect (+ ingredient) > Long (+ Redstone) / Strong (+ Glowstone Dust)
  > Splash (+ Gunpowder) > Lingering (+ Dragon's Breath). Weakness brews from a Water Bottle. Luck has no recipe (it is a raw item). Freezing is Awkward + Ice Ball (new in Drop 26.4).
  The effect list is the `FX` table at the top of the block; edit it if Mojang changes a recipe. The Add-item dialog does not offer Brewing, only the built-in items use it.
- **Light (Operator Utilities):** Light (Level 15) down to Light (Level 0), 16 items, raw, in the in-game order 15 > 0.
- **Updated textures:** Enchanted Book, Enchanted Golden Apple, Debug Stick, Test Block, Test Instance Block, Test Block (Log / Fail / Accept) and Light now use the pack icons.
- **Fuel:** the Fuel dropdown now has 12 fuels with an icon next to it: Coal, Charcoal, Block of Coal, Dried Kelp Block, Blaze Rod, Lava Bucket, Oak Log, Oak Planks, Block of Bamboo,
  Oak Slab, Stick and Bamboo (smelts per item: 8, 8, 80, 20, 12, 100, 1.5, 1.5, 1.5, 0.75, 0.5, 0.25). Edit the `FUEL` object in `js/app.js` to change them.

**Follow-up:** Luck potions and arrows now sit between Weakness and Slow Falling. Spawner, Suspicious Gravel and Suspicious Sand were removed from Operator Utilities (Spawner shows in Spawn Eggs; the other two are still found by search). They are in the `RM` object under key 10.

## Waxed / Infested badges
Every item whose id starts with `waxed_` (60 items) has a small Honeycomb icon in the top-left corner of its texture, and every `infested_` block (7 items) has a small Silverfish Spawn Egg icon there, so they can be told apart from the plain versions at a glance. The badge is baked into the PNG (about 28px wide on the 96px texture, thin dark outline). Potions named "infested" are not changed.

## Fuel icons
`textures/items/fuel.png` (flame icon) is the generic Fuel icon: it shows next to the "Fuel" label above the plan and as the icon of the "Fuel: ..." card in the Flow. The card name now reads "Fuel: [fuel item icon] Coal". The Fuel dropdown is a custom list (the hidden `<select id="fuelSel">` still holds the value) so every fuel shows its item icon; edit the `FUEL` object in `js/app.js` to change the fuels.


## Item board extras
- **Survival items only** switch (board toolbar, saved in `bb_surv_v1`, default on): hides creative/operator-only items (operator tab, spawn eggs, command blocks, bedrock, spawners, infested blocks, light blocks, test blocks, etc.). The rule is `notSurv()` / `NOSURV` in `js/app.js`; custom items always show.
- Items with an amount get a green border (`.slot.has`).
- **Paste a list** (header button): paste or drop a .txt; formats like `64 Oak Planks`, `Oak Planks x 64`, `oak_planks, 64`, `2 stacks of Glass`, Litematica tables. Preview on the right, unrecognised lines are flagged. Add on top or start fresh.
- **Try an example** loads a full starter house plus a small inventory.

- **Materials plan tabs:** one **Flow** tab holds two modes, switched by clicking it again (switch 0 = Flow, 1 = Step-by-Step Instructions, saved in `bb_steps_v1`). Both share the same done-checkboxes (`S.done`). **Checklist** is the original plain list.

## Your Inventory (third page: `inventory.html`)
The items you own, nothing else: the page only shows what you have added. Add with **+ Add an item** (pick from the full item list, then type the amount),
**Paste a list**, or **Upload a screenshot**. Click an item to change its amount (0 removes it). Search and Game order / A-Z apply to your items only.
It shares the saved data (`have` in `bb_state_v1`) with the **Collected Resource** tab of the Materials plan, which still lists the items your build needs, with the amounts you own.
- **Paste a list**: same formats as the board's Paste a list ("64 Oak Planks", "2 stacks of Glass"...). Add to, or replace, the inventory.
- **Upload a screenshot** (or drop / Ctrl+V an image): runs in the browser, nothing is uploaded. It finds the slots from the dark top line of each Minecraft slot
  (the GUI scale is worked out from the slot spacing), reads the stack count from the white digits, and matches each icon with the textures using 12x12 colour
  signatures in `js/icon-sigs.js` (loaded only when you use this). You review every slot (change it with the 5 closest matches or "Other item", fix the amount, remove it) before it is added.
  Works best on PNG screenshots of the default look. Rebuild the signatures after adding textures: `python3 tools/make_icon_sigs.py`.
- **Recommended recipes** switch: for each item with several recipes (that you did not pick by hand), the Materials plan uses the recipe whose ingredients your inventory covers best
  (e.g. Stone Brick Stairs by stonecutter when you own Stone). Hand-picked recipes always win. Auto choices show "(auto)" on the recipe button. Saved in `bb_state_v1` (`auto`, `man`).

## Inventory page updates
- **Delete an item** (red button): delete mode shows a red × on each owned item; click it to remove the item from your inventory. **Done** (or the button again) leaves delete mode.
- **Upload a screenshot**: your screenshot is shown beside the slot cards, zoomed to the inventory window (**Show whole screenshot** switches back). Point at a card to highlight its slot; click a box in the screenshot to jump to its card.
- **+ Add an item**: click an item to type its amount (new items start at 1). **Enter** or a click anywhere else confirms and the window stays open. It closes with **×**, a click outside the box, or **Enter** when no amount is being edited. **Esc** cancels the amount box.

## Inventory page, round 2
- **Undo**: Clear inventory, removing an item, Replace and Add (paste / screenshot / import) show a toast with **Undo** for 10 seconds.
- **Screenshot reader**: the newer-font "4" (stem in the last column) is now recognised, so correctly read counts are no longer flagged. More digit variants can be added to `ALT` in `js/inventory.js`.
- **Group identical items** (switch in the screenshot window, on by default): slots with the same matched item share one card with their total; hovering a card highlights all of its slots. Turn it off to check each slot on its own.
- **Export / Import**: Export saves your inventory as `minecraft-inventory-YYYY-MM-DD.json` (id, name, amount). Import reads that file, a plain `{"oak_log": 64}` map or a list of `{id|name, amount}`, shows a preview, then Add or Replace (undoable).
- **Stack text** ("2 stacks + 5", "2 stacks of 16 + 8"): under each item in Your Inventory and the Add-an-item window, and in the Materials plan's **Collected Resource** tab ("Needs 200 (3 stacks + 8) · you have 1 stack + 6"). Default stack sizes come from `defStack()` in `js/app.js` (tools, armour, potions, beds, buckets of liquid, discs... = 1; signs, banners, eggs, pearls, snowballs, empty buckets = 16; everything else 64). An item's own `.stack` still wins.

## Recipe screens (v7)
Recipes are drawn as the real Minecraft screens, with the player-inventory part cropped away: **Crafting**, **Furnace** (smelting; the chosen Fuel sits in the fuel slot), **Stonecutter** and **Brewing Stand** (ingredient on top, the base potion in the three bottle slots, Blaze Powder as fuel, and the result listed under the screen because the brewing stand has no output slot). Tool and Raw material recipes keep the old one-line look.
- Textures: `textures/gui/crafting3.png`, `furnace.png`, `stonecutter.png`, `brewing.png` (cropped from the supplied screenshots; the stonecutter one is made from the furnace screen).
- Code: `GUI` (slot positions in GUI pixels), `recGui()` and `recVis()` in `js/app.js`, just above `qty()`. CSS: the "Recipe screens" block at the end of `css/style.css`. `--g` is the scale (2 in the recipe window, 1 inside plan cards).
- Recipes only store amounts, not the shape, so crafting ingredients fill the grid in reading order (one item per slot when they fit, one slot with a count otherwise; a single item goes in the middle). Add a shape to a recipe if exact patterns are wanted later.

## Recommended recipes switch
Moved from Your Inventory to the **Materials plan** (under the plan header, `#planAuto`). Same saved setting (`auto` in `bb_state_v1`).

## Recipe editor (v8)
Open any item's recipe window (right-click it on the board, or click its recipe in the plan) and press **✎ Edit recipes**.
- **Left-click a slot**: the item board pops up; click an item to put it in the slot (**Clear slot** empties it). **Right-click a slot**: type the amount (0 clears it). Click the output slot to change how many the recipe makes.
- Pick the recipe type with the buttons (Crafting, Smelting, Stonecutter, Brewing, Tool, Raw material); items are moved into the new layout. **+ Add a recipe**, **×** deletes one, **Save recipes** keeps the changes, **Cancel** drops them.
- The slot positions are saved with the recipe as `g` (a list of `[item_id, amount]` or `null`, in slot order; for Brewing `[ingredient, potion]`), so the exact crafting shape is remembered. `in` is rebuilt from the slots when you save.
- Edits are stored in this browser (`bb_over_v1`, with `ed:true`; custom items keep theirs in `bb_custom_v1`). **Reset to default** brings back the built-in recipes. To make a fix permanent for everyone, copy the saved recipe into `js/app.js`.
- There is only one Crafting screen now (the 3×3 one). Small recipes without a fixed shape are placed like this: 1 item in the middle; 2 items side by side = left + middle, one above the other = top + middle; 3 items = top-left corner; 4 items = the four top-left slots. Recipes with a real shape (diagonals, 3 in a row such as paper) keep it.

## Recipe editor v9 (bigger window, drag, x, duplicate)
- **Bigger windows**: the recipe window and **+ Add a block/item** are 700px wide and the recipe screens are drawn at 3x, centred in the window; they scale down on small screens (`#dlg`, `#nd` rules near "bigger recipe window" in `css/style.css`).
- **Drag**: hold the left mouse button (or a finger) on an item in a crafting / smelting / stonecutter slot and drag it to another slot. An empty slot receives it, a full slot swaps. It also works between two recipes. **Esc** cancels the drag. Brewing slots and the Tool slot are not draggable.
- **Small red x** in the corner of each filled slot clears it (also **Delete** / **Backspace** on a focused slot).
- **Double-click** a filled slot to copy it into the next empty slot (same amount). A single click still opens the item picker, after a short (0.3 s) pause so a double-click is not mistaken for it.
- **Add a block/item** now uses this same editor: name, texture, then recipe type buttons, the slot screen, **+ Add a recipe** and **Save item**. Raw material gives a plain raw item. The result slot shows the new item's texture and name.
- If the recipe name box is left empty, it is filled in from the ingredients when you save, e.g. "4 Planks, 2 Sticks".
- Code: `mkEditor()` in `js/app.js` (just above the "recipe window" glue); `RE` is the recipe-window editor and `NE` the Add-item editor.

## Extras row (Materials plan)
Under "Show items in units of" the plan lists **Extras you'll end up with**: one chip per crafted item that leaves leftovers (+N and the item). **Hide** / **Show extras** collapses it (saved in `bb_xhide_v1`). Code: `drawExtras()` in `js/app.js`, styles `.extras` / `.xchip` in `css/style.css`.

## Plan search
A search box under the Materials plan header: cards whose name matches light up with their whole chain (like hovering), the rest dim. In Checklist the non-matching rows dim. Hovering or pinning a card still wins while it is active. Code: `hlSet()` / `pHit()` in `js/app.js`.

## Materials plan upgrades (v10: `js/plan-plus.js`, `css/plan-plus.css`, only loaded by `plan.html`)
The add-on wraps `plan()` and `arrows()` from `js/app.js` (app.js itself is unchanged). If `plan-plus.js` is removed, the plan page works as before.
- **Progress bar + Next up** (under the units row): steps done / total, and a button that scrolls to and flashes the next step (gather first, then craft round by round).
- **Hide finished** switch (`bb_hidedone_v1`): hides ticked cards, steps, checklist rows and route rows; arrows to hidden cards are dropped.
- **Gather route** tab: the raw materials still to gather, grouped by where they come from (Wood, Mining & digging, Farming & plants, Mob drops, Ocean, Nether, End, Other), your inventory already subtracted, covered items listed last, each row with stacks and double chests. Groups are guessed from item ids by the regexes at the top of `plan-plus.js` (`srcOf()`); add a word there to move an item.
- **Flow cards**: items you own show "you have X · need Y more" (or "covered").
- **Smelting bar**: items to smelt, fuel needed and time in 1, 4 and 8 furnaces (10 s per item).
- **Wasteful rounding** bar: crafts that make at least half of their output as leftovers (up to 4 shown).
- **Copy list** now groups the gather list by source, ticks done items `[x]`, shows stacks / double chests and the smelting line. **Print** switches to the Checklist and prints it without the page controls.
- **Saved plans** (`bb_plans_v1`): Save plan (same name overwrites), pick one from the list to load it, Delete plan. Ticked steps are saved too.
- **Share link** copies `plan.html#p=...` with the build list, recipe picks and fuel; opening it shows a banner with Load it / Ignore. **Export / Import** use a `.json` file (`minecraft-plan-YYYY-MM-DD.json`).

### Plan header redesign (v10b)
The plan header is now four compact rows: (1) tabs, Fuel and Copy list, (2) search, an ⓘ button (shows the help text) and a **⋯ More** menu with Save plan, Delete plan, Share link, Export, Import, Print, Reset progress and the Recommended recipes switch, (3) a status strip with the units buttons, Hide finished, Saved plans and the progress bar with Next up, (4) three summary cards, **Materials**, **Smelting** and **Leftovers**, which open a details panel when clicked (all closed by default). Code: the "inject the new UI" and `drawSummary()` parts of `js/plan-plus.js`, styles at the end of `css/plan-plus.css`.

### Sticky plan header and Enter to find (v10c)
- The whole plan header (tabs, search, status strip, summary cards) is wrapped in `#phead` and stays on screen under the site header while you scroll (`position:sticky`, off on screens under 900px wide or 640px high). Cards, steps and rows have a `scroll-margin-top` so anything the page scrolls to (Next up, Enter in the search box) stops just below it. An open summary panel scrolls inside itself (max 38% of the window height).
- **Enter in the plan search box** scrolls to the first match in the current tab (Flow, Step-by-Step, Checklist, Collected Resource, Gather route) and flashes it. Code: `jumpFirst()` in `js/plan-plus.js`.

## Tool icons, inventory switch, Confirm Ending, recommended fuel
- The inventory switch sits inside the **Your Inventory** tab on every page. With it off, Confirm Ending does not change the inventory.
- **Next up**: Flow highlights the item's chain; Step-by-Step ticks its box.
- The build list and inventory are kept between browser sessions.
- The inventory switch sits inside the **Your Inventory** tab on every page. With it off, Confirm Ending does not change the inventory.
- **Next up**: Flow highlights the item's chain; Step-by-Step ticks its box.
- The build list and inventory are kept between browser sessions.
- Tool recipes show the Minecraft texture filled with one flat colour (axe, shovel, hoe, shears, water bucket): `TOOLPX` in `js/app.js`.
- **Inventory switch** (default on, saved on its own in `bb_invon_v1`). Off: items stay saved, the plan ignores them.
- **Confirm Ending** replaces the Next up button once every step is ticked. Hold 3 s: clears the build list and progress, takes the used items out of the inventory, adds the leftovers to it (both only if the switch is on). Saved plans are kept. Code: `finishPlan()` in `js/app.js`, `endPlan()` in `js/plan-plus.js`.
- **Recommended recipes** also picks the fuel your inventory covers best (needs the inventory on). A fuel picked by hand is kept until you switch Recommended recipes off and on. Owned fuel is now subtracted from the fuel needed.

## Raw Material recipe on every item
Every craftable item now has one extra, last recipe called **Raw Material** (gather it directly, e.g. mine it with Silk Touch, instead of crafting it). It is never the default: the first recipe stays the main one, "Recommended recipes" never picks it, and items that were already raw materials are unchanged. Pick it in an item's recipe window (right-click an item on the board, or click the recipe button on a Materials plan card); the plan then treats that item as something to gather and drops its ingredients.
- `ensureRaw()` in `js/app.js` (just before "Storage rules") adds it to built-in items; it is also applied to custom items, edited recipes and recipe-editor saves.
- **Your pick is saved** (`sel` + `man` in `bb_state_v1`) and kept when you clear the build list, load an example, paste a fresh list, confirm the ending of a plan or load a saved plan. It only goes back to the default when you press **Change back to default recipe**: in the toolbar of the Item board (next to the item count, resets every pick, asks first, shows how many) or inside the item's recipe window (resets that one item).

## Recipe set v2 (stonecutter first, stone types, vines, chiseled deepslate)
- **Stonecutter is the main recipe** on every built-in item that has one (227 items); the other recipes keep their order, Raw Material stays last. Items whose recipes you edited yourself keep your order.
- **Granite, Diorite, Andesite**: Raw Material is the main recipe; crafting is the second one (Granite = Diorite + Nether Quartz, Diorite = 2 Cobblestone + 2 Nether Quartz, Andesite = Diorite + Cobblestone).
- **Mossy Cobblestone / Mossy Stone Bricks**: Moss Block is still the main recipe; "+ Vine" is the second recipe.
- **Chiseled blocks** (every one except the Chiseled Bookshelf): the "2 slabs" recipe shows the slabs one above the other, as in the game.
- Recipe numbers changed for some items, so earlier saved picks (state, saved plans, share links, exports) are mapped to the new numbers once (`RV`, `RECMIG`, `migSel()` in `js/app.js`; saved data now carries `rv`). Code: the "Recipe set v2" block in `js/app.js`, just after `ensureRaw`.

## Wood dropdown (planks, wooden slabs, logs)
Recipes that accept "any planks", "any wooden slab" or "any log" show **one recipe with a dropdown** in the recipe window (right-click an item, or click the recipe button on a plan card), e.g. **2 Planks [Oak Planks ▾]** for the Stick. Pick a wood and the picture, the plan and the totals follow; the dropdown lists what you own next to each wood. The dropdown does not close the window, so you can see the result.
- **Covered items**: Stick, Crafting Table, Chest, Barrel (planks + slabs, two dropdowns), Piston, wooden tools and Wooden Spear, Shield, Bowl, every Bed, Bookshelf, Chiseled Bookshelf (planks + slabs), Jukebox, Note Block, Smithing / Cartography / Fletching Table, Loom, Grindstone, Tripwire Hook, Beehive, Composter, Lectern and Daylight Detector (slabs), Smoker, Campfire, Soul Campfire and Charcoal (logs).
- **Woods**: planks and slabs: Oak, Spruce, Birch, Jungle, Acacia, Dark Oak, Mangrove, Cherry, Pale Oak, Bamboo, Crimson, Warped, Poplar. Logs: logs, wood, stripped logs and stripped wood of the 10 overworld woods (no Nether stems or bamboo blocks, as in the game's burnable-log list).
- **Recommended recipes** also chooses the wood: the variant your inventory covers best wins, and logs / planks you own count for what they can be turned into (5 birch logs cover a Crafting Table in birch). With an empty inventory it stays on Oak. A wood you pick by hand always wins (**Change back to default recipe** undoes it).
- **How it is stored**: each wood is a normal recipe in `js/app.js` ("Wood types (v3)" block, just after "Recipe set v2"), so recipe numbers, saved plans and share links keep working. A variant has `gk` (group), `gl` (generic name), `tg` (tags) and `tv` (the chosen woods). The first one (Oak) is the default; the Stick's old per-wood recipes were replaced by this. Saved picks from before this update are mapped to the new numbers once (`RECMIG3`, `migSel()`, recipe version 3).
- **To change it**: edit `TAGS` (the wood lists), `WOODEXP` (the items that get a dropdown) or `LOGWOODS` in that block. UI code: `recEntries()`, `tagBar()`, `tpOpen()` / `tpPick()` (just above `recOpt`) and the "Wood dropdown events" block; styles at the end of `css/style.css` (`.tpb`, `.tpop`).
- **Recipe editor**: **✎ Edit recipes** shows a wood recipe once (not 13 times). If you save without touching it, all the woods come back; if you change it, it becomes a plain recipe with the wood you were looking at.

## Recipe fixes v5 (checked against the Minecraft 26.4 game data)
Every recipe was compared with the game's own recipe files (`data/minecraft/recipe`, version 26.4). Code: the "Recipe fixes v5" block in `js/app.js`, just before `migSel()`.
- **Corrected**: Armor Stand (Smooth Stone Slab, not Stone Slab), Lead (5 String makes 2, no Slime Ball), Lodestone (Iron Ingot, not Netherite), Wolf Armor (6 Armadillo Scutes), Calcite Pillar (2 Calcite make 2 pillars), Chiseled Sulfur / Cinnabar (2 Sulfur / Cinnabar Slabs), Terracotta (smelts Clay, the block).
- **Removed (not in the game)**: crafting for Iron / Golden / Diamond / Copper Horse Armor and Nautilus Armor (they are only found), the stonecutter for Wool Slabs / Stairs, Snow Bricks (+ slab, stairs, wall) and Mud Bricks.
- **Added** (~350 recipes): block to 9 items (Coal, Diamond, Emerald, Lapis, Redstone, Raw Iron / Gold / Copper, Slime Ball, Resin Clump, Wheat, Bone Meal, Netherite Ingot ...), nuggets to ingots, ore smelting for every ore (deepslate, nether), Sponge, Leaf Litter, Quartz, Lime Dye, dyes from flowers / mixes, Suspicious Stew for every flower, Coarse Dirt, Saddle, Name Tag, Golden Dandelion, Honey Bottle, Creaking Heart, Dried Ghast, Magma Block, Dripstone Block, Warped Fungus on a Stick, Sulfur / Potent Sulfur, Netherite Horse Armor, all armour trim templates + Netherite Upgrade (copying), banner patterns, stained glass panes from glass panes + dye, the copper family (cut, slab, stairs, grate, bulb, chiseled, waxed, all stages, by crafting and stonecutter), prismarine / dark prismarine / calcite stonecutter recipes, and dyeing a coloured bed / carpet / cushion / harness / wool slab / wool stairs with a dye.
- **Defaults**: a new recipe goes before Raw Material, so an item's default recipe does not change (except where the old default was wrong, and stonecutter-first for prismarine / calcite as in recipe set v2). Items that used to be plain raw materials (coal, diamond, redstone, ...) now list **Raw Material first**, so plans still treat them as raw.
- **Loops**: recipes that loop back (Ingot <-> Block, a trim template that copies itself) carry `cy:true` and are never chosen by Recommended recipes. `calc()` also stops at a loop (counts the item as raw), so a hand-picked loop can no longer hang the page.
- Saved picks from before this update are mapped once (`RECMIG5`, recipe version 5).
- Not changed on purpose: Strip / Wax / Weather (tool actions, not recipes), Brewing (not in the recipe files), "Smelt a tool to get a nugget".
- **Recipe grids (also v5)**: recipes without a saved grid were filled in reading order, so many shaped recipes (tools, armour, boats, signs, banners, doors ...) showed in the wrong slots. All 1,086 of them (283 items) now carry the real in-game pattern (`g`) from the game data, and recipes that need the 3×3 grid (Brewing Stand, Stonecutter, Snow, Mace, Shulker Box, waxed chiseled copper ...) are set to Crafting 3×3 instead of 2×2. Code: step "3. recipe grids" in the "Recipe fixes v5" block.

## Re-dyeing wool and beds (recipe version 6)

- Every wool colour has a **Wool + (Colour) Dye** recipe with a dropdown, like the Stick's wood dropdown: pick which wool colour you start from (any colour except the one you are making; White is the default). **White Wool** has it too, after **4 String** (String stays the default).
- Every bed colour has a **Bed + (Colour) Dye** recipe with the same dropdown (any other bed colour). The usual **3 Wool + 3 Planks** recipe stays the default.
- Saved recipe picks from before this change are mapped to the new recipe numbers once (`RECMIG6`, `RV = 6` in `js/app.js`).

## Search
Every search box accepts several searches separated by commas (`Raw Copper, Glass`). The Build list and Materials plan searches also show a suggestion dropdown with amounts in a green box (`js/suggest.js`); a name chosen from it matches only that item. Boxes that filter an item board have no dropdown.
