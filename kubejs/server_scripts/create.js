// ============================================================
//  机械动力 (Create) 配方
// ------------------------------------------------------------
//  注意：
//   1. 不要在 ServerEvents.recipes 里再嵌套一层（内层永不生效）
//   2. 每条配方要有独立的 .id()，否则 KubeJS 取列表里最后一个
//   3. create:filling 必须带流体，否则 JEI 报 "no fluid ingredient"
// ============================================================

ServerEvents.recipes(event => {

    // =========================================================
    //  一、原版配方修改
    // =========================================================

    // 安山合金：陨石粉围一圈（自我增生，8 个）
    event.shaped(Item.of('create:andesite_alloy', 8),
        [
            'ABC',
            'DEF',
            'GHI'
        ],
        {
            A: 'ae2:sky_dust', B: 'ae2:sky_dust', C: 'ae2:sky_dust',
            D: 'ae2:sky_dust', E: 'create:andesite_alloy', F: 'ae2:sky_dust',
            G: 'ae2:sky_dust', H: 'ae2:sky_dust', I: 'ae2:sky_dust'
        }
    ).id('maixr:andesite_alloy_from_meteorite_dust')
    // ---- 移除原版安山合金 & 铜压板 ----
    event.remove({ id: 'create:crafting/materials/andesite_alloy_from_zinc' })
    event.remove({ id: 'create:crafting/materials/andesite_alloy' })
    event.remove({ id: 'anvilcraft:copper_pressure_plate_from_copper_ingot' })
    event.remove({ id: 'anvilcraft:stamping/copper_pressure_plate' })

event.shaped(Item.of('create:andesite_alloy',2),
            [
                'AB ',
                'DE ',
                '   '
            ],
            {
                A: 'anvilcraft:royal_steel_nugget',
                B: 'minecraft:andesite',
                D: 'minecraft:andesite',
                E: 'anvilcraft:royal_steel_nugget'
            }
    ).id('maixr:andesite_alloy');
event.remove({output:'aenx_mekanical_create:simulation_chamber'});
event.shaped(Item.of('aenx_mekanical_create:simulation_chamber'),
            [
                'ABC',
                'DEF',
                'GHI'
            ],
            {
                A: 'create:andesite_casing',
                B: 'create:electron_tube',
                C: 'create:andesite_casing',
                D: 'create:andesite_casing',
                E: 'create:clutch',
                F: 'create:andesite_casing',
                G: 'create:andesite_alloy',
                H: 'create:andesite_alloy',
                I: 'create:andesite_alloy'
            }
    ).id('maixr:simulation_chamber');
    event.remove({output:'aenx_mekanical_create:mekanical_factory_stress_interface'});
event.shaped(Item.of('aenx_mekanical_create:mekanical_factory_stress_interface'),
            [
                ' B ',
                ' E ',
                ' H '
            ],
            {
                B: 'create_connected:kinetic_bridge',
                E: 'aenx_mekanical_create:mekanical_factory_casing',
                H: 'dndecor:industrial_cogwheel'
            }
    ).id('maixr:mekanical_factory_stress_interface');
    event.remove({output:'aenx_mekanical_create:basic_mekanical_factory'});
event.shaped(Item.of('aenx_mekanical_create:basic_mekanical_factory'),
            [
                'ABC',
                'DEF',
                'GHI'
            ],
            {
                A: 'minecraft:redstone',
                B: 'appliedcreate:stress_processor',
                C: 'minecraft:redstone',
                D: 'create:brass_ingot',
                E: 'aenx_mekanical_create:simulation_chamber',
                F: 'create:brass_ingot',
                G: 'minecraft:redstone',
                H: 'appliedcreate:stress_processor',
                I: 'minecraft:redstone'
            }
    ).id('maixr:basic_mekanical_factory');
    event.remove({output:'aenx_mekanical_create:advanced_mekanical_factory'});
event.shaped(Item.of('aenx_mekanical_create:advanced_mekanical_factory'),
            [
                'ABC',
                'DEF',
                'GHI'
            ],
            {
                A: 'createmoremachines:netherite_alloy',
                B: 'appliedcreate:advanced_stress_processor',
                C: 'createmoremachines:netherite_alloy',
                D: 'mekanism:ingot_osmium',
                E: 'aenx_mekanical_create:basic_mekanical_factory',
                F: 'mekanism:ingot_osmium',
                G: 'createmoremachines:netherite_alloy',
                H: 'appliedcreate:advanced_stress_processor',
                I: 'createmoremachines:netherite_alloy'
            }
    ).id('maixr:advanced_mekanical_factory');
    event.remove({output:'create:water_wheel'});
    event.shaped(Item.of('create:water_wheel'),
            [
                'ABC',
                'DEF',
                'GHI'
            ],
            {
                A: 'create:andesite_casing',
                B: 'dndecor:industrial_plating_block',
                C: 'create:andesite_casing',
                D: 'dndecor:industrial_plating_block',
                E: 'create:crushing_wheel',
                F: 'dndecor:industrial_plating_block',
                G: 'create:andesite_casing',
                H: 'dndecor:industrial_plating_block',
                I: 'create:andesite_casing'
            }
    ).id('maixr:water_wheel');
    event.remove({output:'create:large_water_wheel'});
    event.shaped(Item.of('create:large_water_wheel'),
            [
                'ABC',
                'DEF',
                'GHI'
            ],
            {
                A: 'create:andesite_casing',
                B: 'dndecor:industrial_plating_block',
                C: 'create:andesite_casing',
                D: 'dndecor:industrial_plating_block',
                E: 'create:water_wheel',
                F: 'dndecor:industrial_plating_block',
                G: 'create:andesite_casing',
                H: 'dndecor:industrial_plating_block',
                I: 'create:andesite_casing'
            }
    ).id('maixr:large_water_wheel');
    event.remove({output:'appliedcreate:andesite_stress_cell_housing'});
    event.shaped(Item.of('appliedcreate:andesite_stress_cell_housing'),
            [
                'ABC',
                'D F',
                'GHI'
            ],
            {
                A: 'create:framed_glass',
                B: 'create:cinder_flour',
                C: 'create:framed_glass',
                D: 'create:cinder_flour',
                F: 'create:cinder_flour',
                G: 'create:precision_mechanism',
                H: 'create_sa:fan_component',
                I: 'create:precision_mechanism'
            }
    ).id('maixr:andesite_stress_cell_housing');
    event.remove({output:'ae2:inscriber'});
    event.shaped(Item.of('ae2:inscriber'),
            [
                'ABC',
                'D F',
                'GHI'
            ],
            {
                A: 'create:zinc_ingot',
                B: 'createmoremachines:brass_mechanical_press',
                C: 'minecraft:iron_ingot',
                D: 'createmoremachines:brass_deployer',
                F: 'minecraft:iron_ingot',
                G: 'create:zinc_ingot',
                H: 'createmoremachines:brass_mechanical_press',
                I: 'minecraft:iron_ingot'
            }
    ).id('maixr:inscriber');
    event.remove({output:'entropy_tech:rough_drive'});
    event.recipes.create.mixing(                //粗糙驱动器
        'entropy_tech:rough_drive',
        ['create:precision_mechanism','entropy_tech:primitive_drive','create_connected:control_chip'],
        ).id('maixr:fix_flawed_drive')
        .tier(1)
    event.remove({output:'entropy_tech:flawed_pattern_terminal'});
    // 移除原版（createmoremachines 自带的）下界合金配方
    event.remove({id: 'createmoremachines:mixing/netherite_alloy'})
    event.recipes.create.mixing(    //下界合金
        'createmoremachines:netherite_alloy',
        ['minecraft:netherite_ingot','dreammod:paean_ingot','enderio_evolution:crystalline_alloy_ingot','betternether:cincinnasite_ingot',Fluid.of('createmoremachines:binder',250)]
        ).heated()
        .tier(1)
        .id('maixr:netherite_alloy')
//末地合金配方
    event.remove({id: 'createmoremachines:mixing/end_alloy'})
    event.recipes.create.mixing(
        'createmoremachines:end_alloy',
        [   'draconicevolution:awakened_draconium_ingot',
            'mekanism_extras:ingot_naquadah',
            'dreammod:wail_ingot',
            'evolvedmekanism:alloy_hypercharged',
            Fluid.of('create_dragons_plus:dragon_breath',2000)]
        ).heated()
        .tier(2)
        .id('maixr:end_alloy')//末地合金id记得变

    MoreFormula.setTier('createmoremachines:pressing/netherite_sheet', 1)

event.remove({output:'entropy_tech:flawed_pattern_terminal'});
event.shapeless(Item.of('entropy_tech:flawed_pattern_terminal'),
            ['entropy_tech:primitive_terminal',
            'create:precision_mechanism',
            'entropy_tech:entropy_processor',
            'appliedcreate:stress_processor']
    ).id('maixr:flawed_pattern_terminal');

        const T1 = 'entropy_tech:flawed_controller';//中间产物
    event.recipes.create.sequenced_assembly(
        'entropy_tech:simple_controller',
        'entropy_tech:flawed_controller',
        [
            event.recipes.create.pressing(T1, T1),
            event.recipes.create.deploying(T1, [T1, 'minecraft:obsidian']),
            event.recipes.create.deploying(T1, [T1, 'ae2:fluix_pearl']),
            event.recipes.create.deploying(T1, [T1,'draconicevolution:draconium_ingot']),
            event.recipes.create.filling(T1,[T1,Fluid.of('dreammod:dream_source',250)])
        ]
    )
        .transitionalItem(T1)
        .loops(4)
        .tier(2)
        .id('maixr:flawed_ctrl');
    event.remove({output:'neoecoprototype:simplify_green_crystal_matrix'});
    event.recipes.create.mixing(
        Item.of('neoecoprototype:simplify_green_crystal_matrix',4),
        ['neoecoae:aluminum_dust','ae2:certus_quartz_dust','mekanism:dust_emerald','minecraft:glowstone_dust']
    ).tier(2)
    .id('maixr:lvjin')

    event.remove({output:'create:steam_engine'});
event.shaped(Item.of('create:steam_engine'),
            [
                ' B ',
                ' E ',
                'GHI'
            ],
            {
                B: 'create_sa:heat_engine',
                E: 'enderio:energetic_alloy_block',
                G: 'anvilcraft:ruby',
                H: 'create_sa:steam_engine',
                I: 'anvilcraft:ruby'
            }
    ).id('maixr:steam_engine');
event.recipes.create.mixing(
    Item.of('minecraft:glowstone_dust',16),
    [
        'data_energistics:amethyst_dust',
        'mekanism:dust_gold',
        'betternether:cincinnasite_ingot',
    ]
).tier(2)
.id('maixr:glowstone_dust_from_mixing')
event.recipes.create.mixing(
    'minecraft:echo_shard',
    ['16x betternether:gloomwood_leaves',
    Fluid.of('minecraft:water', 1000)
    ]
).tier(2)
.id('maixr:echosharp_1')

event.recipes.create.cutting(
    'minecraft:echo_shard',
    'betternether:gloomwood_dark_log',
  
).tier(2)
.id('maixr:echosharp_2')
event.remove({output:'aenx_mekanical_create:fluid_mekanical_factory'});
event.shaped(Item.of('aenx_mekanical_create:fluid_mekanical_factory'),
            [
                'ABC',
                'DEF',
                'GHI'
            ],
            {
                A: 'mekanism:ingot_osmium',
                B: 'create:spout',
                C: 'mekanism:ingot_osmium',
                D: 'create:fluid_tank',
                E: 'aenx_mekanical_create:basic_mekanical_factory',
                F: 'create:fluid_tank',
                G: 'mekanism:ingot_osmium',
                H: 'create:item_drain',
                I: 'mekanism:ingot_osmium'
            }
    ).id('maixr:fluid_mekanical_factory');
    event.remove({output:'aenx_mekanical_create:mekanical_factory_casing'});
event.shaped(Item.of('aenx_mekanical_create:mekanical_factory_casing',4),
            [
                'ABC',
                'DEF',
                'GHI'
            ],
            {
                A: 'mekanism:ingot_osmium',
                B: 'create:andesite_alloy',
                C: 'mekanism:ingot_osmium',
                D: 'create:andesite_alloy',
                E: '#c:storage_blocks/tin',
                F: 'create:andesite_alloy',
                G: 'mekanism:ingot_osmium',
                H: 'create:andesite_alloy',
                I: 'mekanism:ingot_osmium'
            }
    ).id('maixr:mekanical_factory_casing');
    event.remove({output:'aenx_mekanical_create:mekanical_factory_port'});
event.shaped(Item.of('aenx_mekanical_create:mekanical_factory_port'),
            [
                ' B ',
                'DEF',
                ' H '
            ],
            {
                B: 'create:andesite_tunnel',
                D: 'create:fluid_pipe',
                E: 'aenx_mekanical_create:mekanical_factory_casing',
                F: 'create:fluid_pipe',
                H: 'create:portable_storage_interface'
            }
    ).id('maixr:mekanical_factory_port');
    event.remove({output:'aenx_mekanical_create:mekanical_factory_energy_core'});
event.shaped(Item.of('aenx_mekanical_create:mekanical_factory_energy_core',2),
            [
                'ABC',
                'D F',
                'GHI'
            ],
            {
                A: 'create:brass_ingot',
                B: 'appgen:ember_crystal_charged',
                C: 'create:brass_ingot',
                D: 'appflux:charged_redstone',
                F: 'appflux:charged_redstone',
                G: 'create:brass_ingot',
                H: 'appgen:ember_crystal_charged',
                I: 'create:brass_ingot'
            }
    ).id('maixr:mekanical_factory_energy_core');
    event.remove({output:'aenx_mekanical_create:mekanical_factory_fluid_core'});
event.shaped(Item.of('aenx_mekanical_create:mekanical_factory_fluid_core',2),
            [
                'ABC',
                'DEF',
                'GHI'
            ],
            {
                A: 'create:brass_ingot',
                B: 'ae2:charged_certus_quartz_crystal',
                C: 'create:brass_ingot',
                D: 'ae2:charged_certus_quartz_crystal',
                E: 'create_sa:large_filling_tank',
                F: 'ae2:charged_certus_quartz_crystal',
                G: 'create:brass_ingot',
                H: 'ae2:charged_certus_quartz_crystal',
                I: 'create:brass_ingot'
            }
    ).id('maixr:mekanical_factory_fluid_core');
    event.remove({output:'aenx_mekanical_create:mekanical_factory_speed_core'});
event.shaped(Item.of('aenx_mekanical_create:mekanical_factory_speed_core',4),
            [
                'ABC',
                'DEF',
                'GHI'
            ],
            {
                A: 'create:brass_ingot',
                B: 'ae2omnicells:charged_ender_ingot',
                C: 'create:brass_ingot',
                D: 'ae2omnicells:charged_ender_ingot',
                E: 'create:precision_mechanism',
                F: 'ae2omnicells:charged_ender_ingot',
                G: 'create:brass_ingot',
                H: 'createmoremachines:netherite_alloy',
                I: 'create:brass_ingot'
            }
    ).id('maixr:mekanical_factory_speed_core');
    event.remove({output:'aenx_mekanical_create:mekanical_factory_catalyst_core'});
event.shaped(Item.of('aenx_mekanical_create:mekanical_factory_catalyst_core',2),
            [
                'ABC',
                'D F',
                'GHI'
            ],
            {
                A: 'create:brass_ingot',
                B: 'create:propeller',
                C: 'create:brass_ingot',
                D: 'create:whisk',
                F: 'create:brass_hand',
                G: 'create:brass_ingot',
                H: 'create:electron_tube',
                I: 'create:brass_ingot'
            }
    ).id('maixr:mekanical_factory_catalyst_core');
    event.remove({output:'create:experience_nugget'});
event.shaped(Item.of('create:experience_nugget'),
            [
                ' B ',
                'DEF',
                ' H '
            ],
            {
                B: 'mysticalagriculture:inferium_essence',
                D: 'mysticalagriculture:inferium_essence',
                E: 'enderio:powdered_ender_pearl',
                F: 'mysticalagriculture:inferium_essence',
                H: 'mysticalagriculture:inferium_essence'
            }
    ).id('maixr:experience_nugget_1');
    event.remove({output:'create:experience_nugget'});
event.shaped(Item.of('create:experience_nugget'),
            [
                ' B ',
                'DEF',
                ' H '
            ],
            {
                B: 'mysticalagriculture:inferium_essence',
                D: 'mysticalagriculture:prosperity_shard',
                E: 'enderio:powdered_ender_pearl',
                F: 'mysticalagriculture:prosperity_shard',
                H: 'mysticalagriculture:prosperity_shard'
            }
    ).id('maixr:experience_nugget');
    event.remove({output:'create_hand_made:mortar'});
event.shaped(Item.of('create_hand_made:mortar'),
            [
                '   ',
                'DEF',
                ' H '
            ],
            {
                D: 'minecraft:deepslate',
                E: 'kenergyengineering:azure_glass',
                F: 'minecraft:deepslate',
                H: 'minecraft:deepslate'
            }
    ).id('maixr:mortar');
event.shapeless(Item.of('createmoremachines:netherite_alloy',9),
            ['createmoremachines:netherite_alloy_block']
    ).id('maixr:netherite_alloy');
    // ── 炽焰燃烧器 → 3 炽焰棒 + 4 铁粒 + 2 下界面粉（研磨 / milling）──
    //   ⚠ 为什么不是辊压：create:pressing 硬限制 = 1 物品输入 + 最多 2 物品产物，
    //     3 产物会报 "Recipe has more item outputs (3) than supported (2)"。
    //     研磨机（milling）= 1 输入 + 最多 3 产物，正好装得下。
    event.custom({
        type: 'create:milling',
        ingredients: [
            { item: 'create:blaze_burner' }
        ],
        results: [
            { id: 'minecraft:blaze_rod', count: 3 },
            { id: 'minecraft:iron_nugget', count: 4 },
            { id: 'create:cinder_flour', count: 2 }
        ],
        processing_time: 200
    }).id('maixr:create_blaze_rod')
        .tier(1)

    // ── 备选：如果其实要「3 炽焰棒 + 4 铁粒 + 2 下界面粉 → 炽焰燃烧器」──
    //   辊压同样做不到（3 种输入），要用机械合成台（3×3）。取消注释即可启用，
    //   注意同时把上面那条 milling 注释掉，否则会形成互逆配方。
    // event.custom({
    //     type: 'create:mechanical_crafting',
    //     accept_mirrored: false,
    //     key: {
    //         A: { item: 'minecraft:blaze_rod' },
    //         B: { item: 'minecraft:iron_nugget' },
    //         C: { item: 'create:cinder_flour' }
    //     },
    //     pattern: ['ABC', 'BAC', 'BBA'],
    //     result: { count: 1, id: 'create:blaze_burner' }
    // }).id('maixr:create_blaze_burner')
    //     .tier(2)
// ── 【已删除】粉碎轮 → 物质球（辊压 tier 2）──────────────────
//   按需求移除。想恢复就把下面 3 行的 // 去掉。
// event.recipes.create.pressing('ae2:matter_ball', 'create:crushing_wheel')
//     .id('maixr:metter_ball').tier(2)

    // // =========================================================
    // //  二、示例：more_formula 机器等级门槛
    // // =========================================================

    // // ---- 1. 注液：过载合金 + 水 -> 过载合金板（创造级）----
    // event.recipes.create.filling(
    //     'ae2lt:overload_alloy_plate',
    //     ['ae2lt:overload_alloy', Fluid.of('minecraft:water', 250)]
    // ).id('example:creative_pressing1')
    //     .tier(Tier.CREATIVE)

    // // ---- 2. 辊压：已印制的源初处理器 -> 源初处理器（超越级）----
    // event.recipes.create.pressing(
    //     'appgen:origination_processor',
    //     'appgen:printed_origination_processor'
    // ).id('example:creative_pressing2')
    //     .tier(Tier.BEYOND)

    // // ---- 3. 辊压：火把 -> 末地烛（末地合金级）----
    // event.recipes.create.pressing(
    //     'minecraft:end_rod',
    //     'minecraft:torch'
    // ).id('example:pressing_end_rod')
    //     .tier(Tier.END)

    // ---- 4. 装配线：铜锭 -> 铜块（超越级，2 循环）----
    // const T = 'more_formula:incomplete_test_package'

    // event.recipes.create.sequenced_assembly(
    //     'minecraft:copper_block',
    //     'minecraft:copper_ingot',
    //     [
    //         event.recipes.create.pressing(T, T),
    //         event.recipes.create.filling(T, [T, Fluid.of('minecraft:water', 250)]),
    //         event.recipes.create.deploying(T, [T, 'minecraft:quartz'])
    //     ]
    // )
    //     .transitionalItem(T)
    //     .loops(2)
    //     .tier(Tier.BEYOND)
    //     .id('example:copper_block_assembly')

})
