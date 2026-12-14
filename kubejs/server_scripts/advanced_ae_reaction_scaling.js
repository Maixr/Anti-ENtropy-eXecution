// ============================================================
//  AdvancedAE（advanced_ae）反应仓 —— 奇点配方反应物 ×9
// ------------------------------------------------------------
//  配方类型：advanced_ae:reaction
//  字段（照 jar 内 12 条官方样例实测）：
//     input_energy   —— 能量消耗
//     input_fluid    —— { amount, ingredient:{ fluid } }（可选）
//     input_items    —— [{ amount, ingredient:{ item|tag } }]（amount 省略=1）
//     output         —— { "#": 数量, "#t": "ae2:i"|"ae2:f", id }
//
//  本条：advanced_ae/recipe/singularity.json → id advanced_ae:singularity
//    原：64x ae2:matter_ball → 1x ae2:singularity（能量 1000000，熔岩 100mB）
//    改：576x ae2:matter_ball（64 × 9）→ 其余不变
// ============================================================

ServerEvents.recipes(event => {

    event.remove({ id: 'advanced_ae:singularity' })

    event.custom({
        type: 'advanced_ae:reaction',
        input_energy: 1000000,
        input_fluid: {
            amount: 100,
            ingredient: { fluid: 'minecraft:lava' }
        },
        input_items: [
            { amount: 576, ingredient: { item: 'ae2:matter_ball' } }
        ],
        output: {
            '#': 1,
            '#t': 'ae2:i',
            id: 'ae2:singularity'
        }
    }).id('advanced_ae:singularity')

    console.info('[advanced_ae] 奇点配方反应物已 ×9（64 → 576 物质球）')

})
