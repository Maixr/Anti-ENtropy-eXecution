MMCREvents.server(event => {
    const api = event.getAPI()
    const structure = event.createStructure("aenx:anti_entropy_ide")
        .pattern("        AAAAAAA       ", "        BDDBDDB       ", "        BDDBDDB       ", "        EFFFFFG       ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ")
        .pattern("        AAAAAAA       ", "        DHHBHHD       ", "        DHHBHHD       ", "        IBBBBBJ       ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ")
        .pattern("        AAAAAAA       ", "        DHHBHHD       ", "        DHHBHHD       ", "        IBBBBBJ       ", "          KKK         ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ")
        .pattern("        AAAAAAA       ", "        DHHBHHD       ", "        DHHBHHD       ", "        IBBBBBJ       ", "          KKK         ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ")
        .pattern("        AAAAAAA       ", "        DHHBHHD       ", "        DHHBHHD       ", "        IBBBBBJ       ", "          KLK         ", "           M          ", "           M          ", "        N  M  N       ", "        OPPQPPR       ", "        S  M  S       ", "           M          ", "           M          ", "           M          ", "        N  M  N       ", "        OPPQPPR       ", "        S  M  S       ", "           M          ", "           M          ", "           M          ", "        N  M  N       ", "        OPPQPPR       ", "        S  M  S       ", "           M          ", "           M          ", "           S          ")
        .pattern("      XXAAAAAAAXX     ", "      XXDHHBHHDXX     ", "      XXDHHBHHDXX     ", "      XXIBBBBBJXX     ", "      XX  KKK  XX     ", "      XX       XX     ", "      XX       XX     ", "      XX       XX     ", "        T     T       ", "                      ", "                      ", "                      ", "                      ", "                      ", "        T     T       ", "                      ", "                      ", "                      ", "                      ", "                      ", "        T     T       ", "                      ", "                      ", "                      ", "                      ")
        .pattern("     XXXAAAAAAAXXX    ", "     XXXBUUBUUBXXX    ", "     XXXBUVBVUBXXX    ", "     XXXIBBBBBJXXX    ", "     XXX       XXX    ", "     XXX       XXX    ", "     XXX       XXX    ", "     XWX       XWX    ", "        T     T       ", "                      ", "                      ", "                      ", "                      ", "                      ", "        T     T       ", "                      ", "                      ", "                      ", "                      ", "                      ", "        T     T       ", "                      ", "                      ", "                      ", "                      ")
        .pattern("    XXXXYZZZZZYXXXX   ", "    XXXXa  a  aXXXX   ", "    XXXXa  a  aXXXX   ", "    XXXXYZZZZZYXXXX   ", "    XXXX  ccc  XXXX   ", "    XXXX       XXXX   ", "    XXXX  UUU  XXXX   ", "    XWWXd     dXWWX   ", "      OPe ccc fPR     ", "      M g     g M     ", "      M   UUU   M     ", "      M         M     ", "      M   ccc   M     ", "      M d     d M     ", "      OPe UUU fPR     ", "      M g     g M     ", "      M   ccc   M     ", "      M         M     ", "      M   UUU   M     ", "      M d     d M     ", "      OPe ccc fPR     ", "      M g     g M     ", "      M   UUU   M     ", "      M         M     ", "      S   ccc   S     ")
        .pattern("    XhXhijjjjjiXhXh   ", "    XhXhi     iXhXh   ", "    XhXhi     iXhXh   ", "    XhXhi  k  iXhXh   ", "    XhXhlmmmmmlXhXh   ", "    XhXh     c XhXh   ", "    XhXh U n   XhXh   ", "    XhXh     U XhXh   ", "      T  c      T     ", "             c        ", "         U n          ", "             U        ", "         c            ", "             c        ", "      T  U n    T     ", "             U        ", "         c            ", "             c        ", "         U n          ", "             U        ", "      T  c      T     ", "             c        ", "         U n          ", "             U        ", "         c            ")
        .pattern(" oooojjjppqqqpppppooo ", "  oooooo  DDD  ooooo  ", "   ooooo  DDD  oooo   ", "    oooo  DDD  ooo    ", "     rrImmsssmmJrr    ", "        U     c       ", "                      ", "        c     U       ", "      T         T     ", "        U     c       ", "                      ", "        c     U       ", "                      ", "        U     c       ", "      T         T     ", "        c     U       ", "                      ", "        U     c       ", "                      ", "        c     U       ", "      T         T     ", "        U     c       ", "                      ", "        c     U       ", "                      ")
        .pattern("ooooopppppqqqpppppoooo", " oooottt  DDD  tttooo ", "  oootut  vwx  tutoo  ", "   oottt  DDD  ttto   ", "     rrImmsssmmJrr    ", "        Uy z  c       ", "                      ", "        c    0U       ", "      T         T     ", "        Uy    c       ", "                      ", "        c    0U       ", "                      ", "        Uy    c       ", "      T         T     ", "        c    0U       ", "                      ", "        Uy    c       ", "                      ", "        c    0U       ", "      T         T     ", "        Uy    c       ", "                      ", "        c    0U       ", "                      ")
        .pattern(" oooojjjppqqqpppppooo ", "  oooooo  DDD  ooooo  ", "   ooo1o  DDD  o1oo   ", "    oooo  DDD  ooo    ", "     rrImmsssmmJrr    ", "        U     c       ", "                      ", "        c     U       ", "      T         T     ", "        U     c       ", "                      ", "        c     U       ", "                      ", "        U     c       ", "      T         T     ", "        c     U       ", "                      ", "        U     c       ", "                      ", "        c     U       ", "      T         T     ", "        U     c       ", "                      ", "        c     U       ", "                      ")
        .pattern("   23333ijjjjji33334  ", "        i     i       ", "        i     i       ", "        i     i       ", "        lmmmmml       ", "         U            ", "             c        ", "      N  c      N     ", "      5    6 U  5     ", "      S  U      S     ", "             c        ", "         c            ", "           6 U        ", "      N  U      N     ", "      5      c  5     ", "      S  c      S     ", "           6 U        ", "         U            ", "             c        ", "      N  c      N     ", "      5    6 U  5     ", "      S  U      S     ", "             c        ", "         c            ", "           6 U        ")
        .pattern("    KK7K899999一K7KK   ", "                      ", "                      ", "                      ", "          UUU         ", "                      ", "          ccc         ", "                      ", "          UUU         ", "                      ", "          ccc         ", "                      ", "          UUU         ", "                      ", "          ccc         ", "                      ", "          UUU         ", "                      ", "          ccc         ", "                      ", "          UUU         ", "                      ", "          ccc         ", "                      ", "          UUU         ")
        .pattern("   丁 K7丁899999一丁7K 丁  ", "   丁   丁       丁   丁  ", "   丁   丁       丁   丁  ", "   丂   丁       丁   丂  ", "       丁       丁      ", "       丁       丁      ", "       七       七      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ")
        .pattern("     KK7899999一7KK    ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ")
        .pattern("    丁 K7899999一7K 丁   ", "    丁      丄      丁   ", "    丁      C      丁   ", "    丂             丂   ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ")
        .pattern("      K7899999一7K     ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ")
        .pattern("     丁 K丅99999丆K 丁    ", "     丁           丁    ", "     丁           丁    ", "     丂           丂    ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ")
        .pattern("       K丅99999丆K      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ")
        .pattern("       K万丈三三三丈上K      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ", "                      ")
        .set('X', api.block('ae2:sky_stone_block'))
        .set('A', api.block('neoecoprototype:simplify_green_aluminum_casing'))
        .set('B', api.block('ae2:sky_stone_brick'))
        .set('D', api.block('ae2:quartz_glass'))
        .set('E', api.state('ae2:fluix_stairs[facing=south,half=bottom,shape=outer_left,waterlogged=false]'))
        .set('F', api.state('ae2:fluix_stairs[facing=south,half=bottom,shape=straight,waterlogged=false]'))
        .set('G', api.state('ae2:fluix_stairs[facing=south,half=bottom,shape=outer_right,waterlogged=false]'))
        .set('H', api.state('ae2:256k_crafting_storage[formed=true,powered=false]'))
        .set('I', api.state('ae2:fluix_stairs[facing=east,half=bottom,shape=straight,waterlogged=false]'))
        .set('J', api.state('ae2:fluix_stairs[facing=west,half=bottom,shape=straight,waterlogged=false]'))
        .set('K', api.state('ae2:quartz_pillar_slab[type=bottom,waterlogged=false]'))
        .set('L', api.state('ae2:quartz_pillar_slab[type=double,waterlogged=false]'))
        .set('M', api.state('ae2:sky_stone_wall[east=none,north=none,south=none,up=true,waterlogged=false,west=none]'))
        .set('N', api.state('ae2:quartz_fixture[facing=down,odd=true,waterlogged=false]'))
        .set('O', api.state('ae2:sky_stone_wall[east=low,north=none,south=low,up=true,waterlogged=false,west=none]'))
        .set('P', api.state('ae2:sky_stone_wall[east=low,north=none,south=none,up=false,waterlogged=false,west=low]'))
        .set('Q', api.state('ae2:sky_stone_wall[east=low,north=none,south=none,up=true,waterlogged=false,west=low]'))
        .set('R', api.state('ae2:sky_stone_wall[east=none,north=none,south=low,up=true,waterlogged=false,west=low]'))
        .set('S', api.state('ae2:quartz_fixture[facing=up,odd=true,waterlogged=false]'))
        .set('T', api.state('ae2:sky_stone_wall[east=none,north=low,south=low,up=false,waterlogged=false,west=none]'))
        .set('U', api.block('ae2:interface'))
        .set('V', api.block('ae2:energy_acceptor'))
        .set('W', api.state('ae2:energy_cell[fullness=0]'))
        .set('Y', api.state('extendedae:assembler_matrix_frame[formed=false,powered=false,shape=block]'))
        .set('Z', api.state('extendedae:assembler_matrix_frame[formed=false,powered=false,shape=column_z]'))
        .set('a', api.state('extendedae:assembler_matrix_frame[formed=false,powered=false,shape=column_y]'))
        .set('c', api.state('ae2:pattern_provider[push_direction=all]'))
        .set('d', api.state('ae2:quartz_fixture[facing=down,odd=false,waterlogged=false]'))
        .set('e', api.state('ae2:sky_stone_wall[east=none,north=low,south=none,up=true,waterlogged=false,west=low]'))
        .set('f', api.state('ae2:sky_stone_wall[east=low,north=low,south=none,up=true,waterlogged=false,west=none]'))
        .set('g', api.state('ae2:quartz_fixture[facing=up,odd=false,waterlogged=false]'))
        .set('h', api.block('megacells:sky_steel_block'))
        .set('i', api.state('ae2:spatial_pylon[powered_on=false]'))
        .set('j', api.state('ae2:quartz_pillar[axis=x]'))
        .set('k', api.state('ae2:quartz_fixture[facing=east,odd=false,waterlogged=false]'))
        .set('l', api.block('ae2:sky_stone_tank'))
        .set('m', api.state('minecraft:smooth_quartz_slab[type=bottom,waterlogged=false]'))
        .set('n', api.state('ae2:quartz_fixture[facing=east,odd=true,waterlogged=false]'))
        .set('o', api.block('mmcr:basic_casing'))
        .set('p', api.block('ae2:quartz_block'))
        .set('q', api.state('advanced_ae:quantum_structure[formed=false,light_level=0,multiblocked=false,powered=false]'))
        .set('r', api.state('ae2:fluix_slab[type=bottom,waterlogged=false]'))
        .set('s', api.state('minecraft:smooth_quartz_slab[type=double,waterlogged=false]'))
        .set('t', api.state('ae2:quantum_ring[formed=true,waterlogged=false]'))
        .set('u', api.state('ae2:quantum_link[formed=true,waterlogged=false]'))
        .set('v', api.state('ae2:pattern_provider[push_direction=north]'))
        .set('w', api.block('ae2:mysterious_cube'))
        .set('x', api.state('ae2:pattern_provider[push_direction=south]'))
        .set('y', api.state('ae2:quartz_fixture[facing=north,odd=false,waterlogged=false]'))
        .set('z', api.block('ae2:flawless_budding_quartz'))
        .set('0', api.state('ae2:quartz_fixture[facing=south,odd=false,waterlogged=false]'))
        .set('1', api.block('ae2:not_so_mysterious_cube'))
        .set('2', api.state('ae2:quartz_pillar_stairs[facing=east,half=bottom,shape=outer_left,waterlogged=false]'))
        .set('3', api.state('ae2:quartz_pillar_stairs[facing=north,half=bottom,shape=straight,waterlogged=false]'))
        .set('4', api.state('ae2:quartz_pillar_stairs[facing=west,half=bottom,shape=outer_right,waterlogged=false]'))
        .set('5', api.state('ae2:sky_stone_wall[east=none,north=low,south=none,up=true,waterlogged=false,west=none]'))
        .set('6', api.state('ae2:quartz_fixture[facing=west,odd=true,waterlogged=false]'))
        .set('7', api.state('ae2:cut_quartz_slab[type=bottom,waterlogged=false]'))
        .set('8', api.state('ae2:quartz_pillar_stairs[facing=east,half=bottom,shape=straight,waterlogged=false]'))
        .set('9', api.anyOf(
            api.block('minecraft:smooth_quartz'),
            api.block('ae2:controller'),
            api.anyOfItemInput(),
            api.anyOfItemOutput(),
            api.anyOfEnergyInput(),
            api.parallelControllers(),
            api.factoryController(),
            api.anyOfFluidInput(),
            api.anyOfChemicalPorts(),
            ))
        .set('一', api.state('ae2:quartz_pillar_stairs[facing=west,half=bottom,shape=straight,waterlogged=false]'))
        .set('丁', api.state('ae2:quartz_pillar[axis=y]'))
        .set('丂', api.block('minecraft:beacon'))
        .set('七', api.state('ae2:dense_energy_cell[fullness=0]'))
        .set('丄', api.state('ae2:controller[state=offline,type=block]'))
        .set('丅', api.state('ae2:cut_quartz_stairs[facing=east,half=bottom,shape=straight,waterlogged=false]'))
        .set('丆', api.state('ae2:cut_quartz_stairs[facing=west,half=bottom,shape=straight,waterlogged=false]'))
        .set('万', api.state('ae2:cut_quartz_stairs[facing=east,half=bottom,shape=outer_left,waterlogged=false]'))
        .set('丈', api.state('ae2:cut_quartz_stairs[facing=north,half=bottom,shape=straight,waterlogged=false]'))
        .set('三', api.state('ae2:quartz_stairs[facing=north,half=bottom,shape=straight,waterlogged=false]'))
        .set('上', api.state('ae2:cut_quartz_stairs[facing=west,half=bottom,shape=outer_right,waterlogged=false]'))
        .controller('C')
        .build()
})

