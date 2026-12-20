Map layers: shops, interiors, objects, activities, blips and more
=================================================================

Everything the map can show, with game coordinates: shops, interiors, placed objects (ATMs, payphones, vending machines, safes...), activity and mission starts, blips and blip styles, businesses, properties, transport, plus the map's place labels and the transform from game coordinates to the map tiles.

Source: the game's own files, GTA 6 build 1.0.2.1 (Xbox; the PS5 package is the same version), decoded by the LeonidaPedia pipeline. Rows in all: 19,678. Built 2026-12-04.

What you can do with it: Make your own interactive map, plan routes, count things by district.

Formats: .jsonl is JSON Lines (one JSON object per line, UTF-8). .csv is the same rows flattened: nested objects of plain values become 'field.subfield' columns, lists and deeper objects are JSON text in one cell. Large or deeply nested files have no CSV. Hashes: 0x + 8 hex digits is the game's 32-bit joaat hash (lower-cased); 16 hex digits a 64-bit name hash. A field name that is itself a hash is a field the game's dictionaries do not name. Distances are metres, times seconds, unless a field says otherwise. Paths to media are URLs on the site; other paths are relative to the game-data folders they came from.

Files
-----

map_shops.jsonl: 1,057 rows (+ the same as .csv)
    id: text, filled in 1,057 rows
    name: text, filled in 1,044 rows
    kind: text, filled in 1,057 rows
    shop_type: text, filled in 1,017 rows
    shop_id: text, filled in 1,017 rows
    block: text, filled in 1,017 rows
    map_building: integer, filled in 277 rows
    name_source: text, filled in 1,044 rows
    x: number, filled in 1,053 rows
    y: number, filled in 1,053 rows
    z: number, filled in 1,053 rows
    position_source: text, filled in 1,053 rows
    confidence: text, filled in 1,053 rows
    verified_position: boolean, filled in 1,057 rows
    brand: text, filled in 193 rows
    stand_type: text, filled in 530 rows
    interior: object, filled in 329 rows
    stock_categories: list, filled in 201 rows
    weapons_listed: list, filled in 24 rows
    help_text: list, filled in 14 rows
    stock_menus_by_type: list, filled in 290 rows
    stock_menu_title: text, filled in 290 rows
    dom: text, filled in 989 rows
    dom_points: integer, filled in 1,057 rows
    near: text, filled in 1,044 rows
    county: text, filled in 1,053 rows
    check_dom_vs_interior_m: number, filled in 201 rows
    check_dom_vs_building_m: number, filled in 179 rows
    check_vs_block_centroid_m: integer, filled in 581 rows
    links: list, filled in 35 rows
    source: text, filled in 1,057 rows
    name_vi_data: text, filled in 121 rows
    block_centroid: list, filled in 103 rows

map_interiors.jsonl: 3,093 rows (+ the same as .csv)
    id: text, filled in 3,093 rows
    name: text, filled in 1,996 rows
    internal_name: text, filled in 1,996 rows
    kind: text, filled in 3,093 rows
    display_name: text, filled in 1,679 rows
    display_name_source: text, filled in 1,679 rows
    category: text, filled in 1,833 rows
    category_source: text, filled in 1,833 rows
    x: number, filled in 3,010 rows
    y: number, filled in 3,010 rows
    z: number, filled in 3,010 rows
    position_source: text, filled in 3,010 rows
    confidence: text, filled in 3,010 rows
    verified_position: boolean, filled in 3,093 rows
    archetype: text, filled in 2,347 rows
    archetype_join: text, filled in 1,326 rows
    placed_instances: integer, filled in 3,093 rows
    entities: integer, filled in 2,942 rows
    enterable: boolean, filled in 2,567 rows
    shops: list, filled in 291 rows
    map_buildings: list, filled in 1,987 rows
    pause_map_flags: object, filled in 2,072 rows
    pause_map_style: text, filled in 2,072 rows
    near: text, filled in 2,963 rows
    county: text, filled in 3,010 rows
    links: list, filled in 93 rows
    source: text, filled in 3,093 rows

