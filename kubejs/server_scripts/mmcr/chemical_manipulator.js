MMCREvents.server(event => {
    const api = event.getAPI()
    const structure = event.createStructure("aenx:chemical_manipulator")
        .pattern("AA         AA", "             ", "             ", "             ", "             ", "             ", "             ", "             ", "             ", "             ", "             ", "             ", "             ", "             ", "             ", "             ", "             ", "             ")
        .pattern("AAA       AAA", " AA       AA ", "             ", "             ", "             ", "             ", "             ", "             ", "             ", "             ", "             ", "             ", "             ", "             ", "             ", "             ", "             ", "             ")
        .pattern(" AAAAAAAAAAA ", " AABBBBBBBAA ", "  XXDDDDDXX  ", "  EXXDDDXXF  ", "  GEXXHXXFG  ", "  IEXJJJXFI  ", "   EXJJJXF   ", "   EXJJJXF   ", "   EXJJJXF   ", "   EXJJJXF   ", "   EXJJJXF   ", "   EXJJJXF   ", "   EXJJJXF   ", "   EXJJJXF   ", "   EXJJJXF   ", "   EXXXXXF   ", "  EXXXXXXXF  ", "             ")
        .pattern("  AKKKKKKKA  ", "  LMMMMMMMN  ", "  XXXXXXXXX  ", "  XXOOOOOXX  ", "  EX     XF  ", "  EX     XF  ", "  EX     XF  ", "  EX     XF  ", "  EX     XF  ", "  EX     XF  ", "  EX     XF  ", "  EX     XF  ", "  EX     XF  ", "  EX     XF  ", "  EX     XF  ", "  EX     XF  ", "  XXJJJJJXX  ", "   P     P   ")
        .pattern("  AKKKKKKKA  ", "  LMMMMMMMN  ", "  DXXXXXXXD  ", "  XOQOOOQOX  ", "  X  RRR  X  ", "  X  RRR  X  ", "  X  RRR  X  ", "  X  RRR  X  ", "  X  RRR  X  ", "  X  RRR  X  ", "  X  RRR  X  ", "  X  RRR  X  ", "  X  RRR  X  ", "  X  RRR  X  ", "  X  RRR  X  ", "  X  RRR  X  ", "  XJJJJJJJX  ", "             ")
        .pattern("  AKKKKKKKA  ", "  LMMMMMMMN  ", "  DXXXXXXXD  ", "  DOOOOOOOD  ", "  X RS  R X  ", "  J R S R J  ", "  J R  SR J  ", "  J R   R J  ", "  J RS  R J  ", "  J R S R J  ", "  J R  SR J  ", "  J R   R J  ", "  J R S R J  ", "  J R  SR J  ", "  J R   R J  ", "  X RT  R X  ", "  XJJJJJJJX  ", "             ")
        .pattern("  AKKKKKKKA  ", "  LMMMMMMMN  ", "  DXXXXXXXD  ", "  DOOOOOOOD  ", "  H R   R H  ", "  J R   R J  ", "  J R   R J  ", "  J RS SR J  ", "  J R   R J  ", "  J R   R J  ", "  J R   R J  ", "  J RS SR J  ", "  J R   R J  ", "  J R   R J  ", "  J RS SR J  ", "  X R   R X  ", "  XJJJJJJJX  ", "             ")
        .pattern("  AKKKKKKKA  ", "  LMMMMMMMN  ", "  DXXXXXXXD  ", "  DOOOOOOOD  ", "  X R  SR X  ", "  J R S R J  ", "  J RS  R J  ", "  J R   R J  ", "  J R  SR J  ", "  J R S R J  ", "  J RS  R J  ", "  J R   R J  ", "  J R  SR J  ", "  J R S R J  ", "  J R   R J  ", "  X R  TR X  ", "  XJJJJJJJX  ", "             ")
        .pattern("  AKKKKKKKA  ", "  LMMMMMMMN  ", "  DXXXXXXXD  ", "  XOQOOOQOX  ", "  X  RRR  X  ", "  X  RRR  X  ", "  X  RRR  X  ", "  X  RRR  X  ", "  X  RRR  X  ", "  X  RRR  X  ", "  X  RRR  X  ", "  X  RRR  X  ", "  X  RRR  X  ", "  X  RRR  X  ", "  X  RRR  X  ", "  X  RRR  X  ", "  XJJJJJJJX  ", "             ")
        .pattern("  AKKKKKKKA  ", "  LMMMMMMMN  ", "  XXXXXXXXX  ", "  XXOOOOOXX  ", "  UX     XV  ", "  UX     XV  ", "  UX     XV  ", "  UX     XV  ", "  UX     XV  ", "  UX     XV  ", "  UX     XV  ", "  UX     XV  ", "  UX     XV  ", "  UX     XV  ", "  UX     XV  ", "  UX     XV  ", "  XXJJJJJXX  ", "   P     P   ")
        .pattern(" AAAAAAAAAAA ", " AAAADDDAAAA ", "  XXDDCDDXX  ", "  UXXDDDXXV  ", "  WUXXHXXVW  ", "  IUXJJJXVI  ", "   UXJJJXV   ", "   UXJJJXV   ", "   UXJJJXV   ", "   UXJJJXV   ", "   UXJJJXV   ", "   UXJJJXV   ", "   UXJJJXV   ", "   UXJJJXV   ", "   UXJJJXV   ", "   UXXXXXV   ", "  UXXXXXXXV  ", "             ")
        .pattern("AAA       AAA", " AA       AA ", "             ", "             ", "             ", "             ", "             ", "             ", "             ", "             ", "             ", "             ", "             ", "             ", "             ", "             ", "             ", "             ")
        .pattern("AA         AA", "             ", "             ", "             ", "             ", "             ", "             ", "             ", "             ", "             ", "             ", "             ", "             ", "             ", "             ", "             ", "             ", "             ")
        .set('X', api.block('mekanism:thermal_evaporation_block'))
        .set('A', api.block('createmoremachines:netherite_casing'))
        .set('B', api.state('alloyed:steel_bars[east=true,north=false,south=true,waterlogged=false,west=true]'))
        .set('D', api.anyOf(
            api.block('mekanism_incomparable:advanced_control_matrix'),
            api.anyOfItemInput(),
            api.anyOfItemOutput(),
            api.anyOfEnergyInput(),
            api.parallelControllers(),
            api.factoryController(),
            api.anyOfFluidInput(),
            api.anyOfFluidOutput(),
            api.anyOfChemicalPorts(),
        ))
        .set('E', api.block('mekanism:pressure_disperser'))
        .set('F', api.block('mekanismgenerators:turbine_casing'))
        .set('G', api.block('mekanismgenerators:turbine_valve'))
        .set('H', api.block('mekanism:thermal_evaporation_valve'))
        .set('I', api.state('mekanism:supercharged_coil[facing=up,fluid_logged=empty]'))
        .set('J', api.block('mekanism:structural_glass'))
        .set('K', api.block('mekanism:ultimate_induction_cell'))
        .set('L', api.state('alloyed:steel_bars[east=true,north=true,south=true,waterlogged=false,west=false]'))
        .set('M', api.block('mekanism:ultimate_induction_provider'))
        .set('N', api.state('alloyed:steel_bars[east=false,north=true,south=true,waterlogged=false,west=true]'))
        .set('O', api.block('mekanismgenerators:fission_reactor_casing'))
        .set('P', api.state('mekltgt:voltage_drop_probe[facing=up,fluid_logged=empty]'))
        .set('Q', api.state('mekanismgenerators:fission_reactor_port[mode=input]'))
        .set('R', api.block('ae2:quartz_glass'))
        .set('S', api.state('mekanismgenerators:fission_fuel_assembly[fluid_logged=empty]'))
        .set('T', api.state('mekanismgenerators:control_rod_assembly[fluid_logged=empty]'))
        .set('U', api.state('mekanism:superheating_element[active=false]'))
        .set('V', api.block('mekanism:boiler_casing'))
        .set('W', api.state('mekanism:boiler_valve[mode=input]'))
        .controller('C')
        .build()
})


