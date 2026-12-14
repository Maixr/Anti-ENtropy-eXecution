// ============================================================
//  三线联动 · 铁砧工艺配方（anvilcraft:*）
// ------------------------------------------------------------
//  全部走 Anvilcraft 自己机器的联动配方都在这个文件里。
//  出问题看日志里的 pal_anvilcraft.js，再按配方 id 定位：
//    maixr:interop/compressed_iron_block_from_compress   item_compress
//    maixr:interop/compressed_stone_from_compress        block_compress
//    maixr:interop/lubricant_from_diesel                 solid_liquid
//    maixr:interop/royal_steel_from_compressed_iron      super_heating
//
//  为什么不写 Create 加工配方：
//    Create 的机器无法区分「输入相同、产物不同」的配方，会随机挑一条，
//    造成串配方。所以联动全部走 Anvilcraft 和 PNC 自己的机器。
//
//  Anvilcraft 各配方类型的硬限制（踩过的坑）：
//    block_compress  只接受 2 个方块，写 3 个以上会抛
//                    "AnvilItemProcessRecipe only support 2 inputs"
//    solid_liquid    需要 consume 字段声明流体消耗量
//    super_heating   走 #anvilcraft:gems 标签匹配任意宝石
// ============================================================

ServerEvents.recipes(event => {
    event.remove({id:'anvilcraft:generated/vanilla/compress/source/minecraft/iron_block'})

    // ---------------------------------------------------------
    //  压缩铁块（item_compress）
    //  9 铁锭压成 1 个压缩铁块，和 PNC 的「9 铁锭 = 1 铁块 @2 bar」等价，
    //  但不需要压力室。适合压力室还没搭好的时候。
    //  现有 item_compress 只有食物和木板，无冲突。
    // ---------------------------------------------------------
    event.custom({
        type: 'anvilcraft:item_compress',
        ingredients: [
            { count: 9, items: 'minecraft:iron_ingot' }
        ],
        results: [
            { count: 1, id: 'pneumaticcraft:compressed_iron_block' }
        ]
    }).id('maixr:interop/compressed_iron_block_from_compress')

    // ---------------------------------------------------------
    //  压缩石（block_compress）
    //  2 圆石压成 1 个压缩石，替代 PNC 压力室的 1 bar 配方。
    //  现有 block_compress 有「石头×2 → 深板岩」，这里用圆石，无冲突。
    // ---------------------------------------------------------
    event.custom({
        type: 'anvilcraft:block_compress',
        inputs: [
            { blocks: 'minecraft:cobblestone' },
            { blocks: 'minecraft:cobblestone' }
        ],
        result: { block: 'pneumaticcraft:compressed_stone' }
    }).id('maixr:interop/compressed_stone_from_compress')

    // ---------------------------------------------------------
    //  润滑油（solid_liquid）
    //  柴油 1000mB + 红石 × 1 → 润滑油 1000mB。
    //  和 PNC 热力加工厂完全等价，但不需要 373K。
    //  现有 solid_liquid 是水泥和附魔液，无柴油，无冲突。
    // ---------------------------------------------------------
    event.custom({
        type: 'anvilcraft:solid_liquid',
        consume: 1000,
        fluid: 'pneumaticcraft:diesel',
        ingredients: [
            { count: 1, items: 'minecraft:redstone' }
        ],
        results: [],
        transform: { amount: 1000, id: 'pneumaticcraft:lubricant' }
    }).id('maixr:interop/lubricant_from_diesel')

    // ---------------------------------------------------------
    //  皇家钢（super_heating）
    //  压缩铁块 × 2 + 钻石 × 1 + 任意宝石 × 1。
    //  原版 base 是「铁锭×2 + 钻石 + 宝石」，这里把铁锭换成压缩铁块，
    //  少 2 铁锭，但要多产 2 个压缩铁块（压力室），总体不算白送。
    //  输入物与原版不同，无冲突。
    // ---------------------------------------------------------
    event.custom({
        type: 'anvilcraft:super_heating',
        ingredients: [
            { count: 2, items: 'pneumaticcraft:compressed_iron_block' },
            { items: 'minecraft:diamond' },
            { items: '#anvilcraft:gems' }
        ],
        results: [{ count: 16, id: 'anvilcraft:royal_steel_ingot' }]
    }).id('maixr:interop/royal_steel_from_compressed_iron')

})
