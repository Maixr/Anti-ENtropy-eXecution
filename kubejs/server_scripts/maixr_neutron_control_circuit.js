// ============================================================================
//  avaritia:extreme_crafting_table（tier 4）配方：中子控制电路 ×2
//  来源：存档「新的世界 (3)」avaritia:mod_craft_tile @ 259,130,34
//  热重载：/kubejs reload server_scripts
// ============================================================================

ServerEvents.recipes(event => {
    event.remove({ id: 'maixr:neutron_control_circuit_x2' })

    event.custom({
        type: 'avaritia:shaped_table',
        tier: 4,
        pattern: [
            '  H H H  ',
            ' CACACAC ',
            'GADLLLDAJ',
            ' CEBFBEC ',
            'GAEFKFEAJ',
            ' CEBFBEC ',
            'GADLLLDAJ',
            ' CACACAC ',
            '  I I I  ',
        ],
        key: {
            A: { item: 'avaritia:neutron_gear' },
            B: { item: 'avaritia_expand:wither_totem' },
            C: { item: 'avaritia_integration:alloy_neutron' },
            D: { item: 'avaritia_integration:neutron_capacitor' },
            E: { item: 'avaritia_integration:neutron_energy_tablet' },
            F: { item: 'avaritia_integration:neutron_grinding_ball' },
            G: { item: 'avaritia_integration:neutron_ring' },
            H: { item: 'avaritia_integration:neutron_screw' },
            I: { item: 'avaritia_integration:neutron_spring' },
            J: { item: 'avaritia_integration:neutron_wire' },
            K: { item: 'extendedae_plus:basic_core' },
            L: { item: 'mekanism_utilities:comet_control_circuit' },
        },
        result: { count: 2, id: 'avaritia_integration:neutron_control_circuit' }
    }).id('maixr:neutron_control_circuit_x2')

    console.info('[neutron-circuit] 已添加 9x9 tier4 配方 → avaritia_integration:neutron_control_circuit x2')
})
