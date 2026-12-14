// ============================================================
//  UFO DMA（ufo:dimensional_assembly）—— 批量 1k 元件配方
// ------------------------------------------------------------
//  配方类型 ufo:dimensional_assembly（DMA 机器），字段照 jar 内
//  data/ufo/recipe/dma/*.json 实测：
//     energy / time / fluid_inputs[] / fluid_outputs[]
//     item_inputs[{ amount, ingredient:{ item|tag } }]
//     item_outputs[{ "#": 数量, "#t": "ae2:i", id }]   ← 数量是 AE 的 GenericStack 长整型，支持 >64
//
//  输入：4x ufo:white_dwarf_fragment_dust（白矮星碎片粉）
//        4x ufo:dimensional_processor（维度处理器）
//        4x avaritia:neutron_ingot（中子锭）
//        1000 mB ufo:source_liquid_starlight_fluid（液态星光）
//  输出：1024x ae2:cell_component_1k（1k 存储元件）
//
//  ⚠ 你写的 "ufo:dma/white_dwarf_dust" 是**配方 id**（它产出白矮星碎片粉），
//    所以这里按物品 ufo:white_dwarf_fragment_dust 处理。
// ============================================================

ServerEvents.recipes(event => {

    event.custom({
        type: 'ufo:dimensional_assembly',
        energy: 1000000,
        item_inputs: [
            { amount: 4, ingredient: { item: 'ufo:white_dwarf_fragment_dust' } },
            { amount: 4, ingredient: { item: 'ufo:dimensional_processor' } },
            { amount: 4, ingredient: { item: 'avaritia:neutron_ingot' } }
        ],
        fluid_inputs: [
            {
                amount: 1000,
                ingredient: { fluid: 'ufo:source_liquid_starlight_fluid' }
            }
        ],
        fluid_outputs: [],
        item_outputs: [
            {
                '#': 1024,
                '#t': 'ae2:i',
                id: 'ae2:cell_component_1k'
            }
        ],
        time: 600
    }).id('maixr:dma/cell_component_1k_bulk')

    console.info('[ufo-dma] 已添加 1024x ae2:cell_component_1k 的 DMA 配方')

})