map_objects.jsonl: 9,547 rows (+ the same as .csv)
    id: text, filled in 9,547 rows
    name: text, filled in 9,547 rows
    kind: text, filled in 9,547 rows
    model: text, filled in 9,547 rows
    x: number, filled in 9,547 rows
    y: number, filled in 9,547 rows
    z: number, filled in 9,547 rows
    space: text, filled in 9,547 rows
    interior_file: text, filled in 3,505 rows
    map: text, filled in 9,547 rows
    confidence: text, filled in 9,547 rows
    verified_position: boolean, filled in 9,547 rows
    near: text, filled in 9,474 rows
    county: text, filled in 9,547 rows
    links: list, filled in 556 rows
    source: text, filled in 9,547 rows

map_activities.jsonl: 1,963 rows (+ the same as .csv)
    name: text, filled in 1,963 rows
    kind: text, filled in 1,963 rows
    category: text, filled in 1,963 rows
    program: text, filled in 1,963 rows
    mission_keys: list, filled in 1,589 rows
    launch: text, filled in 1,963 rows
    links: list, filled in 1,963 rows
    id: text, filled in 1,963 rows
    x: number, filled in 1,963 rows
    y: number, filled in 1,963 rows
    z: number, filled in 1,963 rows
    position_source: text, filled in 1,963 rows
    trigger_state: text, filled in 505 rows
    trigger_volumes: list, filled in 505 rows
    states: list, filled in 1,458 rows
    confidence: text, filled in 1,963 rows
    verified_position: boolean, filled in 1,963 rows
    dom: text, filled in 1,963 rows
    near: text, filled in 1,919 rows
    county: text, filled in 1,963 rows
    source: text, filled in 1,963 rows

map_blips.jsonl: 2,189 rows (+ the same as .csv)
    id: text, filled in 2,189 rows
    name: text, filled in 2,189 rows
    kind: text, filled in 2,189 rows
    x: number, filled in 2,189 rows
    y: number, filled in 2,189 rows
    z: number, filled in 2,189 rows
    style: text, filled in 2,189 rows
    sprite: text, filled in 2,189 rows
    colour: text, filled in 2,189 rows
    blip_label: text, filled in 556 rows
    style_source: text, filled in 2,189 rows
    position_source: text, filled in 1,205 rows
    confidence: text, filled in 2,189 rows
    verified_position: boolean, filled in 2,189 rows
    of: text, filled in 2,189 rows
    links: list, filled in 965 rows
    source: text, filled in 2,189 rows

blip_styles.jsonl: 1,101 rows (+ the same as .csv)
    id: text, filled in 1,101 rows
    style: text, filled in 1,101 rows
    named: boolean, filled in 1,101 rows
    parent: text, filled in 512 rows
    inherits: list, filled in 512 rows
    sprite: text, filled in 622 rows
    colour: text, filled in 751 rows
    category: text, filled in 479 rows
    label: text, filled in 226 rows
    label_text: text, filled in 160 rows
    overlay: object, filled in 185 rows
    shown_on: list, filled in 192 rows
    range: text, filled in 447 rows
    area_style: text, filled in 105 rows
    legend_item: null, filled in 0 rows
    own_actions: integer, filled in 1,101 rows
    source: text, filled in 1,101 rows

map_businesses.jsonl: 69 rows (+ the same as .csv)
    id: text, filled in 69 rows
    name: text, filled in 69 rows
    name_source: text, filled in 69 rows
    kind: text, filled in 69 rows
    key: text, filled in 69 rows
    type: text, filled in 69 rows
    faction: text, filled in 69 rows
    size: text, filled in 69 rows
    product: text, filled in 69 rows
    grade_a: text, filled in 69 rows
    grade_b: text, filled in 69 rows
    x: number, filled in 69 rows
    y: number, filled in 69 rows
    z: number, filled in 69 rows
    position_source: text, filled in 69 rows
    confidence: text, filled in 69 rows
    verified_position: boolean, filled in 69 rows
    map_building: integer, filled in 34 rows
    tasks: list, filled in 42 rows
    tiers: list, filled in 45 rows
    text_labels: object, filled in 45 rows
    links: list, filled in 34 rows
    source: text, filled in 69 rows
    near: text, filled in 68 rows
    county: text, filled in 69 rows
    check_vs_building_m: number, filled in 34 rows
    check_vs_script_trigger_m: number, filled in 33 rows

