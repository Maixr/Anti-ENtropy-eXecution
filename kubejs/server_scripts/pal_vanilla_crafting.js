// ============================================================
//  PNC 平行路线 · 原版工作台配方（minecraft:crafting_shaped）
// ------------------------------------------------------------
//  出问题看日志里的 pal_vanilla_crafting.js。
//    maixr:pnc/pcb_blueprint
//
//  PCB 蓝图：原版只能靠机械师村民或亚马龙买。
//  给一个工作台配方，让 UV 灯箱、蚀刻槽、印刷电路板这条链
//  在加压前就能独立启动。
// ============================================================

ServerEvents.recipes(event => {

    event.shaped(Item.of('pneumaticcraft:pcb_blueprint'), [
        'ABA',
        'CDC',
        'EEE'
    ], {
        A: 'minecraft:paper',
        B: 'minecraft:blue_dye',
        C: 'minecraft:redstone',
        D: 'pneumaticcraft:ingot_iron_compressed',
        E: 'minecraft:glass_pane'
    }).id('maixr:pnc/pcb_blueprint')

})
