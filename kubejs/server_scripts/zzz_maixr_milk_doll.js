// ============================================================
//  牛奶玩偶 maixr:milk_doll —— 工作台：蛋糕 + 一圈牛奶
// ------------------------------------------------------------
//  铁桶返还：原版 milk_bucket 自带 craftRemainder(BUCKET)，
//  合成 8 桶牛奶会自动返还 8 个铁桶，无需额外处理。
// ============================================================

ServerEvents.recipes(event => {
    event.shaped('maixr:milk_doll', [
        'MMM',
        'MCM',
        'MMM'
    ], {
        M: 'minecraft:milk_bucket',
        C: 'minecraft:cake'
    }).id('maixr:milk_doll')
})
