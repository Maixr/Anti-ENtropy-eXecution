MMCREvents.server(event => {
    const api = event.getAPI()
    const structure = event.createStructure("aenx:nether_well")
        .pattern("AB   BA", " D   D ", "       ", "       ", "       ", "       ", "       ", "       ", "       ", "       ")
        .pattern("EFFFFFG", "HIIIIIJ", " K   K ", " K   K ", " LBBBL ", " M   M ", " X   X ", " X   X ", "       ", "       ")
        .pattern(" FNNNF ", " IOOOI ", "       ", "       ", " ELLLG ", "  PBQ  ", "  X X  ", "  X X  ", "  X X  ", "       ")
        .pattern(" FNNNF ", " IOOOI ", "   X   ", "   X   ", " ELRLG ", "  ELG  ", "   S   ", "   T   ", "   X   ", "   X   ")
        .pattern(" FNNNF ", " IOOOI ", "       ", "       ", " ELLLG ", "  UVW  ", "  X X  ", "  X X  ", "  X X  ", "       ")
        .pattern("EFRRRFG", "HIRCRIJ", " K   K ", " K   K ", " LVVVL ", " M   M ", " X   X ", " X   X ", "       ", "       ")
        .pattern("AV   VA", " Y   Y ", "       ", "       ", "       ", "       ", "       ", "       ", "       ", "       ")
        .set('X', api.state('minecraft:chain[axis=y,waterlogged=false]'))
        .set('A', api.state('minecraft:nether_brick_slab[type=bottom,waterlogged=false]'))
        .set('B', api.state('minecraft:nether_brick_stairs[facing=south,half=bottom,shape=straight,waterlogged=false]'))
        .set('D', api.state('minecraft:nether_brick_fence[east=false,north=false,south=true,waterlogged=false,west=false]'))
        .set('E', api.state('minecraft:nether_brick_stairs[facing=east,half=bottom,shape=straight,waterlogged=false]'))
        .set('F', api.block('minecraft:nether_bricks'))
        .set('G', api.state('minecraft:nether_brick_stairs[facing=west,half=bottom,shape=straight,waterlogged=false]'))
        .set('H', api.state('minecraft:nether_brick_fence[east=true,north=false,south=false,waterlogged=false,west=false]'))
        .set('I', api.block('minecraft:red_nether_bricks'))
        .set('J', api.state('minecraft:nether_brick_fence[east=false,north=false,south=false,waterlogged=false,west=true]'))
        .set('K', api.state('minecraft:red_nether_brick_wall[east=none,north=none,south=none,up=true,waterlogged=false,west=none]'))
        .set('L', api.block('minecraft:netherite_block'))
        .set('M', api.block('minecraft:shroomlight'))
        .set('N', api.block('minecraft:nether_wart_block'))
        .set('O', api.state('minecraft:lava[level=0]'))
        .set('P', api.state('minecraft:nether_brick_stairs[facing=south,half=bottom,shape=outer_left,waterlogged=false]'))
        .set('Q', api.state('minecraft:nether_brick_stairs[facing=south,half=bottom,shape=outer_right,waterlogged=false]'))
        .set('R', api.anyOf(
            api.block('createmoremachines:netherite_casing'),
            api.anyOfItemInput(),
            api.anyOfItemOutput(),
            api.anyOfEnergyInput(),
            api.parallelControllers(),
            api.factoryController(),
            api.anyOfFluidInput(),
            api.anyOfStressInput()
            ))
        .set('S', api.state('createmoremachines:netherite_crushing_wheel[axis=y]'))
        .set('T', api.state('create:mechanical_drill[facing=up,waterlogged=false]'))
        .set('U', api.state('minecraft:nether_brick_stairs[facing=north,half=bottom,shape=outer_right,waterlogged=false]'))
        .set('V', api.state('minecraft:nether_brick_stairs[facing=north,half=bottom,shape=straight,waterlogged=false]'))
        .set('W', api.state('minecraft:nether_brick_stairs[facing=west,half=bottom,shape=outer_right,waterlogged=false]'))
        .set('Y', api.state('minecraft:nether_brick_fence[east=false,north=true,south=false,waterlogged=false,west=false]'))
        .controller('C')
        .build()
})

ServerEvents.recipes(event => {


    event.shaped(Item.of('mmcr:nether_well_controller'),
            [
                'ABC',
                'DEF',
                'GHI'
            ],
            {
                A: 'minecraft:chain',
                B: 'justdirethings:blazegold_block',
                C: 'minecraft:chain',
                D: 'minecraft:magma_block',
                E: 'aenx_mekanical_create:fluid_mekanical_factory',
                F: 'minecraft:magma_block',
                G: 'minecraft:chain',
                H: 'createmoremachines:netherite_casing',
                I: 'minecraft:chain'
            }
    ).id('aenx_mult:nether_well_controller');

    event.custom({
        type: 'mmcr:machine_recipe',
        recipe_pool: 'aenx:nether_well',
        tick_time: 80,
        parallelized: true,
        max_threads: 16,
        requirements: [
            { type: 'minecraft:item', io: 'input', item: { item: 'minecraft:netherite_block' }, count: 9 },
            { type: 'minecraft:item', io: 'input', item: { item: 'megacells:sky_osmium_block' }, count: 4 },
            { type: 'minecraft:item', io: 'input', item: { item: 'mekanismelements:tablet_iodine' }, count: 1 },
            { type: 'minecraft:fluid', io: 'input', fluid: { fluid: 'minecraft:lava' }, amount: 4000 },
            { type: 'neoforge:energy', io: 'input', fe_per_tick: 2000 },
            { type: 'create:stress', io: 'input', stress: 32.0, min_rpm: 64.0 },
            { type: 'minecraft:item', io: 'output', stack: { id:'createmoremachines:netherite_alloy',count:36 } }
        ],
        outputs: [
            { type: 'item', stack: { id:'createmoremachines:netherite_alloy',count:36 } }
        ]
    })
})