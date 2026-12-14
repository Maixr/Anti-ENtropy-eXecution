// ============================================================
//  PNC 平行路线 · 热力加工厂配方（pneumaticcraft:thermo_plant）
// ------------------------------------------------------------
//  出问题看日志里的 pal_pnc_thermo_plant.js。
//    maixr:interop/blaze_cake_from_lpg
//
//  热力加工厂的字段说明（容易写错的地方）：
//    inputs  / outputs  是对象，里面分 item 和 fluid
//    item    无物品输入时写 []，不能省略
//    fluid   用 tag 时写 { amount, tag }，用具体流体写 { amount, fluid }
//    temperature  { min: 573 } 或 { min, max }
//    pressure 可选，省略就是 0
//    speed / air_use_multiplier / exothermic 也都是可选的
// ============================================================

ServerEvents.recipes(event => {

    // ---------------------------------------------------------
    //  烈焰人蛋糕
    //  LPG 500mB + 烈焰粉 × 1，573K。
    //  现有 LPG 配方用「煤」，烈焰粉组合唯一，无冲突。
    //
    //  这条让 Create 的烈焰人燃烧室能长期烧，
    //  但要 573K + 烈焰粉，不如直接用铁砧的热块便宜。
    // ---------------------------------------------------------
    event.custom({
        type: 'pneumaticcraft:thermo_plant',
        inputs: {
            fluid: { amount: 500, tag: 'c:lpg' },
            item: { item: 'minecraft:blaze_powder' }
        },
        outputs: {
            item_output: { count: 1, id: 'create:blaze_cake' }
        },
        temperature: { min: 573 },
        pressure: 2.0
    }).id('maixr:interop/blaze_cake_from_lpg')

})
