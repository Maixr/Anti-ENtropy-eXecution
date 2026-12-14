// ============================================================
//  终焉工作台（Re-Avaritia tier 4 / 9x9）：摆满的 81 件材料 → 1x extendedae_plus:basic_core
// ------------------------------------------------------------
//  配方内容由存档实际内容生成（avaritia:mod_craft_tile @ -42,95,-44，Size=81）：
//    24x avaritia:infinity_ingot / 12x ae2:quantum_link / 4x neutron_gear / 4x star_fuel
//    其余 37 种各 1 个（AE2 系处理器 + 各附属处理器/卡片 + 混沌核心等）
//
//  用 avaritia:shaped_table（有序 9x9）：mod 自带大量 9 行样本，格式已验证；
//  相比 shapeless_table 更稳（mod 里 shapeless 最大只有 27 条，81 条无先例）。
//  tier=4 对应 9x9 工作台；空格子写 ' '（这里没有空格，81 格全满）。
// ============================================================

ServerEvents.recipes(event => {

    event.custom({
        type: 'avaritia:shaped_table',
        key: {
        'a': { item: 'ae2_overclocked:capacity_card' },
        'b': { item: 'avaritia:infinity_ingot' },
        'c': { item: 'entropy_tech:compressed_yunkuang_8x' },
        'd': { item: 'ae2wtlib:quantum_bridge_card' },
        'e': { item: 'ae2omnicells:omni_link_processor' },
        'f': { item: 'ae2omnicells:complex_link_processor' },
        'g': { item: 'ae2omnicells:multidimensional_expansion_processor' },
        'h': { item: 'ae2cs:resonating_processor' },
        'i': { item: 'ae2cs:simple_processor' },
        'j': { item: 'appliedcreate:stress_processor' },
        'k': { item: 'appliedcreate:advanced_stress_processor' },
        'l': { item: 'ae2:engineering_processor' },
        'm': { item: 'ae2:quantum_link' },
        'n': { item: 'data_energistics:time_core' },
        'o': { item: 'ae2:logic_processor' },
        'p': { item: 'advanced_ae:quantum_processor' },
        'q': { item: 'avaritia:neutron_gear' },
        'r': { item: 'avaritia:star_fuel' },
        's': { item: 'ae2:calculation_processor' },
        't': { item: 'entropy_tech:pure_yunkuang_8x' },
        'u': { item: 'entropy_tech:entropy_processor' },
        'v': { item: 'ae2:formation_core' },
        'w': { item: 'avaritia:endest_pearl' },
        'x': { item: 'ae2:annihilation_core' },
        'y': { item: 'ufo:dimensional_processor' },
        'z': { item: 'ae2_overclocked:parallel_card_max' },
        'A': { item: 'ae2lt:overload_processor' },
        'B': { item: 'appflux:energy_processor' },
        'C': { item: 'ae2_gvt:paradox_processor' },
        'D': { item: 'draconicevolution:chaotic_core' },
        'E': { item: 'data_energistics:data_processor' },
        'F': { item: 'ae2_gvt:antigravity_processor' },
        'G': { item: 'ae2_gvt:gravity_processor' },
        'H': { item: 'myotus:compat_processor' },
        'I': { item: 'ae2craftcore:quantum_processor_6' },
        'J': { item: 'appgen:origination_processor' },
        'K': { item: 'neoecoae:superconducting_processor' },
        'L': { item: 'megacells:accumulation_processor' },
        'M': { item: 'ae2_overclocked:overclock_card' },
        'N': { item: 'insaneae:quantum_acceleration_card' },
        'O': { item: 'ae2_overclocked:super_energy_card' }
        },
        pattern: [
        'abbbcbbbd',
        'befghijkb',
        'blmmnmmob',
        'bpmqrqmsb',
        'Nuvrwrxyz',
        'bAmqrqmBb',
        'bCmmDmmEb',
        'bFGHIJKLb',
        'MbbbtbbbO'
        ],
        result: { count: 1, id: 'extendedae_plus:basic_core' },
        tier: 4
    }).id('maixr:basic_core_from_tier4_table')

    console.info('[avaritia] 已添加 9x9 配方 → 1x extendedae_plus:basic_core')

})
