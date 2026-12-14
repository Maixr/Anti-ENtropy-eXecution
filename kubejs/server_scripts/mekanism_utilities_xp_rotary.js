// 液体经验 -> 化学经验（Mekanism 旋转冷凝机 / Rotary Condensentrator）
// 输入改为任意 #c:experience 流体；输出仍为 mekanism_utilities:xp。
ServerEvents.recipes(event => {
    event.remove({ id: 'mekanism_utilities:rotary/xp' })

    event.custom({
        type: 'mekanism:rotary',
        chemical_input: {
            amount: 100,
            chemical: 'mekanism_utilities:xp'
        },
        chemical_output: {
            amount: 100,
            id: 'mekanism_utilities:xp'
        },
        fluid_input: {
            amount: 1,
            tag: 'c:experience'
        },
        fluid_output: {
            amount: 1,
            id: 'mekanism_utilities:xp'
        }
    }).id('mekanism_utilities:rotary/xp')
})
