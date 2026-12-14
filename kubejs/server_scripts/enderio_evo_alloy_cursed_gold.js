// ============================================================
//  末影接口：进化 —— 合金烧炼「诅咒金锭」
// ------------------------------------------------------------
//  输入：1x betternether:cincinnasite_ingot（辛辛那斯石锭）
//        1x justdirethings:blazegold_ingot（烈焰金锭）
//        3x sfm:xp_shard  或  16x create_sa:heap_of_experience（经验）
//  输出：2x anvilcraft:cursed_gold_ingot（诅咒金锭）
//
//  为什么是两条配方：合金炉第三个槽位只能放一种东西，而两种替代材料数量不同（3 / 16），
//  没法用 tag 合并（tag 无法表达不同数量），所以拆成两条并列配方。
//
//  类型 enderio:alloy_smelting，字段照抄 enderio_evolution 自带配方：
//    energy 10000~20000 / experience 0.3~3 / inputs 最多 3 个 {count, item|tag} / output {count, id}
//  这里取 energy=20000、experience=1.0（诅咒金属于高阶材料，可按需要调）。
// ============================================================

ServerEvents.recipes(event => {

    // ── ① 用 3 个经验碎片 ──
    event.custom({
        type: 'enderio:alloy_smelting',
        energy: 20000,
        experience: 1.0,
        inputs: [
            { count: 1, item: 'betternether:cincinnasite_ingot' },
            { count: 1, item: 'justdirethings:blazegold_ingot' },
            { count: 3, item: 'sfm:xp_shard' }
        ],
        output: { count: 2, id: 'anvilcraft:cursed_gold_ingot' }
    }).id('maixr:alloy_smelting/cursed_gold_from_xp_shard')

    // ── ② 用 16 个经验堆 ──
    event.custom({
        type: 'enderio:alloy_smelting',
        energy: 20000,
        experience: 1.0,
        inputs: [
            { count: 1, item: 'betternether:cincinnasite_ingot' },
            { count: 1, item: 'justdirethings:blazegold_ingot' },
            { count: 16, item: 'create_sa:heap_of_experience' }
        ],
        output: { count: 2, id: 'anvilcraft:cursed_gold_ingot' }
    }).id('maixr:alloy_smelting/cursed_gold_from_heap_of_experience')

    console.info('[enderio-evo] 已添加 2 条合金烧炼配方 → 2x anvilcraft:cursed_gold_ingot')

})
