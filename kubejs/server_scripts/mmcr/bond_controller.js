MMCREvents.server(event => {
    const api = event.getAPI()
    const structure = event.createStructure("aenx:chemical_bond_manipulator")
        .pattern("AAAAAAAAA", "X       X", "X       X", "X       X", "X       X", "X       X", "X       X", "X       X", "X       X", "X       X", "X       X", "X       X", "X       X", "X       X", "X       X", "X       X", "X       X", "X       X", "AAAAAAAAA", "B       D", "         ", "         ", "         ", "         ", "         ", "         ", "         ", "         ", "         ", "         ", "         ", "         ", "         ", "         ", "         ", "         ", "         ")
        .pattern("AEEEEEEEA", "         ", "         ", "         ", "         ", "         ", "         ", "         ", "         ", "         ", "         ", "         ", "         ", "         ", "         ", "         ", "         ", "         ", "AFF   FFA", "         ", "         ", "         ", "         ", "         ", "         ", "         ", "         ", "         ", "         ", "         ", "         ", "         ", "         ", "         ", "         ", "         ", "         ")
        .pattern("AEEEEEEEA", "    G    ", "         ", "         ", "         ", "  H      ", "  II     ", "   II    ", "    JJ   ", "     JJ  ", "      H  ", "         ", "         ", "  K      ", "  LL     ", "   LL    ", "    MM   ", "     MM  ", "AFFFFFFFA", "         ", "         ", "  N      ", "  NJ     ", "   JJ    ", "    JJ   ", "     JJ  ", "      H  ", "         ", "         ", "  L      ", "  LL     ", "   LL    ", "    LL   ", "     LK  ", "      M  ", "      M  ", "      M  ")
        .pattern("AEEEEEEEA", " NNGGGKK ", "    G    ", "         ", "  H      ", "  N      ", "         ", "         ", "         ", "         ", "      H  ", "      H  ", "  K      ", "  L      ", "         ", "         ", "         ", "         ", "A F   F A", "      M  ", "  I      ", "  N      ", "         ", "         ", "         ", "         ", "      H  ", "      H  ", "  K      ", "  L      ", "         ", "         ", "         ", "         ", "         ", "         ", "         ")
        .pattern("AEEEEEEEA", " NGGGGGL ", "  NGGGL  ", "  N C K  ", "  N   K  ", "         ", "         ", "         ", "         ", "         ", "         ", "  K   H  ", "  K   H  ", "         ", "         ", "         ", "         ", "         ", "A F   F A", "  I   M  ", "  I   M  ", "         ", "         ", "         ", "         ", "         ", "         ", "  K   H  ", "  K   H  ", "         ", "         ", "         ", "         ", "         ", "         ", "         ", "         ")
        .pattern("AEEEEEEEA", " NNGGGML ", "    G    ", "         ", "      K  ", "      K  ", "         ", "         ", "         ", "         ", "  K      ", "  K      ", "      N  ", "      N  ", "         ", "         ", "         ", "         ", "A F   F A", "  I      ", "      M  ", "      O  ", "         ", "         ", "         ", "         ", "  K      ", "  K      ", "      H  ", "      H  ", "         ", "         ", "         ", "         ", "         ", "         ", "         ")
        .pattern("AEEEEEEEA", "    G    ", "         ", "         ", "         ", "      L  ", "     MM  ", "    MM   ", "   OO    ", "  KK     ", "  K      ", "         ", "         ", "      N  ", "     NJ  ", "    NH   ", "   NH    ", "  NH     ", "AFFFFFFFA", "         ", "         ", "      O  ", "     OO  ", "    OO   ", "   OO    ", "  KO     ", "  K      ", "         ", "         ", "      H  ", "     NH  ", "    NN   ", "   NN    ", "  NN     ", "  H      ", "  J      ", "  J      ")
        .pattern("AEEEEEEEA", "         ", "         ", "         ", "         ", "         ", "         ", "         ", "         ", "         ", "         ", "         ", "         ", "         ", "         ", "         ", "         ", "         ", "AFF   FFA", "         ", "         ", "         ", "         ", "         ", "         ", "         ", "         ", "         ", "         ", "         ", "         ", "         ", "         ", "         ", "         ", "         ", "         ")
        .pattern("AAAAAAAAA", "X       X", "X       X", "X       X", "X       X", "X       X", "X       X", "X       X", "X       X", "X       X", "X       X", "X       X", "X       X", "X       X", "X       X", "X       X", "X       X", "X       X", "AAAAAAAAA", "P       Q", "         ", "         ", "         ", "         ", "         ", "         ", "         ", "         ", "         ", "         ", "         ", "         ", "         ", "         ", "         ", "         ", "         ")
        .set('X', api.state('ae2ts:shimmering_support[level=0]'))
        .set('A', api.block('mekanism:sps_casing'))
        .set('B', api.state('molecularmanipulator:computation_crystal_pylon[facing=south]'))
        .set('D', api.state('molecularmanipulator:computation_crystal_pylon[facing=north]'))
        .set('E', api.block('createmoremachines:end_casing'))
        .set('F', api.block('ae2ts:space_constraint_cube'))
        .set('G', api.anyOf(
            api.block('mekanism_incomparable:ultimate_control_matrix'),
            api.anyOfItemInput(),
            api.anyOfItemOutput(),
            api.anyOfEnergyInput(),
            api.parallelControllers(),
            api.factoryController(),
            api.anyOfFluidInput(),
            api.anyOfFluidOutput(),
            api.anyOfChemicalPorts(),
        ))
        .set('H', api.state('molecularmanipulator:omni_computation_glass[facing=west]'))
        .set('I', api.state('molecularmanipulator:omni_computation_glass[facing=east]'))
        .set('J', api.state('molecularmanipulator:omni_computation_glass[facing=south]'))
        .set('K', api.state('molecularmanipulator:molecular_center_glass[facing=east]'))
        .set('L', api.state('molecularmanipulator:molecular_center_glass[facing=south]'))
        .set('M', api.state('molecularmanipulator:molecular_center_glass[facing=west]'))
        .set('N', api.state('molecularmanipulator:omni_computation_glass[facing=north]'))
        .set('O', api.state('molecularmanipulator:molecular_center_glass[facing=north]'))
        .set('P', api.state('molecularmanipulator:computation_crystal_pylon[facing=west]'))
        .set('Q', api.state('molecularmanipulator:computation_crystal_pylon[facing=east]'))
        .controller('C')
        .build()
})