map_properties.jsonl: 305 rows (+ the same as .csv)
    id: text, filled in 305 rows
    name: text, filled in 289 rows
    kind: text, filled in 305 rows
    x: number, filled in 305 rows
    y: number, filled in 305 rows
    z: number, filled in 305 rows
    position_source: text, filled in 305 rows
    confidence: text, filled in 305 rows
    verified_position: boolean, filled in 305 rows
    player_property: boolean, filled in 2 rows
    why: text, filled in 305 rows
    near: text, filled in 299 rows
    county: text, filled in 305 rows
    links: list, filled in 67 rows
    of: text, filled in 303 rows
    source: text, filled in 305 rows

map_transport.jsonl: 336 rows (+ the same as .csv)
    id: text, filled in 336 rows
    name: text, filled in 336 rows
    kind: text, filled in 336 rows
    x: number, filled in 336 rows
    y: number, filled in 336 rows
    z: number, filled in 336 rows
    position_source: text, filled in 336 rows
    confidence: text, filled in 336 rows
    verified_position: boolean, filled in 336 rows
    models: list, filled in 336 rows
    near: text, filled in 336 rows
    county: text, filled in 336 rows
    source: text, filled in 336 rows

map.json: 18 rows

How it was extracted, what is verified and what is inferred
------------------------------------------------------------

These are the extraction notes written with the data. Anything marked (inferred) is our reading, not a name or value the game states. Paths in them are paths in the pipeline, not on this site.

----- from README.md (map sections) -----

# build/world: map layers, spawn zones, page-ready datasets, catalogs, trophies

Game: GTA VI Xbox build 1.0.2.1 (PS5 v01.002.001 for the trophies). Scripts: `staging/eegg-pipeline/scripts/world/` (run each with `nice -n 10 python3 <script>.py` from that folder). Scratch and caches: `build/world/work/` (safe to delete; scripts rebuild it). Progress log: `PROGRESS.md`.

## Map layers (deliverable 1)

| file | rows | positions from data (high) | inferred (medium/low) | none |
|---|---|---|---|---|
| map_shops.jsonl | 1,057 | 611 | 110 medium, 332 low | 4 |
| map_interiors.jsonl | 3,093 | 3,010 | 0 | 83 |
| map_objects.jsonl | 9,547 | 9,547 | 0 | 0 |
| map_activities.jsonl | 1,963 | 1,963 | 0 | 0 |
| map_blips.jsonl | 2,189 | 1,876 | 19 medium, 294 low | 0 |
| blip_styles.jsonl | 1,101 | (no positions; styles) | | |
| map_businesses.jsonl | 69 | 69 | 0 | 0 |
| map_properties.jsonl | 305 | 303 | 2 | 0 |
| map_transport.jsonl | 336 | 313 | 23 | 0 |
| map_fishing_hunting.jsonl | 81 | 27 | 54 | 0 |