ServerEvents.recipes(event => {
    event.shaped(Item.of('mmcr:anti_entropy_ide_controller'),
            [
                'ABC',
                'DEF',
                'GHI'
            ],
            {
                A: 'ae2_pattern_disk:pattern_disk_16k',
                B: 'ae2:controller',
                C: 'ae2_pattern_disk:pattern_disk_16k',
                D: 'ae2:controller',
                E: 'entropy_tech:negentropy_yunkuang',
                F: 'ae2:controller',
                G: 'ae2:controller',
                H: 'ae2:controller',
                I: 'ae2:controller'
            }
    ).id('aenx_mult:anti_entropy_ide_controller');

    event.custom({
        type: 'mmcr:machine_recipe',
        recipe_pool: 'aenx:anti_entropy_ide',
        tick_time: 80,
        parallelized: true,
        max_threads: 16,
        requirements: [
            { type: 'minecraft:item', io: 'input', item: { item: 'mekanismsun:supernova_control_circuit' }, count: 9 },
            { type: 'minecraft:item', io: 'input', item: { item: 'ae2cs:resonating_circuit_etcher_factory' }, count: 4 },
            { type: 'minecraft:item', io: 'input', item: { item: 'extendedae:void_cell' }, count: 1 },
            { type: 'neoforge:energy', io: 'input', fe_per_tick: 20000 },
            { type: 'minecraft:item', io: 'output', stack: { id:'mmcr:circuit_assembler_controller',count:1 } }
        ],
        outputs: [
            { type: 'item', stack: { id:'mmcr:circuit_assembler_controller',count:1 } }
        ]
    }).id('aenx_mult:anti_entropy_ide_circuit')

    event.custom({
        type: 'mmcr:machine_recipe',
        recipe_pool: 'aenx:anti_entropy_ide',
        tick_time: 80,
        parallelized: true,
        max_threads: 16,
        requirements: [
            { type: 'minecraft:item', io: 'input', item: { item: 'entropy_tech:negi_singularity' }, count: 325 },
            { type: 'minecraft:item', io: 'input', item: { item: 'entropy_tech:negentropy_yunkuang' }, count: 9 },
            { type: 'minecraft:item', io: 'input', item: { item: 'ae2_gvt:black_hole_core' }, count: 1 },
            { type: 'neoforge:energy', io: 'input', fe_per_tick: 20000 },
            { type: 'minecraft:item', io: 'output', stack: { id:'mmcr:singularity_maker_controller',count:1 } }
        ],
        outputs: [
            { type: 'item', stack: { id:'mmcr:singularity_maker_controller',count:1 } }
        ]
    }).id('aenx_mult:anti_entropy_ide_singularity')

    event.custom({
        type: 'mmcr:machine_recipe',
        recipe_pool: 'aenx:anti_entropy_ide',
        tick_time: 200,
        parallelized: false,
        requirements: [
            { type: 'minecraft:item', io: 'input', item: { item: 'ae2_gvt:graviton_cell_component_256k' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { item: 'ae2ts:gravity_probe' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { item: 'ae2ts:gravity_slingshot' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { item: 'mekanism_incomparable:prime_control_circuit' }, count: 2 },
            { type: 'minecraft:item', io: 'input', item: { item: 'mekanism:pellet_antimatter' }, count: 8 },
            { type: 'minecraft:item', io: 'input', item: { item: 'ae2_gvt:gravity_processing_factory' }, count: 8 },
            { type: 'minecraft:item', io: 'input', item: { item: 'ae2_gvt:gravity_alloy_ingot' }, count: 325 },
            { type: 'minecraft:item', io: 'input', item: { item: 'ae2_gvt:antigravity_alloy_ingot' }, count: 325 },
            { type: 'neoforge:energy', io: 'input', fe_per_tick: 1000000000 },
            { type: 'minecraft:item', io: 'output', stack: { id: 'mmcr:target_collider_controller', count: 1 } }
        ],
        outputs: [
            { type: 'item', stack: { id: 'mmcr:target_collider_controller', count: 1 } }
        ]
    }).id('aenx_mult:anti_entropy_ide_target_collider')


    // 宏砧控制器：9 种砧各 1 个 → 1 个 mmcr:giant_anvil_controller
    event.custom({
        type: 'mmcr:machine_recipe',
        recipe_pool: 'aenx:anti_entropy_ide',
        tick_time: 100,
        parallelized: false,
        requirements: [
            { type: 'minecraft:item', io: 'input', item: { item: 'data_energistics:me_digital_anvil' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { item: 'justdynathings:eclipse_alloy_anvil' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { item: 'anvilcraft:transcendence_anvil' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { item: 'anvilcraft:royal_anvil' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { item: 'anvilcraft:celestial_forging_anvil' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { item: 'anvilcraft:giant_anvil' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { item: 'betterend:thallasium_anvil' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { item: 'anvilcraft_pigsplus:pig_anvil' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { item: 'anvilcraft:spectral_anvil' }, count: 1 },
            { type: 'neoforge:energy', io: 'input', fe_per_tick: 20000 },
            { type: 'minecraft:item', io: 'output', stack: { id: 'mmcr:giant_anvil_controller', count: 1 } }
        ],
        outputs: [
            { type: 'item', stack: { id: 'mmcr:giant_anvil_controller', count: 1 } }
        ]
    }).id('aenx_mult:anti_entropy_ide_giant_anvil_controller')

    // 1× ae2mm:ae_factory_controller
    event.custom({
        type: 'mmcr:machine_recipe',
        recipe_pool: 'aenx:anti_entropy_ide',
        tick_time: 20,
        parallelized: false,
        requirements: [
            { type: 'minecraft:item', io: 'input', item: { item: 'ae2lt:overloaded_controller' }, count: 4 },
            { type: 'minecraft:item', io: 'input', item: { item: 'ae2mm:ae_factory_casing' }, count: 325 },
            { type: 'minecraft:item', io: 'input', item: { item: 'mekanism:pellet_antimatter' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { item: 'evolvedmekanism:dense_control_circuit' }, count: 16 },
            { type: 'minecraft:item', io: 'input', item: { item: 'mekanism_empowered:upgrade_empowered_speed' }, count: 64 },
            { type: 'minecraft:item', io: 'input', item: { item: 'mekanism_empowered:upgrade_empowered_energy' }, count: 64 },
            { type: 'neoforge:energy', io: 'input', fe_per_tick: 500000 },
            { type: 'minecraft:item', io: 'output', stack: { id: 'ae2mm:ae_factory_controller', count: 1 } }
        ],
        outputs: [
            { type: 'item', stack: { id: 'ae2mm:ae_factory_controller', count: 1 } }
        ]
    }).id('aenx_mult:anti_entropy_ide_ae_factory_controller')

    // 1× mmcr:chemical_manipulator_controller
    event.custom({
        type: 'mmcr:machine_recipe',
        recipe_pool: 'aenx:anti_entropy_ide',
        tick_time: 20,
        parallelized: false,
        requirements: [
            { type: 'minecraft:item', io: 'input', item: { item: 'mekanism_empowered:upgrade_empowered_energy' }, count: 2 },
            { type: 'minecraft:item', io: 'input', item: { item: 'mekanism_incomparable:potent_control_matrix' }, count: 2 },
            { type: 'minecraft:item', io: 'input', item: { item: 'mekmm:ultimate_max_chemical_tank' }, count: 16 },
            { type: 'minecraft:item', io: 'input', item: { item: 'mekanism:ultimate_fluid_tank' }, count: 16 },
            { type: 'minecraft:item', io: 'input', item: { item: 'mekanism:ultimate_bin' }, count: 16 },
            { type: 'neoforge:energy', io: 'input', fe_per_tick: 500000 },
            { type: 'minecraft:item', io: 'output', stack: { id: 'mmcr:chemical_manipulator_controller', count: 1 } }
        ],
        outputs: [
            { type: 'item', stack: { id: 'mmcr:chemical_manipulator_controller', count: 1 } }
        ]
    }).id('aenx_mult:anti_entropy_ide_chemical_manipulator_controller')

    // 移除原版多方块海绵配方
    event.remove({ id: 'anvilcraft:multiblock/menger_sponge' })
    event.custom({
        type: 'mmcr:machine_recipe',
        recipe_pool: 'aenx:anti_entropy_ide',
        tick_time: 2,
        parallelized: false,
        requirements: [
            { type: 'minecraft:item', io: 'input', item: { item: 'minecraft:sponge' }, count: 512 },
            { type: 'minecraft:item', io: 'input', item: { item: 'anvilcraft:negative_matter' }, count: 2 },
            { type: 'minecraft:item', io: 'input', item: { item: 'mekanism:pellet_antimatter' }, count: 1 },
            { type: 'neoforge:energy', io: 'input', fe_per_tick: 500000 },
            { type: 'minecraft:item', io: 'output', stack: { id: 'anvilcraft:menger_sponge', count: 1 } }
        ],
        outputs: [
            { type: 'item', stack: { id: 'anvilcraft:menger_sponge', count: 1 } }
        ]
    }).id('aenx_mult:anti_entropy_ide_anvilcraft_menger_sponge')

})
