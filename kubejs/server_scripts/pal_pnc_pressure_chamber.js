// ============================================================
//  PNC 平行路线 · 压力室配方（pneumaticcraft:pressure_chamber）
// ------------------------------------------------------------
//  全部 8 bar / 16 bar 的压力室配方都在这个文件里。
//  出问题看日志里的 pal_pnc_pressure_chamber.js，再按配方 id 定位：
//    maixr:pnc/*_processor_8bar       AE 处理器
//    maixr:pnc/inscriber_8bar         AE 压印器
//    maixr:pnc/pattern_provider_8bar  AE 样板供应器
//    maixr:pnc/rough_crafting_terminal_8bar  粗糙合成终端
//    maixr:pnc/drive_8bar             AE 驱动器
//    maixr:pnc/controller_16bar       AE 控制器（三线汇合）
//
//  压力档位只用 2 的幂：8 bar / 16 bar。
//  16 bar 配方要强化压力室阀门（耐 20 bar），基础阀门只有 5 bar。
// ============================================================

ServerEvents.recipes(event => {

    // =========================================================
    //  8 bar
    // =========================================================

    // ---------------------------------------------------------
    //  AE 处理器
    //  与压印器的 press 配方一一对应：硅板 + 红石 + 印刷电路板。
    //  印刷电路板由应用气动的装配激光直接产出，不需要压印器。
    // ---------------------------------------------------------
    const processors = [
        ['logic',       'ae2:printed_logic_processor',       'ae2:logic_processor'],
        ['calculation', 'ae2:printed_calculation_processor', 'ae2:calculation_processor'],
        ['engineering', 'ae2:printed_engineering_processor', 'ae2:engineering_processor']
    ]

    processors.forEach(([name, printed, result]) => {
        event.custom({
            type: 'pneumaticcraft:pressure_chamber',
            inputs: [
                { item: 'ae2:printed_silicon', count: 1 },
                { item: 'minecraft:redstone', count: 1 },
                { item: printed, count: 1 }
            ],
            pressure: 8.0,
            results: [{ id: result, count: 1 }]
        }).id(`maixr:pnc/${name}_processor_8bar`)
    })

    // ---------------------------------------------------------
    //  AE 压印器
    //  主线版是黄铜压机加机械手，在机械工作台上做。
    //  这里给一条同量级的路：高级压力管 + 压力缸 + 压缩铁块 + 活塞。
    // ---------------------------------------------------------
    event.custom({
        type: 'pneumaticcraft:pressure_chamber',
        inputs: [
            { item: 'pneumaticcraft:advanced_pressure_tube', count: 1 },
            { item: 'pneumaticcraft:pneumatic_cylinder', count: 1 },
            { item: 'pneumaticcraft:compressed_iron_block', count: 1 },
            { item: 'minecraft:piston', count: 1 }
        ],
        pressure: 8.0,
        results: [{ id: 'ae2:inscriber', count: 1 }]
    }).id('maixr:pnc/inscriber_8bar')

    // ---------------------------------------------------------
    //  AE 样板供应器
    //  主线版用黄铜锭加压缩工作台加简单样板供应器。
    //  这里换成装配控制器加印刷电路板，成本相当。
    // ---------------------------------------------------------
    event.custom({
        type: 'pneumaticcraft:pressure_chamber',
        inputs: [
            { item: 'pneumaticcraft:printed_circuit_board', count: 1 },
            { item: 'pneumaticcraft:assembly_controller', count: 1 },
            { item: 'ae2:formation_core', count: 1 },
            { item: 'ae2:annihilation_core', count: 1 },
            { item: 'pneumaticcraft:compressed_iron_block', count: 1 }
        ],
        pressure: 8.0,
        results: [{ id: 'ae2:pattern_provider', count: 1 }]
    }).id('maixr:pnc/pattern_provider_8bar')

    // ---------------------------------------------------------
    //  粗糙合成终端
    //  主线版用合成槽盖板加猪咪合成站加压缩工作台。
    //  这里用 PNC 的电路件加压力件替代，量级相当。
    // ---------------------------------------------------------
    event.custom({
        type: 'pneumaticcraft:pressure_chamber',
        inputs: [
            { item: 'pneumaticcraft:printed_circuit_board', count: 2 },
            { item: 'pneumaticcraft:advanced_pressure_tube', count: 2 },
            { item: 'pneumaticcraft:transistor', count: 2 },
            { item: 'pneumaticcraft:capacitor', count: 2 },
            { item: 'entropy_tech:primitive_terminal', count: 1 },
            { item: 'ae2:formation_core', count: 1 },
            { item: 'ae2:annihilation_core', count: 1 }
        ],
        pressure: 8.0,
        results: [{ id: 'entropy_tech:rough_crafting_terminal', count: 1 }]
    }).id('maixr:pnc/rough_crafting_terminal_8bar')

    // ---------------------------------------------------------
    //  AE 驱动器
    //  主线版要三个处理器加致密线缆加简单驱动器。
    //  这里给同等量级：高级管 + 印刷电路板 + 处理器 + 线缆 + 铁锭 + 装配控制器。
    // ---------------------------------------------------------
    event.custom({
        type: 'pneumaticcraft:pressure_chamber',
        inputs: [
            { item: 'pneumaticcraft:advanced_pressure_tube', count: 4 },
            { item: 'pneumaticcraft:printed_circuit_board', count: 4 },
            { item: 'ae2:engineering_processor', count: 4 },
            { item: 'ae2:fluix_glass_cable', count: 4 },
            { tag: 'c:ingots/iron', count: 4 },
            { item: 'pneumaticcraft:assembly_controller', count: 1 }
        ],
        pressure: 8.0,
        results: [{ id: 'ae2:drive', count: 1 }]
    }).id('maixr:pnc/drive_8bar')

    // =========================================================
    //  16 bar
    // =========================================================

    // ---------------------------------------------------------
    //  AE 控制器
    //  这条线的终点，门槛最高。代价与主线「3 产线，必须扩大！」
    //  的 AE 控制器同一量级。
    //
    //  三线汇合：这里要两块皇家钢锭。
    //  皇家钢走 pal_anvilcraft.js 里的气动支路（压缩铁块换铁锭），
    //  所以这条终局配方同时吃气动、AE 和铁砧三条线。
    // ---------------------------------------------------------
    event.custom({
        type: 'pneumaticcraft:pressure_chamber',
        inputs: [
            { item: 'pneumaticcraft:advanced_pressure_tube', count: 8 },
            { item: 'pneumaticcraft:printed_circuit_board', count: 4 },
            { item: 'pneumaticcraft:assembly_controller', count: 2 },
            { item: 'ae2:interface', count: 1 },
            { item: 'ae2:pattern_provider', count: 2 },
            { item: 'ae2:dense_energy_cell', count: 2 },
            { item: 'ae2:fluix_pearl', count: 4 },
            { item: 'pneumaticcraft:advanced_air_compressor', count: 2 },
            { item: 'anvilcraft:royal_steel_ingot', count: 2 }
        ],
        pressure: 16.0,
        results: [{ id: 'ae2:controller', count: 1 }]
    }).id('maixr:pnc/controller_16bar')

})