### map_shops.jsonl (1,057)
**Source.** ShopEnums ShopId list (story000 RBF0, 1,017 ids) and, for each id, the script.rpf DOM of the same name (`doms/script_rpf/hash_<name_hash64(id)>.xml.gz`, 949 of 1,017 exist); `map_buildings` (data.rpf@1c2e3000) for the `SG<number>` suffix; `interior_positions.jsonl`; `all_world.parquet` for block centroids and nearest props. The 40 extra rows are other places in the same DOM family (car washes, venues).
**Fields.** id, name, kind, shop_type, shop_id, block, map_building, name_source, x, y, z, position_source (`dom_vector` 520, `map_building` 98, `nearest_prop:<model>` 103, `block_centroid:<block>` 332, none 4), confidence, verified_position, brand, stand_type, interior, stock_categories (DOM field 0x15906666, text labels), weapons_listed, help_text, stock_menus_by_type (shop type to shop menu set: inferred), stock_menu_title, dom, dom_points, near, county, check_* distances, links, source.
**Names.** 266 from the shop's own `LOCATION_*_NAME` label in its DOM; 121 from vi-data `interiors.json` by interior; the rest are built from type, brand and block (e.g. "Ammu-Nation (DN 09)").
**Spot checks.** (1) DOM vector against the shop's own interior instance: n=201, median 0 m, p90 2.3 m. (2) DOM vector against its SG map building box centre: n=179, median 9.8 m, p90 23 m. (3) Block centroid against the real position for shops that have both: median 55 m, p90 219 m (why those rows are `low`).
**Unknown.** The 453 shop instances of the menu file do not hash-match the 1,017 shop ids, so which exact stock list each physical shop uses is inferred from shop type (`stock_menus_by_type`).

### map_interiors.jsonl (3,093)
**Source.** data.rpf `map_interiors` (2,072 pause-map interiors; field 0x388B714F lists their map building ids) plus `map_buildings` boxes, plus 1,021 placed MLO interiors from `interior_positions.jsonl` that the pause-map list does not cover.
**Fields.** id, name, internal_name, kind, display_name (+ source: shop DOM label 185, vi-data 1,494), category (+ source: shop type or a token dictionary, inferred), x, y, z, position_source (`map_building` 1,983, `interior_instance` 1,027), confidence, archetype, archetype_join (`name_hash` 671 exact, `building_bbox` 655 inferred), placed_instances, entities, enterable (true when a shop uses it or it has placed entities, otherwise null), shops, map_buildings, pause_map_flags (raw), pause_map_style, near, county, links, source.
**Spot checks.** (1) Building box centre against the MLO instance for interiors with both: median 10.7 m. (2) 670 of 671 named keys hash (joaat) to an archetype in `interior_positions.jsonl`. (3) Shop interiors: the interior named in a shop DOM sits at that shop's DOM vector (median 0 m, see map_shops).
**Unknown.** 1,401 of 2,072 keys are not name_hash64 of any name tried (about 3,000 archetype and interior names with floor suffixes). 83 interiors have no building box and no instance. "enterable" is not a game flag.

### map_objects.jsonl (9,547)
**Source.** Placed props in `all_world.parquet` (exterior and MLO interiors), selected by model-name rules, deduplicated within 1 m.
**Kinds.** payphone 720, ev_charger 622, vending 845, bus_stop 428, atm 556, parking_meter 1,434, cash_register 841, dartboard 302, pool_table 85, fuel_pump 404, basketball_hoop 105, metro_ticket 170, jukebox 37, arcade 224, mailbox 1,082, portable_toilet 92, phone_box_store 225, safe 771, safety_deposit_box 604.
**Fields.** id, name, kind, model, x, y, z, space (world or interior), interior_file, map, confidence, verified_position, near, county, links, source.
**Spot checks.** (1) The 39 gas stations whose position comes from their own DOM or map building lie a median 15.3 m (p90 26.6 m) from the nearest fuel pump prop: the pumps are where the shops are. (2) Kinds are chosen by model name; the model is in every row so a reader can check the rule. (3) Interior objects carry the MLO file they come from; their world position is the MLO instance transform applied, the same transform `interior_positions` uses. Checks (2) and (3) are by construction, not independent.
**Unknown.** Which props are actually usable in game (some payphones and vending machines are decorative); a prop's presence is all this shows.

### map_activities.jsonl (1,963 starts of 674 programs)
**Source.** `build/r3/script_world_map.jsonl` (script world locations and mission DOM triggers), joined to the program catalogue.
**Kinds.** random_event 1,034, other 489, activity 178, mission 153, side_mission 48, compound 35, discovery 19, secret 7. Positions: `location_instance_dom` 1,458, `mission_dom_trigger` 505.
**Fields.** name, kind, category, program, mission_keys, launch, links, id, x, y, z, position_source, trigger_state, trigger_volumes, states, confidence, verified_position, dom, near, county, source.
**Spot checks.** (1) Business-linked starts against `map_businesses` (positions from a different file): median 15 m. (2) Every row's position comes from a vector in its own DOM (by construction). (3) Only one independent check was made; the activities were not compared with a public source.
**Unknown.** Starts that scripts compute at run time (some random events) appear once per authored location, not per possible spawn.

