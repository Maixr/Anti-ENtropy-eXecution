// ============================================================
//  Tier 7 配方：按 recipe1.nbt 的 20 列还原
//  每列：原料 -> 机器 -> 产物；按各机器原生 recipe type 写入。
//  说明：
//   - NBT 中的 creative tank 只作为展示占位，实际配方使用化学品 ID；
//   - 化学品数量按罐子名称（250/3250/8000/10000/12000/1,000,000 mB）读取；
//   - 第 18 列 AE2CS 熵变室只接受 block/fluid 熵配方，当前“超能硅岩锭”
//     没有对应方块；这里暂不写无效配方，等确认方块方案。
// ============================================================
ServerEvents.recipes(event => {
    const id = name => 'aenx:tier7/' + name

    // 1. 组合机：半导体合金锭 + 光子合金 -> α合金
    event.custom({
        type: 'mekanism:combining',
        main_input: { count: 1, item: 'mekanism_incomparable:semiconductive_alloy_ingot' },
        extra_input: { count: 1, item: 'mekanism_incomparable:photonic_alloy' },
        output: { count: 1, id: 'mekanism_incomparable:alpha_alloy' }
    }).id(id('alpha_alloy'))

    // 2. 大型不稳定维度气体捕获器：哭泣黑曜石 -> 不稳定维度气体 250 mB
    event.custom({
        type: 'mmcr:machine_recipe',
        recipe_pool: 'aenx:large_unstable_dimensional_gas_catcher',
        tick_time: 20,
        parallelized: false,
        requirements: [
            { type: 'minecraft:item', io: 'input', item: { item: 'minecraft:crying_obsidian' }, count: 1 },
            { type: 'neoforge:energy', io: 'input', fe_per_tick: 500000 },
            { type: 'mekanism:chemical', io: 'output', id: 'mekmm:unstable_dimensional_gas', amount: 250 }
        ],
        outputs: [
            { type: 'mekanism:chemical', id: 'mekmm:unstable_dimensional_gas', amount: 250 }
        ]
    }).id(id('unstable_dimensional_gas'))

    // 3. 陨石捕获器：共生锆金锭 + 枯萎之星 + 微型超新星 -> 星辉锆金锭
    event.custom({
        type: 'mmcr:machine_recipe',
        recipe_pool: 'aenx:meteor_catcher',
        tick_time: 20,
        parallelized: false,
        requirements: [
            { type: 'minecraft:item', io: 'input', item: { item: 'aenx:aukien_symbiotic_ingot' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { item: 'avaritia_expand:wither_star' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { item: 'molecularmanipulator:miniature_supernova' }, count: 1 },
            { type: 'neoforge:energy', io: 'input', fe_per_tick: 500000 },
            { type: 'minecraft:item', io: 'output', stack: { id: 'aenx:star_aukien_ingot', count: 1 } }
        ],
        outputs: [
            { type: 'item', stack: { id: 'aenx:star_aukien_ingot', count: 1 } }
        ]
    }).id(id('star_aukien_ingot'))

    // 4. 陨石捕获器：512 引力子 + 512 反引力子 + 2 奇点 -> 中子星碎片
    event.custom({
        type: 'mmcr:machine_recipe',
        recipe_pool: 'aenx:meteor_catcher',
        tick_time: 20,
        parallelized: true,
        max_threads: 16,
        requirements: [
            { type: 'minecraft:item', io: 'input', item: { item: 'ae2_gvt:graviton' }, count: 512 },
            { type: 'minecraft:item', io: 'input', item: { item: 'ae2_gvt:antigraviton' }, count: 512 },
            { type: 'minecraft:item', io: 'input', item: { item: 'avaritia:singularity' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { item: 'avaritia:eternal_singularity' }, count: 1 },
            { type: 'neoforge:energy', io: 'input', fe_per_tick: 1000000 },
            { type: 'minecraft:item', io: 'output', stack: { id: 'mekanism_incomparable:neutron_star_fragment', count: 1 } }
        ],
        outputs: [
            { type: 'item', stack: { id: 'mekanism_incomparable:neutron_star_fragment', count: 1 } }
        ]
    }).id(id('neutron_star_fragment'))

    // 5. 终焉工作台 9x9：中子锭 + 中子合金 + 充能中子锭 + 约束锆金 + 富集中子球 -> 4x 中子富集锆金
    event.custom({
        type: 'avaritia:shaped_table',
        tier: 4,
        pattern: [
            'AAAAAAAAA',
            'ABCDBDCBA',
            'ABCDEDCBA',
            'ABCDBDCBA',
            'AAAAAAAAA',
            '         ',
            '         ',
            '         ',
            '         '
        ],
        key: {
            A: { item: 'avaritia:neutron' },
            B: { item: 'avaritia_integration:alloy_neutron' },
            C: { item: 'anvilcraft:charged_neutronium_ingot' },
            D: { item: 'aenx:neutron_constrained_aukien_ingot' },
            E: { item: 'ufo:charged_enriched_neutronium_sphere' }
        },
        result: { count: 4, id: 'aenx:neutron_rich_aukien_ingot' }
    }).id(id('neutron_rich_aukien_ingot'))

    // 6. 紧凑反物质质子分子嬗变器：3250 mB 反物质 + 中子约束锆金锭 -> 锆金锭
    event.custom({
        type: 'evolvedmekanism:apt',
        chemical_input: { amount: 3250, chemical: 'mekanism:antimatter' },
        item_input: { count: 1, item: 'aenx:neutron_constrained_aukien_ingot' },
        output: { count: 1, id: 'aenx:aukien_ingot' },
        per_tick_usage: true
    }).id(id('aukien_ingot_from_apt'))

    // 7. 化学产业链中枢：锆金双硅锭 + 8000 mB 中子 + 8000 mB 钠克达铀燃料 -> 中子约束锆金锭
    event.custom({
        type: 'mmcr:machine_recipe',
        recipe_pool: 'aenx:chemical_manipulator',
        tick_time: 20,
        parallelized: false,
        requirements: [
            { type: 'minecraft:item', io: 'input', item: { item: 'aenx:aukien_silicon_twin_ingot' }, count: 1 },
            { type: 'mekanism:chemical', io: 'input', id: 'avaritia_integration:neutron', amount: 8000 },
            { type: 'mekanism:chemical', io: 'input', id: 'mekanism_extras:naquadah_uranium_fuel', amount: 8000 },
            { type: 'neoforge:energy', io: 'input', fe_per_tick: 500000 },
            { type: 'minecraft:item', io: 'output', stack: { id: 'aenx:neutron_constrained_aukien_ingot', count: 1 } }
        ],
        outputs: [
            { type: 'item', stack: { id: 'aenx:neutron_constrained_aukien_ingot', count: 1 } }
        ]
    }).id(id('neutron_constrained_aukien_ingot'))

    // 8. 过载加工工厂：星辉锆金 + 负熵奇点 + 星辉硅 + 8000 mB 量子注入源 -> 锆金双硅锭
    event.custom({
        type: 'ae2lt:overload_processing',
        priority: 0,
        inputs: [
            { ingredient: { item: 'aenx:star_aukien_ingot' }, count: 1 },
            { ingredient: { item: 'entropy_tech:negi_singularity' }, count: 1 },
            { ingredient: { item: 'aenx:star_silicon_ingot' }, count: 1 }
        ],
        inputFluid: { id: 'advanced_ae:quantum_infusion_source', amount: 8000 },
        results: [{ id: 'aenx:aukien_silicon_twin_ingot', count: 1 }],
        totalEnergy: 1000000,
        lightningCost: 1,
        lightningTier: 'extreme_high_voltage'
    }).id(id('aukien_silicon_twin_ingot'))

    // 9. 恒星创生室：10000 mB 星界以太 + 1,000,000 mB 不稳定维度气体 -> 半导体合金锭
    event.custom({
        type: 'mekanism_utilities:stellar_genesis',
        left_input: { amount: 10000, chemical: 'mekanism_utilities:astral_ether' },
        right_input: { amount: 1000000, chemical: 'mekmm:unstable_dimensional_gas' },
        output: { count: 1, id: 'mekanism_incomparable:semiconductive_alloy_ingot' }
    }).id(id('semiconductive_alloy_ingot'))

    // 10. 小型数字装配机：12000 mB 聚酰胺纤维 + 1536 活陨矿 + 4 中子星碎片 + 1 原初陨矿 -> 共生锆金锭
    event.custom({
        type: 'mekanism_utilities:small_digital_assembler',
        chemical_input: { amount: 12000, chemical: 'mekanism_utilities:polyamide_fiber' },
        list_item_input: [
            { count: 1536, item: 'entropy_tech:living_yunkuang' },
            { count: 4, item: 'mekanism_incomparable:neutron_star_fragment' },
            { count: 1, item: 'entropy_tech:primordial_yunkuang' }
        ],
        output: { count: 1, id: 'aenx:aukien_symbiotic_ingot' }
    }).id(id('aukien_symbiotic_ingot'))

    // 11. 流体合金器：熔融恒星合金 + 熔融中子素 + 中子星碎片流体 -> 熔融中子
    event.custom({
        type: 'evolvedmekanism:fluid_alloying',
        main_input: { amount: 1000, fluid: 'evolvedmekanism:molten_stellar_alloy' },
        extra_input: { amount: 1000, fluid: 'evolvedmekanism:molten_neutronium' },
        second_extra_input: { amount: 1000, fluid: 'ufo:neutron_star_fragment_fluid' },
        output: { amount: 1000, fluid: 'avaritia_integration:molten_neutron' }
    }).id(id('molten_neutron'))

    // 12. 流体合金器：原始星物质等离子体 + 熔融中子 + 通量 -> 熔融恒星
    event.custom({
        type: 'evolvedmekanism:fluid_alloying',
        main_input: { amount: 1000, fluid: 'ufo:raw_star_matter_plasma_fluid' },
        extra_input: { amount: 1000, fluid: 'avaritia_integration:molten_neutron' },
        second_extra_input: { amount: 1000, fluid: 'mekanism_incomparable:flux' },
        output: { amount: 1000, fluid: 'avaritia_integration:molten_star' }
    }).id(id('molten_star'))

    // 13. 小型数字装配机：4000 mB 熔融恒星 + 4 终极硅 + 4 发光合金 + 1 中子光弹 -> 星辉硅
    event.custom({
        type: 'mekanism_utilities:small_digital_assembler',
        fluid_input: { amount: 4000, fluid: 'avaritia_integration:molten_star' },
        list_item_input: [
            { count: 4, item: 'aenx:ultimate_silicon_ingot' },
            { count: 4, item: 'mekanism_incomparable:luminous_alloy' },
            { count: 1, item: 'mekanism_incomparable:neutrolight_pellet' }
        ],
        output: { count: 1, id: 'aenx:star_silicon_ingot' }
    }).id(id('star_silicon_ingot'))

    // 14. 合金炉：原初水晶核心 + 猩红银粉 + 空间水晶粉 -> 猩红银锭
    event.custom({
        type: 'enderio:alloy_smelting',
        energy: 20000,
        experience: 1.0,
        inputs: [
            { count: 1, item: 'molecularmanipulator:primordial_crystal_core' },
            { count: 1, item: 'mekanism_incomparable:scarlet_silver_dust' },
            { count: 1, item: 'ae2ts:spatial_crystal_dust' }
        ],
        output: { count: 1, id: 'mekanism_incomparable:scarlet_silver_ingot' }
    }).id(id('scarlet_silver_ingot'))

    // 15. 嬗变器：水晶银 -> 猩红银粉
    event.custom({
        type: 'mekanismsun:transmutation',
        input: { count: 1, item: 'mekmm:crystal_silver' },
        output: { count: 1, id: 'mekanism_incomparable:scarlet_silver_dust' }
    }).id(id('scarlet_silver_dust'))

    // 16. 合金炉：猩红银锭 + 反硅锭 + 外维合金 -> 亚稳合金锭
    event.custom({
        type: 'enderio:alloy_smelting',
        energy: 20000,
        experience: 1.5,
        inputs: [
            { count: 1, item: 'mekanism_incomparable:scarlet_silver_ingot' },
            { count: 1, item: 'aenx:anti_silicon_ingot' },
            { count: 1, item: 'evolvedmekanism:alloy_exoversal' }
        ],
        output: { count: 1, id: 'mekanism_incomparable:metastable_alloy_ingot' }
    }).id(id('metastable_alloy_ingot'))

    // 17. 聚变控制器：超越锭 + 反硅 + 超越合金 + 256 引力子/反引力子 -> 终极硅
    event.custom({
        type: 'ae2_gvt:fusion',
        ingredients: [
            { item: 'anvilcraft:transcendium_ingot', count: 2 },
            { item: 'aenx:anti_silicon_ingot', count: 2 },
            { item: 'createmoremachines:beyond_alloy', count: 2 }
        ],
        keys: [
            { '#t': 'ae2_gvt:graviton', id: 'graviton', '#': 256 },
            { '#t': 'ae2_gvt:graviton', id: 'antigraviton', '#': 256 }
        ],
        results: [{ id: 'aenx:ultimate_silicon_ingot', count: 1 }],
        temperature: 1500,
        time: 20,
        power: 2.0
    }).id(id('ultimate_silicon_ingot'))

    // 18. AE2CS 熵变室：超能硅岩块 -> 反硅锭
    // 9 锭 <-> 方块，供熵变室使用；熵变室本身只接受 block/fluid。
    event.shaped('aenx:super_silicon_block', [
        'AAA',
        'AAA',
        'AAA'
    ], {
        A: 'aenx:super_silicon_ingot'
    }).id(id('super_silicon_block'))

    event.shapeless('9x aenx:super_silicon_ingot', [
        'aenx:super_silicon_block'
    ]).id(id('super_silicon_ingot_from_block'))

    event.custom({
        type: 'ae2:entropy',
        mode: 'cool',
        input: {
            block: { id: 'aenx:super_silicon_block' }
        },
        output: {
            drops: [
                { id: 'aenx:anti_silicon_ingot', count: 1 }
            ]
        }
    }).id(id('anti_silicon_ingot'))

    // 19. AdvancedAE 反应室：64 充能钠克达碎片 + 1000 mB 通量 -> 超能硅岩
    event.custom({
        type: 'advanced_ae:reaction',
        input_energy: 1000000,
        input_fluid: {
            amount: 1000,
            ingredient: { fluid: 'mekanism_incomparable:flux' }
        },
        input_items: [
            { amount: 64, ingredient: { item: 'mekanism_incomparable:charged_naquadah_shard' } }
        ],
        output: { '#': 1, '#t': 'ae2:i', id: 'aenx:super_silicon_ingot' }
    }).id(id('super_silicon_ingot'))

    // 20. 逆熵解释器：样板磁盘 + 扩展驱动器 + QIO 时间膨胀驱动器 + 工厂外壳 -> AE 工厂样板
    event.custom({
        type: 'mmcr:machine_recipe',
        recipe_pool: 'aenx:anti_entropy_ide',
        tick_time: 80,
        parallelized: false,
        requirements: [
            { type: 'minecraft:item', io: 'input', item: { item: 'ae2_pattern_disk:pattern_disk_256k' }, count: 2 },
            { type: 'minecraft:item', io: 'input', item: { item: 'extendedae:ex_drive' }, count: 4 },
            { type: 'minecraft:item', io: 'input', item: { item: 'mekanism:qio_drive_time_dilating' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { item: 'ae2mm:ae_factory_casing' }, count: 64 },
            { type: 'neoforge:energy', io: 'input', fe_per_tick: 500000 },
            { type: 'minecraft:item', io: 'output', stack: { id: 'ae2mm:ae_factory_pattern', count: 1 } }
        ],
        outputs: [
            { type: 'item', stack: { id: 'ae2mm:ae_factory_pattern', count: 1 } }
        ]
    }).id(id('ae_factory_pattern'))

    // 21. 逆熵解释器：化学键操纵者控制器
    event.custom({
        type: 'mmcr:machine_recipe',
        recipe_pool: 'aenx:anti_entropy_ide',
        tick_time: 80,
        parallelized: false,
        requirements: [
            { type: 'minecraft:item', io: 'input', item: { item: 'mekanism:sps_casing' }, count: 128 },
            { type: 'minecraft:item', io: 'input', item: { item: 'mekanism:supercharged_coil' }, count: 64 },
            { type: 'minecraft:item', io: 'input', item: { item: 'mekanism_utilities:augment_control_circuit' }, count: 64 },
            { type: 'minecraft:item', io: 'input', item: { item: 'jdte:extended_time_freezer' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { item: 'jdte:extended_block_swapper' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { item: 'jdte:extended_time_accelerator' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { item: 'ae2lt:ultimate_overload_core' }, count: 8 },
            { type: 'neoforge:energy', io: 'input', fe_per_tick: 500000 },
            { type: 'minecraft:item', io: 'output', stack: { id: 'mmcr:chemical_bond_manipulator_controller', count: 1 } }
        ],
        outputs: [
            { type: 'item', stack: { id: 'mmcr:chemical_bond_manipulator_controller', count: 1 } }
        ]
    }).id(id('chemical_bond_manipulator_controller'))

    // 22. 逆熵解释器：陨石捕获器控制器
    event.custom({
        type: 'mmcr:machine_recipe',
        recipe_pool: 'aenx:anti_entropy_ide',
        tick_time: 80,
        parallelized: false,
        requirements: [
            { type: 'minecraft:item', io: 'input', item: { item: 'mekanism_incomparable:comet_control_matrix' }, count: 16 },
            { type: 'minecraft:item', io: 'input', item: { item: 'aenx:star_silicon_ingot' }, count: 10 },
            { type: 'minecraft:item', io: 'input', item: { item: 'avaritia_expand:neutron_minecart' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { item: 'avaritia_integration:infinity_gear' }, count: 4 },
            { type: 'neoforge:energy', io: 'input', fe_per_tick: 500000 },
            { type: 'minecraft:item', io: 'output', stack: { id: 'mmcr:meteor_catcher_controller', count: 1 } }
        ],
        outputs: [
            { type: 'item', stack: { id: 'mmcr:meteor_catcher_controller', count: 1 } }
        ]
    }).id(id('meteor_catcher_controller'))

    // 23. 逆熵解释器：大型不稳定维度气体捕获器控制器
    event.custom({
        type: 'mmcr:machine_recipe',
        recipe_pool: 'aenx:anti_entropy_ide',
        tick_time: 80,
        parallelized: false,
        requirements: [
            { type: 'minecraft:item', io: 'input', item: { item: 'mekmm:ambient_gas_collector' }, count: 512 },
            { type: 'minecraft:item', io: 'input', item: { item: 'mekmm:ultimate_max_chemical_tank' }, count: 64 },
            { type: 'minecraft:item', io: 'input', item: { item: 'anvilcraft:excited_state_void_matter_block' }, count: 4 },
            { type: 'minecraft:item', io: 'input', item: { item: 'ufo:unstable_white_hole_matter' }, count: 1 },
            { type: 'neoforge:energy', io: 'input', fe_per_tick: 500000 },
            { type: 'minecraft:item', io: 'output', stack: { id: 'mmcr:large_unstable_dimensional_gas_catcher_controller', count: 1 } }
        ],
        outputs: [
            { type: 'item', stack: { id: 'mmcr:large_unstable_dimensional_gas_catcher_controller', count: 1 } }
        ]
    }).id(id('large_unstable_dimensional_gas_catcher_controller'))

    // 24. 逆熵解释器：黑洞
    event.custom({
        type: 'mmcr:machine_recipe',
        recipe_pool: 'aenx:anti_entropy_ide',
        tick_time: 80,
        parallelized: false,
        requirements: [
            { type: 'minecraft:item', io: 'input', item: { item: 'molecularmanipulator:black_hole' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { item: 'ae2_gvt:black_hole_core' }, count: 4 },
            { type: 'minecraft:item', io: 'input', item: { item: 'anvilcraft:singularity_crystal' }, count: 1 },
            { type: 'neoforge:energy', io: 'input', fe_per_tick: 500000 },
            { type: 'minecraft:item', io: 'output', stack: { id: 'ae2_gvt:black_hole', count: 1 } }
        ],
        outputs: [
            { type: 'item', stack: { id: 'ae2_gvt:black_hole', count: 1 } }
        ]
    }).id(id('black_hole'))

    // 25. 逆熵解释器：白洞
    event.custom({
        type: 'mmcr:machine_recipe',
        recipe_pool: 'aenx:anti_entropy_ide',
        tick_time: 80,
        parallelized: false,
        requirements: [
            { type: 'minecraft:item', io: 'input', item: { item: 'molecularmanipulator:white_hole' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { item: 'ae2_gvt:white_hole' }, count: 4 },
            { type: 'minecraft:item', io: 'input', item: { item: 'anvilcraft:singularity_crystal' }, count: 1 },
            { type: 'neoforge:energy', io: 'input', fe_per_tick: 500000 },
            { type: 'minecraft:item', io: 'output', stack: { id: 'ae2_gvt:white_hole', count: 1 } }
        ],
        outputs: [
            { type: 'item', stack: { id: 'ae2_gvt:white_hole', count: 1 } }
        ]
    }).id(id('white_hole'))
})