// ============================================================
//  化学产业链中枢配方
// ============================================================
ServerEvents.recipes(event => {

    // 高阶铀燃料：中子锭 / 钠克达锭变体优先生效
    // neutron 变体优先，其次 naquadah，最后基础配方
    event.custom({
        type: 'mmcr:machine_recipe',
        recipe_pool: 'aenx:chemical_manipulator',
        tick_time: 20,
        parallelized: false,
        requirements: [
            { type: 'minecraft:item', io: 'input', item: { item: 'mekanism:ingot_uranium' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { item: 'mekanism:fluorite_gem' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { item: 'mekanism:dust_sulfur' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { item: 'mekanism_extras:ingot_naquadah' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { item: 'avaritia:neutron_ingot' }, count: 1 },
            { type: 'neoforge:energy', io: 'input', fe_per_tick: 500000 },
            { type: 'mekanism:chemical', io: 'output', id: 'mekanism:fissile_fuel', amount: 20000 }
        ],
        outputs: [
            { type: 'mekanism:chemical', id: 'mekanism:fissile_fuel', amount: 20000 }
        ]
    }).id('aenx:chemical_manipulator/fissile_fuel_neutron')

    event.custom({
        type: 'mmcr:machine_recipe',
        recipe_pool: 'aenx:chemical_manipulator',
        tick_time: 20,
        parallelized: false,
        requirements: [
            { type: 'minecraft:item', io: 'input', item: { item: 'mekanism:ingot_uranium' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { item: 'mekanism:fluorite_gem' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { item: 'mekanism:dust_sulfur' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { item: 'mekanism_extras:ingot_naquadah' }, count: 1 },
            { type: 'neoforge:energy', io: 'input', fe_per_tick: 500000 },
            { type: 'mekanism:chemical', io: 'output', id: 'mekanism:fissile_fuel', amount: 5000 }
        ],
        outputs: [
            { type: 'mekanism:chemical', id: 'mekanism:fissile_fuel', amount: 5000 }
        ]
    }).id('aenx:chemical_manipulator/fissile_fuel_naquadah')

    event.custom({
        type: 'mmcr:machine_recipe',
        recipe_pool: 'aenx:chemical_manipulator',
        tick_time: 20,
        parallelized: false,
        requirements: [
            { type: 'minecraft:item', io: 'input', item: { item: 'mekanism:ingot_uranium' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { item: 'mekanism:fluorite_gem' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { item: 'mekanism:dust_sulfur' }, count: 1 },
            { type: 'neoforge:energy', io: 'input', fe_per_tick: 500000 },
            { type: 'mekanism:chemical', io: 'output', id: 'mekanism:fissile_fuel', amount: 1000 }
        ],
        outputs: [
            { type: 'mekanism:chemical', id: 'mekanism:fissile_fuel', amount: 1000 }
        ]
    }).id('aenx:chemical_manipulator/fissile_fuel_base')

    // 王水：额外己二酸变体优先
    event.custom({
        type: 'mmcr:machine_recipe',
        recipe_pool: 'aenx:chemical_manipulator',
        tick_time: 20,
        parallelized: false,
        requirements: [
            { type: 'minecraft:fluid', io: 'input', fluid: { fluid: 'mekanismelements:compressed_air' }, amount: 1000 },
            { type: 'minecraft:item', io: 'input', item: { item: 'mekanism:salt' }, count: 1 },
            { type: 'minecraft:fluid', io: 'input', fluid: { fluid: 'mekanism:heavy_water' }, amount: 1000 },
            { type: 'minecraft:item', io: 'input', item: { item: 'mekanism:dust_charcoal' }, count: 1 },
            { type: 'mekanism:chemical', io: 'input', id: 'mekanism_utilities:adipic_acid', amount: 100 },
            { type: 'neoforge:energy', io: 'input', fe_per_tick: 500000 },
            { type: 'mekanism:chemical', io: 'output', id: 'mekanismelements:aqua_regia', amount: 5000 }
        ],
        outputs: [
            { type: 'mekanism:chemical', id: 'mekanismelements:aqua_regia', amount: 5000 }
        ]
    }).id('aenx:chemical_manipulator/aqua_regia_adipic')

    event.custom({
        type: 'mmcr:machine_recipe',
        recipe_pool: 'aenx:chemical_manipulator',
        tick_time: 20,
        parallelized: false,
        requirements: [
            { type: 'minecraft:fluid', io: 'input', fluid: { fluid: 'mekanismelements:compressed_air' }, amount: 1000 },
            { type: 'minecraft:item', io: 'input', item: { item: 'mekanism:salt' }, count: 1 },
            { type: 'minecraft:fluid', io: 'input', fluid: { fluid: 'mekanism:heavy_water' }, amount: 1000 },
            { type: 'minecraft:item', io: 'input', item: { item: 'mekanism:dust_charcoal' }, count: 1 },
            { type: 'neoforge:energy', io: 'input', fe_per_tick: 500000 },
            { type: 'mekanism:chemical', io: 'output', id: 'mekanismelements:aqua_regia', amount: 1000 }
        ],
        outputs: [
            { type: 'mekanism:chemical', id: 'mekanismelements:aqua_regia', amount: 1000 }
        ]
    }).id('aenx:chemical_manipulator/aqua_regia_base')
})