### map_blips.jsonl (2,189) and blip_styles.jsonl (1,101)
**Source.** `blip_data` (data.rpf) for styles; positions from the other layers (shops, objects, activities, businesses), because blip_data holds no positions and no blip style hash appears in any DOM (scripts place blips).
**blip_styles fields.** id, style, named, parent, inherits, sprite (action 0x7C8747C8), colour (0xDEE924E6), category (0x7D76DEFE), label and label_text (0x9F26A868), overlay (0x15DC3AAF), shown_on (0x03ED1983), range (0xAF8114A1), area_style (0xD30F564D), legend_item, own_actions, source. The action names are inferred from their values.
**map_blips fields.** id, name, kind, x, y, z, style, sprite, colour, blip_label, style_source (game help text, or inferred maps by shop type, object kind or activity kind), position_source, confidence, of (the row it was made from), links, source.
**Spot checks.** (1) 1,101 styles, 622 with a sprite, 160 with label text; vi-data blips.json has 1,101 / 622 / 164. (2) Most shop blip styles are mapped from shop type (inferred: Bar 141, Deli 90, Kiosk 79...); only those from the shop's own help text are game data, and `style_source` says which. (3) Positions are those of the source rows (see their checks).
**Unknown.** The real per-blip placement is in script code.

### map_businesses.jsonl (69)
**Source.** Enterprises data (field 0x2A620EDA holds the position), joined to map buildings and script triggers.
**Spot checks.** (1) Against the map building: median 8 m. (2) Against the script trigger in map_activities: median 15 m. (3) Type mix Compound 32, Bank 24, Front 8, 0x34D83659 5 (type names are the data's own enum strings, the fifth unresolved).

### map_properties.jsonl (305)
**Kinds.** garage 135, hotel 49, motel 41, business 69, residence 9, safehouse 2. Garages, hotels and motels are interiors of those categories (positioned by map building 163 or instance 71); businesses from map_businesses; safehouses from world-state placement (medium).
**Spot checks.** (1) 83 of 90 hotel and motel rows have a display name containing Hotel, Motel, Inn, Lodge or Resort (Kowaachobee Hotel, Easy Inn, Sunlite Motel, Sweetbay Inn...). (2) Business rows are copied from map_businesses (by construction). (3) Positions inherit the interior checks (building against instance, median 10.7 m).
**Unknown.** The named garages ("Bayside Drive Garage", "McClane Garage") and safehouses ("Watson Bay Safehouse") of the text tables are in no DOM; their definitions are probably in an encrypted story000 file or script code. The trophy "Little Boxes" says there are 8 purchasable garage properties; the 135 garage rows are garage interiors, not that list.

### map_transport.jsonl (336)
**Kinds.** bus_stop 313 (bus stop props merged within 25 m), rail_station 23 (metro ticket machines merged per station).
**Spot checks.** Only weak checks so far: (1) rows are clusters of placed stop props and ticket machines (by construction); (2) the 23 station clusters compare with 26 routes in `PublicTransportData`, which give stop distances along each line, not positions, so no position check was possible; (3) none independent. Treat stations as approximate (medium).
**Unknown.** Station names; the per-stop distances of PublicTransportData (decoded in `work/ai/`) need the track splines to become positions.

### map_fishing_hunting.jsonl (81)
**Kinds.** gutting tables 54 (props, medium: a table marks a fishing or hunting camp), hunting activities 20 and fishing activities 7 (activity DOMs, high).
**Unknown.** No hunting-bait props or animal spawn positions exist in world data; `fishing` and `animals` files hold no positions.


From LeonidaPedia, https://leonidapedia.wiki/downloads/ (catalog: https://leonidapedia.wiki/downloads/index.json).
