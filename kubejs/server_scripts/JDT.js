ServerEvents.recipes(event=>{
    event.remove({output:'jdte:greenhouse'});
    event.shaped(Item.of('jdte:greenhouse'),
            [
                'ABC',
                'DEF',
                'GHI'
            ],
            {
                A: 'justdirethings:eclipsealloy_ingot',
                B: 'mekmm:ultimate_planting_factory',
                C: 'justdirethings:eclipsealloy_ingot',
                D: 'justdirethings:celestigem',
                E: 'jdte:crystal_incubator',
                F: 'justdirethings:celestigem',
                G: 'justdirethings:eclipsealloy_ingot',
                H: 'justdirethings:time_crystal_block',
                I: 'justdirethings:eclipsealloy_ingot'
            }
    ).id('maixr:greenhouse');
    event.remove({output:'jdte:large_greenhouse'});
    event.shaped(Item.of('jdte:large_greenhouse'),
            [
                'ABC',
                'DEF',
                'GHI'
            ],
            {
                A: 'minecraft:tinted_glass',
                B: 'justdirethings:blockswappert2',
                C: 'minecraft:tinted_glass',
                D: 'mekmm:dense_planting_factory',
                E: 'jdte:greenhouse',
                F: 'mekanism_extras:cosmic_planting_factory',
                G: 'justdirethings:time_crystal_block',
                H: 'justdirethings:time_crystal_block',
                I: 'justdirethings:time_crystal_block'
            }
    ).id('maixr:large_greenhouse');
    event.remove({output:'justdynathings:light_wand'});
event.shaped(Item.of('justdynathings:light_wand'),
            [
                '  C',
                ' E ',
                'G  '
            ],
            {
                C: 'mekanism:block_refined_glowstone',
                E: 'justdirethings:eclipsegate_wand',
                G: 'minecraft:breeze_rod'
            }
    ).id('maixr:light_wand');
    event.remove({output:'justdynathings:advanced_light_wand'});
event.shaped(Item.of('justdynathings:advanced_light_wand'),
            [
                '  C',
                ' E ',
                'G  '
            ],
            {
                C: 'neoecoprototype:simplify_storage_component_4m',
                E: 'justdynathings:light_wand',
                G: 'anvilcraft:cursed_gold_block'
            }
    ).id('maixr:advanced_light_wand');
    event.remove({output:'justdirethings:time_wand'});
event.shaped(Item.of('justdirethings:time_wand'),
            [
                ' BC',
                ' EF',
                'G  '
            ],
            {
                B: 'justdirethings:time_crystal_block',
                C: 'jdte:time_fluid_catalyst',
                E: 'justdynathings:advanced_light_wand',
                F: 'justdirethings:time_crystal_block',
                G: 'data_energistics:time_core'
            }
    ).id('maixr:time_wand');
    event.remove({output:'jdte:basic_time_accelerator'});
event.shaped(Item.of('jdte:basic_time_accelerator'),
            [
                'ABC',
                'DEF',
                'GHI'
            ],
            {
                A: 'justdirethings:time_crystal',
                B: 'justdirethings:time_wand',
                C: 'justdirethings:time_crystal',
                D: 'justdirethings:celestigem_block',
                E: 'jdte:advanced_fluid_stabilizer',
                F: 'justdirethings:celestigem_block',
                G: 'justdirethings:time_crystal',
                H: 'justdirethings:celestigem_block',
                I: 'justdirethings:time_crystal'
            }
    ).id('maixr:basic_time_accelerator');
    event.remove({output:'jdte:advanced_time_accelerator'});
event.shaped(Item.of('jdte:advanced_time_accelerator'),
            [
                'ABC',
                'DEF',
                'GHI'
            ],
            {
                A: 'justdirethings:time_crystal_block',
                B: 'justdynathings:advanced_time_wand',
                C: 'justdirethings:time_crystal_block',
                D: 'jdte:energy_overload_upgrade',
                E: 'jdte:basic_time_accelerator',
                F: 'jdte:ultimate_overclock_upgrade',
                G: 'justdirethings:time_crystal_block',
                H: 'justdirethings:eclipsealloy_block',
                I: 'justdirethings:time_crystal_block'
            }
    ).id('maixr:advanced_time_accelerator');
    event.remove({output:'justdynathings:advanced_time_wand'});
event.shaped(Item.of('justdynathings:advanced_time_wand'),
            [
                ' B ',
                'DEF',
                ' H '
            ],
            {
                B: 'data_energistics:time_core',
                D: 'jdte:repair_talisman',
                E: 'extendedae_plus:basic_core',
                F: 'jdte:ultimate_overclock_upgrade',
                H: 'jdte:time_multitool'
            }
    ).id('maixr:advanced_time_wand');
    event.remove({output:'jdte:ultimate_time_wand'});
event.shaped(Item.of('jdte:ultimate_time_wand'),
            [
                '  C',
                ' E ',
                'G  '
            ],
            {
                C: 'mekanism_incomparable:photonic_alloy',
                E: 'justdynathings:advanced_time_wand',
                G: 'justdynathings:advanced_time_wand'
            }
    ).id('maixr:ultimate_time_wand');
    event.remove({output:'justdirethings:eclipsegate_wand'});
event.shaped(Item.of('justdirethings:eclipsegate_wand'),
            [
                '  C',
                ' E ',
                'G  '
            ],
            {
                C: 'justdirethings:eclipsealloy_block',
                E: 'justdirethings:voidshift_wand',
                G: 'constructionwand:infinity_wand'
            }
    ).id('maixr:eclipsegate_wand');
    event.remove({output:'jdte:advanced_fluid_stabilizer'});
event.shaped(Item.of('jdte:advanced_fluid_stabilizer'),
            [
                'ABC',
                'DEF',
                'GHI'
            ],
            {
                A: 'jdte:range_upgrade',
                B: 'jdte:fluid_upgrade',
                C: 'jdte:range_upgrade',
                D: 'justdirethings:polymorphic_catalyst',
                E: 'jdte:basic_fluid_stabilizer',
                F: 'jdte:time_fluid_catalyst',
                G: 'jdte:range_upgrade',
                H: 'jdte:fluid_upgrade',
                I: 'jdte:range_upgrade'
            }
    ).id('maixr:advanced_fluid_stabilizer');
})