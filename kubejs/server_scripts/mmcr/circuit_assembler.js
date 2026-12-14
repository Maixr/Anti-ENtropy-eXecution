MMCREvents.server(event => {
    const api = event.getAPI()
    const structure = event.createStructure("aenx:circuit_assembler")
        .pattern("   X   ", "  XAX  ", " XBBBX ", "XABBBAX", " XBBBX ", "  XAX  ", "   X   ")
        .pattern("  XAX  ", " E   E ", "XF   FX", "AF   FA", "XF   FX", " E   E ", "  XAX  ")
        .pattern(" XDDDX ", "X     X", "B     B", "B     B", "B     B", "X     X", " XDDDX ")
        .pattern("XADDDAX", "A  H  A", "B     B", "B     B", "B     B", "A  K  A", "XADDDAX")
        .pattern(" XDDDX ", "X     X", "B     B", "B     B", "B     B", "X     X", " XDDDX ")
        .pattern("  XAX  ", " E   E ", "XL   LX", "AL   LA", "XL   LX", " E   E ", "  XAX  ")
        .pattern("   X   ", "  XAX  ", " XNNNX ", "XANCNAX", " XNNNX ", "  XAX  ", "   X   ")
        .set('X', api.block('mmcr:basic_casing'))
        .set('A', api.block('mekanism_incomparable:standard_control_matrix'))
        .set('B', api.block('ae2:quartz_vibrant_glass'))
        .set('D', api.block('ae2:smooth_sky_stone_block'))
        .set('E', api.block('mekanism_incomparable:elite_control_matrix'))
        .set('F', api.state('ae2cs:resonating_circuit_etcher_factory[active=false,facing=east]'))
        .set('H', api.state('mekanism:laser[facing=up]'))
        .set('K', api.state('mekanism:laser[facing=down]'))
        .set('L', api.state('ae2cs:resonating_circuit_etcher_factory[active=false,facing=west]'))
        .set('N',api.anyOf(
            api.block('mmcr:basic_casing'),
            api.anyOfItemInput(),
            api.anyOfItemOutput(),
            api.anyOfEnergyInput(),
            api.parallelControllers(),
            api.factoryController(),
            api.anyOfFluidInput(),
            api.anyOfChemicalPorts(),
        ))
        .controller('C')
        .build()
})

