// ============================================================================
//  avaritia_integration:alloy_neutron 配方改写
//  原配方：mekanism:metallurgic_infusing/alloy/neutron
//    item_input = #mekanism:alloys/atomic（含 mekanism:alloy_atomic）
//  改为：item_input = mekanism_incomparable:polonium_alloy
//  化学输入不变（mekanism:neutron 80）
//  热重载：/kubejs reload server_scripts
// ============================================================================

ServerEvents.recipes(event => {
    event.remove({ id: 'mekanism:metallurgic_infusing/alloy/neutron' })

    event.custom({
        type: 'mekanism:metallurgic_infusing',
        chemical_input: { amount: 80, tag: 'mekanism:neutron' },
        item_input: { count: 1, item: 'mekanism_incomparable:polonium_alloy' },
        output: { count: 1, id: 'avaritia_integration:alloy_neutron' },
        per_tick_usage: false
    }).id('mekanism:metallurgic_infusing/alloy/neutron')

    console.info('[neutron-alloy] 原子合金 → 钋合金（mekanism_incomparable:polonium_alloy）')
})
