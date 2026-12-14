MMCREvents.startup(event => {
 // 注册机器炼狱锻井
const nether_well = event
        .createMachine("aenx:nether_well")      //注册机器id
        .recipePool("aenx:nether_well")         //绑定机器配方池
        .displayNameKey("machine.aenx.nether_well")         //注册机器的显示键名
        .appearance("createmoremachines:netherite_casing")        //选择机器的底座外观
     
nether_well
        .allowMultithreading()      //允许机器拥有多线程特性
        .allowParallelism()         //允许机器拥有多并行特性
        .maxParallelAmount(2147483647) //设置机器的并行上限，默认为1
        .factoryThreads(16)         //工厂线程上限（>1 才会真正开启工厂/多线程调度）
     
    // 完成注册
    nether_well.register()
     
//注册机器电路装配矩阵
const circuit_assembler = event
    .createMachine("aenx:circuit_assembler")      //注册机器id
    .recipePool("aenx:circuit_assembler")         //绑定机器配方池
    .displayNameKey("machine.aenx.circuit_assembler")         //注册机器的显示键名
    .appearance("mmcr:base_casing")        //选择机器的底座外观

circuit_assembler
    .allowMultithreading()      //允许机器拥有多线程特性
    .allowParallelism()         //允许机器拥有多并行特性
    .maxParallelAmount(2147483647) //设置机器的并行上限，默认为1
    .factoryThreads(16)

// 完成注册
circuit_assembler.register()

//注册机器奇点凝聚者
const singularity_maker = event
    .createMachine("aenx:singularity_maker")      //注册机器id
    .recipePool("aenx:singularity_maker")         //绑定机器配方池
    .displayNameKey("machine.aenx.singularity_maker")         //注册机器的显示键名
    .appearance("mattercondensertiers:ultimate_matter_condenser")        //选择机器的底座外观

singularity_maker
    .allowMultithreading()      //允许机器拥有多线程特性
    .allowParallelism()         //允许机器拥有多并行特性
    .maxParallelAmount(2147483647) //设置机器的并行上限，默认为1
    .factoryThreads(16)

singularity_maker.register()

// 逆熵解释器
const anti_entropy_ide = event
    .createMachine("aenx:anti_entropy_ide")
    .recipePool("aenx:anti_entropy_ide")
    .displayNameKey("machine.aenx.anti_entropy_ide")
    .appearance("ae2:controller")
    
anti_entropy_ide
    .allowMultithreading()
    .allowParallelism()
    .maxParallelAmount(2147483647)
    .factoryThreads(16)

anti_entropy_ide.register()

//鸿水之眼
const flood_eye = event
    .createMachine("aenx:flood_eye")
    .recipePool("aenx:flood_eye")
    .displayNameKey("machine.aenx.flood_eye")
    .appearance("minecraft:sea_lantern")

flood_eye
    .allowMultithreading()
    .allowParallelism()
    .maxParallelAmount(2147483647)
    .factoryThreads(16)

flood_eye.register()

//执行之塔
const execution_tower = event
    .createMachine("aenx:execution_tower")
    .recipePool("aenx:execution_tower")
    .displayNameKey("machine.aenx.execution_tower")
    .appearance("mmcr:base_casing")

execution_tower
    .allowMultithreading()
    .allowParallelism()
    .maxParallelAmount(2147483647)
    .factoryThreads(16)

execution_tower.register()

//化学产业链中枢
const chemical_manipulator = event
    .createMachine("aenx:chemical_manipulator")
    .recipePool("aenx:chemical_manipulator")
    .displayNameKey("machine.aenx.chemical_manipulator")
    .appearance("mekanism_incomparable:advanced_control_matrix")

chemical_manipulator
    .allowMultithreading()
    .allowParallelism()
    .maxParallelAmount(2147483647)
    .factoryThreads(16)

chemical_manipulator.register()

//化学键操纵者
const chemical_bond_manipulator = event
    .createMachine("aenx:chemical_bond_manipulator")
    .recipePool("aenx:chemical_bond_manipulator")
    .displayNameKey("machine.aenx.chemical_bond_manipulator")
    .appearance('mekanism_incomparable:ultimate_control_matrix')

chemical_bond_manipulator
    .allowMultithreading()
    .allowParallelism()
    .maxParallelAmount(2147483647)
    .factoryThreads(16)
    
chemical_bond_manipulator.register()

//大型引力子约束靶丸对撞装置
const target_collider = event
    .createMachine("aenx:target_collider")
    .recipePool("aenx:target_collider")
    .displayNameKey("machine.aenx.target_collider")
    .appearance("ae2_gvt:gravity_block")

target_collider
    .allowMultithreading()
    .allowParallelism()
    .maxParallelAmount(2147483647)
    .factoryThreads(16)

target_collider.register()

//大型污浊矿石再处理机
const large_reprocessor = event
    .createMachine("aenx:large_reprocessor")
    .recipePool("aenx:large_reprocessor")
    .displayNameKey("machine.aenx.large_reprocessor")
    .appearance("mmcr:base_casing")

large_reprocessor
    .allowMultithreading()
    .allowParallelism()
    .maxParallelAmount(2147483647)
    .factoryThreads(16)

large_reprocessor.register()

//潮汐动能引擎
const tidal_engine = event
    .createMachine("aenx:tidal_engine")
    .recipePool("aenx:tidal_engine")
    .displayNameKey("machine.aenx.tidal_engine")
    .appearance("mmcr:base_casing")

tidal_engine
    .allowMultithreading()
    .allowParallelism()
    .maxParallelAmount(2147483647)
    .factoryThreads(16)

tidal_engine.register()

//大型流星捕获器·淘星者
const meteor_catcher = event
    .createMachine("aenx:meteor_catcher")
    .recipePool("aenx:meteor_catcher")
    .displayNameKey("machine.aenx.meteor_catcher")
    .appearance('mekanism_incomparable:comet_control_matrix')

meteor_catcher
    .allowMultithreading()
    .allowParallelism()
    .maxParallelAmount(2147483647)
    .factoryThreads(16)

meteor_catcher.register()

//宏砧
const giant_anvil = event
    .createMachine("aenx:giant_anvil")
    .recipePool("aenx:giant_anvil")
    .displayNameKey("machine.aenx.giant_anvil")
    .appearance("anvilcraft:polished_heavy_iron_block")

giant_anvil
    .allowMultithreading()
    .allowParallelism()
    .maxParallelAmount(2147483647)
    .factoryThreads(16)

giant_anvil.register()

//因果逆转之钟
const causality_reversal_bell = event
    .createMachine("aenx:causality_reversal_bell")
    .recipePool("aenx:causality_reversal_bell")
    .displayNameKey("machine.aenx.causality_reversal_bell")
    .appearance("mmcr:base_casing")
    
causality_reversal_bell
    .allowMultithreading()
    .allowParallelism()
    .maxParallelAmount(2147483647)
    .factoryThreads(16)
    
causality_reversal_bell.register()

//星之奥金反应堆
const star_aukien_reactor = event
    .createMachine("aenx:star_aukien_reactor")
    .recipePool("aenx:star_aukien_reactor")
    .displayNameKey("machine.aenx.star_aukien_reactor")
    .appearance("mmcr:base_casing")

star_aukien_reactor
    .allowMultithreading()
    .allowParallelism()
    .maxParallelAmount(2147483647)
    .factoryThreads(16)

star_aukien_reactor.register()

//奥金双生反应堆
const aukien_silicon_twin_reactor = event
    .createMachine("aenx:aukien_silicon_twin_reactor")
    .recipePool("aenx:aukien_silicon_twin_reactor")
    .displayNameKey("machine.aenx.aukien_silicon_twin_reactor")
    .appearance("mmcr:base_casing")

aukien_silicon_twin_reactor
    .allowMultithreading()
    .allowParallelism()
    .maxParallelAmount(2147483647)
    .factoryThreads(16)

aukien_silicon_twin_reactor.register()

//奥金现实编辑适配器
const aukien_reality_editor_adapter = event
    .createMachine("aenx:aukien_reality_editor_adapter")
    .recipePool("aenx:aukien_reality_editor_adapter")
    .displayNameKey("machine.aenx.aukien_reality_editor_adapter")
    .appearance("mmcr:base_casing")

aukien_reality_editor_adapter
    .allowMultithreading()
    .allowParallelism()
    .maxParallelAmount(2147483647)
    .factoryThreads(16)

aukien_reality_editor_adapter.register()

//维度气体稳定器
const large_unstable_dimensional_gas_catcher = event
    .createMachine("aenx:large_unstable_dimensional_gas_catcher")
    .recipePool("aenx:large_unstable_dimensional_gas_catcher")
    .displayNameKey("machine.aenx.large_unstable_dimensional_gas_catcher")
    .appearance("mmcr:base_casing")

large_unstable_dimensional_gas_catcher
    .allowMultithreading()
    .allowParallelism()
    .maxParallelAmount(2147483647)
    .factoryThreads(16)

large_unstable_dimensional_gas_catcher.register()

//黑洞反物质解压器
const black_hole_antimatter_decompressor = event
    .createMachine("aenx:black_hole_antimatter_decompressor")
    .recipePool("aenx:black_hole_antimatter_decompressor")
    .displayNameKey("machine.aenx.black_hole_antimatter_decompressor")
    .appearance("mmcr:base_casing")

black_hole_antimatter_decompressor
    .allowMultithreading()
    .allowParallelism()
    .maxParallelAmount(2147483647)
    .factoryThreads(16)

black_hole_antimatter_decompressor.register()

//染梦美食工坊
const dyedream_food_workshop = event
    .createMachine("aenx:dyedream_food_workshop")
    .recipePool("aenx:dyedream_food_workshop")
    .displayNameKey("machine.aenx.dyedream_food_workshop")
    .appearance("mmcr:base_casing")

dyedream_food_workshop
    .allowMultithreading()
    .allowParallelism()
    .maxParallelAmount(2147483647)
    .factoryThreads(16)

dyedream_food_workshop.register()

//不学AE就永远出不去的房间
const ohhh_auv_ae2_room = event
    .createMachine("aenx:ohhh_auv_ae2_room")
    .recipePool("aenx:ohhh_auv_ae2_room")
    .displayNameKey("machine.aenx.ohhh_auv_ae2_room")
    .appearance("mmcr:base_casing")

ohhh_auv_ae2_room
    .allowMultithreading()
    .allowParallelism()
    .maxParallelAmount(2147483647)
    .factoryThreads(16)

ohhh_auv_ae2_room.register()


})