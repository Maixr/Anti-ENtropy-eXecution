ServerEvent.recipes(event => {
event.remove({output:'mmcr:parallel_controller_normal'});
event.shaped(Item.of('mmcr:parallel_controller_normal'),
            [
                'ABC',
                'DEF',
                'GHI'
            ],
            {
                A: 'mmcr:basic_casing',
                B: 'extendedae_plus:1024x_crafting_accelerator',
                C: 'mmcr:basic_casing',
                D: 'extendedae_plus:1024x_crafting_accelerator',
                E: 'extendedae_plus:1024x_crafting_accelerator',
                F: 'extendedae_plus:1024x_crafting_accelerator',
                G: 'mmcr:basic_casing',
                H: 'extendedae_plus:1024x_crafting_accelerator',
                I: 'mmcr:basic_casing'
            }
    ).id('maixr:parallel_controller_normal');

event.remove({output:'mmcr:parallel_controller_plus'});
event.shaped(Item.of('mmcr:parallel_controller_plus'),
            [
                'ABC',
                'DEF',
                'GHI'
            ],
            {
                A: 'mmcr:basic_casing',
                B: 'bigger_ae2:1024_core_crafting_accelerator',
                C: 'mmcr:basic_casing',
                D: 'bigger_ae2:1024_core_crafting_accelerator',
                E: 'mmcr:parallel_controller_normal',
                F: 'bigger_ae2:1024_core_crafting_accelerator',
                G: 'mmcr:basic_casing',
                H: 'bigger_ae2:1024_core_crafting_accelerator',
                I: 'mmcr:basic_casing'
            }
    ).id('maixr:parallel_controller_plus');

event.remove({output:'mmcr:parallel_controller_reinforced'});
event.shaped(Item.of('mmcr:parallel_controller_reinforced'),
            [
                'ABC',
                'DEF',
                'GHI'
            ],
            {
                A: 'neoecoae:crafting_parallel_core_l9',
                B: 'mmcr:parallel_controller_plus',
                C: 'neoecoae:crafting_parallel_core_l9',
                D: 'mmcr:parallel_controller_plus',
                E: 'neoecoae:crafting_parallel_core_l9',
                F: 'mmcr:parallel_controller_plus',
                G: 'neoecoae:crafting_parallel_core_l9',
                H: 'mmcr:parallel_controller_plus',
                I: 'neoecoae:crafting_parallel_core_l9'
            }
    ).id('maixr:parallel_controller_reinforced');

})