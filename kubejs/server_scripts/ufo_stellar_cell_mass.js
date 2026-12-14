// ============================================================
//  UFO 恒星模拟（ufo:stellar_simulation）—— 分等级的超大批量合成
// ------------------------------------------------------------
//  field_tier 是**最低要求**（字节码依据：getStartErrors 里
//  fieldLevel >= recipe.getFieldTier() 才允许启动），
//  所以「1/2/3 级都能造、产出按级缩放」只能写成 3 条独立配方：
//    I  级：field_tier=1，产出 1/4
//    II 级：field_tier=2，产出 1/2
//    III级：field_tier=3，产出 100%
//
//  输入（三级相同）：
//    4x ufo:dark_matter（暗物质，主料）
//    8x ufo:aether_containment_capsule（以太收容胶囊）
//    1024x entropy_tech:negi_singularity（负熵奇点）
//    100000 mB ufo:source_spatial_fluid（空间源液）
//    100000 mB ufo:source_temporal_fluid（时间源液）
//  流体产出（三级相同）：80000 mB justdirethings:time_fluid_source（时间流体）
//  物品产出：见各级
// ============================================================

ServerEvents.recipes(event => {

    function stellarBulk(id, name, tier, cell, comp, core) {
        event.custom({
            type: 'ufo:stellar_simulation',
            simulation_name: name,
            energy: 5000000000,
            time: 1200,
            coolant_amount: 1000000,
            cooling_level: 3,
            field_tier: tier,
            fuel_amount: 500000,
            fuel_fluid: 'ufo:raw_star_matter_plasma',
            item_inputs: [
                { amount: 4, ingredient: { item: 'ufo:dark_matter' } },
                { amount: 8, ingredient: { item: 'ufo:aether_containment_capsule' } },
                { amount: 1024, ingredient: { item: 'entropy_tech:negi_singularity' } }
            ],
            fluid_inputs: [
                { amount: 100000, ingredient: { fluid: 'ufo:source_spatial_fluid' } },
                { amount: 100000, ingredient: { fluid: 'ufo:source_temporal_fluid' } }
            ],
            item_outputs: [
                { '#': cell, '#t': 'ae2:i', id: 'ae2:cell_component_1k' },
                { '#': comp, '#t': 'ae2:i', id: 'mekanism_incomparable:control_circuit_component' },
                { '#': core, '#t': 'ae2:i', id: 'mekanism_incomparable:control_circuit_core' }
            ],
            fluid_outputs: [
                { '#': 80000, '#t': 'ae2:f', id: 'justdirethings:time_fluid_source' }
            ]
        }).id(id)
    }

    // Ⅰ 级：产出 ×1/4
    stellarBulk('maixr:stellar_simulation/cell_component_mass_synthesis_t1', 'Cell Component Mass Synthesis I', 1, 1048576, 1048576, 262144)

    // Ⅱ 级：产出 ×1/2
    stellarBulk('maixr:stellar_simulation/cell_component_mass_synthesis_t2', 'Cell Component Mass Synthesis II', 2, 2097152, 2097152, 524288)

    // Ⅲ 级：满额
    stellarBulk('maixr:stellar_simulation/cell_component_mass_synthesis_t3', 'Cell Component Mass Synthesis III', 3, 4194304, 4194304, 1048576)

    console.info('[ufo-stellar] 已添加 3 条分等级配方（I:1/4  II:1/2  III:全额），fluid out = 80k time_fluid_source')

})