// ============================================================
//  化学键操纵者：化合物 -> 单质/元素
//  输入/输出量按每 1 份 = 1000 mB 写；水按真实计量 2H + O。
// ============================================================
ServerEvents.recipes(event => {
    const POOL = 'aenx:chemical_bond_manipulator'
    const ENERGY = 500000

    function chemOut(id, amount) {
        return { type: 'mekanism:chemical', io: 'output', id: id, amount: amount }
    }
    function itemOut(id, count) {
        return { type: 'minecraft:item', io: 'output', stack: { id: id, count: count || 1 } }
    }
    function chemIn(id, amount) {
        return { type: 'mekanism:chemical', io: 'input', id: id, amount: amount }
    }
    function itemIn(id, count) {
        return { type: 'minecraft:item', io: 'input', item: { item: id }, count: count || 1 }
    }
    function fluidIn(id, amount) {
        return { type: 'minecraft:fluid', io: 'input', fluid: { fluid: id }, amount: amount }
    }
    function add(name, inputs, outputs) {
        const requirements = inputs.concat([{ type: 'neoforge:energy', io: 'input', fe_per_tick: ENERGY }])
        const result = []
        for (const out of outputs) {
            requirements.push(out)
            if (out.type === 'mekanism:chemical') {
                result.push({ type: 'mekanism:chemical', id: out.id, amount: out.amount })
            } else if (out.type === 'minecraft:item') {
                result.push({ type: 'item', stack: out.stack })
            }
        }
        event.custom({
            type: 'mmcr:machine_recipe',
            recipe_pool: POOL,
            tick_time: 20,
            parallelized: false,
            requirements: requirements,
            outputs: result
        }).id('aenx:bond/' + name)
    }

    // 水 H2O -> 2H + O（按正确计量）
    add('water', [fluidIn('minecraft:water', 1000)], [
        chemOut('mekanism:hydrogen', 2000),
        chemOut('mekanism:oxygen', 1000)
    ])
    add('water_vapor', [chemIn('mekanism:water_vapor', 1000)], [
        chemOut('mekanism:hydrogen', 2000),
        chemOut('mekanism:oxygen', 1000)
    ])

    // NaCl -> Na + Cl
    add('salt', [itemIn('mekanism:salt', 1)], [
        chemOut('mekanism:sodium', 1000),
        chemOut('mekanism:chlorine', 1000)
    ])
    add('brine', [chemIn('mekanism:brine', 1000)], [
        chemOut('mekanism:sodium', 1000),
        chemOut('mekanism:chlorine', 1000)
    ])

    // UF6 -> 6 HF + U
    add('uranium_hexafluoride', [chemIn('mekanism:uranium_hexafluoride', 1000)], [
        chemOut('mekanism:hydrofluoric_acid', 6000),
        chemOut('evolvedmekanism:uranium', 1000)
    ])

    // HCl -> H + Cl
    add('hydrogen_chloride', [chemIn('mekanism:hydrogen_chloride', 1000)], [
        chemOut('mekanism:hydrogen', 1000),
        chemOut('mekanism:chlorine', 1000)
    ])

    // 有机物：糖 C6H12O6
    add('sugar', [itemIn('minecraft:sugar', 1)], [
        chemOut('mekanism:carbon', 6000),
        chemOut('mekanism:hydrogen', 12000),
        chemOut('mekanism:oxygen', 6000)
    ])

    // 纤维素近似 C6H10O5
    add('cellulose', [itemIn('minecraft:wheat', 1)], [
        chemOut('mekanism:carbon', 6000),
        chemOut('mekanism:hydrogen', 10000),
        chemOut('mekanism:oxygen', 5000)
    ])

    // 木炭/煤炭主要成分 -> 碳
    add('charcoal', [itemIn('minecraft:charcoal', 1)], [
        chemOut('mekanism:carbon', 1000)
    ])

    // 铀氧化物 -> 铀 + 氧
    add('uranium_oxide', [chemIn('mekanism:uranium_oxide', 1000)], [
        chemOut('evolvedmekanism:uranium', 1000),
        chemOut('mekanism:oxygen', 1000)
    ])
})
