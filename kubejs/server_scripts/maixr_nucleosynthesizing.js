// ============================================================================
//  mekanism:nucleosynthesizing 自定义配方
//  永恒奇点 ×1 + 反物质 10000 mB → 奇点（avaritia:singularity）×1
//  热重载：/kubejs reload server_scripts
// ============================================================================

ServerEvents.recipes(event => {
    event.remove({ id: 'maixr:avaritia_singularity_from_eternal' })

    event.custom({
        type: 'mekanism:nucleosynthesizing',
        chemical_input: { amount: 10000, chemical: 'mekanism:antimatter' },
        duration: 2000,
        item_input: { count: 1, item: 'avaritia:eternal_singularity' },
        output: { count: 1, id: 'avaritia:singularity' },
        per_tick_usage: false
    }).id('maixr:avaritia_singularity_from_eternal')

    console.info('[nucleosynthesizing] avaritia:eternal_singularity + 10000mB antimatter → avaritia:singularity')
})
