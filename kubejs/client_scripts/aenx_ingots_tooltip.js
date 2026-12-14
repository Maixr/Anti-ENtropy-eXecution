const AENX_INGOTS = [
    'aenx:aukien_ingot',
    'aenx:star_aukien_ingot',
    'aenx:neutron_constrained_aukien_ingot',
    'aenx:anti_silicon_ingot',
    'aenx:aukien_silicon_twin_ingot',
    'aenx:aukien_symbiotic_ingot',
    'aenx:neutron_rich_aukien_ingot',
    'aenx:star_silicon_ingot',
    'aenx:ultimate_silicon_ingot',
    'aenx:plasma_aukien_ingot',
    'aenx:super_silicon_ingot',
    'aenx:overloaded_aukien_ingot',
    'aenx:abundant_endless_aualloy_ingot',
    'aenx:meteoritic_critical_constrained_aukien_ingot'
]

AENX_INGOTS.forEach(id => {
    ItemEvents.dynamicTooltips(id, event => {
        if (event.shift) {
            event.add([Text.lightPurple(Text.literal('它似乎在抗拒UU物质'))])
        }
    })
})
