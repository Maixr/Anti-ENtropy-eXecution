// ============================================================================
//  mekanism_utilities:meteor_collector 自定义配方（两批，10 + 9 均分 #minecraft:trim_templates 全部 19 个）
//  crop/soil 不被消耗（GreenHouseCachedRecipe 只扣 fertilizer）；每个输出条目独立 50% 概率，40 tick 完成
//  热重载：/kubejs reload server_scripts
// ============================================================================

ServerEvents.recipes(event => {
    const SOIL = { count: 1, item: 'anvilcraft:eight_to_one_smithing_template' }
    const FERT = { amount: 1000, fluid: 'mekanismgenerators:fusion_fuel' }
    const DURATION = 40

    function makeOutputs(list) {
        return list.map(id => ({ chance: 0.5, value: { count: 1, id } }))
    }

    const BATCH1 = ['minecraft:ward_armor_trim_smithing_template', 'minecraft:spire_armor_trim_smithing_template', 'minecraft:coast_armor_trim_smithing_template', 'minecraft:eye_armor_trim_smithing_template', 'minecraft:dune_armor_trim_smithing_template', 'minecraft:wild_armor_trim_smithing_template', 'minecraft:rib_armor_trim_smithing_template', 'minecraft:tide_armor_trim_smithing_template', 'minecraft:sentry_armor_trim_smithing_template', 'minecraft:vex_armor_trim_smithing_template']
    const BATCH2 = ['minecraft:snout_armor_trim_smithing_template', 'minecraft:wayfinder_armor_trim_smithing_template', 'minecraft:shaper_armor_trim_smithing_template', 'minecraft:silence_armor_trim_smithing_template', 'minecraft:raiser_armor_trim_smithing_template', 'minecraft:host_armor_trim_smithing_template', 'minecraft:flow_armor_trim_smithing_template', 'minecraft:bolt_armor_trim_smithing_template', 'alexscaves:polarity_armor_trim_smithing_template']

    event.remove({ id: 'maixr:trim_templates_batch1' })
    event.remove({ id: 'maixr:trim_templates_batch2' })

    event.custom({
        type: 'mekanism_utilities:meteor_collector',
        crop: { count: 1, item: 'avaritia:infinity_catalyst' },
        soil: SOIL,
        fertilizer: FERT,
        duration: DURATION,
        output: makeOutputs(BATCH1)
    }).id('maixr:trim_templates_batch1')

    event.custom({
        type: 'mekanism_utilities:meteor_collector',
        crop: { count: 1, item: 'avaritia:infinity_nugget' },
        soil: SOIL,
        fertilizer: FERT,
        duration: DURATION,
        output: makeOutputs(BATCH2)
    }).id('maixr:trim_templates_batch2')

    console.info(`[meteor] 两批锻模配方: ${BATCH1.length} + ${BATCH2.length} 个 trim，每个独立 50% 概率，40 tick 完成`)
})
