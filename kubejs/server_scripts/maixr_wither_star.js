// ============================================================================
//  avaritia:extreme_crafting_table（终焉/无尽工作台 tier 4）配方：枯萎之星
//  来源：存档「新的世界 (3)」方块实体 avaritia:mod_craft_tile @ (261,130,36) 的 81 格
//  删除原配方 avaritia_expand:wither_star（tier 2 / 5x5 图案），改为 9x9 tier 4
//  热重载：/kubejs reload server_scripts
// ============================================================================

ServerEvents.recipes(event => {
    event.remove({ id: 'avaritia_expand:wither_star' })

    event.custom({
        type: 'avaritia:shaped_table',
        tier: 4,
        pattern: [
            '    A    ',
            '   ABA   ',
            '   CDC   ',
            ' ACEEECA ',
            'ABDEFEDBA',
            ' ACEEECA ',
            '   CDC   ',
            '   ABA   ',
            '    A    ',
        ],
        key: {
            A: { item: 'avaritia:crystal_matrix' },
            B: { item: 'ufo:charged_enriched_neutronium_sphere' },
            C: { item: 'avaritia:blaze_cube_block' },
            D: { item: 'avaritia_expand:neutron_wind_charge' },
            E: { item: 'mekanism_utilities:artificial_star' },
            F: { item: 'avaritia:infinity_totem' },
        },
        result: { count: 1, id: 'avaritia_expand:wither_star' }
    }).id('avaritia_expand:wither_star')

    console.info('[wither-star] 已用 9x9 tier4 配方替换 avaritia_expand:wither_star')
})
