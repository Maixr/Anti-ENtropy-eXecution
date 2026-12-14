// AUTO-GENERATED: Create sequenced_assembly -> MMCR nether_well recipes.
// Uniform: stress 32 / min_rpm 64, 2000 FE/t, 10 ticks. Main result only.
ServerEvents.recipes(event => {
    const recipes = [
        {
            key: "create_connected_sequenced_assembly_control_chip",
            output: {"id":"create_connected:control_chip","count":1},
            inputs: [{"type":"minecraft:item","io":"input","item":{"item":"create:golden_sheet"},"count":1},{"type":"minecraft:item","io":"input","item":{"item":"create:electron_tube"},"count":3},{"type":"minecraft:item","io":"input","item":{"item":"minecraft:redstone"},"count":3}],
        },
        {
            key: "create_sa_heat_engine_recipe",
            output: {"id":"create_sa:heat_engine","count":1},
            inputs: [{"type":"minecraft:item","io":"input","item":{"item":"create:andesite_alloy"},"count":1},{"type":"minecraft:item","io":"input","item":{"item":"create:cogwheel"},"count":3},{"type":"minecraft:item","io":"input","item":{"item":"create:large_cogwheel"},"count":3},{"type":"minecraft:item","io":"input","item":{"tag":"c:nuggets/zinc"},"count":3},{"type":"minecraft:item","io":"input","item":{"tag":"c:nuggets/copper"},"count":3}],
        },
        {
            key: "create_sa_hydraulic_engine_recipe",
            output: {"id":"create_sa:hydraulic_engine","count":1},
            inputs: [{"type":"minecraft:item","io":"input","item":{"tag":"c:plates/copper"},"count":1},{"type":"minecraft:fluid","io":"input","fluid":{"fluid":"minecraft:water"},"amount":750}],
        },
        {
            key: "create_sa_incomplete_book_recipe",
            output: {"id":"minecraft:book","count":3},
            inputs: [{"type":"minecraft:item","io":"input","item":{"item":"minecraft:leather"},"count":1},{"type":"minecraft:item","io":"input","item":{"item":"minecraft:paper"},"count":3}],
        },
        {
            key: "create_sa_incomplete_web_recipe",
            output: {"id":"minecraft:cobweb","count":1},
            inputs: [{"type":"minecraft:item","io":"input","item":{"item":"minecraft:string"},"count":5}],
        },
        {
            key: "create_sa_steam_engine_recipe",
            output: {"id":"create_sa:steam_engine","count":1},
            inputs: [{"type":"minecraft:item","io":"input","item":{"tag":"c:plates/brass"},"count":1},{"type":"minecraft:item","io":"input","item":{"item":"create:cogwheel"},"count":3},{"type":"minecraft:item","io":"input","item":{"item":"create:large_cogwheel"},"count":3},{"type":"minecraft:item","io":"input","item":{"item":"create:propeller"},"count":3},{"type":"minecraft:item","io":"input","item":{"item":"create:andesite_alloy"},"count":3}],
        },
        {
            key: "create_sequenced_assembly_precision_mechanism",
            output: {"id":"create:precision_mechanism","count":1},
            inputs: [{"type":"minecraft:item","io":"input","item":{"tag":"c:plates/gold"},"count":1},{"type":"minecraft:item","io":"input","item":{"item":"create:cogwheel"},"count":5},{"type":"minecraft:item","io":"input","item":{"item":"create:large_cogwheel"},"count":5},{"type":"minecraft:item","io":"input","item":{"tag":"c:nuggets/iron"},"count":5}],
        },
        {
            key: "create_sequenced_assembly_sturdy_sheet",
            output: {"id":"create:sturdy_sheet","count":1},
            inputs: [{"type":"minecraft:item","io":"input","item":{"tag":"c:dusts/obsidian"},"count":1},{"type":"minecraft:fluid","io":"input","fluid":{"fluid":"minecraft:lava"},"amount":500}],
        },
        {
            key: "create_sequenced_assembly_track",
            output: {"id":"create:track","count":1},
            inputs: [{"type":"minecraft:item","io":"input","item":{"tag":"create:sleepers"},"count":1},{"type":"minecraft:item","io":"input","item":[{"tag":"c:nuggets/iron"},{"tag":"c:nuggets/zinc"}],"count":2}],
        },
        {
            key: "createpackage_extended_kinetic_pattern_provider",
            output: {"id":"createpackage:extended_kinetic_pattern_provider","count":1},
            inputs: [{"type":"minecraft:item","io":"input","item":{"item":"createpackage:kinetic_pattern_provider"},"count":1},{"type":"minecraft:item","io":"input","item":{"item":"create:polished_rose_quartz"},"count":4},{"type":"minecraft:item","io":"input","item":{"item":"create:rose_quartz"},"count":1,"consume_chance":0}],
        },
        {
            key: "createpackage_sequenced_assembly_advanced_package_distributor",
            output: {"id":"createpackage:advanced_package_distributor","count":1},
            inputs: [{"type":"minecraft:item","io":"input","item":{"item":"createpackage:basic_package_distributor"},"count":1},{"type":"minecraft:item","io":"input","item":{"item":"create:sturdy_sheet"},"count":5},{"type":"minecraft:item","io":"input","item":{"item":"ae2:certus_quartz_crystal"},"count":5},{"type":"minecraft:fluid","io":"input","fluid":{"fluid":"minecraft:lava"},"amount":2500}],
        },
        {
            key: "createpackage_sequenced_assembly_basic_package_distributor",
            output: {"id":"createpackage:basic_package_distributor","count":1},
            inputs: [{"type":"minecraft:item","io":"input","item":{"item":"createpackage:package_distributor"},"count":1},{"type":"minecraft:item","io":"input","item":{"item":"create:precision_mechanism"},"count":1},{"type":"minecraft:fluid","io":"input","fluid":{"fluid":"minecraft:lava"},"amount":1000},{"type":"minecraft:fluid","io":"input","fluid":{"fluid":"minecraft:water"},"amount":1000}],
        },
        {
            key: "createpackage_sequenced_assembly_package_distributor",
            output: {"id":"createpackage:package_distributor","count":1},
            inputs: [{"type":"minecraft:item","io":"input","item":{"tag":"c:plates/gold"},"count":1},{"type":"minecraft:item","io":"input","item":{"item":"ae2:silicon_press"},"count":1,"consume_chance":0},{"type":"minecraft:item","io":"input","item":{"item":"ae2:logic_processor_press"},"count":1,"consume_chance":0},{"type":"minecraft:item","io":"input","item":{"item":"ae2:engineering_processor_press"},"count":1,"consume_chance":0},{"type":"minecraft:item","io":"input","item":{"item":"ae2:calculation_processor_press"},"count":1,"consume_chance":0}],
        },
        {
            key: "dreammod_bottled_dream_from_sequenced_assembly",
            output: {"id":"dreammod:bottled_dream","count":1},
            inputs: [{"type":"minecraft:item","io":"input","item":{"item":"dreammod:pure_dream"},"count":1},{"type":"minecraft:fluid","io":"input","fluid":{"tag":"c:milk"},"amount":250},{"type":"minecraft:item","io":"input","item":{"item":"minecraft:glass_bottle"},"count":1}],
        },
        {
            key: "dreammod_charged_dream_nodule_from_sequenced_assembly",
            output: {"id":"dreammod:charged_dream_nodule","count":1},
            inputs: [{"type":"minecraft:item","io":"input","item":{"item":"dreammod:dream_nodule"},"count":1},{"type":"minecraft:item","io":"input","item":{"item":"minecraft:redstone"},"count":2},{"type":"minecraft:item","io":"input","item":{"item":"minecraft:ender_eye"},"count":1},{"type":"minecraft:fluid","io":"input","fluid":{"fluid":"dreammod:dream_source"},"amount":100}],
        },
        {
            key: "laowu_advanced_breeding_box_sequenced_assembly",
            output: {"id":"laowu:advanced_breeding_box","count":1},
            inputs: [{"type":"minecraft:item","io":"input","item":{"item":"laowu:intermediate_breeding_box"},"count":1},{"type":"minecraft:item","io":"input","item":{"tag":"create:seats"},"count":1},{"type":"minecraft:item","io":"input","item":{"item":"create:precision_mechanism"},"count":1}],
        },
        {
            key: "laowu_agent_suit_sequenced_assembly",
            output: {"id":"laowu:agent_suit","count":1},
            inputs: [{"type":"minecraft:item","io":"input","item":{"item":"laowu:cat_component"},"count":1},{"type":"minecraft:item","io":"input","item":{"item":"minecraft:tinted_glass"},"count":1},{"type":"minecraft:item","io":"input","item":{"item":"minecraft:flint"},"count":1}],
        },
        {
            key: "laowu_cat_component_sequenced_assembly",
            output: {"id":"laowu:cat_component","count":1},
            inputs: [{"type":"minecraft:item","io":"input","item":{"item":"create:iron_sheet"},"count":1},{"type":"minecraft:item","io":"input","item":{"item":"laowu:cat_gear"},"count":1},{"type":"minecraft:item","io":"input","item":{"item":"laowu:cat_spring"},"count":1},{"type":"minecraft:item","io":"input","item":{"item":"laowu:cat_pellet"},"count":1}],
        },
        {
            key: "laowu_cat_grenade_sequenced_assembly",
            output: {"id":"laowu:cat_grenade","count":1},
            inputs: [{"type":"minecraft:item","io":"input","item":{"item":"laowu:cat_shell"},"count":1},{"type":"minecraft:item","io":"input","item":{"item":"laowu:cat_spring"},"count":1},{"type":"minecraft:item","io":"input","item":{"item":"laowu:cat_ingot"},"count":1}],
        },
        {
            key: "laowu_cockroach_suit_sequenced_assembly",
            output: {"id":"laowu:cockroach_suit","count":1},
            inputs: [{"type":"minecraft:item","io":"input","item":{"item":"laowu:cat_component"},"count":1},{"type":"minecraft:item","io":"input","item":{"item":"minecraft:bread"},"count":1},{"type":"minecraft:item","io":"input","item":{"item":"minecraft:sugar"},"count":1}],
        },
        {
            key: "laowu_diving_suit_sequenced_assembly",
            output: {"id":"laowu:diving_suit","count":1},
            inputs: [{"type":"minecraft:item","io":"input","item":{"item":"laowu:cat_component"},"count":1},{"type":"minecraft:item","io":"input","item":{"item":"create:copper_diving_helmet"},"count":1},{"type":"minecraft:item","io":"input","item":{"item":"create:mechanical_pump"},"count":1}],
        },
        {
            key: "laowu_dynamite_suit_sequenced_assembly",
            output: {"id":"laowu:dynamite_suit","count":1},
            inputs: [{"type":"minecraft:item","io":"input","item":{"item":"laowu:cat_component"},"count":1},{"type":"minecraft:item","io":"input","item":{"item":"create:sturdy_sheet"},"count":1},{"type":"minecraft:item","io":"input","item":{"item":"minecraft:tnt"},"count":1}],
        },
        {
            key: "laowu_engineering_suit_sequenced_assembly",
            output: {"id":"laowu:engineering_suit","count":1},
            inputs: [{"type":"minecraft:item","io":"input","item":{"item":"laowu:cat_component"},"count":1},{"type":"minecraft:item","io":"input","item":{"item":"create:goggles"},"count":1},{"type":"minecraft:item","io":"input","item":{"item":"create:brown_toolbox"},"count":1}],
        },
        {
            key: "laowu_fire_suit_sequenced_assembly",
            output: {"id":"laowu:fire_suit","count":1},
            inputs: [{"type":"minecraft:item","io":"input","item":{"item":"laowu:cat_component"},"count":1},{"type":"minecraft:item","io":"input","item":{"item":"create:fluid_tank"},"count":1},{"type":"minecraft:item","io":"input","item":{"item":"create:blaze_burner"},"count":1}],
        },
        {
            key: "laowu_fishing_suit_sequenced_assembly",
            output: {"id":"laowu:fishing_suit","count":1},
            inputs: [{"type":"minecraft:item","io":"input","item":{"item":"laowu:cat_component"},"count":1},{"type":"minecraft:item","io":"input","item":{"item":"minecraft:hay_block"},"count":1},{"type":"minecraft:item","io":"input","item":{"item":"minecraft:fishing_rod"},"count":1}],
        },
        {
            key: "laowu_flight_suit_sequenced_assembly",
            output: {"id":"laowu:flight_suit","count":1},
            inputs: [{"type":"minecraft:item","io":"input","item":{"item":"laowu:cat_component"},"count":1},{"type":"minecraft:item","io":"input","item":{"item":"create:item_vault"},"count":1},{"type":"minecraft:item","io":"input","item":{"item":"create:propeller"},"count":1}],
        },
        {
            key: "laowu_golden_cat_can_sequenced_assembly",
            output: {"id":"laowu:golden_cat_can","count":1},
            inputs: [{"type":"minecraft:item","io":"input","item":{"item":"laowu:cat_can"},"count":1},{"type":"minecraft:item","io":"input","item":{"item":"create:golden_sheet"},"count":1},{"type":"minecraft:item","io":"input","item":{"item":"create:brass_nugget"},"count":1}],
        },
        {
            key: "laowu_honey_suit_sequenced_assembly",
            output: {"id":"laowu:honey_suit","count":1},
            inputs: [{"type":"minecraft:item","io":"input","item":{"item":"laowu:cat_component"},"count":1},{"type":"minecraft:item","io":"input","item":{"item":"minecraft:honey_block"},"count":1},{"type":"minecraft:item","io":"input","item":{"item":"minecraft:shears"},"count":1}],
        },
        {
            key: "laowu_medical_suit_sequenced_assembly",
            output: {"id":"laowu:medical_suit","count":1},
            inputs: [{"type":"minecraft:item","io":"input","item":{"item":"laowu:cat_component"},"count":1},{"type":"minecraft:item","io":"input","item":{"item":"minecraft:white_wool"},"count":1},{"type":"minecraft:item","io":"input","item":{"item":"minecraft:golden_apple"},"count":1}],
        },
        {
            key: "laowu_music_suit_sequenced_assembly",
            output: {"id":"laowu:music_suit","count":1},
            inputs: [{"type":"minecraft:item","io":"input","item":{"item":"laowu:cat_component"},"count":1},{"type":"minecraft:item","io":"input","item":{"item":"minecraft:light_gray_wool"},"count":1},{"type":"minecraft:item","io":"input","item":{"item":"minecraft:jukebox"},"count":1}],
        },
        {
            key: "laowu_terminator_suit_sequenced_assembly",
            output: {"id":"laowu:terminator_suit","count":1},
            inputs: [{"type":"minecraft:item","io":"input","item":{"item":"laowu:cat_component"},"count":1},{"type":"minecraft:item","io":"input","item":{"item":"create:industrial_iron_block"},"count":1},{"type":"minecraft:item","io":"input","item":{"item":"create:electron_tube"},"count":1}],
        },
        {
            key: "laowu_transport_suit_sequenced_assembly",
            output: {"id":"laowu:transport_suit","count":1},
            inputs: [{"type":"minecraft:item","io":"input","item":{"item":"laowu:cat_component"},"count":1},{"type":"minecraft:item","io":"input","item":{"item":"create:package_frogport"},"count":1},{"type":"minecraft:item","io":"input","item":{"item":"minecraft:green_wool"},"count":1}],
        },
        {
            key: "nep_hardened_obsidian_plate",
            output: {"id":"nep:hardened_obsidian_plate","count":1},
            inputs: [{"type":"minecraft:item","io":"input","item":{"tag":"c:dusts/obsidian"},"count":1},{"type":"minecraft:fluid","io":"input","fluid":{"fluid":"minecraft:water"},"amount":500},{"type":"minecraft:fluid","io":"input","fluid":{"fluid":"minecraft:lava"},"amount":500}],
        },
        {
            key: "nep_sequenced_assembly_matrix",
            output: {"id":"nep:sequenced_assembly_matrix","count":1},
            inputs: [{"type":"minecraft:item","io":"input","item":{"item":"ae2:molecular_assembler"},"count":1},{"type":"minecraft:item","io":"input","item":{"item":"nep:matrix_circuitry"},"count":4},{"type":"minecraft:item","io":"input","item":{"item":"ae2:spatial_cell_component_128"},"count":4},{"type":"minecraft:item","io":"input","item":{"item":"nep:sequenced_assembly_controller"},"count":4},{"type":"minecraft:item","io":"input","item":{"item":"nep:hardened_obsidian_plate"},"count":4}],
        },
    ];
    recipes.forEach(r => {
        event.custom({
            type: 'mmcr:machine_recipe',
            recipe_pool: 'aenx:nether_well',
            tick_time: 10,
            parallelized: true,
            max_threads: 16,
            requirements: r.inputs.concat([
                { type: 'create:stress', io: 'input', stress: 32.0, min_rpm: 64.0 },
                { type: 'neoforge:energy', io: 'input', fe_per_tick: 2000 },
                { type: 'minecraft:item', io: 'output', stack: r.output }
            ]),
            outputs: [
                { type: 'item', stack: r.output }
            ]
        }).id('aenx_mult:nether_well_seq_' + r.key);
    });
});