ServerEvents.recipes(event => {

    // ── accumulation_processor / 岩浆 1000 mB -> 10 个 ──
    event.custom({
        type: 'mmcr:machine_recipe',
        recipe_pool: 'aenx:circuit_assembler',
        tick_time: 100,
        parallelized: true,
        max_threads: 16,
        requirements: [
            { type: 'minecraft:item', io: 'input', item: { tag: 'c:storage_blocks/sky_steel' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { item: 'ae2:fluix_block' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { tag: 'c:storage_blocks/silicon' }, count: 1 },
            { type: 'neoforge:energy', io: 'input', fe_per_tick: 100000 },
            { type: 'minecraft:fluid', io: 'input', fluid: { fluid: 'minecraft:lava' }, amount: 1000 },
            { type: 'minecraft:item', io: 'output', stack: { id: 'megacells:accumulation_processor', count: 10 } }
        ],
        outputs: [
            { type: 'item', stack: { id: 'megacells:accumulation_processor', count: 10 } }
        ]
    }).id('aenx:ca_accumulation_processor_lava')

    // ── accumulation_processor / 硫酸 500 mB -> 24 个 ──
    event.custom({
        type: 'mmcr:machine_recipe',
        recipe_pool: 'aenx:circuit_assembler',
        tick_time: 100,
        parallelized: true,
        max_threads: 16,
        requirements: [
            { type: 'minecraft:item', io: 'input', item: { tag: 'c:storage_blocks/sky_steel' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { item: 'ae2:fluix_block' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { tag: 'c:storage_blocks/silicon' }, count: 1 },
            { type: 'neoforge:energy', io: 'input', fe_per_tick: 100000 },
            { type: 'mekanism:chemical', io: 'input', id: 'mekanism:sulfuric_acid', amount: 500 },
            { type: 'minecraft:item', io: 'output', stack: { id: 'megacells:accumulation_processor', count: 24 } }
        ],
        outputs: [
            { type: 'item', stack: { id: 'megacells:accumulation_processor', count: 24 } }
        ]
    }).id('aenx:ca_accumulation_processor_sulfuric_acid')

    // ── accumulation_processor / 星云以太 500 mB -> 100 个 ──
    event.custom({
        type: 'mmcr:machine_recipe',
        recipe_pool: 'aenx:circuit_assembler',
        tick_time: 100,
        parallelized: true,
        max_threads: 16,
        requirements: [
            { type: 'minecraft:item', io: 'input', item: { tag: 'c:storage_blocks/sky_steel' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { item: 'ae2:fluix_block' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { tag: 'c:storage_blocks/silicon' }, count: 1 },
            { type: 'neoforge:energy', io: 'input', fe_per_tick: 100000 },
            { type: 'mekanism:chemical', io: 'input', id: 'mekanism_utilities:astral_ether', amount: 500 },
            { type: 'minecraft:item', io: 'output', stack: { id: 'megacells:accumulation_processor', count: 100 } }
        ],
        outputs: [
            { type: 'item', stack: { id: 'megacells:accumulation_processor', count: 100 } }
        ]
    }).id('aenx:ca_accumulation_processor_astral_ether')

    // ── calculation_processor / 岩浆 1000 mB -> 10 个 ──
    event.custom({
        type: 'mmcr:machine_recipe',
        recipe_pool: 'aenx:circuit_assembler',
        tick_time: 100,
        parallelized: true,
        max_threads: 16,
        requirements: [
            { type: 'minecraft:item', io: 'input', item: { tag: 'c:storage_blocks/certus_quartz' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { tag: 'c:storage_blocks/redstone' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { tag: 'c:storage_blocks/silicon' }, count: 1 },
            { type: 'neoforge:energy', io: 'input', fe_per_tick: 100000 },
            { type: 'minecraft:fluid', io: 'input', fluid: { fluid: 'minecraft:lava' }, amount: 1000 },
            { type: 'minecraft:item', io: 'output', stack: { id: 'ae2:calculation_processor', count: 10 } }
        ],
        outputs: [
            { type: 'item', stack: { id: 'ae2:calculation_processor', count: 10 } }
        ]
    }).id('aenx:ca_calculation_processor_lava')

    // ── calculation_processor / 硫酸 500 mB -> 24 个 ──
    event.custom({
        type: 'mmcr:machine_recipe',
        recipe_pool: 'aenx:circuit_assembler',
        tick_time: 100,
        parallelized: true,
        max_threads: 16,
        requirements: [
            { type: 'minecraft:item', io: 'input', item: { tag: 'c:storage_blocks/certus_quartz' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { tag: 'c:storage_blocks/redstone' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { tag: 'c:storage_blocks/silicon' }, count: 1 },
            { type: 'neoforge:energy', io: 'input', fe_per_tick: 100000 },
            { type: 'mekanism:chemical', io: 'input', id: 'mekanism:sulfuric_acid', amount: 500 },
            { type: 'minecraft:item', io: 'output', stack: { id: 'ae2:calculation_processor', count: 24 } }
        ],
        outputs: [
            { type: 'item', stack: { id: 'ae2:calculation_processor', count: 24 } }
        ]
    }).id('aenx:ca_calculation_processor_sulfuric_acid')

    // ── calculation_processor / 星云以太 500 mB -> 100 个 ──
    event.custom({
        type: 'mmcr:machine_recipe',
        recipe_pool: 'aenx:circuit_assembler',
        tick_time: 100,
        parallelized: true,
        max_threads: 16,
        requirements: [
            { type: 'minecraft:item', io: 'input', item: { tag: 'c:storage_blocks/certus_quartz' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { tag: 'c:storage_blocks/redstone' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { tag: 'c:storage_blocks/silicon' }, count: 1 },
            { type: 'neoforge:energy', io: 'input', fe_per_tick: 100000 },
            { type: 'mekanism:chemical', io: 'input', id: 'mekanism_utilities:astral_ether', amount: 500 },
            { type: 'minecraft:item', io: 'output', stack: { id: 'ae2:calculation_processor', count: 100 } }
        ],
        outputs: [
            { type: 'item', stack: { id: 'ae2:calculation_processor', count: 100 } }
        ]
    }).id('aenx:ca_calculation_processor_astral_ether')

    // ── complex_link_processor / 岩浆 1000 mB -> 10 个 ──
    event.custom({
        type: 'mmcr:machine_recipe',
        recipe_pool: 'aenx:circuit_assembler',
        tick_time: 100,
        parallelized: true,
        max_threads: 16,
        requirements: [
            { type: 'minecraft:item', io: 'input', item: { item: 'ae2omnicells:netherite_scrap_block' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { tag: 'c:storage_blocks/redstone' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { tag: 'c:storage_blocks/silicon' }, count: 1 },
            { type: 'neoforge:energy', io: 'input', fe_per_tick: 100000 },
            { type: 'minecraft:fluid', io: 'input', fluid: { fluid: 'minecraft:lava' }, amount: 1000 },
            { type: 'minecraft:item', io: 'output', stack: { id: 'ae2omnicells:complex_link_processor', count: 10 } }
        ],
        outputs: [
            { type: 'item', stack: { id: 'ae2omnicells:complex_link_processor', count: 10 } }
        ]
    }).id('aenx:ca_complex_link_processor_lava')

    // ── complex_link_processor / 硫酸 500 mB -> 24 个 ──
    event.custom({
        type: 'mmcr:machine_recipe',
        recipe_pool: 'aenx:circuit_assembler',
        tick_time: 100,
        parallelized: true,
        max_threads: 16,
        requirements: [
            { type: 'minecraft:item', io: 'input', item: { item: 'ae2omnicells:netherite_scrap_block' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { tag: 'c:storage_blocks/redstone' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { tag: 'c:storage_blocks/silicon' }, count: 1 },
            { type: 'neoforge:energy', io: 'input', fe_per_tick: 100000 },
            { type: 'mekanism:chemical', io: 'input', id: 'mekanism:sulfuric_acid', amount: 500 },
            { type: 'minecraft:item', io: 'output', stack: { id: 'ae2omnicells:complex_link_processor', count: 24 } }
        ],
        outputs: [
            { type: 'item', stack: { id: 'ae2omnicells:complex_link_processor', count: 24 } }
        ]
    }).id('aenx:ca_complex_link_processor_sulfuric_acid')

    // ── complex_link_processor / 星云以太 500 mB -> 100 个 ──
    event.custom({
        type: 'mmcr:machine_recipe',
        recipe_pool: 'aenx:circuit_assembler',
        tick_time: 100,
        parallelized: true,
        max_threads: 16,
        requirements: [
            { type: 'minecraft:item', io: 'input', item: { item: 'ae2omnicells:netherite_scrap_block' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { tag: 'c:storage_blocks/redstone' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { tag: 'c:storage_blocks/silicon' }, count: 1 },
            { type: 'neoforge:energy', io: 'input', fe_per_tick: 100000 },
            { type: 'mekanism:chemical', io: 'input', id: 'mekanism_utilities:astral_ether', amount: 500 },
            { type: 'minecraft:item', io: 'output', stack: { id: 'ae2omnicells:complex_link_processor', count: 100 } }
        ],
        outputs: [
            { type: 'item', stack: { id: 'ae2omnicells:complex_link_processor', count: 100 } }
        ]
    }).id('aenx:ca_complex_link_processor_astral_ether')

    // ── concurrent_processor / 岩浆 1000 mB -> 10 个 ──
    event.custom({
        type: 'mmcr:machine_recipe',
        recipe_pool: 'aenx:circuit_assembler',
        tick_time: 100,
        parallelized: true,
        max_threads: 16,
        requirements: [
            { type: 'minecraft:item', io: 'input', item: { tag: 'c:storage_blocks/entro' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { tag: 'c:storage_blocks/redstone' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { tag: 'c:storage_blocks/silicon' }, count: 1 },
            { type: 'neoforge:energy', io: 'input', fe_per_tick: 100000 },
            { type: 'minecraft:fluid', io: 'input', fluid: { fluid: 'minecraft:lava' }, amount: 1000 },
            { type: 'minecraft:item', io: 'output', stack: { id: 'extendedae:concurrent_processor', count: 10 } }
        ],
        outputs: [
            { type: 'item', stack: { id: 'extendedae:concurrent_processor', count: 10 } }
        ]
    }).id('aenx:ca_concurrent_processor_lava')

    // ── concurrent_processor / 硫酸 500 mB -> 24 个 ──
    event.custom({
        type: 'mmcr:machine_recipe',
        recipe_pool: 'aenx:circuit_assembler',
        tick_time: 100,
        parallelized: true,
        max_threads: 16,
        requirements: [
            { type: 'minecraft:item', io: 'input', item: { tag: 'c:storage_blocks/entro' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { tag: 'c:storage_blocks/redstone' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { tag: 'c:storage_blocks/silicon' }, count: 1 },
            { type: 'neoforge:energy', io: 'input', fe_per_tick: 100000 },
            { type: 'mekanism:chemical', io: 'input', id: 'mekanism:sulfuric_acid', amount: 500 },
            { type: 'minecraft:item', io: 'output', stack: { id: 'extendedae:concurrent_processor', count: 24 } }
        ],
        outputs: [
            { type: 'item', stack: { id: 'extendedae:concurrent_processor', count: 24 } }
        ]
    }).id('aenx:ca_concurrent_processor_sulfuric_acid')

    // ── concurrent_processor / 星云以太 500 mB -> 100 个 ──
    event.custom({
        type: 'mmcr:machine_recipe',
        recipe_pool: 'aenx:circuit_assembler',
        tick_time: 100,
        parallelized: true,
        max_threads: 16,
        requirements: [
            { type: 'minecraft:item', io: 'input', item: { tag: 'c:storage_blocks/entro' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { tag: 'c:storage_blocks/redstone' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { tag: 'c:storage_blocks/silicon' }, count: 1 },
            { type: 'neoforge:energy', io: 'input', fe_per_tick: 100000 },
            { type: 'mekanism:chemical', io: 'input', id: 'mekanism_utilities:astral_ether', amount: 500 },
            { type: 'minecraft:item', io: 'output', stack: { id: 'extendedae:concurrent_processor', count: 100 } }
        ],
        outputs: [
            { type: 'item', stack: { id: 'extendedae:concurrent_processor', count: 100 } }
        ]
    }).id('aenx:ca_concurrent_processor_astral_ether')

    // ── data_processor_from_omni_singularity_block / 岩浆 1000 mB -> 10 个 ──
    event.custom({
        type: 'mmcr:machine_recipe',
        recipe_pool: 'aenx:circuit_assembler',
        tick_time: 100,
        parallelized: true,
        max_threads: 16,
        requirements: [
            { type: 'minecraft:item', io: 'input', item: { item: 'data_energistics:data_crystal_block' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { item: 'ae2omnicells:singularity_block' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { tag: 'c:storage_blocks/silicon' }, count: 1 },
            { type: 'neoforge:energy', io: 'input', fe_per_tick: 100000 },
            { type: 'minecraft:fluid', io: 'input', fluid: { fluid: 'minecraft:lava' }, amount: 1000 },
            { type: 'minecraft:item', io: 'output', stack: { id: 'data_energistics:data_processor', count: 10 } }
        ],
        outputs: [
            { type: 'item', stack: { id: 'data_energistics:data_processor', count: 10 } }
        ]
    }).id('aenx:ca_data_processor_from_omni_singularity_block_lava')

    // ── data_processor_from_omni_singularity_block / 硫酸 500 mB -> 24 个 ──
    event.custom({
        type: 'mmcr:machine_recipe',
        recipe_pool: 'aenx:circuit_assembler',
        tick_time: 100,
        parallelized: true,
        max_threads: 16,
        requirements: [
            { type: 'minecraft:item', io: 'input', item: { item: 'data_energistics:data_crystal_block' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { item: 'ae2omnicells:singularity_block' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { tag: 'c:storage_blocks/silicon' }, count: 1 },
            { type: 'neoforge:energy', io: 'input', fe_per_tick: 100000 },
            { type: 'mekanism:chemical', io: 'input', id: 'mekanism:sulfuric_acid', amount: 500 },
            { type: 'minecraft:item', io: 'output', stack: { id: 'data_energistics:data_processor', count: 24 } }
        ],
        outputs: [
            { type: 'item', stack: { id: 'data_energistics:data_processor', count: 24 } }
        ]
    }).id('aenx:ca_data_processor_from_omni_singularity_block_sulfuric_acid')

    // ── data_processor_from_omni_singularity_block / 星云以太 500 mB -> 100 个 ──
    event.custom({
        type: 'mmcr:machine_recipe',
        recipe_pool: 'aenx:circuit_assembler',
        tick_time: 100,
        parallelized: true,
        max_threads: 16,
        requirements: [
            { type: 'minecraft:item', io: 'input', item: { item: 'data_energistics:data_crystal_block' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { item: 'ae2omnicells:singularity_block' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { tag: 'c:storage_blocks/silicon' }, count: 1 },
            { type: 'neoforge:energy', io: 'input', fe_per_tick: 100000 },
            { type: 'mekanism:chemical', io: 'input', id: 'mekanism_utilities:astral_ether', amount: 500 },
            { type: 'minecraft:item', io: 'output', stack: { id: 'data_energistics:data_processor', count: 100 } }
        ],
        outputs: [
            { type: 'item', stack: { id: 'data_energistics:data_processor', count: 100 } }
        ]
    }).id('aenx:ca_data_processor_from_omni_singularity_block_astral_ether')

    // ── data_processor_from_quantum_entangled_singularity / 岩浆 1000 mB -> 10 个 ──
    event.custom({
        type: 'mmcr:machine_recipe',
        recipe_pool: 'aenx:circuit_assembler',
        tick_time: 100,
        parallelized: true,
        max_threads: 16,
        requirements: [
            { type: 'minecraft:item', io: 'input', item: { item: 'data_energistics:data_crystal_block' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { item: 'ae2:quantum_entangled_singularity' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { tag: 'c:storage_blocks/silicon' }, count: 1 },
            { type: 'neoforge:energy', io: 'input', fe_per_tick: 100000 },
            { type: 'minecraft:fluid', io: 'input', fluid: { fluid: 'minecraft:lava' }, amount: 1000 },
            { type: 'minecraft:item', io: 'output', stack: { id: 'data_energistics:data_processor', count: 10 } }
        ],
        outputs: [
            { type: 'item', stack: { id: 'data_energistics:data_processor', count: 10 } }
        ]
    }).id('aenx:ca_data_processor_from_quantum_entangled_singularity_lava')

    // ── data_processor_from_quantum_entangled_singularity / 硫酸 500 mB -> 24 个 ──
    event.custom({
        type: 'mmcr:machine_recipe',
        recipe_pool: 'aenx:circuit_assembler',
        tick_time: 100,
        parallelized: true,
        max_threads: 16,
        requirements: [
            { type: 'minecraft:item', io: 'input', item: { item: 'data_energistics:data_crystal_block' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { item: 'ae2:quantum_entangled_singularity' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { tag: 'c:storage_blocks/silicon' }, count: 1 },
            { type: 'neoforge:energy', io: 'input', fe_per_tick: 100000 },
            { type: 'mekanism:chemical', io: 'input', id: 'mekanism:sulfuric_acid', amount: 500 },
            { type: 'minecraft:item', io: 'output', stack: { id: 'data_energistics:data_processor', count: 24 } }
        ],
        outputs: [
            { type: 'item', stack: { id: 'data_energistics:data_processor', count: 24 } }
        ]
    }).id('aenx:ca_data_processor_from_quantum_entangled_singularity_sulfuric_acid')

    // ── data_processor_from_quantum_entangled_singularity / 星云以太 500 mB -> 100 个 ──
    event.custom({
        type: 'mmcr:machine_recipe',
        recipe_pool: 'aenx:circuit_assembler',
        tick_time: 100,
        parallelized: true,
        max_threads: 16,
        requirements: [
            { type: 'minecraft:item', io: 'input', item: { item: 'data_energistics:data_crystal_block' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { item: 'ae2:quantum_entangled_singularity' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { tag: 'c:storage_blocks/silicon' }, count: 1 },
            { type: 'neoforge:energy', io: 'input', fe_per_tick: 100000 },
            { type: 'mekanism:chemical', io: 'input', id: 'mekanism_utilities:astral_ether', amount: 500 },
            { type: 'minecraft:item', io: 'output', stack: { id: 'data_energistics:data_processor', count: 100 } }
        ],
        outputs: [
            { type: 'item', stack: { id: 'data_energistics:data_processor', count: 100 } }
        ]
    }).id('aenx:ca_data_processor_from_quantum_entangled_singularity_astral_ether')

    // ── energy_processor / 岩浆 1000 mB -> 10 个 ──
    event.custom({
        type: 'mmcr:machine_recipe',
        recipe_pool: 'aenx:circuit_assembler',
        tick_time: 100,
        parallelized: true,
        max_threads: 16,
        requirements: [
            { type: 'minecraft:item', io: 'input', item: { item: 'appflux:charged_redstone_block' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { tag: 'c:storage_blocks/redstone' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { tag: 'c:storage_blocks/silicon' }, count: 1 },
            { type: 'neoforge:energy', io: 'input', fe_per_tick: 100000 },
            { type: 'minecraft:fluid', io: 'input', fluid: { fluid: 'minecraft:lava' }, amount: 1000 },
            { type: 'minecraft:item', io: 'output', stack: { id: 'appflux:energy_processor', count: 10 } }
        ],
        outputs: [
            { type: 'item', stack: { id: 'appflux:energy_processor', count: 10 } }
        ]
    }).id('aenx:ca_energy_processor_lava')

    // ── energy_processor / 硫酸 500 mB -> 24 个 ──
    event.custom({
        type: 'mmcr:machine_recipe',
        recipe_pool: 'aenx:circuit_assembler',
        tick_time: 100,
        parallelized: true,
        max_threads: 16,
        requirements: [
            { type: 'minecraft:item', io: 'input', item: { item: 'appflux:charged_redstone_block' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { tag: 'c:storage_blocks/redstone' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { tag: 'c:storage_blocks/silicon' }, count: 1 },
            { type: 'neoforge:energy', io: 'input', fe_per_tick: 100000 },
            { type: 'mekanism:chemical', io: 'input', id: 'mekanism:sulfuric_acid', amount: 500 },
            { type: 'minecraft:item', io: 'output', stack: { id: 'appflux:energy_processor', count: 24 } }
        ],
        outputs: [
            { type: 'item', stack: { id: 'appflux:energy_processor', count: 24 } }
        ]
    }).id('aenx:ca_energy_processor_sulfuric_acid')

    // ── energy_processor / 星云以太 500 mB -> 100 个 ──
    event.custom({
        type: 'mmcr:machine_recipe',
        recipe_pool: 'aenx:circuit_assembler',
        tick_time: 100,
        parallelized: true,
        max_threads: 16,
        requirements: [
            { type: 'minecraft:item', io: 'input', item: { item: 'appflux:charged_redstone_block' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { tag: 'c:storage_blocks/redstone' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { tag: 'c:storage_blocks/silicon' }, count: 1 },
            { type: 'neoforge:energy', io: 'input', fe_per_tick: 100000 },
            { type: 'mekanism:chemical', io: 'input', id: 'mekanism_utilities:astral_ether', amount: 500 },
            { type: 'minecraft:item', io: 'output', stack: { id: 'appflux:energy_processor', count: 100 } }
        ],
        outputs: [
            { type: 'item', stack: { id: 'appflux:energy_processor', count: 100 } }
        ]
    }).id('aenx:ca_energy_processor_astral_ether')

    // ── engineering_processor / 岩浆 1000 mB -> 10 个 ──
    event.custom({
        type: 'mmcr:machine_recipe',
        recipe_pool: 'aenx:circuit_assembler',
        tick_time: 100,
        parallelized: true,
        max_threads: 16,
        requirements: [
            { type: 'minecraft:item', io: 'input', item: { tag: 'c:storage_blocks/diamond' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { tag: 'c:storage_blocks/redstone' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { tag: 'c:storage_blocks/silicon' }, count: 1 },
            { type: 'neoforge:energy', io: 'input', fe_per_tick: 100000 },
            { type: 'minecraft:fluid', io: 'input', fluid: { fluid: 'minecraft:lava' }, amount: 1000 },
            { type: 'minecraft:item', io: 'output', stack: { id: 'ae2:engineering_processor', count: 10 } }
        ],
        outputs: [
            { type: 'item', stack: { id: 'ae2:engineering_processor', count: 10 } }
        ]
    }).id('aenx:ca_engineering_processor_lava')

    // ── engineering_processor / 硫酸 500 mB -> 24 个 ──
    event.custom({
        type: 'mmcr:machine_recipe',
        recipe_pool: 'aenx:circuit_assembler',
        tick_time: 100,
        parallelized: true,
        max_threads: 16,
        requirements: [
            { type: 'minecraft:item', io: 'input', item: { tag: 'c:storage_blocks/diamond' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { tag: 'c:storage_blocks/redstone' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { tag: 'c:storage_blocks/silicon' }, count: 1 },
            { type: 'neoforge:energy', io: 'input', fe_per_tick: 100000 },
            { type: 'mekanism:chemical', io: 'input', id: 'mekanism:sulfuric_acid', amount: 500 },
            { type: 'minecraft:item', io: 'output', stack: { id: 'ae2:engineering_processor', count: 24 } }
        ],
        outputs: [
            { type: 'item', stack: { id: 'ae2:engineering_processor', count: 24 } }
        ]
    }).id('aenx:ca_engineering_processor_sulfuric_acid')

    // ── engineering_processor / 星云以太 500 mB -> 100 个 ──
    event.custom({
        type: 'mmcr:machine_recipe',
        recipe_pool: 'aenx:circuit_assembler',
        tick_time: 100,
        parallelized: true,
        max_threads: 16,
        requirements: [
            { type: 'minecraft:item', io: 'input', item: { tag: 'c:storage_blocks/diamond' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { tag: 'c:storage_blocks/redstone' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { tag: 'c:storage_blocks/silicon' }, count: 1 },
            { type: 'neoforge:energy', io: 'input', fe_per_tick: 100000 },
            { type: 'mekanism:chemical', io: 'input', id: 'mekanism_utilities:astral_ether', amount: 500 },
            { type: 'minecraft:item', io: 'output', stack: { id: 'ae2:engineering_processor', count: 100 } }
        ],
        outputs: [
            { type: 'item', stack: { id: 'ae2:engineering_processor', count: 100 } }
        ]
    }).id('aenx:ca_engineering_processor_astral_ether')

    // ── logic_processor / 岩浆 1000 mB -> 10 个 ──
    event.custom({
        type: 'mmcr:machine_recipe',
        recipe_pool: 'aenx:circuit_assembler',
        tick_time: 100,
        parallelized: true,
        max_threads: 16,
        requirements: [
            { type: 'minecraft:item', io: 'input', item: { tag: 'c:storage_blocks/gold' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { tag: 'c:storage_blocks/redstone' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { tag: 'c:storage_blocks/silicon' }, count: 1 },
            { type: 'neoforge:energy', io: 'input', fe_per_tick: 100000 },
            { type: 'minecraft:fluid', io: 'input', fluid: { fluid: 'minecraft:lava' }, amount: 1000 },
            { type: 'minecraft:item', io: 'output', stack: { id: 'ae2:logic_processor', count: 10 } }
        ],
        outputs: [
            { type: 'item', stack: { id: 'ae2:logic_processor', count: 10 } }
        ]
    }).id('aenx:ca_logic_processor_lava')

    // ── logic_processor / 硫酸 500 mB -> 24 个 ──
    event.custom({
        type: 'mmcr:machine_recipe',
        recipe_pool: 'aenx:circuit_assembler',
        tick_time: 100,
        parallelized: true,
        max_threads: 16,
        requirements: [
            { type: 'minecraft:item', io: 'input', item: { tag: 'c:storage_blocks/gold' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { tag: 'c:storage_blocks/redstone' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { tag: 'c:storage_blocks/silicon' }, count: 1 },
            { type: 'neoforge:energy', io: 'input', fe_per_tick: 100000 },
            { type: 'mekanism:chemical', io: 'input', id: 'mekanism:sulfuric_acid', amount: 500 },
            { type: 'minecraft:item', io: 'output', stack: { id: 'ae2:logic_processor', count: 24 } }
        ],
        outputs: [
            { type: 'item', stack: { id: 'ae2:logic_processor', count: 24 } }
        ]
    }).id('aenx:ca_logic_processor_sulfuric_acid')

    // ── logic_processor / 星云以太 500 mB -> 100 个 ──
    event.custom({
        type: 'mmcr:machine_recipe',
        recipe_pool: 'aenx:circuit_assembler',
        tick_time: 100,
        parallelized: true,
        max_threads: 16,
        requirements: [
            { type: 'minecraft:item', io: 'input', item: { tag: 'c:storage_blocks/gold' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { tag: 'c:storage_blocks/redstone' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { tag: 'c:storage_blocks/silicon' }, count: 1 },
            { type: 'neoforge:energy', io: 'input', fe_per_tick: 100000 },
            { type: 'mekanism:chemical', io: 'input', id: 'mekanism_utilities:astral_ether', amount: 500 },
            { type: 'minecraft:item', io: 'output', stack: { id: 'ae2:logic_processor', count: 100 } }
        ],
        outputs: [
            { type: 'item', stack: { id: 'ae2:logic_processor', count: 100 } }
        ]
    }).id('aenx:ca_logic_processor_astral_ether')

    // ── multidimensional_expansion_processor / 岩浆 1000 mB -> 10 个 ──
    event.custom({
        type: 'mmcr:machine_recipe',
        recipe_pool: 'aenx:circuit_assembler',
        tick_time: 100,
        parallelized: true,
        max_threads: 16,
        requirements: [
            { type: 'minecraft:item', io: 'input', item: { item: 'ae2omnicells:singularity_block' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { tag: 'c:storage_blocks/redstone' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { tag: 'c:storage_blocks/silicon' }, count: 1 },
            { type: 'neoforge:energy', io: 'input', fe_per_tick: 100000 },
            { type: 'minecraft:fluid', io: 'input', fluid: { fluid: 'minecraft:lava' }, amount: 1000 },
            { type: 'minecraft:item', io: 'output', stack: { id: 'ae2omnicells:multidimensional_expansion_processor', count: 10 } }
        ],
        outputs: [
            { type: 'item', stack: { id: 'ae2omnicells:multidimensional_expansion_processor', count: 10 } }
        ]
    }).id('aenx:ca_multidimensional_expansion_processor_lava')

    // ── multidimensional_expansion_processor / 硫酸 500 mB -> 24 个 ──
    event.custom({
        type: 'mmcr:machine_recipe',
        recipe_pool: 'aenx:circuit_assembler',
        tick_time: 100,
        parallelized: true,
        max_threads: 16,
        requirements: [
            { type: 'minecraft:item', io: 'input', item: { item: 'ae2omnicells:singularity_block' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { tag: 'c:storage_blocks/redstone' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { tag: 'c:storage_blocks/silicon' }, count: 1 },
            { type: 'neoforge:energy', io: 'input', fe_per_tick: 100000 },
            { type: 'mekanism:chemical', io: 'input', id: 'mekanism:sulfuric_acid', amount: 500 },
            { type: 'minecraft:item', io: 'output', stack: { id: 'ae2omnicells:multidimensional_expansion_processor', count: 24 } }
        ],
        outputs: [
            { type: 'item', stack: { id: 'ae2omnicells:multidimensional_expansion_processor', count: 24 } }
        ]
    }).id('aenx:ca_multidimensional_expansion_processor_sulfuric_acid')

    // ── multidimensional_expansion_processor / 星云以太 500 mB -> 100 个 ──
    event.custom({
        type: 'mmcr:machine_recipe',
        recipe_pool: 'aenx:circuit_assembler',
        tick_time: 100,
        parallelized: true,
        max_threads: 16,
        requirements: [
            { type: 'minecraft:item', io: 'input', item: { item: 'ae2omnicells:singularity_block' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { tag: 'c:storage_blocks/redstone' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { tag: 'c:storage_blocks/silicon' }, count: 1 },
            { type: 'neoforge:energy', io: 'input', fe_per_tick: 100000 },
            { type: 'mekanism:chemical', io: 'input', id: 'mekanism_utilities:astral_ether', amount: 500 },
            { type: 'minecraft:item', io: 'output', stack: { id: 'ae2omnicells:multidimensional_expansion_processor', count: 100 } }
        ],
        outputs: [
            { type: 'item', stack: { id: 'ae2omnicells:multidimensional_expansion_processor', count: 100 } }
        ]
    }).id('aenx:ca_multidimensional_expansion_processor_astral_ether')

    // ── omni_link_processor / 岩浆 1000 mB -> 10 个 ──
    event.custom({
        type: 'mmcr:machine_recipe',
        recipe_pool: 'aenx:circuit_assembler',
        tick_time: 100,
        parallelized: true,
        max_threads: 16,
        requirements: [
            { type: 'minecraft:item', io: 'input', item: { item: 'ae2omnicells:ender_ingot_block' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { tag: 'c:storage_blocks/redstone' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { tag: 'c:storage_blocks/silicon' }, count: 1 },
            { type: 'neoforge:energy', io: 'input', fe_per_tick: 100000 },
            { type: 'minecraft:fluid', io: 'input', fluid: { fluid: 'minecraft:lava' }, amount: 1000 },
            { type: 'minecraft:item', io: 'output', stack: { id: 'ae2omnicells:omni_link_processor', count: 10 } }
        ],
        outputs: [
            { type: 'item', stack: { id: 'ae2omnicells:omni_link_processor', count: 10 } }
        ]
    }).id('aenx:ca_omni_link_processor_lava')

    // ── omni_link_processor / 硫酸 500 mB -> 24 个 ──
    event.custom({
        type: 'mmcr:machine_recipe',
        recipe_pool: 'aenx:circuit_assembler',
        tick_time: 100,
        parallelized: true,
        max_threads: 16,
        requirements: [
            { type: 'minecraft:item', io: 'input', item: { item: 'ae2omnicells:ender_ingot_block' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { tag: 'c:storage_blocks/redstone' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { tag: 'c:storage_blocks/silicon' }, count: 1 },
            { type: 'neoforge:energy', io: 'input', fe_per_tick: 100000 },
            { type: 'mekanism:chemical', io: 'input', id: 'mekanism:sulfuric_acid', amount: 500 },
            { type: 'minecraft:item', io: 'output', stack: { id: 'ae2omnicells:omni_link_processor', count: 24 } }
        ],
        outputs: [
            { type: 'item', stack: { id: 'ae2omnicells:omni_link_processor', count: 24 } }
        ]
    }).id('aenx:ca_omni_link_processor_sulfuric_acid')

    // ── omni_link_processor / 星云以太 500 mB -> 100 个 ──
    event.custom({
        type: 'mmcr:machine_recipe',
        recipe_pool: 'aenx:circuit_assembler',
        tick_time: 100,
        parallelized: true,
        max_threads: 16,
        requirements: [
            { type: 'minecraft:item', io: 'input', item: { item: 'ae2omnicells:ender_ingot_block' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { tag: 'c:storage_blocks/redstone' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { tag: 'c:storage_blocks/silicon' }, count: 1 },
            { type: 'neoforge:energy', io: 'input', fe_per_tick: 100000 },
            { type: 'mekanism:chemical', io: 'input', id: 'mekanism_utilities:astral_ether', amount: 500 },
            { type: 'minecraft:item', io: 'output', stack: { id: 'ae2omnicells:omni_link_processor', count: 100 } }
        ],
        outputs: [
            { type: 'item', stack: { id: 'ae2omnicells:omni_link_processor', count: 100 } }
        ]
    }).id('aenx:ca_omni_link_processor_astral_ether')

    // ── origination_processor / 岩浆 1000 mB -> 10 个 ──
    event.custom({
        type: 'mmcr:machine_recipe',
        recipe_pool: 'aenx:circuit_assembler',
        tick_time: 100,
        parallelized: true,
        max_threads: 16,
        requirements: [
            { type: 'minecraft:item', io: 'input', item: { item: 'appgen:ember_block' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { tag: 'c:storage_blocks/redstone' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { tag: 'c:storage_blocks/silicon' }, count: 1 },
            { type: 'neoforge:energy', io: 'input', fe_per_tick: 100000 },
            { type: 'minecraft:fluid', io: 'input', fluid: { fluid: 'minecraft:lava' }, amount: 1000 },
            { type: 'minecraft:item', io: 'output', stack: { id: 'appgen:origination_processor', count: 10 } }
        ],
        outputs: [
            { type: 'item', stack: { id: 'appgen:origination_processor', count: 10 } }
        ]
    }).id('aenx:ca_origination_processor_lava')

    // ── origination_processor / 硫酸 500 mB -> 24 个 ──
    event.custom({
        type: 'mmcr:machine_recipe',
        recipe_pool: 'aenx:circuit_assembler',
        tick_time: 100,
        parallelized: true,
        max_threads: 16,
        requirements: [
            { type: 'minecraft:item', io: 'input', item: { item: 'appgen:ember_block' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { tag: 'c:storage_blocks/redstone' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { tag: 'c:storage_blocks/silicon' }, count: 1 },
            { type: 'neoforge:energy', io: 'input', fe_per_tick: 100000 },
            { type: 'mekanism:chemical', io: 'input', id: 'mekanism:sulfuric_acid', amount: 500 },
            { type: 'minecraft:item', io: 'output', stack: { id: 'appgen:origination_processor', count: 24 } }
        ],
        outputs: [
            { type: 'item', stack: { id: 'appgen:origination_processor', count: 24 } }
        ]
    }).id('aenx:ca_origination_processor_sulfuric_acid')

    // ── origination_processor / 星云以太 500 mB -> 100 个 ──
    event.custom({
        type: 'mmcr:machine_recipe',
        recipe_pool: 'aenx:circuit_assembler',
        tick_time: 100,
        parallelized: true,
        max_threads: 16,
        requirements: [
            { type: 'minecraft:item', io: 'input', item: { item: 'appgen:ember_block' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { tag: 'c:storage_blocks/redstone' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { tag: 'c:storage_blocks/silicon' }, count: 1 },
            { type: 'neoforge:energy', io: 'input', fe_per_tick: 100000 },
            { type: 'mekanism:chemical', io: 'input', id: 'mekanism_utilities:astral_ether', amount: 500 },
            { type: 'minecraft:item', io: 'output', stack: { id: 'appgen:origination_processor', count: 100 } }
        ],
        outputs: [
            { type: 'item', stack: { id: 'appgen:origination_processor', count: 100 } }
        ]
    }).id('aenx:ca_origination_processor_astral_ether')

    // ── overload_processor / 岩浆 1000 mB -> 10 个 ──
    event.custom({
        type: 'mmcr:machine_recipe',
        recipe_pool: 'aenx:circuit_assembler',
        tick_time: 100,
        parallelized: true,
        max_threads: 16,
        requirements: [
            { type: 'minecraft:item', io: 'input', item: { item: 'ae2cs:charged_overload_crystal_block' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { tag: 'c:storage_blocks/redstone' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { tag: 'c:storage_blocks/silicon' }, count: 1 },
            { type: 'neoforge:energy', io: 'input', fe_per_tick: 100000 },
            { type: 'minecraft:fluid', io: 'input', fluid: { fluid: 'minecraft:lava' }, amount: 1000 },
            { type: 'minecraft:item', io: 'output', stack: { id: 'ae2lt:overload_processor', count: 10 } }
        ],
        outputs: [
            { type: 'item', stack: { id: 'ae2lt:overload_processor', count: 10 } }
        ]
    }).id('aenx:ca_overload_processor_lava')

    // ── overload_processor / 硫酸 500 mB -> 24 个 ──
    event.custom({
        type: 'mmcr:machine_recipe',
        recipe_pool: 'aenx:circuit_assembler',
        tick_time: 100,
        parallelized: true,
        max_threads: 16,
        requirements: [
            { type: 'minecraft:item', io: 'input', item: { item: 'ae2cs:charged_overload_crystal_block' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { tag: 'c:storage_blocks/redstone' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { tag: 'c:storage_blocks/silicon' }, count: 1 },
            { type: 'neoforge:energy', io: 'input', fe_per_tick: 100000 },
            { type: 'mekanism:chemical', io: 'input', id: 'mekanism:sulfuric_acid', amount: 500 },
            { type: 'minecraft:item', io: 'output', stack: { id: 'ae2lt:overload_processor', count: 24 } }
        ],
        outputs: [
            { type: 'item', stack: { id: 'ae2lt:overload_processor', count: 24 } }
        ]
    }).id('aenx:ca_overload_processor_sulfuric_acid')

    // ── overload_processor / 星云以太 500 mB -> 100 个 ──
    event.custom({
        type: 'mmcr:machine_recipe',
        recipe_pool: 'aenx:circuit_assembler',
        tick_time: 100,
        parallelized: true,
        max_threads: 16,
        requirements: [
            { type: 'minecraft:item', io: 'input', item: { item: 'ae2cs:charged_overload_crystal_block' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { tag: 'c:storage_blocks/redstone' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { tag: 'c:storage_blocks/silicon' }, count: 1 },
            { type: 'neoforge:energy', io: 'input', fe_per_tick: 100000 },
            { type: 'mekanism:chemical', io: 'input', id: 'mekanism_utilities:astral_ether', amount: 500 },
            { type: 'minecraft:item', io: 'output', stack: { id: 'ae2lt:overload_processor', count: 100 } }
        ],
        outputs: [
            { type: 'item', stack: { id: 'ae2lt:overload_processor', count: 100 } }
        ]
    }).id('aenx:ca_overload_processor_astral_ether')

    // ── quantum_processor / 岩浆 1000 mB -> 10 个 ──
    event.custom({
        type: 'mmcr:machine_recipe',
        recipe_pool: 'aenx:circuit_assembler',
        tick_time: 100,
        parallelized: true,
        max_threads: 16,
        requirements: [
            { type: 'minecraft:item', io: 'input', item: { tag: 'c:storage_blocks/quantum_alloy' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { tag: 'c:storage_blocks/redstone' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { tag: 'c:storage_blocks/silicon' }, count: 1 },
            { type: 'neoforge:energy', io: 'input', fe_per_tick: 100000 },
            { type: 'minecraft:fluid', io: 'input', fluid: { fluid: 'minecraft:lava' }, amount: 1000 },
            { type: 'minecraft:item', io: 'output', stack: { id: 'advanced_ae:quantum_processor', count: 10 } }
        ],
        outputs: [
            { type: 'item', stack: { id: 'advanced_ae:quantum_processor', count: 10 } }
        ]
    }).id('aenx:ca_quantum_processor_lava')

    // ── quantum_processor / 硫酸 500 mB -> 24 个 ──
    event.custom({
        type: 'mmcr:machine_recipe',
        recipe_pool: 'aenx:circuit_assembler',
        tick_time: 100,
        parallelized: true,
        max_threads: 16,
        requirements: [
            { type: 'minecraft:item', io: 'input', item: { tag: 'c:storage_blocks/quantum_alloy' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { tag: 'c:storage_blocks/redstone' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { tag: 'c:storage_blocks/silicon' }, count: 1 },
            { type: 'neoforge:energy', io: 'input', fe_per_tick: 100000 },
            { type: 'mekanism:chemical', io: 'input', id: 'mekanism:sulfuric_acid', amount: 500 },
            { type: 'minecraft:item', io: 'output', stack: { id: 'advanced_ae:quantum_processor', count: 24 } }
        ],
        outputs: [
            { type: 'item', stack: { id: 'advanced_ae:quantum_processor', count: 24 } }
        ]
    }).id('aenx:ca_quantum_processor_sulfuric_acid')

    // ── quantum_processor / 星云以太 500 mB -> 100 个 ──
    event.custom({
        type: 'mmcr:machine_recipe',
        recipe_pool: 'aenx:circuit_assembler',
        tick_time: 100,
        parallelized: true,
        max_threads: 16,
        requirements: [
            { type: 'minecraft:item', io: 'input', item: { tag: 'c:storage_blocks/quantum_alloy' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { tag: 'c:storage_blocks/redstone' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { tag: 'c:storage_blocks/silicon' }, count: 1 },
            { type: 'neoforge:energy', io: 'input', fe_per_tick: 100000 },
            { type: 'mekanism:chemical', io: 'input', id: 'mekanism_utilities:astral_ether', amount: 500 },
            { type: 'minecraft:item', io: 'output', stack: { id: 'advanced_ae:quantum_processor', count: 100 } }
        ],
        outputs: [
            { type: 'item', stack: { id: 'advanced_ae:quantum_processor', count: 100 } }
        ]
    }).id('aenx:ca_quantum_processor_astral_ether')

    // ── resonating_processor / 岩浆 1000 mB -> 10 个 ──
    event.custom({
        type: 'mmcr:machine_recipe',
        recipe_pool: 'aenx:circuit_assembler',
        tick_time: 100,
        parallelized: true,
        max_threads: 16,
        requirements: [
            { type: 'minecraft:item', io: 'input', item: { tag: 'c:storage_blocks/pure_crystal/resonating_crystal_block' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { tag: 'c:storage_blocks/pure_crystal/meteor_crystal_block' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { tag: 'c:storage_blocks/silicon' }, count: 1 },
            { type: 'neoforge:energy', io: 'input', fe_per_tick: 100000 },
            { type: 'minecraft:fluid', io: 'input', fluid: { fluid: 'minecraft:lava' }, amount: 1000 },
            { type: 'minecraft:item', io: 'output', stack: { id: 'ae2cs:resonating_processor', count: 10 } }
        ],
        outputs: [
            { type: 'item', stack: { id: 'ae2cs:resonating_processor', count: 10 } }
        ]
    }).id('aenx:ca_resonating_processor_lava')

    // ── resonating_processor / 硫酸 500 mB -> 24 个 ──
    event.custom({
        type: 'mmcr:machine_recipe',
        recipe_pool: 'aenx:circuit_assembler',
        tick_time: 100,
        parallelized: true,
        max_threads: 16,
        requirements: [
            { type: 'minecraft:item', io: 'input', item: { tag: 'c:storage_blocks/pure_crystal/resonating_crystal_block' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { tag: 'c:storage_blocks/pure_crystal/meteor_crystal_block' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { tag: 'c:storage_blocks/silicon' }, count: 1 },
            { type: 'neoforge:energy', io: 'input', fe_per_tick: 100000 },
            { type: 'mekanism:chemical', io: 'input', id: 'mekanism:sulfuric_acid', amount: 500 },
            { type: 'minecraft:item', io: 'output', stack: { id: 'ae2cs:resonating_processor', count: 24 } }
        ],
        outputs: [
            { type: 'item', stack: { id: 'ae2cs:resonating_processor', count: 24 } }
        ]
    }).id('aenx:ca_resonating_processor_sulfuric_acid')

    // ── resonating_processor / 星云以太 500 mB -> 100 个 ──
    event.custom({
        type: 'mmcr:machine_recipe',
        recipe_pool: 'aenx:circuit_assembler',
        tick_time: 100,
        parallelized: true,
        max_threads: 16,
        requirements: [
            { type: 'minecraft:item', io: 'input', item: { tag: 'c:storage_blocks/pure_crystal/resonating_crystal_block' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { tag: 'c:storage_blocks/pure_crystal/meteor_crystal_block' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { tag: 'c:storage_blocks/silicon' }, count: 1 },
            { type: 'neoforge:energy', io: 'input', fe_per_tick: 100000 },
            { type: 'mekanism:chemical', io: 'input', id: 'mekanism_utilities:astral_ether', amount: 500 },
            { type: 'minecraft:item', io: 'output', stack: { id: 'ae2cs:resonating_processor', count: 100 } }
        ],
        outputs: [
            { type: 'item', stack: { id: 'ae2cs:resonating_processor', count: 100 } }
        ]
    }).id('aenx:ca_resonating_processor_astral_ether')

    // ── simple_processor / 岩浆 1000 mB -> 10 个 ──
    event.custom({
        type: 'mmcr:machine_recipe',
        recipe_pool: 'aenx:circuit_assembler',
        tick_time: 100,
        parallelized: true,
        max_threads: 16,
        requirements: [
            { type: 'minecraft:item', io: 'input', item: { item: 'minecraft:quartz_block' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { tag: 'c:storage_blocks/redstone' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { tag: 'c:storage_blocks/silicon' }, count: 1 },
            { type: 'neoforge:energy', io: 'input', fe_per_tick: 100000 },
            { type: 'minecraft:fluid', io: 'input', fluid: { fluid: 'minecraft:lava' }, amount: 1000 },
            { type: 'minecraft:item', io: 'output', stack: { id: 'ae2cs:simple_processor', count: 10 } }
        ],
        outputs: [
            { type: 'item', stack: { id: 'ae2cs:simple_processor', count: 10 } }
        ]
    }).id('aenx:ca_simple_processor_lava')

    // ── simple_processor / 硫酸 500 mB -> 24 个 ──
    event.custom({
        type: 'mmcr:machine_recipe',
        recipe_pool: 'aenx:circuit_assembler',
        tick_time: 100,
        parallelized: true,
        max_threads: 16,
        requirements: [
            { type: 'minecraft:item', io: 'input', item: { item: 'minecraft:quartz_block' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { tag: 'c:storage_blocks/redstone' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { tag: 'c:storage_blocks/silicon' }, count: 1 },
            { type: 'neoforge:energy', io: 'input', fe_per_tick: 100000 },
            { type: 'mekanism:chemical', io: 'input', id: 'mekanism:sulfuric_acid', amount: 500 },
            { type: 'minecraft:item', io: 'output', stack: { id: 'ae2cs:simple_processor', count: 24 } }
        ],
        outputs: [
            { type: 'item', stack: { id: 'ae2cs:simple_processor', count: 24 } }
        ]
    }).id('aenx:ca_simple_processor_sulfuric_acid')

    // ── simple_processor / 星云以太 500 mB -> 100 个 ──
    event.custom({
        type: 'mmcr:machine_recipe',
        recipe_pool: 'aenx:circuit_assembler',
        tick_time: 100,
        parallelized: true,
        max_threads: 16,
        requirements: [
            { type: 'minecraft:item', io: 'input', item: { item: 'minecraft:quartz_block' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { tag: 'c:storage_blocks/redstone' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { tag: 'c:storage_blocks/silicon' }, count: 1 },
            { type: 'neoforge:energy', io: 'input', fe_per_tick: 100000 },
            { type: 'mekanism:chemical', io: 'input', id: 'mekanism_utilities:astral_ether', amount: 500 },
            { type: 'minecraft:item', io: 'output', stack: { id: 'ae2cs:simple_processor', count: 100 } }
        ],
        outputs: [
            { type: 'item', stack: { id: 'ae2cs:simple_processor', count: 100 } }
        ]
    }).id('aenx:ca_simple_processor_astral_ether')

    // ── superconducting_processor / 岩浆 1000 mB -> 10 个 ──
    event.custom({
        type: 'mmcr:machine_recipe',
        recipe_pool: 'aenx:circuit_assembler',
        tick_time: 100,
        parallelized: true,
        max_threads: 16,
        requirements: [
            { type: 'minecraft:item', io: 'input', item: { item: 'neoecoae:energized_superconductive_block' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { item: 'ae2cs:crystal_grid_block' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { tag: 'c:storage_blocks/silicon' }, count: 1 },
            { type: 'neoforge:energy', io: 'input', fe_per_tick: 100000 },
            { type: 'minecraft:fluid', io: 'input', fluid: { fluid: 'minecraft:lava' }, amount: 1000 },
            { type: 'minecraft:item', io: 'output', stack: { id: 'neoecoae:superconducting_processor', count: 10 } }
        ],
        outputs: [
            { type: 'item', stack: { id: 'neoecoae:superconducting_processor', count: 10 } }
        ]
    }).id('aenx:ca_superconducting_processor_lava')

    // ── superconducting_processor / 硫酸 500 mB -> 24 个 ──
    event.custom({
        type: 'mmcr:machine_recipe',
        recipe_pool: 'aenx:circuit_assembler',
        tick_time: 100,
        parallelized: true,
        max_threads: 16,
        requirements: [
            { type: 'minecraft:item', io: 'input', item: { item: 'neoecoae:energized_superconductive_block' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { item: 'ae2cs:crystal_grid_block' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { tag: 'c:storage_blocks/silicon' }, count: 1 },
            { type: 'neoforge:energy', io: 'input', fe_per_tick: 100000 },
            { type: 'mekanism:chemical', io: 'input', id: 'mekanism:sulfuric_acid', amount: 500 },
            { type: 'minecraft:item', io: 'output', stack: { id: 'neoecoae:superconducting_processor', count: 24 } }
        ],
        outputs: [
            { type: 'item', stack: { id: 'neoecoae:superconducting_processor', count: 24 } }
        ]
    }).id('aenx:ca_superconducting_processor_sulfuric_acid')

    // ── superconducting_processor / 星云以太 500 mB -> 100 个 ──
    event.custom({
        type: 'mmcr:machine_recipe',
        recipe_pool: 'aenx:circuit_assembler',
        tick_time: 100,
        parallelized: true,
        max_threads: 16,
        requirements: [
            { type: 'minecraft:item', io: 'input', item: { item: 'neoecoae:energized_superconductive_block' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { item: 'ae2cs:crystal_grid_block' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { tag: 'c:storage_blocks/silicon' }, count: 1 },
            { type: 'neoforge:energy', io: 'input', fe_per_tick: 100000 },
            { type: 'mekanism:chemical', io: 'input', id: 'mekanism_utilities:astral_ether', amount: 500 },
            { type: 'minecraft:item', io: 'output', stack: { id: 'neoecoae:superconducting_processor', count: 100 } }
        ],
        outputs: [
            { type: 'item', stack: { id: 'neoecoae:superconducting_processor', count: 100 } }
        ]
    }).id('aenx:ca_superconducting_processor_astral_ether')

    // ── advanced_stress_processor / 岩浆 1000 mB -> 10 个 ──
    event.custom({
        type: 'mmcr:machine_recipe',
        recipe_pool: 'aenx:circuit_assembler',
        tick_time: 100,
        parallelized: true,
        max_threads: 16,
        requirements: [
            { type: 'minecraft:item', io: 'input', item: { item: 'create:brass_block' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { item: 'create:blaze_cake' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { tag: 'c:storage_blocks/silicon' }, count: 1 },
            { type: 'neoforge:energy', io: 'input', fe_per_tick: 100000 },
            { type: 'minecraft:fluid', io: 'input', fluid: { fluid: 'minecraft:lava' }, amount: 1000 },
            { type: 'minecraft:item', io: 'output', stack: { id: 'appliedcreate:advanced_stress_processor', count: 10 } }
        ],
        outputs: [
            { type: 'item', stack: { id: 'appliedcreate:advanced_stress_processor', count: 10 } }
        ]
    }).id('aenx:ca_advanced_stress_processor_lava')

    // ── advanced_stress_processor / 硫酸 500 mB -> 24 个 ──
    event.custom({
        type: 'mmcr:machine_recipe',
        recipe_pool: 'aenx:circuit_assembler',
        tick_time: 100,
        parallelized: true,
        max_threads: 16,
        requirements: [
            { type: 'minecraft:item', io: 'input', item: { item: 'create:brass_block' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { item: 'create:blaze_cake' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { tag: 'c:storage_blocks/silicon' }, count: 1 },
            { type: 'neoforge:energy', io: 'input', fe_per_tick: 100000 },
            { type: 'mekanism:chemical', io: 'input', id: 'mekanism:sulfuric_acid', amount: 500 },
            { type: 'minecraft:item', io: 'output', stack: { id: 'appliedcreate:advanced_stress_processor', count: 24 } }
        ],
        outputs: [
            { type: 'item', stack: { id: 'appliedcreate:advanced_stress_processor', count: 24 } }
        ]
    }).id('aenx:ca_advanced_stress_processor_sulfuric_acid')

    // ── advanced_stress_processor / 星云以太 500 mB -> 100 个 ──
    event.custom({
        type: 'mmcr:machine_recipe',
        recipe_pool: 'aenx:circuit_assembler',
        tick_time: 100,
        parallelized: true,
        max_threads: 16,
        requirements: [
            { type: 'minecraft:item', io: 'input', item: { item: 'create:brass_block' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { item: 'create:blaze_cake' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { tag: 'c:storage_blocks/silicon' }, count: 1 },
            { type: 'neoforge:energy', io: 'input', fe_per_tick: 100000 },
            { type: 'mekanism:chemical', io: 'input', id: 'mekanism_utilities:astral_ether', amount: 500 },
            { type: 'minecraft:item', io: 'output', stack: { id: 'appliedcreate:advanced_stress_processor', count: 100 } }
        ],
        outputs: [
            { type: 'item', stack: { id: 'appliedcreate:advanced_stress_processor', count: 100 } }
        ]
    }).id('aenx:ca_advanced_stress_processor_astral_ether')

    // ── stress_processor / 岩浆 1000 mB -> 10 个 ──
    event.custom({
        type: 'mmcr:machine_recipe',
        recipe_pool: 'aenx:circuit_assembler',
        tick_time: 100,
        parallelized: true,
        max_threads: 16,
        requirements: [
            { type: 'minecraft:item', io: 'input', item: { item: 'create:andesite_alloy_block' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { item: 'create:blaze_cake' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { tag: 'c:storage_blocks/silicon' }, count: 1 },
            { type: 'neoforge:energy', io: 'input', fe_per_tick: 100000 },
            { type: 'minecraft:fluid', io: 'input', fluid: { fluid: 'minecraft:lava' }, amount: 1000 },
            { type: 'minecraft:item', io: 'output', stack: { id: 'appliedcreate:stress_processor', count: 10 } }
        ],
        outputs: [
            { type: 'item', stack: { id: 'appliedcreate:stress_processor', count: 10 } }
        ]
    }).id('aenx:ca_stress_processor_lava')

    // ── stress_processor / 硫酸 500 mB -> 24 个 ──
    event.custom({
        type: 'mmcr:machine_recipe',
        recipe_pool: 'aenx:circuit_assembler',
        tick_time: 100,
        parallelized: true,
        max_threads: 16,
        requirements: [
            { type: 'minecraft:item', io: 'input', item: { item: 'create:andesite_alloy_block' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { item: 'create:blaze_cake' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { tag: 'c:storage_blocks/silicon' }, count: 1 },
            { type: 'neoforge:energy', io: 'input', fe_per_tick: 100000 },
            { type: 'mekanism:chemical', io: 'input', id: 'mekanism:sulfuric_acid', amount: 500 },
            { type: 'minecraft:item', io: 'output', stack: { id: 'appliedcreate:stress_processor', count: 24 } }
        ],
        outputs: [
            { type: 'item', stack: { id: 'appliedcreate:stress_processor', count: 24 } }
        ]
    }).id('aenx:ca_stress_processor_sulfuric_acid')

    // ── stress_processor / 星云以太 500 mB -> 100 个 ──
    event.custom({
        type: 'mmcr:machine_recipe',
        recipe_pool: 'aenx:circuit_assembler',
        tick_time: 100,
        parallelized: true,
        max_threads: 16,
        requirements: [
            { type: 'minecraft:item', io: 'input', item: { item: 'create:andesite_alloy_block' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { item: 'create:blaze_cake' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { tag: 'c:storage_blocks/silicon' }, count: 1 },
            { type: 'neoforge:energy', io: 'input', fe_per_tick: 100000 },
            { type: 'mekanism:chemical', io: 'input', id: 'mekanism_utilities:astral_ether', amount: 500 },
            { type: 'minecraft:item', io: 'output', stack: { id: 'appliedcreate:stress_processor', count: 100 } }
        ],
        outputs: [
            { type: 'item', stack: { id: 'appliedcreate:stress_processor', count: 100 } }
        ]
    }).id('aenx:ca_stress_processor_astral_ether')
})
