// ============================================================
//  End Crafting Table (avaritia:end_crafting_table) @ 268,130,29
//  Actual 5x3 layout from the screenshot / TierCraftTile inventory.
//  tier 3 = End Crafting Table.
// ============================================================

ServerEvents.recipes(event => {

    // Remove the older 7x7 / 30-output recipe from avarita.js.
    event.remove({ id: 'maixr:ae2lt_overload_alloy_blank' })

    event.custom({
        type: 'avaritia:shaped_table',
        tier: 3,
        key: {
            T: { item: 'ae2ts:time_ingot' },
            D: { item: 'data_energistics:digisidian_memorize_ingot' },
            S: { item: 'ae2ts:spatial_ingot' },
            A: { item: 'enderio_evolution:stellar_alloy_ingot' },
            C: { item: 'ae2cs:charged_overload_crystal_block' },
            P: { item: 'pasterdream:dyedream_crack' }
        },
        pattern: [
            'TDSDT',
            'ACPCA',
            'SDTDS'
        ],
        result: { count: 10, id: 'ae2lt:overload_alloy_blank' }
    }).id('maixr:ae2lt_overload_alloy_blank_from_end_table')

    console.info('[AENX] end table overload_alloy_blank x10 recipe loaded (5x3)')
})
