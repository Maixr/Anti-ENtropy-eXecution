// ============================================================
//  Mekanism 氧化机（mekanism:oxidizing）
//  1× anvilcraft:plutonium_ingot → 100mb mekanism:plutonium
// ============================================================

ServerEvents.recipes(event => {

    event.custom({
        type: 'mekanism:oxidizing',
        input: {
            count: 1,
            item: 'anvilcraft:plutonium_ingot'
        },
        output: {
            amount: 100,
            id: 'mekanism:plutonium'
        }
    }).id('aenx:oxidizing/plutonium_ingot_to_plutonium')

    console.info('[AENX] mekanism:oxidizing plutonium recipe loaded')
})
