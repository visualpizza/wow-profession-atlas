// Profession data for the WoW Forever Profession Atlas.
// Loaded before app.js; these top-level consts are shared with it.
// Painted 30x30 icons, rasterised to pixel art in app.js
const I=(()=>{
const O='#120804';
const lg=(id,stops,x2=0,y2=1)=>'<linearGradient id="'+id+'" x1="0" y1="0" x2="'+x2+'" y2="'+y2+'">'+stops.map((c,i)=>'<stop offset="'+(i/(stops.length-1))+'" stop-color="'+c+'"/>').join('')+'</linearGradient>';
const P=(d,f,w=1.5,x='')=>'<path d="'+d+'" fill="'+f+'" stroke="'+O+'" stroke-width="'+w+'" stroke-linejoin="round"'+x+'/>';
const L=(d,c,w,o=1.8)=>'<path d="'+d+'" fill="none" stroke="'+O+'" stroke-width="'+(w+o)+'" stroke-linecap="round"/><path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round"/>';
return {
mining:'<defs>'+lg('mi-w',['#f0c080','#9a6030'],1,1)+lg('mi-s',['#eef4fa','#8a96a4','#363e48'])+'</defs>'
 +P('M17 22L21 18L27 19L29 24L25 28L19 28Z','#6a5e56')+'<path d="M21 21h2v2h-2zM25 22h2v2h-2zM21.5 25h2v2h-2z" fill="#ff9a3c"/>'
 +L('M4 27L20 11','url(#mi-w)',3.6,2.4)
 +P('M10 4C17 2 26 9 28 18C26.5 17.5 24.5 16.5 23 15C21 11 17 8 12 7C11 6 10 5 10 4Z','url(#mi-s)')
 +'<rect x="17" y="9.5" width="4.5" height="4.5" rx="1" transform="rotate(45 19.25 11.75)" fill="#5a4636" stroke="'+O+'" stroke-width="1.2"/>',
herb:'<defs>'+lg('he-l',['#c8f880','#4ca02c','#1a4410'],1,1)+'</defs>'
 +L('M8 28C10 22 13 17 18 11','#5a8a2a',1.8)
 +P('M10 22C3 21 2 14 3 10C8 11 12 16 10 22Z','url(#he-l)',1.4)+'<path d="M10 21.5C7.5 18 5.5 15 3.8 11.5" stroke="#1a4410" stroke-width="1" fill="none"/>'
 +P('M13 19C17 13 24 13 28 15C25 20 18 23 13 19Z','url(#he-l)',1.4)+'<path d="M13.5 18.8C18 17 23 16 27 15.2" stroke="#1a4410" stroke-width="1" fill="none"/>'
 +'<g stroke="'+O+'" stroke-width="2.4"><circle cx="19" cy="4.5" r="2.7"/><circle cx="22.4" cy="7" r="2.7"/><circle cx="21.1" cy="10.9" r="2.7"/><circle cx="16.9" cy="10.9" r="2.7"/><circle cx="15.6" cy="7" r="2.7"/></g>'
 +'<g fill="#f6eefe"><circle cx="19" cy="4.5" r="2.7"/><circle cx="22.4" cy="7" r="2.7"/><circle cx="21.1" cy="10.9" r="2.7"/><circle cx="16.9" cy="10.9" r="2.7"/><circle cx="15.6" cy="7" r="2.7"/></g>'
 +'<circle cx="19" cy="8" r="2.2" fill="#ffd23a" stroke="#8a5000" stroke-width=".8"/>',
skin:'<defs>'+lg('sk-p',['#f0d098','#b08048','#6a4420'],1,1)+lg('sk-b',['#f4f8fc','#9aa6b4','#3a424c'])+'</defs>'
 +P('M6 5C9 7 12 4 15 6C18 4 21 7 24 5C24 9 27 11 25 14C27 17 24 20 25 24C21 23 19 26 15 24C11 26 9 23 5 24C6 20 3 17 5 14C3 11 6 9 6 5Z','url(#sk-p)',1.4)
 +L('M4 27L10.5 20.5','#6a3a1c',3,2)
 +P('M11 19L24 6C26.5 4 29 4.5 28 7.5C24 14 18 20 13 22Z','url(#sk-b)')
 +'<rect x="8.5" y="18.8" width="6" height="2.2" rx=".8" transform="rotate(45 11.5 19.9)" fill="#d0a840" stroke="'+O+'" stroke-width="1"/>',
fish:'<defs>'+lg('fi-b',['#1e5a90','#4ab8e0','#d8f4f4'])+'</defs>'
 +P('M10 10C12 5.5 16 5.5 18.5 9','#2a6aa0',1.2)
 +P('M2.5 16C7 9 15 7.5 21 11.5L27.5 7C26.5 11 26.5 15 28.5 20.5L21 17C15 22.5 7 22.5 2.5 16Z','url(#fi-b)')
 +'<path d="M11 12C12.3 14.5 12.3 17 11 19.5" stroke="#16466e" stroke-width="1.1" fill="none"/>'
 +'<circle cx="7.5" cy="14.3" r="1.8" fill="#fff" stroke="'+O+'" stroke-width=".8"/><circle cx="7.8" cy="14.4" r=".8" fill="#000"/>',
bs:'<defs>'+lg('bs-a',['#b8c4d0','#56606c','#20262c'])+lg('bs-h',['#dce4ec','#6a7480'])+'</defs>'
 +P('M3 13H21C24 13 27 12 28.5 10.5C28 14 24.5 16 21 16H19V20C19 21 20 22 22 23V27H8V23C10 22 11 21 11 20V16H8C5 16 3 15 3 13Z','url(#bs-a)')
 +'<path d="M4.5 13.6H21" stroke="#eef4fa" stroke-width="1"/>'
 +L('M10 5.5L20 11.5','#a0683a',1.8)
 +'<rect x="3.5" y="1.5" width="9" height="5.5" rx="1" transform="rotate(31 8 4.25)" fill="url(#bs-h)" stroke="'+O+'" stroke-width="1.4"/>'
 +'<path d="M23 6h2v2h-2zM26 3.5h1.6v1.6H26zM21 2.5h1.6v1.6H21z" fill="#ffb040"/>',
eng:'<defs>'+lg('en-b',['#fff0a0','#d8b030','#6a4a10'],1,1)+lg('en-s',['#e8eef4','#8a96a4','#3a424c'],1,1)+'</defs>'
 +'<circle cx="22" cy="8.5" r="5.3" fill="none" stroke="'+O+'" stroke-width="3.4" stroke-dasharray="2.1 2.06"/><circle cx="22" cy="8.5" r="5.3" fill="none" stroke="#8a96a4" stroke-width="2.4" stroke-dasharray="2.1 2.06"/>'
 +'<circle cx="22" cy="8.5" r="4.2" fill="url(#en-s)" stroke="'+O+'" stroke-width="1.2"/><circle cx="22" cy="8.5" r="1.4" fill="#1a1410"/>'
 +'<circle cx="12" cy="18" r="8.6" fill="none" stroke="'+O+'" stroke-width="4.4" stroke-dasharray="2.7 2.7"/><circle cx="12" cy="18" r="8.6" fill="none" stroke="#d8b030" stroke-width="3.2" stroke-dasharray="2.7 2.7"/>'
 +'<circle cx="12" cy="18" r="7.2" fill="url(#en-b)" stroke="'+O+'" stroke-width="1.4"/><circle cx="12" cy="18" r="3.6" fill="none" stroke="#8a6418" stroke-width="1"/><circle cx="12" cy="18" r="2.2" fill="#2a1c0c" stroke="'+O+'" stroke-width=".8"/>',
alch:'<defs>'+lg('al-l',['#b0ffd0','#30c890','#0e5a3a'])+'</defs>'
 +P('M12 4H18V11.5A8.5 8.5 0 1 1 12 11.5Z','#2a4650')
 +'<path d="M7.65 17.5A7.5 7.5 0 1 0 22.35 17.5Z" fill="url(#al-l)"/>'
 +'<circle cx="12" cy="21" r="1.2" fill="#e0fff0"/><circle cx="17" cy="23" r=".9" fill="#e0fff0"/><circle cx="15" cy="19" r=".8" fill="#e0fff0"/>'
 +'<path d="M8.8 15C9.8 13 11 12.2 12.8 11.8" stroke="#dff6ff" stroke-width="1.3" fill="none" stroke-linecap="round"/>'
 +P('M11.5 1.2H18.5V5H11.5Z','#a8703a',1.2),
fa:'<defs>'+lg('fa-r',['#fffaf0','#e0d4b8','#9a8a6a'])+'</defs>'
 +P('M6 21.5L1.5 27L6 28.8L10.5 24.5Z','#e8dcc0',1.2)
 +P('M8 9H20A4 8 0 0 1 20 25H8A4 8 0 0 1 8 9Z','url(#fa-r)')
 +P('M20 9A4 8 0 0 1 20 25A4 8 0 0 1 20 9Z','#f6eedc',1.2)
 +'<path d="M20 13.5C22 13.5 22.2 20.5 20 20.5C18.6 20.5 18.6 15.5 20 15.5C21 15.5 21 18.5 20 18.5" stroke="#9a8a6a" stroke-width=".9" fill="none"/>'
 +'<path d="M10 12.5h3v3h3v3h-3v3h-3v-3H7v-3h3z" fill="#d42020" stroke="#5a0808" stroke-width=".8"/>',
lw:'<defs>'+lg('lw-p',['#d89858','#8a4e22','#4a2810'],1,1)+'</defs>'
 +P('M6 4C10 6 20 6 24 4L25 9C27 12 27 18 25 21L24 26C20 24 10 24 6 26L5 21C3 18 3 12 5 9Z','url(#lw-p)')
 +'<path d="M8 7C12 8.5 18 8.5 22 7L22.5 10C24 13 24 17 22.5 20L22 23C18 21.5 12 21.5 8 23L7.5 20C6 17 6 13 7.5 10Z" stroke="#f4dcae" stroke-width="1" stroke-dasharray="1.7 1.3" fill="none"/>'
 +P('M2.5 13H27.5V17H2.5Z','#4a2810',1.2)
 +'<rect x="11.5" y="11" width="7" height="8" rx="1" fill="none" stroke="'+O+'" stroke-width="3"/><rect x="11.5" y="11" width="7" height="8" rx="1" fill="none" stroke="#f0c850" stroke-width="1.6"/><path d="M11.5 15H18.5" stroke="#f0c850" stroke-width="1.4"/>',
cook:'<defs>'+lg('co-p',['#8a8a94','#44444c','#18181e'])+'</defs>'
 +'<path d="M11 8C10 6 12 5 11 3M16 8C15 6 17 5 16 3" stroke="#d8d8e0" stroke-width="1.4" fill="none" stroke-linecap="round"/>'
  +P('M4 12H26V17C26 23 21 27.5 15 27.5C9 27.5 4 23 4 17Z','url(#co-p)')
 +P('M4.5 11.5A10.5 2.6 0 1 1 25.5 11.5A10.5 2.6 0 1 1 4.5 11.5Z','#d8782c',1.3)
 +'<path d="M9 11h2v1.4H9zM14 10.4h2v1.4h-2zM19 11.2h2v1.4h-2z" fill="#f8c060"/>'
 +L('M18 11L26 2.5','#c8925a',1.8)
 +'<path d="M4.5 14.2H25.5" stroke="#a8a8b4" stroke-width="1"/>',
tail:'<defs>'+lg('ta-t',['#ffc8ec','#d8489a','#6a1a4a'],1,0)+lg('ta-w',['#e0b078','#8a5a2a'])+'</defs>'
 +P('M8.5 7.5H19.5V22.5H8.5Z','url(#ta-t)',1.3)
 +'<path d="M9 10.5H19M9 13.5H19M9 16.5H19M9 19.5H19" stroke="#8a2a62" stroke-width=".8"/>'
 +P('M6 4.5H22V8H6Z','url(#ta-w)',1.3)+P('M6 22H22V25.5H6Z','url(#ta-w)',1.3)
 +'<path d="M19.5 15C24 16 22.5 10.5 27 12" stroke="#e060a8" stroke-width="1.1" fill="none"/>'
 +L('M19 28.5L28.5 12','#eef4fa',1.8,1.6)+'<circle cx="27.6" cy="13.6" r=".5" fill="'+O+'"/>',
ench:'<defs>'+lg('ec-c',['#f4e0ff','#9b6bff','#3a1a7a'],1,0)+'</defs>'
 +'<ellipse cx="15" cy="27" rx="12.5" ry="2.6" fill="#4a4450" stroke="'+O+'" stroke-width="1.3"/>'
 +P('M6 13L9 17.5L8 27H4.5L3 17.5Z','url(#ec-c)',1.3)+P('M24.5 11L27.5 16.5L26.5 27H22.5L21.5 16.5Z','url(#ec-c)',1.3)
 +P('M15 2L21 10L18.5 27.5H11.5L9 10Z','url(#ec-c)')
 +'<path d="M15 2.5V27M9.5 10.2L15 13L20.5 10.2" stroke="#f0e0ff" stroke-width=".9" fill="none"/>'
 +'<path d="M25 1.5L26 4.2L28.7 5.2L26 6.2L25 8.9L24 6.2L21.3 5.2L24 4.2Z" fill="#fff4b0" stroke="#6a4a00" stroke-width=".6"/>',
meat:'<defs>'+lg('me-m',['#ffa888','#c84028','#5a140c'],1,1)+'</defs>'
 +L('M12.5 16.5L5.5 23.5','#f6eedc',3,2)
 +'<g stroke="'+O+'" stroke-width="2"><circle cx="3.6" cy="22.6" r="2.2"/><circle cx="6.4" cy="25.4" r="2.2"/></g><g fill="#f6eedc"><circle cx="3.6" cy="22.6" r="2.2"/><circle cx="6.4" cy="25.4" r="2.2"/></g>'
 +P('M18 3C24 3 28.5 8 27.5 13C26.5 19 20 21.5 16 19.5C14 18.5 12 16.5 11 14C10 9 13 3 18 3Z','url(#me-m)')
 +'<path d="M14 7.5C16 5.3 19 4.6 22.5 5.2" stroke="#ffd0b0" stroke-width="1.3" fill="none" stroke-linecap="round"/>'
 +'<ellipse cx="13.2" cy="16.2" rx="2.2" ry="1.6" transform="rotate(-45 13.2 16.2)" fill="#f8d8c8" stroke="#7a2a1a" stroke-width=".7"/>',
cloth:'<defs>'+lg('cl-f',['#fff8e8','#e0d2b0','#a8946c'],1,0)+'</defs>'
 +P('M10 7L13 4H24L21 7Z','#f6ecd6',1.3)
 +P('M21 7L24 4V24L21 27Z','#9a8662',1.3)
 +P('M10 7H21V27H10Z','url(#cl-f)',1.3)
 +'<path d="M10.6 9H20.4" stroke="#b03030" stroke-width="1.6"/><path d="M10.6 14.5H20.4M10.6 20H20.4" stroke="#a8946c" stroke-width=".8"/>'
 +P('M10 10C7 13 5 18 4.5 25.5L6.5 24L8 26L10 24.2Z','#e6d8b6',1.3),
de:'<defs>'+lg('de-s',['#e0e6ec','#8a929a','#40464c'],1,1)+'</defs>'
 +P('M8.5 17.5L20 6L23 5L24.5 7L23 8.2L25 10L13 22.5Z','url(#de-s)',1.3)
 +'<path d="M11 19.5L21 9.2" stroke="#f0f4f8" stroke-width="1"/>'
 +'<circle cx="15" cy="15.5" r="1.2" fill="#8a4a1c"/><circle cx="18.3" cy="12.2" r=".9" fill="#a05a24"/><circle cx="13" cy="18.5" r=".8" fill="#8a4a1c"/>'
 +L('M5.5 16.5L13.5 24.5','#c8a050',2.4,1.8)
 +L('M9 21L5 25','#7a4a24',2.2,1.6)
 +'<circle cx="4.2" cy="25.8" r="1.8" fill="#a08040" stroke="'+O+'" stroke-width="1.1"/>'
};
})();
const N={
mining:{n:"Mining",k:"g",t:"Gathering · primary",m:"Ore and stone, smelted into bars from copper to thorium, plus the new Azerothium Bar and Heavy Thorium Bar",nd:"Pickaxe",fd:"Blacksmithing, engineering, alchemy, enchanting",
 camp:[[20,"Lodestone","+90 melee attack power; doesn\'t stack with Blessing of Might","Trainer"],[140,"Rock Garden","Slowly grows a common mining node, keeps the Lodestone buff","Relic Guardian, Excavation Site: Wetlands"],[300,"Molten Foundry","Needed to smelt Heavy Thorium","Ambassador Flamelash, Blackrock Depths"]],
 key:[["{u|Heavy Thorium Bar}","ore from rare veins in Mount Hyjal, smelted only at a Molten Foundry"],["{u|Azerothium Bar}","a new bar for top blacksmithing, enchanting and engineering recipes"],"Alchemists turn Heavy Thorium into {u|Legionite Bar}, needed for 22 top recipes like {c|Azerothium Legplates}"]},
herb:{n:"Herbalism",k:"g",t:"Gathering · primary",m:"Herbs",nd:"Sunshine",fd:"Alchemy, first aid",
 camp:[[20,"Incense Candle","+25 intellect; doesn\'t stack with Arcane Intellect","Trainer"],[140,"Greenhouse","Grows herbs from seeds you plant","Shadetooth, Excavation Site: Wetlands"],[300,"Seed Hybridizer","Multiplies seeds or combines two into a rarer one; combining can fail","Tendris Warpwood, Dire Maul"]],
 key:["Grow herbs at camp with the {c|Greenhouse}, and breed rarer seeds with the {c|Seed Hybridizer}","Essential for alchemy and first aid's healing potions"]},
skin:{n:"Skinning",k:"g",t:"Gathering · primary",m:"Hides and leather",nd:"Skinning Knife",fd:"Leatherworking, plus scarce skins for tailoring, blacksmithing and engineering",
 camp:[[20,"Camp Chair","+2% critical strike chance; doesn\'t stack with Moonkin Aura","Trainer"],[140,"Field Guide","A book anyone at camp can read to learn Track Beasts","Lady Anacondra, Wailing Caverns"],[300,"Trapper's Workbench","A workbench that also holds a trap","The Beast (Upper Blackrock Spire) or Houndmaster Loksey (Scarlet Monastery)"]],
 key:[["{u|Pristine Leather}, {c|Hide} and {c|Scale}","new scarce skins used in about 190 recipes across four crafting professions"],["{c|Fel Leather} and {c|Fel Hide}","new level-60 skins for top leatherworking"],"{c|Field Guide} gives Track Beasts to every class at your camp"]},
fish:{n:"Fishing",k:"s",t:"Secondary",m:"Fish",nd:"Fishing Rod",fd:"Cooking",
 camp:[[20,"Fish Bowl","+8% all stats; doesn\'t stack with Blessing of Kings","Trainer"],[140,"Fishing Rack","Uncommon fish for 1 hour, plus lures for everyone","Gelihast, Blackfathom Deeps"],[300,"Fishing Hut","Rare fish for 1 hour, plus lures","Jammal'an the Prophet, Sunken Temple"]],
 key:["{c|Fish Bowl}'s +8% all stats is one of the strongest camp buffs","{c|Fishing Hut} gives everyone at camp rare catches for an hour"]},
cloth:{n:"Cloth drops",k:"o",t:"Loot source",m:"Cloth looted from humanoid enemies",nd:"Murder",fd:"Tailoring, first aid bandages"},
meat:{n:"Meat drops",k:"o",t:"Loot source",m:"Meat and other food looted from beasts",nd:"Appetite",fd:"Cooking"},
de:{n:"Old gear",k:"o",t:"Loot source",m:"Unwanted magic gear, disenchanted into Strange Dust, Dream Dust and other materials",nd:"Hoarding",fd:"Enchanting"},
bs:{n:"Blacksmithing",k:"c",t:"Crafting · primary",fr:"From mining, alchemy and skinning",m:"Plate and mail armor, weapons, shields, weapon stones, enchanting rods",nd:"Bars from mining, Legionite Bar from alchemy, scarce skins from skinning",fd:"Enchanting: rods, plus armor and weapons to enchant",
 camp:[[20,"Sharpening Wheel","+34 strength; doesn\'t stack with Strength of Earth Totem","Trainer"],[140,"Anvil","A portable anvil, keeps the Sharpening Wheel buff","Gilnid, The Deadmines"],[300,"Master Forge","Workstation for 42 top recipes","Golem Lord Argelmach, Blackrock Depths"]],
 key:[["{e|Lionheart Helm} and {e|Titanic Leggings}","best-in-slot plate for warriors and retribution paladins before raids"],["{e|Martyr's Legplates}","best-in-slot for holy paladins"],"New level-60 plate and weapons made from {u|Heavy Thorium}, {u|Azerothium} and {u|Legionite} bars"]},
eng:{n:"Engineering",k:"c",t:"Crafting · primary",fr:"From mining, alchemy and skinning",m:"Explosives, fireworks, gadgets, guns, scopes, ammunition, headgear, pets",nd:"Metal from mining, Legionite Bar from alchemy, scarce skins from skinning",fd:"None",
 camp:[[20,"Reagent Bot","Sells class reagents and profession supplies at camp","Trainer"],[140,"Repair Bot","Reagents plus gear repairs for everyone at camp","Sneed, The Deadmines"],[300,"Anarchist's Workbench","Workstation that lets you craft engineering's top schematics at any camp","Ezra Grimm, Stratholme"]],
 key:[["{c|Goblin Sapper Charge}","450–750 fire damage to all nearby enemies"],["{c|Emergency Field Cloak}","an invisibility trinket"],"{u|Goblin Rocket Helmet} and {u|Ultralight Goblin Glider} for PvP"],x:"Most engineering explosives and gadgets can only be used by engineers"},
alch:{n:"Alchemy",k:"c",t:"Crafting · primary",fr:"From herbalism and mining",m:"Potions, elixirs, flasks, weapon oils, transmutations",nd:"Herbs from herbalism, Heavy Thorium Bar from mining",fd:"Blacksmithing and engineering: Legionite Bar",
 camp:[[20,"Mana Well","+29 mana every 5 seconds; doesn\'t stack with Blessing of Wisdom","Trainer"],[140,"Fermenter","Workstation for 5 reagent recipes","Rath'mael, Ruins of Lordaeron"],[300,"Alchemy Laboratory","Workstation for 10 recipes, including flasks","Ras Frostwhisper, Scholomance"]],
 key:["{c|Flask of the Titans} (+1,200 health), {c|Supreme Power} (+150 spell damage) and {c|Distilled Wisdom} (+2,000 mana), each lasting 2 hours through death","Four new Natural flasks made for the Hyjal raids","Only alchemists can make {u|Legionite Bar}, needed for 22 top blacksmithing and engineering recipes",["{u|Alchemist's Stone}","makes your healing and mana potions 20% stronger (skill 275)"]]},
fa:{n:"First aid",k:"s",t:"Secondary",fr:"From herbalism and cloth",m:"Bandages, anti-venoms, poultices, tourniquets and now healing potions",nd:"Herbs from herbalism, cloth from loot",fd:"None",
 camp:[[20,"First Aid Kit","+56 stamina; doesn\'t stack with Power Word: Fortitude","Trainer"],[140,"Toxin Study","Holds healing potions and anti-venom","Commander Springvale, Shadowfang Keep"],[300,"Plague Doctor's Laboratory","Holds healing potions and poultices","Doctor Theolen Krastinov, Scholomance"]],
 key:["Healing potions moved here from alchemy","{c|Heavy Runecloth Bandage}, its strongest bandage","Three tourniquets, four poultices and anti-venoms remove bleeds, diseases and poisons"]},
lw:{n:"Leatherworking",k:"c",t:"Crafting · primary",fr:"From skinning",m:"Leather and mail armor, cloaks, armor kits, quivers, ammo pouches, bags",nd:"Hides from skinning",fd:"Enchanting: armor to enchant",
 camp:[[20,"Camp Tent","Tops rested XP up to 5% of a level, once an hour","Trainer"],[125,"Tanning Rack","Workstation for 48 recipes","Razorclaw the Butcher, Shadowfang Keep"],[300,"Sewing Machine","Workstation for 59 recipes","Vectus, Scholomance"]],
 key:["Six new role-based armor sets for leather and mail wearers","About 270 new recipes, more than any other profession","Crafts many of the best pieces to wear before your first raid"]},
cook:{n:"Cooking",k:"s",t:"Secondary",fr:"From fishing and meat drops",m:"Stat food, meals, drinks, campfires",nd:"Fish from fishing, meat from drops",fd:"The camp: every camp feature needs a campfire nearby",
 camp:[[1,"Basic Campfire","Holds 3 camp features","Known from the start"],[90,"Journeyman Campfire","Holds 5 camp features","Lord Serpentis, Wailing Caverns"],[140,"Cookie's Feast","Lays out stamina food for the camp","Cookie, The Deadmines"],[200,"Expert Campfire","Holds 10 camp features; can be placed from 220","Slavecrusher Grox, Krol'dok Stronghold"],[300,"Iron Oven","Workstation for 18 top recipes","Quartermaster Zigris, Lower Blackrock Spire"]],
 key:["Only a cook can build the bigger campfires that hold 5 or 10 camp features","{c|Cookie's Feast} lays out stamina food for everyone at camp","The {c|Iron Oven} unlocks top foods like {c|Smoked Desert Dumplings} (+20 strength) and the new {c|Swiftstrike Steak} (+20 agility)","Most food now also gives a small XP bonus while leveling"]},
tail:{n:"Tailoring",k:"c",t:"Crafting · primary",fr:"From cloth drops and skinning",m:"Cloth armor, shirts, cloaks, bags, specialty bags, cloth bolts",nd:"Cloth from loot, no gathering profession needed, plus scarce skins from skinning",fd:"Enchanting: armor to enchant",
 camp:[[20,"Faction Banner","+32 spirit for your faction; doesn\'t stack with Divine Spirit","Trainer"],[140,"Spinning Wheel","Workstation for 74 recipes","Unstable Sentinel, City of Dalaran"],[300,"Loom","Workstation for 27 top recipes","Baroness Anastari, Stratholme"]],
 key:[["{e|Robe of the Archmage}","the top pre-raid chest for every mage spec, made only by mage tailors"],"Bags up to 20 slots, plus seven new reagent bags","Mooncloth gear for casters, like the {r|Mooncloth Robe} and {r|Mantle of the Timbermaw}"]},
ench:{n:"Enchanting",k:"c",t:"Crafting · primary",fr:"From old gear, crafted gear and mining",m:"Gear enchants, now including necklaces, plus wands, staves, off-hand orbs, class relics, wizard oils",nd:"Dusts from disenchanted gear, rods from blacksmithing, Azerothium Bar from mining, and armor and weapons to enchant from blacksmithing, leatherworking and tailoring",fd:"None",
 camp:[[20,"Enchanted Lute","+308 armor, +13 all stats, +22 all resistances; doesn\'t stack with Mark of the Wild","Trainer"],[140,"Arcane Salvager","More efficient disenchanting","Shade of the Archmage, City of Dalaran"],[300,"Arcane Forge","Workstation for 10 recipes","Nanaya, Shaper's Terrace"]],
 key:["14 class relics for paladins, shamans and druids; most bind to the enchanter","{c|Libram of Holy Alacrity}, {r|Totem of Thunder} and {r|Idol of the Dream} need the {c|Arcane Forge}",["{r|Brilliant Wand}","+7 intellect and +9 spell power, a top pre-raid wand for casters (skill 275)"],"Caster staves like the {c|Radiant Staff} (+19 stamina, +19 intellect) and {r|Dreamstaff} (+19 stamina, +19 spirit)","Five new necklace enchants: strength, agility, spell power, healing or defense","Personal ring enchants only the enchanter can use, growing stronger with level"]}};
