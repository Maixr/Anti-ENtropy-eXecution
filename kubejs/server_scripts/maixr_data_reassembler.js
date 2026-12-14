// ============================================================================
//  data_energistics:data_reassembler 自定义配方
//  时序僭越之钟 ×1 + 数据腐蚀液 4000 mB → 时间核心 ×64
//  热重载：/kubejs reload server_scripts
// ============================================================================

ServerEvents.recipes(event => {
    event.remove({ id: 'maixr:time_core_from_infinity_clock' })

    event.custom({
        type: 'data_energistics:data_reassembler',
        inputs: {
            items: [ { item: 'avaritia:infinity_clock' } ],
            fluids: [ { fluid: 'data_energistics:data_corrosion_liquid', amount: 4000 } ]
        },
        outputs: {
            items: [ { id: 'data_energistics:time_core', count: 64 } ]
        }
    }).id('maixr:time_core_from_infinity_clock')

    console.info('[data-reassembler] 已添加 maixr:time_core_from_infinity_clock: infinity_clock + 4000mB data_corrosion_liquid → time_core x64')
})
