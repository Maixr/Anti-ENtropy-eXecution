// ============================================================
//  气动工艺 · 亚马龙（Amadron）下架清单
// ------------------------------------------------------------
//  为什么不能只靠 event.remove({output:...}) 思路：
//    亚马龙报价全部是 data/<mod>/recipe/amadron/*.json 的
//    "static": true 静态报价，AmadronOfferManager 会把它们
//    无条件全部上架（level 字段只对 static:false 的随机报价生效）。
//
//  怎么下架：
//    1) 主手段：kubejs/data/appliedpneumatics/recipe/amadron/*.json
//       同路径覆盖模组 JSON，加 neoforge:conditions: [{type: neoforge:false}]
//       —— 数据层直接不加载这条配方，JEI 里也不会出现。
//    2) 本文件：再按 id 删一次。KubeJS 若把该配方解析进了自己的配方表，
//       这一步能兜住；没解析到就是空操作，不会报错。
//
//  范围：应用气动（appliedpneumatics）往气动商店里塞的 11 条报价全封。
//  这些是 AE 侧材料 / 元件，本包有自己的获取节奏（云矿粉碎、压力室、
//  AE 压印链），不该在亚马龙里花绿宝石直接买。
//  气动工艺【自己】的 12 条静态报价（PCB 图纸 / 3 个装配程序 / 油料兑换）
//  是模组正规途径，不在此列。
// ============================================================

console.info('[PAL] 加载 pneumatic_amadron.js（亚马龙下架清单）')

const BANNED_AMADRON_OFFERS = [
    'appliedpneumatics:amadron/certus_quartz_crystal_to_emerald',
    'appliedpneumatics:amadron/emerald_to_air_cell_shell',
    'appliedpneumatics:amadron/emerald_to_blank_pattern',
    'appliedpneumatics:amadron/emerald_to_certus_quartz_crystal',
    'appliedpneumatics:amadron/emerald_to_fluid_cell_housing',
    'appliedpneumatics:amadron/emerald_to_fluix_crystal',
    'appliedpneumatics:amadron/emerald_to_item_cell_housing',
    'appliedpneumatics:amadron/emerald_to_sky_stone_block',
    'appliedpneumatics:amadron/fluix_crystal_to_emerald',
    'appliedpneumatics:amadron/singularity_to_emerald',
    'appliedpneumatics:amadron/sky_stone_block_to_emerald'
]

ServerEvents.recipes(event => {
    BANNED_AMADRON_OFFERS.forEach(id => event.remove({ id: id }))
})
