// ============================================================
//  AE2 Crystal Science（ae2cs）电路蚀刻机 —— 追加两条处理器配方
// ------------------------------------------------------------
//  配方类型：ae2cs:circuit_etcher_recipe_serializer
//  字段（照 jar 内 5 条官方样例实测）：
//     energy_cost   —— 官方样例统一 57600
//     input_a/b/c   —— { count, item } 或 { count, tag }（tag 不带 #）
//     result        —— { count, id }，官方样例统一 36 个
//
//  1) 4x create:brass_block + 4x create:blaze_cake
//     + 4x #c:storage_blocks/silicon → 36x appliedcreate:advanced_stress_processor
//  2) 4x create:andesite_alloy_block + 4x create:blaze_cake
//     + 4x #c:storage_blocks/silicon → 36x appliedcreate:stress_processor
//
//  #c:storage_blocks/silicon 现有成员：ae2cs:silicon_block、
//    extendedae:silicon_block、ae2lt:silicon_block（三种都可以放）
// ============================================================

ServerEvents.recipes(event => {

    // ── 1. 高级应力处理器（advanced_stress_processor）──
    event.custom({
        type: 'ae2cs:circuit_etcher_recipe_serializer',
        energy_cost: 57600,
        input_a: { count: 4, item: 'create:brass_block' },
        input_b: { count: 4, item: 'create:blaze_cake' },
        input_c: { count: 4, tag: 'c:storage_blocks/silicon' },
        result: { count: 36, id: 'appliedcreate:advanced_stress_processor' }
    }).id('maixr:circuit_etcher_advanced_stress_processor')

    // ── 2. 应力处理器（stress_processor）──
    event.custom({
        type: 'ae2cs:circuit_etcher_recipe_serializer',
        energy_cost: 57600,
        input_a: { count: 4, item: 'create:andesite_alloy_block' },
        input_b: { count: 4, item: 'create:blaze_cake' },
        input_c: { count: 4, tag: 'c:storage_blocks/silicon' },
        result: { count: 36, id: 'appliedcreate:stress_processor' }
    }).id('maixr:circuit_etcher_stress_processor')

    console.info('[ae2cs-extra] 已添加 2 条电路蚀刻机配方（advanced/stress stress_processor，各 36 个）')

})
