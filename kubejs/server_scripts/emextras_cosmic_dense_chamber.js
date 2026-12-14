// ============================================================
//  emextras 宇宙致密控制电路：删除合金配方，改为「小型数字反应室 + UU物质」
// ------------------------------------------------------------
//  背景（实测自 mekanism_utilities-1.21.1-1.4.10）：
//   · 配方 id emextras:/runtime_generated/small_digital_reaction_chamber/...
//     不是数据文件，而是 MekUt 在加载时由 EvolvedRecipeModule.convertAlloying()
//     从「evolvedmekanism:alloying」配方自动派生出来的：
//       item 输入 = [main_input, extra_input, second_extra_input]
//       流体/化学输入 = 空   duration = 100
//     所以不能直接改它，只能：删掉源配方 → 自己显式写一条反应室配方。
//
//   · 反应室配方类型 mekanism_utilities:small_digital_reaction_chamber
//     字段（照 jar 内 data/mekanism_utilities/recipe/processing 实测）：
//       list_item_input / fluid_input / chemical_input
//       item_output / fluid_output / chemical_output / duration
//
//  本次改动：
//   1) 删除 emextras:alloying/circuit/cosmic_dense（原合金配方）
//   2) 新增同产物反应室配方，额外要求 52000 mB 化学「mekmm:uu_matter」
// ============================================================

ServerEvents.recipes(event => {

    // ── 1. 删除原合金配方 ──
    event.remove({ id: 'emextras:alloying/circuit/cosmic_dense' })

    // ── 2. 新增小型数字反应室配方（同产物，多加 52000 mB UU物质）──
    event.custom({
        type: 'mekanism_utilities:small_digital_reaction_chamber',
        duration: 100,
        list_item_input: [
            { count: 2, item: 'emextras:base_control_circuit' },
            { count: 1, tag: 'c:circuits/cosmic' },
            { count: 1, tag: 'c:circuits/dense' }
        ],
        chemical_input: {
            amount: 52000,
            chemical: 'mekmm:uu_matter'
        },
        item_output: {
            count: 2,
            id: 'emextras:cosmic_dense_control_circuit'
        }
    }).id('emextras:/runtime_generated/small_digital_reaction_chamber/alloying/circuit/cosmic_dense')

    console.info('[emextras-chamber] cosmic_dense_control_circuit: 已删合金配方，反应室配方要求 52000mB mekmm:uu_matter')

})
