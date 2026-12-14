MMCREvents.server(event => {
    const api = event.getAPI()
    const structure = event.createStructure("aenx:singularity_maker")
        .pattern("AB       BA", "           ", "           ", "           ", "           ", "           ", "           ", "           ", "           ", "           ", "           ", "           ", "           ", "           ")
        .pattern("BDE     EFB", "           ", "           ", "           ", "           ", "           ", "           ", "           ", "           ", "           ", "           ", "           ", "           ", "           ")
        .pattern(" GXHHHHHXI ", "           ", "           ", "           ", "   J   K   ", "  J     K  ", "  L     L  ", "  L     L  ", "  L     L  ", "  L     L  ", "  JM   NK  ", "   JOOOK   ", "    AAA    ", "           ")
        .pattern("  HPPPPPH  ", "   JXXXK   ", "   JOOOK   ", "   JQQQK   ", "  J     K  ", "           ", "           ", "           ", "           ", "           ", "  R     R  ", "  J     K  ", "   XXXXX   ", "           ")
        .pattern("  HPPPPPH  ", "   XSSSX   ", "   T   T   ", "   U   U   ", "           ", "           ", "           ", "           ", "           ", "           ", "           ", "  T VVV T  ", "  AXWWWXA  ", "    AAA    ")
        .pattern("  HPPPPPH  ", "   XSSSX   ", "   T   T   ", "   U   U   ", "           ", "           ", "           ", "           ", "     Y     ", "           ", "           ", "  T VVV T  ", "  AXWWWXA  ", "    AZA    ")
        .pattern("  HPPPPPH  ", "   XSSSX   ", "   T   T   ", "   U   U   ", "           ", "           ", "           ", "           ", "           ", "           ", "           ", "  T VVV T  ", "  AXWWWXA  ", "    AAA    ")
        .pattern("  HPPPPPH  ", "   aXbXc   ", "   aOdOc   ", "   aQeQc   ", "  a     c  ", "           ", "           ", "           ", "           ", "           ", "  f     f  ", "  a     c  ", "   XXbXX   ", "           ")
        .pattern(" GXHHCHHXI ", "           ", "           ", "           ", "   a   c   ", "  a     c  ", "  L     L  ", "  L     L  ", "  L     L  ", "  L     L  ", "  aM   Nc  ", "   aOdOc   ", "    ABA    ", "           ")
        .pattern("Bgh     hiB", "           ", "           ", "           ", "           ", "           ", "           ", "           ", "           ", "           ", "           ", "           ", "           ", "           ")
        .pattern("AB       BA", "           ", "           ", "           ", "           ", "           ", "           ", "           ", "           ", "           ", "           ", "           ", "           ", "           ")
        .set('X', api.block('ae2:fluix_block'))
        .set('A', api.state('ae2:fluix_slab[type=bottom,waterlogged=false]'))
        .set('B', api.state('ae2:quartz_slab[type=bottom,waterlogged=false]'))
        .set('D', api.state('ae2:fluix_stairs[facing=south,half=bottom,shape=outer_left,waterlogged=false]'))
        .set('E', api.state('ae2:fluix_stairs[facing=south,half=bottom,shape=straight,waterlogged=false]'))
        .set('F', api.state('ae2:fluix_stairs[facing=west,half=bottom,shape=outer_left,waterlogged=false]'))
        .set('G', api.state('ae2:fluix_stairs[facing=east,half=bottom,shape=straight,waterlogged=false]'))
        .set('H',  api.anyOf(
            api.block('mattercondensertiers:ultimate_matter_condenser'),
            api.anyOfItemInput(),
            api.anyOfItemOutput(),
            api.anyOfEnergyInput(),
            api.parallelControllers(),
            api.factoryController(),
            api.anyOfFluidInput(),
        ))
        .set('I', api.state('ae2:fluix_stairs[facing=west,half=bottom,shape=straight,waterlogged=false]'))
        .set('J', api.block('anvilcraft:confined_time_anvilon'))
        .set('K', api.block('anvilcraft:confined_space_anvilon'))
        .set('L', api.state('ae2:fluix_wall[east=none,north=none,south=none,up=true,waterlogged=false,west=none]'))
        .set('M', api.state('ae2:fluix_wall[east=none,north=none,south=none,up=true,waterlogged=false,west=tall]'))
        .set('N', api.state('ae2:fluix_wall[east=tall,north=none,south=none,up=true,waterlogged=false,west=none]'))
        .set('O', api.state('ae2:fluix_wall[east=tall,north=none,south=none,up=false,waterlogged=false,west=tall]'))
        .set('P', api.block('anvilcraft:cursed_gold_block'))
        .set('Q', api.state('ae2:fluix_wall[east=low,north=none,south=none,up=false,waterlogged=false,west=low]'))
        .set('R', api.state('ae2:fluix_wall[east=none,north=tall,south=none,up=true,waterlogged=false,west=none]'))
        .set('S', api.state('anvilcraft:corrupted_beacon[lit=true]'))
        .set('T', api.state('ae2:fluix_wall[east=none,north=tall,south=tall,up=false,waterlogged=false,west=none]'))
        .set('U', api.state('ae2:fluix_wall[east=none,north=low,south=low,up=false,waterlogged=false,west=none]'))
        .set('V', api.state('ae2:fluix_slab[type=top,waterlogged=false]'))
        .set('W', api.block('minecraft:iron_block'))
        .set('Y', api.block('ae2_gvt:black_hole'))
        .set('Z', api.block('minecraft:beacon'))
        .set('a', api.block('anvilcraft:confined_energy_anvilon'))
        .set('b', api.block('ae2:quartz_block'))
        .set('c', api.block('anvilcraft:confined_mass_anvilon'))
        .set('d', api.state('ae2:quartz_wall[east=tall,north=none,south=none,up=false,waterlogged=false,west=tall]'))
        .set('e', api.state('ae2:quartz_wall[east=low,north=none,south=none,up=false,waterlogged=false,west=low]'))
        .set('f', api.state('ae2:fluix_wall[east=none,north=none,south=tall,up=true,waterlogged=false,west=none]'))
        .set('g', api.state('ae2:fluix_stairs[facing=north,half=bottom,shape=outer_right,waterlogged=false]'))
        .set('h', api.state('ae2:fluix_stairs[facing=north,half=bottom,shape=straight,waterlogged=false]'))
        .set('i', api.state('ae2:fluix_stairs[facing=west,half=bottom,shape=outer_right,waterlogged=false]'))
        .controller('C')
        .build()
})

ServerEvents.recipes(event => {
    event.custom({
        type: 'mmcr:machine_recipe',
        recipe_pool: 'aenx:singularity_maker',
        tick_time: 5,
        parallelized: true,
        max_threads: 16,
        requirements: [
            { type: 'neoforge:energy', io: 'input', fe_per_tick: 256000 },
            { type: 'minecraft:item', io: 'output', stack: { id:'ae2:singularity',count:10 } }
        ],
        outputs: [
            { type: 'item', stack: { id:'ae2:singularity',count:10 } }
        ]
    })
})