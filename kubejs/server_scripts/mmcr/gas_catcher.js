MMCREvents.server(event => {
    const api = event.getAPI()
    const structure = event.createStructure("aenx:large_unstable_dimensional_gas_catcher")
        .pattern("AXXXXXXA", "ABDDDDBA", "EEFGFFEE", "  FHHG  ", "EEGHHFEE", "  FFGF  ", "XXXAAXXX", "IIIIIIII")
        .pattern("XJJJJJJX", "BKKLLMMB", "EKKLLMME", " KK  MM ", "EKK  MME", " KK  MM ", "X      X", "INNNNNNI")
        .pattern("XJJJJJJX", "DKLLLLMD", "FKLOOLMF", "GK    MF", "FK    MG", "FK    MF", "X      X", "INNNNNNI")
        .pattern("XJJJJJJX", "DLLLLLLD", "FLO  OLG", "H      H", "H      H", "G      F", "A      A", "INNNNNNI")
        .pattern("XJJJJJJX", "DLLLLLLD", "GLO  OLF", "H      H", "H      H", "F      G", "A      A", "INNNNNNI")
        .pattern("XJJJJJJX", "DMLLLLKD", "FMLOOLKF", "FM    KG", "GM    KF", "FM    KF", "X      X", "INNNNNNI")
        .pattern("XJJJJJJX", "BMMLLKKB", "EMMLLKKE", " MM  KK ", "EMM  KKE", " MM  KK ", "X      X", "INNNNNNI")
        .pattern("AXXXXXXA", "ABDDDDBA", "EEFFGFEE", "  GCHF  ", "EEFHHGEE", "  FGFF  ", "XXXAAXXX", "IIIIIIII")
        .set('X', api.block('mekanism:block_steel'))
        .set('A', api.block('mekanism_incomparable:augment_control_matrix'))
        .set('B', api.block('mekanism_extras:supreme_induction_provider'))
        .set('D', api.block('mekanism:steel_casing'))
        .set('E', api.block('createmoremachines:netherite_alloy_block'))
        .set('F', api.block('createaddition:electrum_block'))
        .set('G', api.block('extendedae_plus:lattra_crystal_block'))
        .set('H', api.anyOf(
            api.block('mekanism:block_steel'),
            api.anyOfItemInput(),
            api.anyOfItemOutput(),
            api.anyOfEnergyInput(),
            api.parallelControllers(),
            api.factoryController(),
            api.anyOfFluidInput(),
            api.anyOfFluidOutput(),
            api.anyOfChemicalPorts(),
            ))
        .set('I', api.state('ae2_gvt:hub_helix_black[formed=false]'))
        .set('J', api.block('anvilcraft_pigsplus:logic_alloy_block'))
        .set('K', api.block('alexscaves:block_of_azure_neodymium'))
        .set('L', api.state('ufo:liquid_starlight_fluid_block[level=0]'))
        .set('M', api.block('alexscaves:block_of_scarlet_neodymium'))
        .set('N', api.state('mekmm:ambient_gas_collector[active=false,facing=south,fluid_logged=empty]'))
        .set('O', api.state('ufo:liquid_starlight_fluid_block[level=2]'))
        .controller('C')
        .build()
})
