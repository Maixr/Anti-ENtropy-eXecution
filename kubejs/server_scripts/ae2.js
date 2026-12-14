console.info(' 加载 ae2.js')

// ============================================================
//  AE2 压印器 (inscriber) 配方
// ------------------------------------------------------------
//  注意：applied_kjs 已移除（applied_kjs-1.0.0.jar.disabled），AE2Recipes 不存在，
//        这里全部改用 AE2 原生配方 JSON + event.custom。
//
//  AE2 压印器原生格式（取自 AE2 自带配方）：
//    { type: 'ae2:inscriber', mode: 'inscribe'|'press',
//      ingredients: { middle: {item}, top: {item}, bottom: {item} },
//      result: { count, id } }
//  ------------------------------------------------------------

ServerEvents.recipes(event => {
    event.remove({output:'ae2:pattern_provider'});


    // 256 字节存储组件：用压印器压制
    //   middle 中间槽 = 赛特斯石英
    //   top    上槽   = 下界石英
    //   bottom 下槽   = 红石
    //   result 输出   = 256 字节存储组件
    event.custom({
        type: 'ae2:inscriber',
        mode: 'press',
        ingredients: {
            middle: { item: 'minecraft:redstone' },
            top:    { item: 'minecraft:quartz' },
            bottom: { item: 'ae2:certus_quartz_crystal' }
        },
        result: { count: 1, id: 'tinyae2cells:256_byte_storage_component' }
    }).id('maixr:256_byte_storage_component_inscriber')
    event.custom({
        type: 'ae2:inscriber',
        mode: 'press',
        ingredients: {
            middle: { item: 'alexscaves:block_of_scarlet_neodymium' },
            top:    { item: 'alexscaves:block_of_azure_neodymium' },
            bottom: { item: 'ae2:matter_ball' }
        },
        result: { count: 1, id: 'alexscaves:telecore' }
    }).id('maixr:telecore_inscriber')
    event.custom({
        type: 'ae2:inscriber',
        mode: 'press',
        ingredients: {
            middle: { item: 'enderio:pulsating_crystal' },
            top:    { item: 'pasterdream:windrunner_crystal_block' },
            bottom: { item: 'ae2cs:purified_quantum_crystal' }
        },
        result: { count: 1, id: 'pasterdream:pulse_windrunner_crystal' }
    }).id('maixr:pulse_windrunner_crystal')
    event.custom({
        type: 'ae2:inscriber',
        mode: 'press',
        ingredients: {
            middle: { item: 'ae2omnicells:singularity_block' },
            top:    { item: 'minecraft:anvil' },
            bottom: { item: 'minecraft:anvil' }
        },
        result: { count: 1, id: 'anvilcraft:neutronium_ingot' }
    }).id('maixr:neutronium_ingot_ae2_inscriber')
    event.custom({
        type: 'ae2:inscriber',
        mode: 'press',
        ingredients: {
            middle: { item: 'entropy_tech:pure_yunkuang' },
            top:    { item: 'minecraft:copper_ingot' },
            bottom: { item: 'minecraft:iron_ingot' }
        },
        result: { count: 1, id: 'entropy_tech:entropy_processor' }
    }).id('maixr:entropy_processor_inscriber')

    // 猪咪核心
    event.shaped(Item.of('ae2lt:pigmee_core'),
            [
                'ABC',
                'DEF',
                'GHI'
            ],
            {
                A: 'minecraft:porkchop',
                B: 'minecraft:string',
                C: 'minecraft:porkchop',
                D: 'minecraft:string',
                E: 'minecraft:iron_trapdoor',
                F: 'minecraft:string',
                G: 'minecraft:porkchop',
                H: 'minecraft:string',
                I: 'minecraft:porkchop'
            }
    ).id('maixr:pigmee_core_alt')

    // 有瑕控制器
    event.remove({output:'entropy_tech:flawed_controller'});
    event.shaped(Item.of('entropy_tech:flawed_controller'),
            [
                'ABC',
                'DEF',
                'GHI'
            ],
            {
                A: 'appliedcreate:stress_processor',
                B: 'ae2:quartz_glass',
                C: 'ae2:engineering_processor',
                D: 'entropy_tech:rough_controller',
                E: 'minecraft:ender_eye',
                F: 'entropy_tech:rough_controller',
                G: 'ae2:calculation_processor',
                H: 'ae2:quartz_glass',
                I: 'ae2:logic_processor'
            }
    //1k物品存储
    ).id('maixr:flawed_controller');
    event.remove({output:'ae2:cell_component_1k'});
    event.shaped(Item.of('ae2:cell_component_1k'),
            [
                '   ',
                'DEF',
                '   '
            ],
            {
                D: 'tinyae2cells:512_byte_storage_component',
                E: 'ae2:logic_processor',
                F: 'tinyae2cells:512_byte_storage_component'
            }
    ).id('maixr:cell_component_1k');
   event.remove({output:'entropy_tech:rough_crafting_terminal'});
event.shaped(Item.of('entropy_tech:rough_crafting_terminal'),
            [
                ' B ',
                'DEF',
                ' H '
            ],
            {
                B: 'create:crafter_slot_cover',
                D: 'entropy_tech:primitive_terminal',
                E: 'ae2lt:pigmee_synthesis_station',
                F: 'avaritia:compressed_crafting_table',
                H: 'appliedcreate:advanced_stress_processor'
            }
    ).id('maixr:rough_crafting_terminal');
event.shaped(Item.of('ae2:pattern_provider'),
            [
                'ABC',
                'DEF',
                'GHI'
            ],
            {
                A: 'ae2:formation_core',
                B: 'create:brass_ingot',
                C: 'ae2:annihilation_core',
                D: 'avaritia:compressed_crafting_table',
                E: 'ae2cs:simple_pattern_provider',
                F: 'avaritia:compressed_crafting_table',
                G: 'ae2:annihilation_core',
                H: 'create:brass_ingot',
                I: 'ae2:formation_core'
            }
    ).id('maixr:pattern_provider_1');
    event.remove({id:'ae2:network/blocks/interfaces_interface'});
event.shaped(Item.of('ae2:interface'),
            [
                'ABC',
                'D F',
                'GHI'
            ],
            {
                A: 'ae2:annihilation_core',
                B: 'minecraft:glass',
                C: 'ae2:formation_core',
                D: '#c:ingots/silver',
                F: '#c:ingots/silver',
                G: 'ae2:formation_core',
                H: 'minecraft:glass',
                I: 'ae2:annihilation_core'
            }
    ).id('maixr:interface');
    event.remove({output:'ae2cs:simple_pattern_provider'});
event.shaped(Item.of('ae2cs:simple_pattern_provider'),
            [
                'ABC',
                'DEF',
                'GHI'
            ],
            {
                A: 'minecraft:iron_nugget',
                B: 'ae2cs:wooden_gear',
                C: 'minecraft:iron_nugget',
                D: 'ae2cs:simple_processor',
                E: 'ae2lt:pigmee_pattern_provider',
                F: 'ae2cs:simple_processor',
                G: 'minecraft:iron_ingot',
                H: 'ae2cs:wooden_gear',
                I: 'minecraft:iron_ingot'
            }
    ).id('maixr:simple_pattern_provider');
event.shaped(Item.of('ae2cs:wooden_gear',3),
            [
                ' B ',
                'DEF',
                ' H '
            ],
            {
                B: 'minecraft:iron_nugget',
                D: 'minecraft:iron_nugget',
                E: 'ae2cs:wooden_gear',
                F: 'minecraft:iron_nugget',
                H: 'minecraft:iron_nugget'
            }
    ).id('maixr:wooden_gear');
    event.remove({output:'ae2:molecular_assembler'});
event.shaped(Item.of('ae2:molecular_assembler'),
            [
                'ABC',
                'DEF',
                'GHI'
            ],
            {
                A: 'ae2:quartz_glass',
                B: 'minecraft:iron_ingot',
                C: 'ae2:quartz_glass',
                D: 'ae2:formation_core',
                E: 'ae2lt:pigmee_molecular_assembler',
                F: 'ae2:annihilation_core',
                G: 'ae2:quartz_glass',
                H: 'minecraft:iron_ingot',
                I: 'ae2:quartz_glass'
            }
    ).id('maixr:molecular_assembler');
    event.remove({output:'neoecoprototype:simplify_stonecutting_assembler'});
event.shaped(Item.of('neoecoprototype:simplify_stonecutting_assembler'),
            [
                'ABC',
                'DEF',
                'GHI'
            ],
            {
                A: 'neoecoprototype:simplify_green_aluminum_casing',
                B: 'minecraft:emerald_block',
                C: 'neoecoprototype:simplify_green_aluminum_casing',
                D: 'ae2:inscriber',
                E: 'ae2:molecular_assembler',
                F: 'ae2:inscriber',
                G: 'neoecoprototype:simplify_green_aluminum_casing',
                H: 'neoecoprototype:simplify_pattern_provider',
                I: 'neoecoprototype:simplify_green_aluminum_casing'
            }
    ).id('maixr:simplify_stonecutting_assembler');
event.remove({output:'ae2:controller'});
event.shaped(Item.of('ae2:controller'),
            [
                'ABC',
                'DEF',
                'GHI'
            ],
            {
                A: 'anvilcraft:charge_collector',
                B: 'neoecoprototype:simplify_storage_component_1m',
                C: 'anvilcraft:charge_collector',
                D: 'ae2:interface',
                E: 'entropy_tech:simple_controller',
                F: 'ae2:pattern_provider',
                G: 'ae2cs:meteor_crystal_block',
                H: 'ae2:dense_energy_cell',
                I: 'ae2cs:meteor_crystal_block'
            }
    ).id('maixr:controller');
    event.remove({output:'extendedae:infinity_water_cell'});
event.shaped(Item.of('extendedae:infinity_water_cell'),
            [
                'ABC',
                'DEF',
                'GHI'
            ],
            {
                A: 'ae2:quartz_glass',
                B: 'minecraft:water_bucket',
                C: 'ae2:quartz_glass',
                D: 'minecraft:water_bucket',
                E: 'neoecoprototype:simplify_storage_component_1m',
                F: 'minecraft:water_bucket',
                G: 'neoecoprototype:simplify_green_crystal_matrix',
                H: 'avaritia:diamond_lattice',
                I: 'neoecoprototype:simplify_green_crystal_matrix'
            }
    ).id('maixr:infinity_water_cell');
    event.remove({output:'extendedae:infinity_cobblestone_cell'});
event.shaped(Item.of('extendedae:infinity_cobblestone_cell'),
            [
                'ABC',
                'DEF',
                'GHI'
            ],
            {
                A: 'ae2:quartz_glass',
                B: 'enderio_evolution:double_compressed_infinity_dust_block',
                C: 'ae2:quartz_glass',
                D: 'minecraft:lava_bucket',
                E: 'neoecoprototype:simplify_storage_component_1m',
                F: 'minecraft:water_bucket',
                G: 'neoecoprototype:simplify_green_crystal_matrix',
                H: 'avaritia:diamond_lattice',
                I: 'neoecoprototype:simplify_green_crystal_matrix'
            }
    ).id('maixr:infinity_cobblestone_cell');
event.shaped(Item.of('entropy_tech:flawed_drive'),
            [
                'ABC',
                'DEF',
                'GHI'
            ],
            {
                A: 'neoecoprototype:simplify_green_crystal_matrix',
                B: 'laowu:cat_component',
                C: 'neoecoprototype:simplify_green_crystal_matrix',
                D: 'neoecoprototype:simplify_green_crystal_matrix',
                E: 'entropy_tech:rough_drive',
                F: 'neoecoprototype:simplify_green_crystal_matrix',
                G: 'ae2cs:charged_certus_quartz_block',
                H: 'ae2cs:charged_certus_quartz_block',
                I: 'ae2cs:charged_certus_quartz_block'
            }
    ).id('maixr:flawed_drive');
event.shaped(Item.of('entropy_tech:simple_drive'),
            [
                'ABC',
                'DEF',
                'GHI'
            ],
            {
                A: 'anvilcraft:disk',
                B: 'anvilcraft:disk',
                C: 'anvilcraft:disk',
                D: 'ae2:formation_core',
                E: 'entropy_tech:flawed_drive',
                F: 'ae2:annihilation_core',
                G: 'ae2cs:purified_resonating_crystal',
                H: 'ae2:fluix_pearl',
                I: 'ae2cs:purified_resonating_crystal'
            }
    ).id('maixr:simple_drive');
    event.remove({output:'ae2:drive'});
event.shaped(Item.of('ae2:drive'),
            [
                'ABC',
                'DEF',
                'GHI'
            ],
            {
                A: 'ae2:logic_processor',
                B: 'ae2:calculation_processor',
                C: 'ae2:engineering_processor',
                D: 'ae2:fluix_covered_dense_cable',
                E: 'entropy_tech:simple_drive',
                F: 'ae2:fluix_covered_dense_cable',
                G: 'ae2cs:resonating_processor',
                H: 'megacells:accumulation_processor',
                I: 'ae2omnicells:complex_link_processor'
            }
    ).id('maixr:drive_antr');
    event.remove({output:'neoecoprototype:simplify_computation_drive'});
event.shaped(Item.of('neoecoprototype:simplify_computation_drive',6),
            [
                'ABC',
                'DEF',
                'GHI'
            ],
            {
                A: 'neoecoprototype:simplify_computation_casing',
                B: 'ae2:calculation_processor',
                C: 'neoecoprototype:simplify_computation_casing',
                D: 'ae2:fluix_smart_dense_cable',
                E: 'entropy_tech:flawed_drive',
                F: 'ae2:fluix_smart_dense_cable',
                G: 'neoecoprototype:simplify_computation_casing',
                H: 'minecraft:copper_block',
                I: 'neoecoprototype:simplify_computation_casing'
            }
    ).id('maixr:simplify_computation_drive');
    event.remove({output:'neoecoprototype:simplify_drive'});
event.shaped(Item.of('neoecoprototype:simplify_drive',6),
            [
                'ABC',
                'DEF',
                'GHI'
            ],
            {
                A: 'neoecoprototype:simplify_storage_casing',
                B: 'ae2:logic_processor',
                C: 'neoecoprototype:simplify_storage_casing',
                D: 'ae2:fluix_smart_dense_cable',
                E: 'entropy_tech:flawed_drive',
                F: 'ae2:fluix_smart_dense_cable',
                G: 'neoecoprototype:simplify_storage_casing',
                H: 'ae2:logic_processor',
                I: 'neoecoprototype:simplify_storage_casing'
            }
    ).id('maixr:simplify_drive');
    event.remove({output:'ae2:condenser'});
event.shaped(Item.of('ae2:condenser'),
            [
                'ABC',
                'DEF',
                'GHI'
            ],
            {
                A: 'ae2:matter_ball',
                B: 'anvilcraft:neutronium_ingot',
                C: 'ae2:matter_ball',
                D: 'ae2:quartz_glass',
                E: 'mekanism:steel_casing',
                F: 'ae2:quartz_glass',
                G: 'ae2:matter_ball',
                H: 'ae2omnicells:charged_ender_ingot',
                I: 'ae2:matter_ball'
            }
    ).id('maixr:condenser');

    event.custom({
        type: 'ae2cs:crystal_aggregator_recipe_serializer',
        energy_cost: 16000,
        input_a: { count: 3, item: 'entropy_tech:compressed_yunkuang_2x' },
        input_b: { count: 1, item: 'ae2:cell_component_64k' },
        input_c: { count: 3, item: 'entropy_tech:pure_yunkuang_2x' },
        result:  { count: 1, id: 'ae2:matter_ball' }
    }).id('maixr:ae2cs/matter_bell')

event.remove({output:'ae2:terminal'});
event.shapeless(Item.of('ae2:terminal'),
            ['ae2:semi_dark_monitor',
            'ae2:formation_core',
            'entropy_tech:rough_crafting_terminal',
            'ae2:annihilation_core',
            'ae2:logic_processor']
    ).id('maixr:terminal');

event.remove({output:'ae2:semi_dark_monitor'});
event.shaped(Item.of('ae2:semi_dark_monitor'),
            [
                ' BC',
                'AEF',
                ' HI'
            ],
            {
                A: 'megacells:sky_steel_ingot',
                B: 'minecraft:glowstone_dust',
                C: 'ae2:quartz_glass',
                E: 'minecraft:redstone',
                F: 'ae2:quartz_glass',
                H: 'minecraft:glowstone_dust',
                I: 'ae2:quartz_glass'
            }
    ).id('maixr:semi_dark_monitor');

event.remove({output:'ae2cs:crystal_aggregator'});
event.shaped(Item.of('ae2cs:crystal_aggregator'),
            [
                'ABC',
                'DEF',
                'GHI'
            ],
            {
                A: 'ae2:fluix_pearl',
                B: 'neoecoprototype:simplify_stonecutting_assembler',
                C: 'ae2:fluix_pearl',
                D: 'ae2cs:quartz_grindstone',
                E: 'extendedae:machine_frame',
                F: 'ae2cs:quartz_grindstone',
                G: 'ae2:logic_processor',
                H: 'ae2cs:resonating_processor',
                I: 'ae2:logic_processor'
            }
    ).id('maixr:crystal_aggregator');
    event.remove({output:'mespawner:me_spawner'});
event.shaped(Item.of('mespawner:me_spawner'),
            [
                'ABC',
                'DEF',
                'GHI'
            ],
            {
                A: 'anvilcraft:frost_metal_ingot',
                B: 'mysticalagriculture:soulium_spawner',
                C: 'anvilcraft:ember_metal_ingot',
                D: 'minecraft:spawner',
                E: 'ae2:singularity',
                F: 'minecraft:spawner',
                G: 'anvilcraft:cursed_gold_block',
                H: 'enderio:ensouled_chassis',
                I: 'anvilcraft:cursed_gold_block'
            }
    ).id('maixr:me_spawner');
event.remove({output:'advanced_ae:quantum_storage_128'});
event.shaped(Item.of('advanced_ae:quantum_storage_128'),
            [
                'ABC',
                'DEF',
                'GHI'
            ],
            {
                A: 'advanced_ae:shattered_singularity',
                B: 'ae2omnicells:quantum_omni_cell_component_4k',
                C: 'advanced_ae:shattered_singularity',
                D: 'appliedcreate:stress_storage_component_4m',
                E: 'advanced_ae:quantum_unit',
                F: 'appflux:core_4m',
                G: 'advanced_ae:shattered_singularity',
                H: 'megacells:cell_component_4m',
                I: 'advanced_ae:shattered_singularity'
            }
    ).id('maixr:quantum_storage_128');
// [2026-11-27] 移除 nexus_ae:quantum_processing_unit 配方：该模组已不在包内，引用会导致 KubeJS 报错
// event.remove({output:'nexus_ae:quantum_processing_unit'});
// event.shapeless(...).id('maixr:quantum_processing_unit');
event.remove({output:'extendedae:void_cell'});
event.shaped(Item.of('extendedae:void_cell'),
            [
                'ABC',
                'DEF',
                'GHI'
            ],
            {
                A: 'ae2:quartz_vibrant_glass',
                B: 'mattercondensertiers:ultimate_matter_condenser',
                C: 'ae2:quartz_vibrant_glass',
                D: 'extendedae_plus:oblivion_singularity',
                E: 'megacells:cell_component_16m',
                F: 'extendedae_plus:oblivion_singularity',
                G: 'mekanism:ultimate_control_circuit',
                H: 'ae2:void_card',
                I: 'mekanism:ultimate_control_circuit'
            }
    ).id('maixr:void_cell');
event.remove({output:'mattercondensertiers:ultimate_matter_condenser'});
event.shaped(Item.of('mattercondensertiers:ultimate_matter_condenser'),
            [
                'ABC',
                'DEF',
                'GHI'
            ],
            {
                A: 'ae2:matter_ball',
                B: 'ae2:matter_ball',
                C: 'ae2:matter_ball',
                D: 'mattercondensertiers:elite_matter_condenser',
                E: 'entropy_tech:pure_yunkuang_4x',
                F: 'mattercondensertiers:elite_matter_condenser',
                G: 'ae2:matter_ball',
                H: 'ae2:matter_ball',
                I: 'ae2:matter_ball'
            }
    ).id('maixr:ultimate_matter_condenser');
event.remove({output:'mattercondensertiers:elite_matter_condenser'});
event.shaped(Item.of('mattercondensertiers:elite_matter_condenser'),
            [
                'ABC',
                'DEF',
                'GHI'
            ],
            {
                A: 'ae2:matter_ball',
                B: 'ae2:matter_ball',
                C: 'ae2:matter_ball',
                D: 'mattercondensertiers:advanced_matter_condenser',
                E: 'entropy_tech:pure_yunkuang_3x',
                F: 'mattercondensertiers:advanced_matter_condenser',
                G: 'ae2:matter_ball',
                H: 'ae2:matter_ball',
                I: 'ae2:matter_ball'
            }
    ).id('maixr:elite_matter_condenser');
    event.remove({output:'mespawner:spawner_cell_1k'});
event.shaped(Item.of('mespawner:spawner_cell_1k'),
            [
                ' B ',
                'DEF',
                'GHI'
            ],
            {
                B: 'minecraft:nether_star',
                D: 'advanced_ae:quantum_infused_dust',
                E: 'entropy_tech:living_yunkuang',
                F: 'advanced_ae:quantum_infused_dust',
                G: 'anvilcraft:cursed_gold_ingot',
                H: 'anvilcraft:cursed_gold_ingot',
                I: 'anvilcraft:cursed_gold_ingot'
            }
    ).id('maixr:spawner_cell_1k');
    event.remove({output:'mespawner:spawner_cell_4k'});
event.shaped(Item.of('mespawner:spawner_cell_4k'),
            [
                'ABC',
                'DEF',
                'GHI'
            ],
            {
                A: 'advanced_ae:quantum_infused_dust',
                B: 'mespawner:spawner_cell_1k',
                C: 'advanced_ae:quantum_infused_dust',
                D: 'mespawner:spawner_cell_1k',
                E: 'entropy_tech:living_yunkuang',
                F: 'mespawner:spawner_cell_1k',
                G: 'anvilcraft:cursed_gold_ingot',
                H: 'anvilcraft:cursed_gold_ingot',
                I: 'anvilcraft:cursed_gold_ingot'
            }
    ).id('maixr:spawner_cell_4k');
    event.remove({output:'mespawner:spawner_cell_16k'});
event.shaped(Item.of('mespawner:spawner_cell_16k'),
            [
                'ABC',
                'DEF',
                'GHI'
            ],
            {
                A: 'advanced_ae:quantum_infused_dust',
                B: 'mespawner:spawner_cell_4k',
                C: 'advanced_ae:quantum_infused_dust',
                D: 'mespawner:spawner_cell_4k',
                E: 'entropy_tech:living_yunkuang',
                F: 'mespawner:spawner_cell_4k',
                G: 'anvilcraft:cursed_gold_ingot',
                H: 'anvilcraft:cursed_gold_ingot',
                I: 'anvilcraft:cursed_gold_ingot'
            }
    ).id('maixr:spawner_cell_16k');
event.remove({output:'mespawner:spawner_cell_64k'});
event.shaped(Item.of('mespawner:spawner_cell_64k'),
            [
                'ABC',
                'DEF',
                'GHI'
            ],
            {
                A: 'advanced_ae:quantum_infused_dust',
                B: 'mespawner:spawner_cell_16k',
                C: 'advanced_ae:quantum_infused_dust',
                D: 'mespawner:spawner_cell_16k',
                E: 'entropy_tech:living_yunkuang',
                F: 'mespawner:spawner_cell_16k',
                G: 'minecraft:totem_of_undying',
                H: 'minecraft:conduit',
                I: 'minecraft:totem_of_undying'
            }
    ).id('maixr:spawner_cell_64k');
event.remove({output:'mespawner:spawner_cell_256k'});
event.shaped(Item.of('mespawner:spawner_cell_256k'),
            [
                'ABC',
                'DEF',
                'GHI'
            ],
            {
                A: 'advanced_ae:quantum_infused_dust',
                B: 'mespawner:spawner_cell_64k',
                C: 'advanced_ae:quantum_infused_dust',
                D: 'mespawner:spawner_cell_64k',
                E: 'entropy_tech:living_yunkuang',
                F: 'mespawner:spawner_cell_64k',
                G: 'anvilcraft:totem_of_rage',
                H: 'minecraft:dragon_egg',
                I: 'anvilcraft:totem_of_recovery'
            }
    ).id('maixr:spawner_cell_256k');
event.shaped(Item.of('ae2:blank_pattern',64),
            [
                ' B ',
                'DEF',
                'GHI'
            ],
            {
                B: 'entropy_tech:negentropy_yunkuang',
                D: 'mekanism_extras:supreme_control_circuit',
                E: 'nep:matrix_circuitry',
                F: 'mekanism_extras:supreme_control_circuit',
                G: 'advanced_ae:quantum_alloy_plate',
                H: 'advanced_ae:quantum_alloy_plate',
                I: 'advanced_ae:quantum_alloy_plate'
            }
    ).id('maixr:blank_pattern');
    event.remove({output:'mespawner:looting_card'});
event.shaped(Item.of('mespawner:looting_card'),
            [
                'ABC',
                'DEF',
                'GHI'
            ],
            {
                A: 'entropy_tech:compressed_yunkuang_4x',
                B: 'minecraft:crying_obsidian',
                C: 'entropy_tech:compressed_yunkuang_4x',
                D: 'neoecoprototype:simplify_green_crystal_matrix',
                E: 'insaneae:overclock_card',
                F: 'neoecoprototype:simplify_green_crystal_matrix',
                G: 'entropy_tech:pure_yunkuang_4x',
                H: 'minecraft:crying_obsidian',
                I: 'entropy_tech:pure_yunkuang_4x'
            }
    ).id('maixr:looting_card');
    event.remove({output:'mespawner:compressed_looting_card'});
event.shaped(Item.of('mespawner:compressed_looting_card'),
            [
                'ABC',
                'DEF',
                'GHI'
            ],
            {
                A: 'avaritia:blaze_sword',
                B: 'mespawner:looting_card',
                C: 'avaritia:blaze_sword',
                D: 'mespawner:looting_card',
                E: 'anvilcraft:cursed_golden_apple',
                F: 'mespawner:looting_card',
                G: 'mekanism:block_refined_obsidian',
                H: 'mespawner:looting_card',
                I: 'mekanism:block_refined_obsidian'
            }
    ).id('maixr:compressed_looting_card');
    event.remove({output:'mespawner:ultimate_looting_card'});
event.shaped(Item.of('mespawner:ultimate_looting_card'),
            [
                'ABC',
                'DEF',
                'GHI'
            ],
            {
                A: 'avaritia:infinity_sword',
                B: 'mespawner:looting_card',
                C: 'avaritia:infinity_sword',
                D: 'mespawner:looting_card',
                E: 'entropy_tech:chrono_yunkuang',
                F: 'mespawner:looting_card',
                G: 'ufo:obsidian_matrix',
                H: 'mespawner:looting_card',
                I: 'ufo:obsidian_matrix'
            }
    ).id('maixr:ultimate_looting_card');
    event.remove({output:'advanced_ae:quantum_core'});
event.shaped(Item.of('advanced_ae:quantum_core'),
            [
                'ABC',
                'DEF',
                'GHI'
            ],
            {
                A: 'advanced_ae:quantum_alloy_plate',
                B: 'advanced_ae:shattered_singularity',
                C: 'advanced_ae:quantum_alloy_plate',
                D: 'advanced_ae:quantum_accelerator',
                E: 'advanced_ae:quantum_crafter',
                F: 'advanced_ae:quantum_storage_256',
                G: 'advanced_ae:quantum_alloy_plate',
                H: 'advanced_ae:shattered_singularity',
                I: 'advanced_ae:quantum_alloy_plate'
            }
    ).id('maixr:quantum_core');
    event.remove({output:'minecraft:porkchop'});
event.shaped(Item.of('minecraft:porkchop'),
            [
                ' BC',
                'DEF',
                'GH '
            ],
            {
                B: 'ae2lt:pigmee_fumo',
                C: 'ae2lt:pigmee_fumo',
                D: 'ae2lt:pigmee_fumo',
                E: 'ae2lt:pigmee_fumo',
                F: 'ae2lt:pigmee_fumo',
                G: 'ae2lt:pigmee_fumo',
                H: 'ae2lt:pigmee_fumo'
            }
    ).id('maixr:porkchop');
    event.remove({output:'ae2lt:pigmee_synthesis_station'});
event.shaped(Item.of('ae2lt:pigmee_synthesis_station'),
            [
                'ABC',
                'DEF',
                'GHI'
            ],
            {
                A: 'ae2lt:pigmee_fumo',
                B: 'minecraft:diamond',
                C: 'ae2lt:pigmee_fumo',
                D: 'minecraft:chest',
                E: 'minecraft:crafting_table',
                F: 'minecraft:chest',
                G: 'minecraft:redstone',
                H: 'minecraft:redstone',
                I: 'minecraft:redstone'
            }
    ).id('maixr:pigmee_synthesis_station');
    event.remove({output:'insaneae:quantum_cpu'});
event.shaped(Item.of('ae2:pattern_provider',8),
            [
                'ABC',
                'DEF',
                'GHI'
            ],
            {
                A: 'mekanism:hdpe_sheet',
                B: 'ae2:annihilation_core',
                C: 'mekanism:hdpe_sheet',
                D: 'ae2:blank_pattern',
                E: 'mekanism_extras:absolute_control_circuit',
                F: 'ae2:blank_pattern',
                G: 'mekanism:hdpe_sheet',
                H: 'ae2:formation_core',
                I: 'mekanism:hdpe_sheet'
            }
    ).id('maixr:pattern_provider');
event.shaped(Item.of('ae2:drive', 4),
            [
                'ABC',
                'DEF',
                'GHI'
            ],
            {
                A: 'ae2:logic_processor',
                B: 'mekanism_incomparable:digital_control_matrix',
                C: 'ae2:engineering_processor',
                D: 'neoecoae:energized_fluix_crystal_block',
                E: 'neoecoae:aluminum_alloy_casing',
                F: 'neoecoae:energized_fluix_crystal_block',
                G: 'ae2:fluix_covered_dense_cable',
                H: 'ae2:fluix_covered_dense_cable',
                I: 'ae2:fluix_covered_dense_cable'
            }
    ).id('maixr:drive');
    event.remove({output:'neoecoae:integrated_working_station'});
event.shaped(Item.of('neoecoae:integrated_working_station'),
            [
                'ABC',
                'DEF',
                'GHI'
            ],
            {
                A: 'ae2:cell_workbench',
                B: 'avaritia:nether_crafting_table',
                C: 'ae2:256k_crafting_storage',
                D: 'extendedae_plus:assembler_matrix_hybrid_plus',
                E: 'neoecoae:aluminum_alloy_casing',
                F: 'extendedae_plus:assembler_matrix_hybrid_plus',
                G: 'neoecoae:superconducting_processor',
                H: 'ae2:condenser',
                I: 'neoecoae:superconducting_processor'
            }
    ).id('maixr:integrated_working_station');

event.shaped(Item.of('ae2:blank_pattern'),
            [
                ' B ',
                'DEF',
                'GHI'
            ],
            {
                B: 'entropy_tech:negentropy_yunkuang',
                D: 'ae2:formation_core',
                E: 'mekanism:basic_control_circuit',
                F: 'ae2:formation_core',
                G: 'alloyed:steel_sheet',
                H: 'alloyed:steel_sheet',
                I: 'alloyed:steel_sheet'
            }
    ).id('maixr:blank_pattern_1');
    event.remove({output:'ae2_pattern_disk:pattern_disk_64k'});
event.shaped(Item.of('ae2_pattern_disk:pattern_disk_64k'),
            [
                'ABC',
                'DEF',
                'GHI'
            ],
            {
                A: 'advanced_ae:quantum_infused_dust',
                B: 'advanced_ae:quantum_processor',
                C: 'advanced_ae:quantum_infused_dust',
                D: 'ae2_pattern_disk:pattern_disk_16k',
                E: 'ae2:quartz_glass',
                F: 'ae2_pattern_disk:pattern_disk_16k',
                G: 'advanced_ae:quantum_infused_dust',
                H: 'ae2_pattern_disk:pattern_disk_16k',
                I: 'advanced_ae:quantum_infused_dust'
            }
    ).id('maixr:pattern_disk_64k');
    event.remove({output:'ae2_pattern_disk:pattern_disk_256k'});
event.shaped(Item.of('ae2_pattern_disk:pattern_disk_256k'),
            [
                'ABC',
                'DEF',
                'GHI'
            ],
            {
                A: 'ae2cs:quantum_crystal_dust',
                B: 'advanced_ae:quantum_processor',
                C: 'ae2cs:quantum_crystal_dust',
                D: 'ae2_pattern_disk:pattern_disk_64k',
                E: 'ae2:quartz_glass',
                F: 'ae2_pattern_disk:pattern_disk_64k',
                G: 'ae2cs:quantum_crystal_dust',
                H: 'ae2_pattern_disk:pattern_disk_64k',
                I: 'ae2cs:quantum_crystal_dust'
            }
    ).id('maixr:pattern_disk_256k');
    event.remove({output:'data_energistics:data_carrier'});
event.shaped(Item.of('data_energistics:data_carrier'),
            [
                ' BC',
                'DEF',
                'GH '
            ],
            {
                B: 'minecraft:quartz',
                C: 'ae2:singularity',
                D: 'data_energistics:data_processor',
                E: 'megacells:cell_component_1m',
                F: 'minecraft:quartz',
                G: 'minecraft:iron_nugget',
                H: 'extendedae:concurrent_processor'
            }
    ).id('maixr:data_carrier');
event.shaped(Item.of('ae2:controller',8),
            [
                'ABC',
                'DEF',
                'GHI'
            ],
            {
                A: 'emextras:absolute_overclocked_control_circuit',
                B: 'megacells:cell_component_4m',
                C: 'emextras:absolute_overclocked_control_circuit',
                D: 'ae2cs:meteorite_pattern_provider',
                E: 'data_energistics:radix_containment_sphere',
                F: 'extendedae:oversize_interface',
                G: 'ae2cs:meteor_crystal_block',
                H: 'megacells:mega_energy_cell',
                I: 'ae2cs:meteor_crystal_block'
            }
    ).id('maixr:controller_8');
event.remove({output:'ae2lt:overload_machine_frame'});
event.shaped(Item.of('ae2lt:overload_machine_frame'),
            [
                'ABC',
                'DEF',
                'GHI'
            ],
            {
                A: 'ae2lt:overload_alloy_plate',
                B: 'draconicevolution:awakened_draconium_ingot',
                C: 'ae2lt:overload_alloy_plate',
                D: 'draconicevolution:awakened_draconium_ingot',
                E: 'ae2lt:overload_singularity',
                F: 'draconicevolution:awakened_draconium_ingot',
                G: 'ae2lt:overload_alloy_plate',
                H: 'draconicevolution:awakened_draconium_ingot',
                I: 'ae2lt:overload_alloy_plate'
            }
    ).id('maixr:overload_machine_frame');
event.remove({id:'entropy_tech:entropy_assembler'})
event.remove({output:'appliedagriculture:biomaterial_synthesis_chamber'});
event.shaped(Item.of('appliedagriculture:biomaterial_synthesis_chamber'),
            [
                'ABC',
                'DEF',
                'GHI'
            ],
            {
                A: 'mekanism:block_bio_fuel',
                B: 'ae2lt:pigmee_molecular_assembler',
                C: 'mekanism:block_bio_fuel',
                D: 'mekanism:block_bio_fuel',
                E: 'ae2lt:pigmee_crystal_catalyzer',
                F: 'mekanism:block_bio_fuel',
                G: 'ae2:fluix_crystal',
                H: 'ae2:fluix_crystal',
                I: 'ae2:fluix_crystal'
            }
    ).id('maixr:biomaterial_synthesis_chamber');
event.shaped(Item.of('pasterdream:machine_wing'),
            [
                'ABC',
                'DEF',
                'GHI'
            ],
            {
                A: 'ae2:spatial_pylon',
                B: 'ae2:crystal_resonance_generator',
                C: 'ae2:spatial_pylon',
                D: 'ae2:spatial_pylon',
                E: 'anvilcraft:ionocraft_backpack',
                F: 'ae2:spatial_pylon',
                G: 'minecraft:firework_rocket',
                H: 'mekanism:basic_control_circuit',
                I: 'minecraft:firework_rocket'
            }
    ).id('maixr:machine_wing');
    event.remove({output:'ufo:dimensional_matter_assembler'});
event.shaped(Item.of('ufo:dimensional_matter_assembler'),
            [
                'ABC',
                'DEF',
                'GHI'
            ],
            {
                A: 'ae2_gvt:gravity_processor',
                B: 'mekanism_extras:supreme_control_circuit',
                C: 'ae2_gvt:antigravity_processor',
                D: 'ufo:graviton_plated_casing',
                E: 'ae2:controller',
                F: 'ufo:graviton_plated_casing',
                G: 'ufo:obsidian_matrix',
                H: 'entropy_tech:negi_singularity',
                I: 'ufo:obsidian_matrix'
            }
    ).id('maixr:dimensional_matter_assembler');
    event.remove({output:'extendedae_plus:infinity_core'});
event.shaped(Item.of('extendedae_plus:infinity_core'),
            [
                'ABC',
                'DEF',
                'GHI'
            ],
            {
                A: 'ultracell:wuji_fe_component',
                B: 'extendedae_plus:quantum_storage_core',
                C: 'ultracell:wuji_fluid_component',
                D: 'extendedae_plus:storage_core',
                E: 'neoecoae:eco_infinite_cell_component',
                F: 'extendedae_plus:energy_storage_core',
                G: 'massivecells:cell_component_256g',
                H: 'extendedae_plus:spatial_core',
                I: 'ultracell:wuji_chemical_component'
            }
    ).id('maixr:infinity_core');
    event.remove({output:'entropy_tech:centrifugal_degradation_room'});
event.shaped(Item.of('entropy_tech:centrifugal_degradation_room'),
            [
                'ABC',
                'DEF',
                'GHI'
            ],
            {
                A: 'extendedae:concurrent_processor',
                B: 'ae2:crystal_resonance_generator',
                C: 'extendedae:concurrent_processor',
                D: 'ae2:quantum_link',
                E: 'ae2:tiny_tnt',
                F: 'ae2:quantum_link',
                G: 'ae2:matter_ball',
                H: 'advanced_ae:reaction_chamber',
                I: 'ae2:matter_ball'
            }
    ).id('maixr:centrifugal_degradation_room');
event.remove({id:'extendedae_plus:basic_core'})
event.remove({output:'ae2_gvt:gravity_processing_factory'});
event.shaped(Item.of('ae2_gvt:gravity_processing_factory'),
            [
                'ABC',
                'DEF',
                'GHI'
            ],
            {
                A: 'ae2_gvt:gravity_alloy_dust',
                B: 'ufo:dimensional_matter_assembler',
                C: 'ae2_gvt:antigravity_alloy_dust',
                D: 'anvilcraft:celestial_forging_anvil_amplifier',
                E: 'ae2_gvt:chaos_matter',
                F: 'anvilcraft:celestial_forging_anvil_amplifier',
                G: 'ae2_gvt:paradox_block',
                H: 'ae2_gvt:paradox_block',
                I: 'ae2_gvt:paradox_block'
            }
    ).id('maixr:gravity_processing_factory');
//ecoP的奇点改成俘虏珍珠
event.remove({output:'neoecoprototype:simplify_computation_interface'});
event.shaped(Item.of('neoecoprototype:simplify_computation_interface'),
            [
                'ABC',
                'DEF',
                'GHI'
            ],
            {
                A: 'neoecoprototype:simplify_computation_casing',
                B: 'ae2:calculation_processor',
                C: 'neoecoprototype:simplify_computation_casing',
                D: 'ae2:fluix_pearl',
                E: 'ae2:interface',
                F: 'ae2:fluix_pearl',
                G: 'neoecoprototype:simplify_computation_casing',
                H: 'ae2:calculation_processor',
                I: 'neoecoprototype:simplify_computation_casing'
            }
    ).id('maixr:simplify_computation_interface');
event.remove({output:'neoecoprototype:simplify_storage_interface'});
event.shaped(Item.of('neoecoprototype:simplify_storage_interface'),
            [
                'ABC',
                'DEF',
                'GHI'
            ],
            {
                A: 'neoecoprototype:simplify_storage_casing',
                B: 'ae2:logic_processor',
                C: 'neoecoprototype:simplify_storage_casing',
                D: 'ae2:fluix_pearl',
                E: 'ae2:interface',
                F: 'ae2:fluix_pearl',
                G: 'neoecoprototype:simplify_storage_casing',
                H: 'ae2:logic_processor',
                I: 'neoecoprototype:simplify_storage_casing'
            }
    ).id('maixr:simplify_storage_interface');
    event.remove({output:'neoecoprototype:simplify_crafting_interface'});
event.shaped(Item.of('neoecoprototype:simplify_crafting_interface'),
            [
                'ABC',
                'DEF',
                'GHI'
            ],
            {
                A: 'neoecoprototype:simplify_crafting_casing',
                B: 'ae2:engineering_processor',
                C: 'neoecoprototype:simplify_crafting_casing',
                D: 'ae2:fluix_pearl',
                E: 'ae2:interface',
                F: 'ae2:fluix_pearl',
                G: 'neoecoprototype:simplify_crafting_casing',
                H: 'ae2:engineering_processor',
                I: 'neoecoprototype:simplify_crafting_casing'
            }
    ).id('maixr:simplify_crafting_interface');
    event.remove({output:'ae2cs:circuit_etcher'});
event.shaped(Item.of('ae2cs:circuit_etcher'),
            [
                'ABC',
                'DEF',
                'GHI'
            ],
            {
                A: 'ae2cs:purified_meteor_crystal',
                B: 'ae2cs:crystal_aggregator',
                C: 'ae2cs:purified_meteor_crystal',
                D: 'ae2cs:resonating_processor',
                E: 'extendedae:circuit_cutter',
                F: 'ae2cs:resonating_processor',
                G: 'ae2cs:resonating_pulverizer_factory',
                H: 'ae2cs:blank_print_press',
                I: 'ae2cs:pulse_centrifuge'
            }
    ).id('maixr:circuit_etcher');
    event.remove({output:'ae2_gvt:graviton_collector'});
event.shaped(Item.of('ae2_gvt:graviton_collector'),
            [
                'ABC',
                'DEF',
                'D F'
            ],
            {
                A: 'anvilcraft:multiphase_transcendium',
                B: 'ufo:dimensional_processor',
                C: 'anvilcraft:multiphase_transcendium',
                D: 'ae2_gvt:gravity_block',
                E: 'ae2lt:overloaded_interface',
                F: 'ae2_gvt:antigravity_block',
            }
    ).id('maixr:graviton_collector');
    event.remove({output:'molecularmanipulator:primordial_crystal_core'});
event.shapeless(Item.of('molecularmanipulator:primordial_crystal_core'),
            ['ae2cs:resonating_crystal_dust',
            'ae2cs:quantum_crystal_dust',
            'ae2cs:irradiated_crystal_dust',
            'ae2cs:link_crystal_dust',
            'data_energistics:data_dust',
            'extendedae_plus:lattra_dust',
            'neoecoae:energized_fluix_crystal_dust',
            'ae2lt:overload_crystal_dust',
            'ae2_gvt:paradox_dust']
    ).id('maixr:primordial_crystal_core');

event.shaped(Item.of('ae2:cell_component_1k',64),
            [
                'ABC',
                'DEF',
                'GHI'
            ],
            {
                A: 'entropy_tech:pure_yunkuang_2x',
                B: 'advanced_ae:quantum_structure',
                C: 'entropy_tech:compressed_yunkuang_2x',
                D: 'ae2omnicells:multidimensional_expansion_processor',
                E: 'mekanism:ultimate_control_circuit',
                F: 'ae2omnicells:multidimensional_expansion_processor',
                G: 'entropy_tech:compressed_yunkuang_2x',
                H: 'ae2omnicells:multidimensional_expansion_processor',
                I: 'entropy_tech:pure_yunkuang_2x'
            }
    ).id('maixr:cell_component_1k_64');
    event.remove({output:'ae2:cell_component_256k'});
event.shaped(Item.of('ae2:cell_component_256k'),
            [
                'ABC',
                'DEF',
                'GHI'
            ],
            {
                A: 'entropy_tech:pure_yunkuang',
                B: 'ae2:calculation_processor',
                C: 'entropy_tech:pure_yunkuang',
                D: 'ae2:cell_component_64k',
                E: 'neoecoprototype:simplify_green_crystal_matrix',
                F: 'ae2:cell_component_64k',
                G: 'entropy_tech:pure_yunkuang',
                H: 'ae2:cell_component_64k',
                I: 'entropy_tech:pure_yunkuang'
            }
    ).id('maixr:cell_component_256k');
event.shapeless(Item.of('minecraft:ink_sac',4),
            ['#c:dusts/obsidian',
            'ae2:black_paint_ball']
    ).id('maixr:ink_sac');

event.shaped(Item.of('ae2:blank_pattern',8),
            [
                ' B ',
                'DEF',
                'GHI'
            ],
            {
                B: 'entropy_tech:negentropy_yunkuang',
                D: 'mekanism:ultimate_control_circuit',
                E: 'ae2omnicells:multidimensional_expansion_processor',
                F: 'mekanism:ultimate_control_circuit',
                G: 'kenergyengineering:chlorium_plate',
                H: 'pneumaticcraft:printed_circuit_board',
                I: 'kenergyengineering:chlorium_plate'
            }
    ).id('maixr:blank_pattern_8');
    event.remove({output:'molecularmanipulator:matter_fabrication_controller'});
event.shaped(Item.of('molecularmanipulator:matter_fabrication_controller'),
            [
                'ABC',
                'DEF',
                'GHI'
            ],
            {
                A: 'extendedae_plus:assembler_matrix_hybrid_plus',
                B: 'ae2:spatial_cell_component_128',
                C: 'extendedae_plus:assembler_matrix_hybrid_plus',
                D: 'mekanism_incomparable:advanced_control_matrix',
                E: 'insaneae:hyperdense_energy_cell',
                F: 'mekanism_incomparable:digital_control_matrix',
                G: 'extendedae_plus:assembler_matrix_hybrid_plus',
                H: 'nep:matrix_circuitry',
                I: 'extendedae_plus:assembler_matrix_hybrid_plus'
            }
    ).id('maixr:matter_fabrication_controller');
    event.remove({output:'ae2lt:tianshu_supercomputer_port'});
event.shaped(Item.of('ae2lt:tianshu_supercomputer_port'),
            [
                'ABC',
                'DEF',
                'GHI'
            ],
            {
                A: 'ae2lt:tianshu_supercomputer_casing',
                B: 'ae2lt:overloaded_cable',
                C: 'ae2lt:tianshu_supercomputer_casing',
                D: 'ae2lt:lightning_collapse_matrix',
                E: 'mekanismsun:artificial_sun_port',
                F: 'ae2lt:lightning_collapse_matrix',
                G: 'ae2lt:tianshu_supercomputer_casing',
                H: 'ae2lt:overloaded_cable',
                I: 'ae2lt:tianshu_supercomputer_casing'
            }
    ).id('maixr:tianshu_supercomputer_port');
    event.remove({output:'ae2lt:matter_warping_matrix_port'});
event.shaped(Item.of('ae2lt:matter_warping_matrix_port'),
            [
                'ABC',
                'DEF',
                'GHI'
            ],
            {
                A: 'ae2lt:matter_warping_matrix_casing',
                B: 'ae2lt:overloaded_cable',
                C: 'ae2lt:matter_warping_matrix_casing',
                D: 'ae2lt:lightning_collapse_matrix',
                E: 'mekanismsun:artificial_sun_port',
                F: 'ae2lt:lightning_collapse_matrix',
                G: 'ae2lt:matter_warping_matrix_casing',
                H: 'ae2lt:overloaded_cable',
                I: 'ae2lt:matter_warping_matrix_casing'
            }
    ).id('maixr:matter_warping_matrix_port');
    event.remove({output:'ae2lt:tianshu_supercomputer_controller'});
event.shaped(Item.of('ae2lt:tianshu_supercomputer_controller'),
            [
                'ABC',
                'DEF',
                'GHI'
            ],
            {
                A: 'ae2lt:tianshu_supercomputer_casing',
                B: 'extendedae_plus:basic_core',
                C: 'ae2lt:tianshu_supercomputer_casing',
                D: 'ae2lt:overload_processor',
                E: 'avaritia:enhancement_core',
                F: 'ae2lt:overload_processor',
                G: 'ae2lt:tianshu_supercomputer_casing',
                H: 'extendedae_plus:basic_core',
                I: 'ae2lt:tianshu_supercomputer_casing'
            }
    ).id('maixr:tianshu_supercomputer_controller');
    event.remove({output:'ae2lt:matter_warping_matrix_controller'});
event.shaped(Item.of('ae2lt:matter_warping_matrix_controller'),
            [
                'ABC',
                'DEF',
                'GHI'
            ],
            {
                A: 'ae2lt:matter_warping_matrix_constraint_frame',
                B: 'extendedae_plus:basic_core',
                C: 'ae2lt:matter_warping_matrix_constraint_frame',
                D: 'ae2lt:overload_processor',
                E: 'avaritia:enhancement_core',
                F: 'ae2lt:overload_processor',
                G: 'ae2lt:matter_warping_matrix_constraint_frame',
                H: 'extendedae_plus:basic_core',
                I: 'ae2lt:matter_warping_matrix_constraint_frame'
            }
    ).id('maixr:matter_warping_matrix_controller');
    event.remove({output:'molecularmanipulator:star_sea_calculation_mainframe'});
event.shaped(Item.of('molecularmanipulator:star_sea_calculation_mainframe'),
            [
                'ABC',
                'DEF',
                'GHI'
            ],
            {
                A: 'neoecoae:eco_computation_cell_l9',
                B: 'molecularmanipulator:simulation_lantern',
                C: 'neoecoae:eco_computation_cell_l9',
                D: 'ae2lt:hyperdimensional_topological_lattice',
                E: 'molecularmanipulator:star_signal_storage_component',
                F: 'ae2lt:hyperdimensional_topological_lattice',
                G: 'molecularmanipulator:star_computation_engine_core',
                H: 'mekanism_incomparable:prime_control_matrix',
                I: 'molecularmanipulator:star_computation_engine_core'
            }
    ).id('maixr:star_sea_calculation_mainframe');
    event.remove({output:'massivecells:cell_component_256g'});
event.shaped(Item.of('massivecells:cell_component_256g'),
            [
                'ABC',
                'DEF',
                'GHI'
            ],
            {
                A: 'megacells:accumulation_processor',
                B: 'mekanismsun:tungstensteel_ingot',
                C: 'megacells:accumulation_processor',
                D: 'massivecells:cell_component_64g',
                E: 'avaritia:enhancement_core',
                F: 'massivecells:cell_component_64g',
                G: 'ae2:quantum_entangled_singularity',
                H: 'massivecells:cell_component_64g',
                I: 'ae2:quantum_entangled_singularity'
            }
    ).id('maixr:cell_component_256g');
    event.remove({output:'massivecells:cell_component_64g'});
event.shaped(Item.of('massivecells:cell_component_64g'),
            [
                'ABC',
                'DEF',
                'GHI'
            ],
            {
                A: 'megacells:accumulation_processor',
                B: 'mekanismsun:tungstensteel_ingot',
                C: 'megacells:accumulation_processor',
                D: 'massivecells:cell_component_16g',
                E: 'avaritia:infinity_catalyst',
                F: 'massivecells:cell_component_16g',
                G: 'ae2:quantum_entangled_singularity',
                H: 'massivecells:cell_component_16g',
                I: 'ae2:quantum_entangled_singularity'
            }
    ).id('maixr:cell_component_64g');
    event.remove({output:'massivecells:cell_component_16g'});
event.shaped(Item.of('massivecells:cell_component_16g'),
            [
                'ABC',
                'DEF',
                'GHI'
            ],
            {
                A: 'megacells:accumulation_processor',
                B: 'megacells:sky_osmium_ingot',
                C: 'megacells:accumulation_processor',
                D: 'massivecells:cell_component_4g',
                E: 'avaritia:endest_pearl',
                F: 'massivecells:cell_component_4g',
                G: 'ae2:quantum_entangled_singularity',
                H: 'massivecells:cell_component_4g',
                I: 'ae2:quantum_entangled_singularity'
            }
    ).id('maixr:cell_component_16g');
    event.remove({output:'massivecells:cell_component_4g'});
event.shaped(Item.of('massivecells:cell_component_4g'),
            [
                'ABC',
                'DEF',
                'GHI'
            ],
            {
                A: 'megacells:accumulation_processor',
                B: 'megacells:sky_osmium_ingot',
                C: 'megacells:accumulation_processor',
                D: 'massivecells:cell_component_1g',
                E: 'avaritia:neutron_pile',
                F: 'massivecells:cell_component_1g',
                G: 'ae2:singularity',
                H: 'massivecells:cell_component_1g',
                I: 'ae2:singularity'
            }
    ).id('maixr:cell_component_4g');
event.shapeless(Item.of('massivecells:cell_component_1g'),
            ['insaneae:cell_component_1g',
            'megacells:cell_component_256m']
    ).id('maixr:cell_component_1g');
    event.remove({output:'appliedagristics:planter_frame'});
event.shaped(Item.of('appliedagristics:planter_frame',4),
            [
                'ABC',
                'DEF',
                'GHI'
            ],
            {
                A: 'ae2cs:purified_meteor_crystal',
                B: 'ae2cs:crystal_growth_chamber',
                C: 'ae2cs:purified_meteor_crystal',
                D: 'mysticalagriculture:soul_glass',
                E: 'mysticalagriculture:soulium_seed_base',
                F: 'mysticalagriculture:soul_glass',
                G: 'ae2cs:purified_meteor_crystal',
                H: 'appliedagristics:early_planter',
                I: 'ae2cs:purified_meteor_crystal'
            }
    ).id('maixr:planter_frame');
    event.remove({output:'appliedagristics:network_planter'});
event.shaped(Item.of('appliedagristics:network_planter'),
            [
                'ABC',
                'DEF',
                'GHI'
            ],
            {
                A: 'appliedagristics:planter_frame',
                B: 'mekanism_extras:supreme_control_circuit',
                C: 'appliedagristics:planter_frame',
                D: 'appliedagriculture:crop_assembly_chamber',
                E: 'ae2:controller',
                F: 'appliedagriculture:crop_assembly_chamber',
                G: 'appliedagristics:planter_frame',
                H: 'appliedagriculture:crop_assembly_chamber',
                I: 'appliedagristics:planter_frame'
            }
    ).id('maixr:network_planter');
    event.remove({output:'appliedagristics:planter_input_port'});
event.shaped(Item.of('appliedagristics:planter_input_port'),
            [
                'ABC',
                'DEF',
                'GHI'
            ],
            {
                A: 'appliedagristics:planter_frame',
                B: 'mysticalagriculture:soulium_seed_base',
                C: 'appliedagristics:planter_frame',
                D: 'appliedagristics:empty_bio_seed',
                E: 'mysticalagriculture:supremium_essence',
                F: 'appliedagristics:empty_bio_seed',
                G: 'appliedagristics:planter_frame',
                H: 'mysticalagriculture:soulium_seed_base',
                I: 'appliedagristics:planter_frame'
            }
    ).id('maixr:planter_input_port');
    event.remove({output:'appliedagristics:me_network_access'});
event.shaped(Item.of('appliedagristics:me_network_access'),
            [
                'ABC',
                'DEF',
                'GHI'
            ],
            {
                A: 'appliedagristics:planter_frame',
                B: 'ae2:fluix_smart_dense_cable',
                C: 'appliedagristics:planter_frame',
                D: 'extendedae:mod_storage_bus',
                E: 'bigger_ae2:digital_singularity_cell_component',
                F: 'extendedae:mod_storage_bus',
                G: 'appliedagristics:planter_frame',
                H: 'ae2:fluix_smart_dense_cable',
                I: 'appliedagristics:planter_frame'
            }
    ).id('maixr:me_network_access');
    event.remove({output:'appliedagristics:bio_sampler'});
event.shaped(Item.of('appliedagristics:bio_sampler'),
            [
                ' BC',
                ' EF',
                'G  '
            ],
            {
                B: 'minecraft:string',
                C: 'minecraft:string',
                E: 'minecraft:stick',
                F: 'minecraft:string',
                G: 'mysticalagriculture:prosperity_seed_base'
            }
    ).id('maixr:bio_sampler');
    event.remove({output:'appliedagristics:planter_speed_module'});
event.shaped(Item.of('appliedagristics:planter_speed_module'),
            [
                'ABC',
                'DEF',
                'GHI'
            ],
            {
                A: 'appliedagristics:planter_frame',
                B: 'mysticalagriculture:awakened_supremium_essence',
                C: 'appliedagristics:planter_frame',
                D: 'insaneae:hypersonic_card',
                E: 'ae2_overclocked:overclock_card',
                F: 'insaneae:hypersonic_card',
                G: 'appliedagristics:planter_frame',
                H: 'mysticalagriculture:awakened_supremium_essence',
                I: 'appliedagristics:planter_frame'
            }
    ).id('maixr:planter_speed_module');
    event.remove({output:'appliedagristics:planter_parallel_module'});
event.shaped(Item.of('appliedagristics:planter_parallel_module'),
            [
                'ABC',
                'DEF',
                'GHI'
            ],
            {
                A: 'appliedagristics:planter_frame',
                B: 'mysticalagriculture:awakened_supremium_essence',
                C: 'appliedagristics:planter_frame',
                D: 'ae2_overclocked:parallel_card_64x',
                E: 'bigger_ae2:1024_core_crafting_accelerator',
                F: 'ae2_overclocked:parallel_card_64x',
                G: 'appliedagristics:planter_frame',
                H: 'mysticalagriculture:awakened_supremium_essence',
                I: 'appliedagristics:planter_frame'
            }
    ).id('maixr:planter_parallel_module');
    event.remove({output:'appliedagriculture:amplification_card'});
event.shaped(Item.of('appliedagriculture:amplification_card'),
            [
                'ABC',
                'DEF',
                'GHI'
            ],
            {
                A: 'appliedagriculture:crop_assembly_chamber',
                B: 'ae2_overclocked:parallel_card_64x',
                C: 'appliedagriculture:crop_assembly_chamber',
                D: 'appliedagristics:cultivation_chamber',
                E: 'ae2:advanced_card',
                F: 'appliedagristics:cultivation_chamber',
                G: 'appliedagriculture:crop_assembly_chamber',
                H: 'ae2cs:overload_card',
                I: 'appliedagriculture:crop_assembly_chamber'
            }
    ).id('maixr:amplification_card');
event.shaped(Item.of('cell4:infinity_item_cell[custom_data={cell4item:["ae2lt:firmament_dust"],cell4name:"苍穹之外"}]'),
            [
                'ABC',
                'DEF',
                'GHI'
            ],
            {
                A: 'ae2lt:firmament_superconducting_wire',
                B: 'ae2lt:firmament_superconducting_wire',
                C: 'ae2lt:firmament_superconducting_wire',
                D: 'ae2lt:overload_module_base',
                E: 'ufo:infinity_sky_stone_cell',
                F: 'ae2lt:overload_module_base',
                G: 'ae2lt:firmament_alloy_ingot',
                H: 'ae2lt:firmament_alloy_ingot',
                I: 'ae2lt:firmament_alloy_ingot'
            }
    ).id('maixr:infinity_item_cell_cq');
    event.remove({id:'mekanism:control_circuit/neutron'});
event.shapeless(Item.of('ae2lt:mysterious_cell'),
            ['ae2lt:bulk_lightning_storage_component',
            'entropy_tech:overload_yunkuang']
    ).id('maixr:mysterious_cell');
    event.remove({output:'ae2ts:entropy_reduced_damaged_time_crystal_mother_rock'});
event.shaped(Item.of('ae2ts:entropy_reduced_damaged_time_crystal_mother_rock'),
            [
                'ABC',
                'DEF',
                'GHI'
            ],
            {
                A: 'justdirethings:time_crystal',
                B: 'ae2ts:time_crystal_dust',
                C: 'justdirethings:time_crystal',
                D: 'ae2ts:time_crystal_dust',
                E: 'ae2:flawless_budding_quartz',
                F: 'ae2ts:time_crystal_dust',
                G: 'justdirethings:time_crystal',
                H: 'ae2:singularity',
                I: 'justdirethings:time_crystal'
            }
    ).id('maixr:entropy_reduced_damaged_time_crystal_mother_rock');
    event.remove({output:'ae2_pattern_disk:batch_molecular_assembler'});
event.shaped(Item.of('ae2_pattern_disk:batch_molecular_assembler'),
            [
                'ABC',
                'DEF',
                'GHI'
            ],
            {
                A: 'ae2:calculation_processor',
                B: 'ae2_pattern_disk:pattern_disk_assembler',
                C: 'ae2:calculation_processor',
                D: 'ae2_pattern_disk:pattern_disk_assembler',
                E: 'advanced_ae:shattered_singularity',
                F: 'ae2_pattern_disk:pattern_disk_assembler',
                G: 'ae2_pattern_disk:pattern_disk_64k',
                H: 'ae2_pattern_disk:pattern_disk_assembler',
                I: 'ae2_pattern_disk:pattern_disk_64k'
            }
    ).id('maixr:batch_molecular_assembler');
event.shapeless(Item.of('ufo:scrap_box'),
            ['mekmm:scrap_box','sophisticatedstorage:packing_tape']
    ).id('maixr:scrap_box');

    event.remove({output:'mekanism_incomparable:prime_small_digital_reaction_chamber'});
event.shaped(Item.of('mekanism_incomparable:prime_small_digital_reaction_chamber'),
            [
                'ABC',
                'DEF',
                'GHI'
            ],
            {
                A: 'enderio_evolution:stellar_alloy_ingot',
                B: 'mekanism_utilities:small_digital_reaction_chamber',
                C: 'enderio_evolution:stellar_alloy_ingot',
                D: 'data_energistics:data_asynchronous_processing_factory',
                E: 'mekanism_incomparable:potent_small_digital_assembler',
                F: 'ae2lt:overload_processing_factory',
                G: 'enderio_evolution:stellar_alloy_ingot',
                H: 'mekanism_utilities:small_digital_reaction_chamber',
                I: 'enderio_evolution:stellar_alloy_ingot'
            }
    ).id('maixr:prime_small_digital_reaction_chamber');
    event.remove({output:'ae2ts:time_injector'});
event.shaped(Item.of('ae2ts:time_injector'),
            [
                'ABC',
                'DEF',
                'GHI'
            ],
            {
                A: 'ae2ts:time_crystal_block',
                B: 'mekanism_incomparable:basic_control_matrix',
                C: 'ae2ts:time_crystal_block',
                D: 'ae2mm:inscriber_x8',
                E: 'extendedae_plus:oblivion_singularity',
                F: 'ae2mm:inscriber_x8',
                G: 'ae2ts:time_crystal_block',
                H: 'mekanism_incomparable:basic_control_matrix',
                I: 'ae2ts:time_crystal_block'
            }
    ).id('maixr:time_injector');

})


