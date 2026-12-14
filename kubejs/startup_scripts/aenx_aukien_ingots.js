// ============================================================
//  AENX 奥金系列锭
// ============================================================

StartupEvents.registry('item', event => {
    const INGOTS = [
        ['aukien_ingot', '奥金'],
        ['star_aukien_ingot', '星之奥金'],
        ['neutron_constrained_aukien_ingot', '中子约束奥金'],
        ['anti_silicon_ingot', '反硅岩'],
        ['aukien_silicon_twin_ingot', '奥金-硅岩 双生锭'],
        ['aukien_symbiotic_ingot', '奥金共生锭'],
        ['neutron_rich_aukien_ingot', '富中子奥金'],
        ['star_silicon_ingot', '星之硅岩'],
        ['ultimate_silicon_ingot', '极限硅岩'],
        ['plasma_aukien_ingot', '等离子奥金'],
        ['super_silicon_ingot', '超能硅岩'],
        ['overloaded_aukien_ingot', '过载奥金'],
        ['abundant_endless_aualloy_ingot', '通盈无尽奥合金'],
        ['meteoritic_critical_constrained_aukien_ingot', '陨性临界约束奥金']
    ]

    INGOTS.forEach(entry => {
        event.create('aenx:' + entry[0])
            .texture('aenx:item/' + entry[0])
            .maxStackSize(64)
    })
})



StartupEvents.registry('creative_mode_tab', event => {
    event.create('aenx:anti_entropy_execution')
        .displayName(Text.literal('逆熵执行'))
        .icon(() => Item.of('aenx:aukien_ingot'))
        .content(showRestrictedItems => [
            'aenx:aukien_ingot',
            'aenx:star_aukien_ingot',
            'aenx:neutron_constrained_aukien_ingot',
            'aenx:anti_silicon_ingot',
            'aenx:aukien_silicon_twin_ingot',
            'aenx:aukien_symbiotic_ingot',
            'aenx:neutron_rich_aukien_ingot',
            'aenx:star_silicon_ingot',
            'aenx:ultimate_silicon_ingot',
            'aenx:plasma_aukien_ingot',
            'aenx:super_silicon_ingot',
            'aenx:super_silicon_block',
            'aenx:overloaded_aukien_ingot',
            'aenx:abundant_endless_aualloy_ingot',
            'aenx:meteoritic_critical_constrained_aukien_ingot'
        ])
})

console.info('[AENX] registered 14 aukien ingots + creative tab')
