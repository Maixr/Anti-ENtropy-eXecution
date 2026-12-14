// ============================================================================
//  ae2lt:overload_processing_factory 自定义配方
//  来源：存档「新的世界 (3)」方块实体 ae2lt:overload_processing_factory @ (281,130,28)
//  机器槽位：0-8 = 物品输入（9 格），9 = 闪电塌缩矩阵（升级），10 = 输出
//  世界里的输入（槽0-2 各 1 个完美模拟晶体，其余各 1）：
//    0/1/2 overload_sim:perfect_simulation_crystal
//    3     ae2lt:bulk_lightning_cell_component
//    4     anvilcraft:topaz_block
//    5     neoecoae:eco_lightning_cell_256m
//    6     entropy_tech:compressed_yunkuang_9x
//    7     ae2lt:tianshu_overload_main_core
//    8     entropy_tech:pure_yunkuang_9x
//    10    输出 = entropy_tech:overload_yunkuang
//  流体输入：mekanism_incomparable:flux 10000 mB
//  能量：16,000,000 FE；雷电：65535 / extreme_high_voltage（极高压）
//  热重载：/kubejs reload server_scripts
// ============================================================================

ServerEvents.recipes(event => {
    // 同一物品在多个槽位时合并成 count（配方匹配按物品聚合，最多 9 条输入）
    const INPUTS = [
        { id: 'overload_sim:perfect_simulation_crystal', count: 3 },
        { id: 'ae2lt:bulk_lightning_cell_component', count: 1 },
        { id: 'anvilcraft:topaz_block', count: 1 },
        { id: 'neoecoae:eco_lightning_cell_256m', count: 1 },
        { id: 'entropy_tech:compressed_yunkuang_9x', count: 1 },
        { id: 'ae2lt:tianshu_overload_main_core', count: 1 },
        { id: 'entropy_tech:pure_yunkuang_9x', count: 1 },
        { id: 'overload_sim:transcendent_crystal', count: 64 },
    ]

    event.custom({
        type: 'ae2lt:overload_processing',
        priority: 0,
        inputs: INPUTS.map(i => ({ ingredient: { item: i.id }, count: i.count })),
        inputFluid: { id: 'mekanism_incomparable:flux', amount: 10000 },
        results: [ { id: 'entropy_tech:overload_yunkuang', count: 1 } ],
        totalEnergy: 16000000,
        lightningCost: 65535,
        lightningTier: 'extreme_high_voltage'
    }).id('maixr:overload_yunkuang_from_factory')

    console.info('[overload-factory] 已添加 maixr:overload_yunkuang_from_factory → entropy_tech:overload_yunkuang x1')
})
