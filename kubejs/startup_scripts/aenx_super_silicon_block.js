// 超能硅岩：给 AE2 熵变室提供方块输入形态
StartupEvents.registry('block', event => {
    event.create('aenx:super_silicon_block')
        .texture('aenx:block/super_silicon_block')
        .hardness(5)
        .resistance(10)
})