const S=[
{h:'Metal',src:[['mining','1 / span 2']],cr:[['bs','Plate and mail armor, weapons, shields, rods',1],['eng','Explosives, gadgets, guns, scopes, headgear',2]]},
{h:'Plants',src:[['herb','1 / span 2']],cr:[['alch','Potions, elixirs, flasks, transmutes',1],['fa','Bandages, anti-venoms, healing potions',2]]},
{h:'Loot',src:[['cloth',1],['de',2],['meat',3]],cr:[['tail','Cloth armor, shirts, cloaks, bags',1],['ench','Enchants, now also necks, plus relics, wands, staves',2]]},
{h:'Food',src:[['fish',1]],cr:[['cook','Stat food, drinks, campfires',1]]},
{h:'Leather',src:[['skin',1]],cr:[['lw','Leather and mail armor, kits, quivers, bags',1]]}];
const E=[['mining','bs'],['mining','eng'],['herb','alch'],['herb','fa'],['skin','lw'],['fish','cook'],['cloth','tail'],['de','ench'],
['cloth','fa',0,'L',0,14],['meat','cook',0,'L',0,-14],['mining','ench',1],['mining','alch',1],['skin','bs',1],['skin','eng',1],['skin','tail',1],
['bs','ench',1,'R',54,0],['tail','ench',1,'R',24,-14],['lw','ench',1,'R',40,14],['alch','eng',1,'R',24,0],['alch','bs',1,'R',24,12]];
const LANE={mining:26,cloth:38,meat:38,skin:38};
const COL={mining:"#d4783c",herb:"#6cc94a",skin:"#d9bf94",fish:"#4aa8e8",cloth:"#e6dcc3",meat:"#ef8f78",de:"#c8b8ff",bs:"#9fb3c8",eng:"#e8e04a",alch:"#2fd1b0",fa:"#e5484d",lw:"#b9824f",cook:"#f5b041",tail:"#e88ac8",ench:"#9b6bff"};
// Glossary hints: [pattern, hint]. Only the first match per text block gets a dotted underline. Patterns are case-sensitive on purpose ("Fishing Rod" must not match).
const G=[
[/\btransmut\w*/i,"Turning one material into another through alchemy."],
[/\b[Dd]isenchant\w*/,"Enchanters break green or better gear into enchanting materials."],
[/\b(?:enchanting )?rods\b/,"An enchanter's tool, made by blacksmiths."],
[/\b(?:armor )?kits\b/,"Permanent armor boost for chest, leg, hand or foot gear."],
[/\b[Cc]amp features?\b/,"Object you place near a campfire. It gives nearby players a buff or service."],
[/\bscarce skins\b/,"Pristine Leather, Hide and Scale: rare finds from skinning."]];
// Items carried along each line, from Wowhead's WoW Forever database (Dec 2026).
// IT[id] = [name, quality 0 poor 1 common 2 uncommon 3 rare 4 epic, icon file in img/items/, tooltip line]. EI["from>to"] = item ids shown on that line.
const IT={2840:["Copper Bar", 1, "inv_ingot_02", "Metal bar · smelted from Copper Ore"],
2841:["Bronze Bar", 1, "inv_ingot_bronze", "Metal bar · smelted from Copper Bar and Tin Bar"],
3575:["Iron Bar", 1, "inv_ingot_iron", "Metal bar · smelted from Iron Ore"],
3860:["Mithril Bar", 1, "inv_ingot_06", "Metal bar · smelted from Mithril Ore"],
12359:["Thorium Bar", 1, "inv_ingot_07", "Metal bar · smelted from Thorium Ore"],
251291:["Heavy Thorium Bar", 2, "item_elementiumbar", "Metal bar · smelted from Heavy Thorium Ore"],
249726:["Azerothium Bar", 2, "inv_ingot_livingsteel", "Metal bar · smelted from Pitchblende and Coal"],
785:["Mageroyal", 1, "inv_jewelry_talisman_03", "Herb · gathered with Herbalism"],
3356:["Kingsblood", 1, "inv_misc_herb_03", "Herb · gathered with Herbalism"],
3821:["Goldthorn", 1, "inv_misc_herb_15", "Herb · gathered with Herbalism"],
13463:["Dreamfoil", 1, "inv_misc_herb_dreamfoil", "Herb · gathered with Herbalism"],
13465:["Mountain Silversage", 1, "inv_misc_herb_mountainsilversage", "Herb · gathered with Herbalism"],
13468:["Black Lotus", 2, "inv_misc_herb_blacklotus", "Herb · gathered with Herbalism"],
2447:["Peacebloom", 1, "inv_misc_flower_02", "Herb · gathered with Herbalism"],
2450:["Briarthorn", 1, "inv_misc_root_01", "Herb · gathered with Herbalism"],
2453:["Bruiseweed", 1, "inv_misc_herb_01", "Herb · gathered with Herbalism"],
3357:["Liferoot", 1, "inv_misc_root_02", "Herb · gathered with Herbalism"],
8838:["Sungrass", 1, "inv_misc_herb_18", "Herb · gathered with Herbalism"],
13464:["Golden Sansam", 1, "inv_misc_herb_sansamroot", "Herb · gathered with Herbalism"],
2318:["Light Leather", 1, "inv_misc_leatherscrap_03", "Leather · skinned from beasts"],
2319:["Medium Leather", 1, "inv_misc_leatherscrap_05", "Leather · skinned from beasts"],
4234:["Heavy Leather", 1, "inv_misc_leatherscrap_07", "Leather · skinned from beasts"],
4304:["Thick Leather", 1, "inv_misc_leatherscrap_08", "Leather · skinned from beasts"],
8170:["Rugged Leather", 1, "inv_misc_leatherscrap_02", "Leather · skinned from beasts"],
248825:["Fel Leather", 1, "inv_misc_leatherscrap_10", "Leather · skinned from beasts"],
249427:["Pristine Leather", 2, "item_pristinehide", "Leather · scarce, skinned from beasts"],
249428:["Pristine Hide", 2, "inv_leatherworking_90_leatherhide", "Leather · scarce, skinned from beasts"],
249429:["Pristine Scale", 2, "inv_misc_monsterscales_09", "Leather · scarce, skinned from beasts"],
6291:["Raw Brilliant Smallfish", 1, "inv_misc_fish_08", "Raw fish · caught with Fishing"],
6289:["Raw Longjaw Mud Snapper", 1, "inv_misc_fish_32", "Raw fish · caught with Fishing"],
6308:["Raw Bristle Whisker Catfish", 1, "inv_misc_fish_30", "Raw fish · caught with Fishing"],
8365:["Raw Mithril Head Trout", 1, "inv_misc_fish_02", "Raw fish · caught with Fishing"],
13754:["Raw Glossy Mightfish", 1, "inv_misc_monsterhead_03", "Raw fish · caught with Fishing"],
13759:["Raw Nightfin Snapper", 1, "inv_misc_fish_23", "Raw fish · caught with Fishing"],
769:["Chunk of Boar Meat", 1, "inv_misc_food_14", "Meat · dropped by beasts"],
2924:["Crocolisk Meat", 1, "inv_misc_food_14", "Meat · dropped by beasts"],
12184:["Raptor Flesh", 1, "inv_misc_food_69", "Meat · dropped by beasts"],
12208:["Tender Wolf Meat", 1, "inv_misc_food_14", "Meat · dropped by beasts"],
12202:["Tiger Meat", 1, "inv_misc_food_14", "Meat · dropped by beasts"],
20424:["Sandworm Meat", 1, "inv_misc_food_51", "Meat · dropped by beasts"],
2589:["Linen Cloth", 1, "inv_fabric_linen_01", "Cloth · dropped by humanoids"],
2592:["Wool Cloth", 1, "inv_fabric_wool_01", "Cloth · dropped by humanoids"],
4306:["Silk Cloth", 1, "inv_fabric_silk_01", "Cloth · dropped by humanoids"],
4338:["Mageweave Cloth", 1, "inv_fabric_mageweave_01", "Cloth · dropped by humanoids"],
14047:["Runecloth", 1, "inv_fabric_purplefire_01", "Cloth · dropped by humanoids"],
10940:["Strange Dust", 1, "inv_enchant_duststrange", "Enchanting material · from disenchanting gear"],
11083:["Soul Dust", 1, "inv_enchant_dustsoul", "Enchanting material · from disenchanting gear"],
11137:["Vision Dust", 1, "inv_enchant_dustvision", "Enchanting material · from disenchanting gear"],
11176:["Dream Dust", 1, "inv_enchant_dustdream", "Enchanting material · from disenchanting gear"],
16204:["Illusion Dust", 1, "inv_enchant_dustillusion", "Enchanting material · from disenchanting gear"],
16203:["Greater Eternal Essence", 2, "inv_enchant_essenceeternallarge", "Enchanting material · from disenchanting gear"],
14344:["Large Brilliant Shard", 3, "inv_enchant_shardbrilliantlarge", "Enchanting material · from disenchanting gear"],
6338:["Silver Rod", 1, "inv_staff_01", "Enchanting rod · made by blacksmiths from Silver Bar"],
11128:["Golden Rod", 1, "inv_staff_10", "Enchanting rod · made by blacksmiths from Gold Bar"],
11144:["Truesilver Rod", 1, "inv_staff_11", "Enchanting rod · made by blacksmiths from Truesilver Bar"],
16206:["Arcanite Rod", 1, "inv_staff_19", "Enchanting rod · made by blacksmiths from Arcanite Bar"],
12640:["Lionheart Helm", 4, "inv_helmet_36", "Plate armor · crafted gear to enchant"],
22385:["Titanic Leggings", 4, "inv_pants_04", "Plate armor · crafted gear to enchant"],
14152:["Robe of the Archmage", 4, "inv_chest_cloth_38", "Cloth armor · crafted gear to enchant"],
18486:["Mooncloth Robe", 3, "inv_chest_cloth_04", "Cloth armor · crafted gear to enchant"],
19050:["Mantle of the Timbermaw", 3, "inv_shoulder_19", "Cloth armor · crafted gear to enchant"],
252485:["Warbear Helm", 4, "inv_helmet_31", "Leather armor · crafted gear to enchant"],
15062:["Devilsaur Leggings", 3, "inv_pants_wolf", "Leather armor · crafted gear to enchant"],
15050:["Black Dragonscale Breastplate", 3, "inv_chest_plate06", "Mail armor · crafted gear to enchant"],
251290:["Legionite Bar", 2, "inv_blacksmithing_70_demonsteelbar", "Metal bar · transmuted from Heavy Thorium Bar and Fel Crystal"]};
const EI={"mining>bs":[2840, 2841, 3575, 3860, 12359, 251291, 249726],
"mining>eng":[2840, 2841, 3575, 3860, 12359, 251291, 249726],
"mining>alch":[3575, 3860, 12359, 251291],
"mining>ench":[249726],
"herb>alch":[785, 3356, 3821, 13463, 13465, 13468],
"herb>fa":[2447, 2450, 2453, 3357, 8838, 13464],
"skin>lw":[2318, 2319, 4234, 4304, 8170, 248825, 249427],
"skin>bs":[249427],
"skin>eng":[249428, 249429],
"skin>tail":[249427, 249428, 249429],
"fish>cook":[6291, 6289, 6308, 8365, 13754, 13759],
"meat>cook":[769, 2924, 12184, 12208, 12202, 20424],
"cloth>tail":[2589, 2592, 4306, 4338, 14047],
"cloth>fa":[2589, 2592, 4306, 4338, 14047],
"de>ench":[10940, 11083, 11137, 11176, 16204, 16203, 14344],
"bs>ench":[6338, 11128, 11144, 16206, 12640, 22385],
"tail>ench":[14152, 18486, 19050],
"lw>ench":[252485, 15062, 15050],
"alch>bs":[251290],
"alch>eng":[251290]};
