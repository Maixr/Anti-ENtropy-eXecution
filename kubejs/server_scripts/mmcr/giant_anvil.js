MMCREvents.server(event => {
    const api = event.getAPI()
    const structure = event.createStructure("aenx:giant_anvil")
        .pattern("         ", "         ", "         ", "         ", "         ", "         ", "A  BDB  A", "EFFFGFFFH", "IJJJGJJJK", "LM     MM")
        .pattern(" NOOOOOP ", "         ", "         ", "         ", "         ", "    Q    ", " RRBSBRR ", "TXXXXXXXU", "VXXXXXXXW", "LYY   ZZM")
        .pattern(" aXXXXXb ", "  cdddc  ", "         ", "         ", "         ", "    D    ", " ReBSBeR ", "TXXXXXXXU", "VXXXXXXXW", " YffffgZ ")
        .pattern(" aXSSSXb ", "  dGSGd  ", "   hhh   ", "   hih   ", "   hhh   ", "   GGG   ", "jjjklmjjj", "TXXnopXXU", "VXXqrsXXW", "  t   g  ")
        .pattern(" aXSSSXb ", "  dSSSd  ", "   hXh   ", "   iXi   ", "   hXh   ", " QuGGGvQ ", "uSSwxySSv", "GXXz01XXG", "GXX234XXG", "  t   g  ")
        .pattern(" aXSSSXb ", "  dGSGd  ", "   hhh   ", "   hCh   ", "   hhh   ", "   GGG   ", "jjj567jjj", "TXX89一XXU", "VXX丁丂七XXW", "  g   g  ")
        .pattern(" aXXXXXb ", "  cdddc  ", "         ", "         ", "         ", "    丄    ", " ReBSBeR ", "TXXXXXXXU", "VXXXXXXXW", " YgggggZ ")
        .pattern(" 丅丆丆丆丆丆万 ", "         ", "         ", "         ", "         ", "    Q    ", " RRBSBRR ", "TXXXXXXXU", "VXXXXXXXW", "丈ZZ   ZZM")
        .pattern("         ", "         ", "         ", "         ", "         ", "         ", "A  B丄B  A", "三上上上G上上上下", "丌不不不G不不不与", "丈丈     丏丏")
        .set('X', api.block('anvilcraft:polished_heavy_iron_block'))
        .set('A', api.state('dndecor:large_industrial_chain[axis=y,waterlogged=false]'))
        .set('B', api.state('anvilcraft:heavy_iron_beam[axis=z]'))
        .set('D', api.state('anvilcraft:cut_heavy_iron_stairs[facing=south,half=top,shape=straight,waterlogged=false]'))
        .set('E', api.state('anvilcraft:polished_heavy_iron_stairs[facing=south,half=bottom,shape=outer_left,waterlogged=false]'))
        .set('F', api.state('anvilcraft:polished_heavy_iron_stairs[facing=south,half=bottom,shape=straight,waterlogged=false]'))
        .set('G', api.block('anvilcraft:heavy_iron_column'))
        .set('H', api.state('anvilcraft:polished_heavy_iron_stairs[facing=west,half=bottom,shape=outer_left,waterlogged=false]'))
        .set('I', api.state('anvilcraft:polished_heavy_iron_stairs[facing=south,half=top,shape=outer_left,waterlogged=false]'))
        .set('J', api.state('anvilcraft:polished_heavy_iron_stairs[facing=south,half=top,shape=straight,waterlogged=false]'))
        .set('K', api.state('anvilcraft:polished_heavy_iron_stairs[facing=west,half=top,shape=outer_left,waterlogged=false]'))
        .set('L', api.state('enderio:dark_steel_trapdoor[facing=east,half=bottom,open=false,powered=false,waterlogged=false]'))
        .set('M', api.state('enderio:dark_steel_trapdoor[facing=south,half=bottom,open=false,powered=false,waterlogged=false]'))
        .set('N', api.state('anvilcraft:cut_heavy_iron_stairs[facing=south,half=bottom,shape=outer_left,waterlogged=false]'))
        .set('O', api.state('anvilcraft:cut_heavy_iron_stairs[facing=south,half=bottom,shape=straight,waterlogged=false]'))
        .set('P', api.state('anvilcraft:cut_heavy_iron_stairs[facing=west,half=bottom,shape=outer_left,waterlogged=false]'))
        .set('Q', api.state('anvilcraft:cut_heavy_iron_slab[type=top,waterlogged=false]'))
        .set('R', api.block('anvilcraft:heavy_iron_plate'))
        .set('S', api.block('anvilcraft:heavy_iron_block'))
        .set('T', api.state('anvilcraft:polished_heavy_iron_stairs[facing=east,half=bottom,shape=straight,waterlogged=false]'))
        .set('U', api.state('anvilcraft:polished_heavy_iron_stairs[facing=west,half=bottom,shape=straight,waterlogged=false]'))
        .set('V', api.state('anvilcraft:polished_heavy_iron_stairs[facing=east,half=top,shape=straight,waterlogged=false]'))
        .set('W', api.state('anvilcraft:polished_heavy_iron_stairs[facing=west,half=top,shape=straight,waterlogged=false]'))
        .set('Y', api.state('alloyed:steel_trapdoor[facing=north,half=bottom,open=false,powered=false,waterlogged=false]'))
        .set('Z', api.state('alloyed:steel_trapdoor[facing=south,half=bottom,open=false,powered=false,waterlogged=false]'))
        .set('a', api.state('anvilcraft:cut_heavy_iron_stairs[facing=east,half=bottom,shape=straight,waterlogged=false]'))
        .set('b', api.state('anvilcraft:cut_heavy_iron_stairs[facing=west,half=bottom,shape=straight,waterlogged=false]'))
        .set('c', api.state('anvilcraft:cut_heavy_iron_slab[type=bottom,waterlogged=false]'))
        .set('d', api.state('anvilcraft:polished_heavy_iron_slab[type=bottom,waterlogged=false]'))
        .set('e', api.state('anvilcraft:cut_heavy_iron_slab[type=double,waterlogged=false]'))
        .set('f', api.state('anvilcraft:heavy_iron_trapdoor[facing=east,half=bottom,open=false,powered=false,waterlogged=false]'))
        .set('g', api.state('anvilcraft:heavy_iron_trapdoor[facing=south,half=bottom,open=false,powered=false,waterlogged=false]'))
        .set('h', api.anyOf(
            api.block('anvilcraft:heavy_iron_block'),
            api.anyOfItemInput(),
            api.anyOfItemOutput(),
            api.anyOfEnergyInput(),
            api.parallelControllers(),
            api.factoryController(),
            api.anyOfFluidInput(),
            api.anyOfFluidOutput(),
            api.anyOfChemicalPorts(),
            ))
        .set('i', api.block('anvilcraft:confined_neutronium_ingot'))
        .set('j', api.state('anvilcraft:heavy_iron_beam[axis=x]'))
        .set('k', api.state('anvilcraft:giant_anvil[cube=corner,half=bottom_wn]'))
        .set('l', api.state('anvilcraft:giant_anvil[cube=corner,half=bottom_n]'))
        .set('m', api.state('anvilcraft:giant_anvil[cube=corner,half=bottom_en]'))
        .set('n', api.state('anvilcraft:giant_anvil[cube=corner,half=mid_wn]'))
        .set('o', api.state('anvilcraft:giant_anvil[cube=corner,half=mid_n]'))
        .set('p', api.state('anvilcraft:giant_anvil[cube=corner,half=mid_en]'))
        .set('q', api.state('anvilcraft:giant_anvil[cube=corner,half=top_wn]'))
        .set('r', api.state('anvilcraft:giant_anvil[cube=corner,half=top_n]'))
        .set('s', api.state('anvilcraft:giant_anvil[cube=corner,half=top_en]'))
        .set('t', api.state('anvilcraft:heavy_iron_trapdoor[facing=north,half=bottom,open=false,powered=false,waterlogged=false]'))
        .set('u', api.state('anvilcraft:cut_heavy_iron_stairs[facing=east,half=top,shape=straight,waterlogged=false]'))
        .set('v', api.state('anvilcraft:cut_heavy_iron_stairs[facing=west,half=top,shape=straight,waterlogged=false]'))
        .set('w', api.state('anvilcraft:giant_anvil[cube=corner,half=bottom_w]'))
        .set('x', api.state('anvilcraft:giant_anvil[cube=corner,half=bottom_center]'))
        .set('y', api.state('anvilcraft:giant_anvil[cube=corner,half=bottom_e]'))
        .set('z', api.state('anvilcraft:giant_anvil[cube=corner,half=mid_w]'))
        .set('0', api.state('anvilcraft:giant_anvil[cube=center,half=mid_center]'))
        .set('1', api.state('anvilcraft:giant_anvil[cube=corner,half=mid_e]'))
        .set('2', api.state('anvilcraft:giant_anvil[cube=corner,half=top_w]'))
        .set('3', api.state('anvilcraft:giant_anvil[cube=corner,half=top_center]'))
        .set('4', api.state('anvilcraft:giant_anvil[cube=corner,half=top_e]'))
        .set('5', api.state('anvilcraft:giant_anvil[cube=corner,half=bottom_ws]'))
        .set('6', api.state('anvilcraft:giant_anvil[cube=corner,half=bottom_s]'))
        .set('7', api.state('anvilcraft:giant_anvil[cube=corner,half=bottom_es]'))
        .set('8', api.state('anvilcraft:giant_anvil[cube=corner,half=mid_ws]'))
        .set('9', api.state('anvilcraft:giant_anvil[cube=corner,half=mid_s]'))
        .set('一', api.state('anvilcraft:giant_anvil[cube=corner,half=mid_es]'))
        .set('丁', api.state('anvilcraft:giant_anvil[cube=corner,half=top_ws]'))
        .set('丂', api.state('anvilcraft:giant_anvil[cube=corner,half=top_s]'))
        .set('七', api.state('anvilcraft:giant_anvil[cube=corner,half=top_es]'))
        .set('丄', api.state('anvilcraft:cut_heavy_iron_stairs[facing=north,half=top,shape=straight,waterlogged=false]'))
        .set('丅', api.state('anvilcraft:cut_heavy_iron_stairs[facing=north,half=bottom,shape=outer_right,waterlogged=false]'))
        .set('丆', api.state('anvilcraft:cut_heavy_iron_stairs[facing=north,half=bottom,shape=straight,waterlogged=false]'))
        .set('万', api.state('anvilcraft:cut_heavy_iron_stairs[facing=west,half=bottom,shape=outer_right,waterlogged=false]'))
        .set('丈', api.state('enderio:dark_steel_trapdoor[facing=north,half=bottom,open=false,powered=false,waterlogged=false]'))
        .set('三', api.state('anvilcraft:polished_heavy_iron_stairs[facing=north,half=bottom,shape=outer_right,waterlogged=false]'))
        .set('上', api.state('anvilcraft:polished_heavy_iron_stairs[facing=north,half=bottom,shape=straight,waterlogged=false]'))
        .set('下', api.state('anvilcraft:polished_heavy_iron_stairs[facing=west,half=bottom,shape=outer_right,waterlogged=false]'))
        .set('丌', api.state('anvilcraft:polished_heavy_iron_stairs[facing=east,half=top,shape=outer_left,waterlogged=false]'))
        .set('不', api.state('anvilcraft:polished_heavy_iron_stairs[facing=north,half=top,shape=straight,waterlogged=false]'))
        .set('与', api.state('anvilcraft:polished_heavy_iron_stairs[facing=north,half=top,shape=outer_left,waterlogged=false]'))
        .set('丏', api.state('enderio:dark_steel_trapdoor[facing=west,half=bottom,open=false,powered=false,waterlogged=false]'))
        .controller('C')
        .build()
})


// ============================================================
//  宏砧（aenx:giant_anvil）配方池：把 Anvilcraft / pigsplus 配方
//  逐个转成 mmcr:machine_recipe，放进 aenx:giant_anvil。
//
//  规则（按 2026-12-12 确认）：
//   - 每个已有配方逐条复制（A）
//   - 催化剂为不消耗物品（consume_chance = 0）
//   - solid_liquid 保留流体输入 / 输出
//   - multiblock 把结构图案拆成输入方块物品
//   - procedural_process 扁平化：只取各阶段外部反应物，忽略中间产物
//   - 所有配方 tick_time = 2，50000 FE/tick
// ============================================================

// 原版 Anvilcraft 的这些是 block tag；MMCR 的 item 催化剂/输入需要同名 item tag。
ServerEvents.tags('item', event => {
    event.add('anvilcraft:anvil_tier_0', [
        'minecraft:anvil', 'minecraft:chipped_anvil', 'minecraft:damaged_anvil',
        'anvilcraft:royal_anvil', 'anvilcraft:ember_anvil',
        'anvilcraft:frost_anvil', 'anvilcraft:transcendence_anvil'
    ])
    event.add('anvilcraft:anvil_tier_1', [
        'anvilcraft:royal_anvil', 'anvilcraft:ember_anvil',
        'anvilcraft:frost_anvil', 'anvilcraft:transcendence_anvil'
    ])
    event.add('anvilcraft:anvil_tier_2', [
        'anvilcraft:ember_anvil', 'anvilcraft:frost_anvil', 'anvilcraft:transcendence_anvil'
    ])
    event.add('anvilcraft:anvil_tier_3', ['anvilcraft:transcendence_anvil'])
    event.add('anvilcraft:overheatable', [
        'anvilcraft:overheated_ember_metal_block', 'anvilcraft:ember_metal_block'
    ])
    event.add('anvilcraft:neutronium_cannot_pass_through', [
        'anvilcraft:levitation_powder_block', 'anvilcraft:controllable_sand',
        'minecraft:end_stone', 'minecraft:bedrock',
        'minecraft:command_block', 'minecraft:repeating_command_block',
        'minecraft:chain_command_block', 'minecraft:barrier',
        'minecraft:structure_block', 'minecraft:jigsaw',
        'anvilcraft:end_dust', 'anvilcraft:negative_matter_block',
        'anvilcraft:neutron_irradiator'
    ])
})

ServerEvents.recipes(event => {

    var CATALYSTS = {
        'anvilcraft:stamping': { item: 'anvilcraft:stamping_platform', count: 1 },
        'anvilcraft_pigsplus:soul_vine_growth': { item: 'anvilcraft_pigsplus:soulbound_campfire', count: 1 },
        'anvilcraft_pigsplus:precision_electromagnetic_processing': { item: 'anvilcraft_pigsplus:precision_magnetic_pivot', count: 1 },
        'anvilcraft:solid_liquid': { item: 'anvilcraft:large_cauldron', count: 1 },
        'anvilcraft:time_warp': { item: 'anvilcraft:corrupted_beacon', count: 1 },
        'anvilcraft:item_inject': { item: 'minecraft:anvil', count: 64 },
        'anvilcraft_pigsplus:procedural_process': { item: 'nep:sequenced_assembly_matrix', count: 1 },
        'anvilcraft:procedural_process': { item: 'nep:sequenced_assembly_matrix', count: 1 },
        'anvilcraft:multiblock': { item: 'anvilcraft:giant_anvil', count: 1 },
        'anvilcraft:anvil_collision': [
            { item: 'anvilcraft:acceleration_ring', count: 16 },
            { item: 'anvilcraft:deflection_ring', count: 4 }
        ]
    }

    var TYPES = [
        'anvilcraft:stamping',
        'anvilcraft_pigsplus:soul_vine_growth',
        'anvilcraft_pigsplus:precision_electromagnetic_processing',
        'anvilcraft:solid_liquid',
        'anvilcraft:time_warp',
        'anvilcraft:item_inject',
        'anvilcraft_pigsplus:procedural_process',
        'anvilcraft:procedural_process',
        'anvilcraft:multiblock',
        'anvilcraft:anvil_collision'
    ]

    var SKIP_COLLISION = {
        'anvilcraft:anvil_collision/anvil_tier_0_and_corrupted_beacon_128': true,
        'anvilcraft:anvil_collision/anvil_tier_0_and_corrupted_beacon_32': true,
        'anvilcraft:anvil_collision/anvil_tier_0_and_giant_anvil_128': true,
        'anvilcraft:anvil_collision/anvil_tier_0_and_giant_anvil_32': true,
        'anvilcraft:anvil_collision/anvil_tier_0_and_space_overcompressor_128': true,
        'anvilcraft:anvil_collision/anvil_tier_0_and_space_overcompressor_32': true
    }

    var ONE_OUTPUT = {
        'anvilcraft:anvil_collision/anvil_tier_2_and_plutonium_block_256': true,
        'anvilcraft:anvil_collision/anvil_tier_2_and_uranium_block_256': true,
        'anvilcraft:anvil_collision/royal_anvil_and_excited_state_void_matter_block_256': true
    }

    function idOf(r) {
        try { return '' + r.getId() } catch (e) { return '' + r.id }
    }

    // 这些是 Anvilcraft 当前版本确实没有物品注册的 ID；即使注册表查询异常也强制跳过。
    var BAD_ITEMS = {
        'anvilcraft:hardened_resin': true,
        'anvilcraft:black_chocolate': true,
        'anvilcraft:white_chocolate': true,
        'anvilcraft:oil_cauldron': true
    }

    var BuiltInRegistries = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries')
    var ResourceLocation = Java.loadClass('net.minecraft.resources.ResourceLocation')

    function validItem(id) {
        if (!id) return false
        id = '' + id
        if (id.charAt(0) === '#') return true
        if (BAD_ITEMS[id]) return false
        try {
            var rl = ResourceLocation.tryParse(id)
            if (rl == null) return false
            var item = BuiltInRegistries.ITEM.get(rl)
            // ITEM 是 DefaultedRegistry：缺失 ID 会返回 air 而不是 null
            var key = item == null ? null : BuiltInRegistries.ITEM.getKey(item)
            return key != null && ('' + key) !== 'minecraft:air'
        } catch (e) {
            return false
        }
    }

    function countOf(v) {
        if (typeof v === 'number' && isFinite(v) && v >= 1) return Math.floor(v)
        if (v && typeof v === 'object' && typeof v.n === 'number' && v.n >= 1) return Math.floor(v.n)
        return 1
    }

    function resolveId(id) {
        if (!id) return null
        if (typeof id === 'string') return id
        if (Array.isArray(id)) {
            for (var i = 0; i < id.length; i++) {
                if (validItem(id[i])) return '' + id[i]
            }
            return null
        }
        return null
    }

    function addItem(list, id, count) {
        if (!id) return
        id = '' + id
        if (id.length === 0 || id === 'minecraft:air') return
        if (!validItem(id)) return
        var n = Number(count)
        if (!isFinite(n) || n < 1) n = 1
        var entry = {
            type: 'minecraft:item',
            io: 'input',
            count: n
        }
        if (id.charAt(0) === '#') {
            entry.item = { tag: id.substring(1) }
        } else {
            entry.item = { item: id }
        }
        // 合并同 ID + 同数量来源，避免同一配方里重复条目
        for (var i = 0; i < list.length; i++) {
            var e = list[i]
            if (e.type !== 'minecraft:item' || e.io !== 'input' || !e.item) continue
            var same = (e.item.item && e.item.item === id) || (e.item.tag && e.item.tag === id.substring(1))
            if (same) {
                e.count = e.count + n
                return
            }
        }
        list.push(entry)
    }

    function addItemObj(list, obj, produced) {
        if (!obj) return
        var id = resolveId(obj.items || obj.item || obj.blocks || obj.block || obj.id)
        if (!id) return
        if (produced && produced[id]) return
        addItem(list, id, countOf(obj.count || obj.amount || 1))
    }

    function addFluid(list, id, amount) {
        if (!id) return
        id = '' + id
        var n = Number(amount)
        if (!isFinite(n) || n < 1) n = 1000
        var entry = {
            type: 'minecraft:fluid',
            io: 'input',
            amount: n
        }
        if (id.charAt(0) === '#') entry.fluid = { tag: id.substring(1) }
        else entry.fluid = { fluid: id }
        list.push(entry)
    }

    function fluidId(obj) {
        if (!obj) return null
        if (typeof obj === 'string') return obj
        return obj.fluids || obj.fluid || obj.id || null
    }

    function addOutputItem(outputs, obj) {
        if (!obj) return
        var id = resolveId(obj.id || obj.item || obj.items)
        if (!id || !validItem(id)) return
        outputs.push({
            type: 'item',
            stack: { id: '' + id, count: countOf(obj.count) }
        })
    }

    function addOutputFluid(outputs, id, amount) {
        if (!id) return
        outputs.push({
            type: 'fluid',
            stack: { id: '' + id, amount: amount || 1000 }
        })
    }

    function addCatalyst(reqs, type) {
        var c = CATALYSTS[type]
        if (!c) return
        var list = Array.isArray(c) ? c : [c]
        for (var i = 0; i < list.length; i++) {
            reqs.push({
                type: 'minecraft:item',
                io: 'input',
                item: { item: list[i].item },
                count: list[i].count,
                consume_chance: 0.0
            })
        }
    }

    function convert(r, type) {
        var raw = '' + r.json
        var j
        try { j = JSON.parse(raw) } catch (e) { return false }

        var rid = idOf(r)
        if (SKIP_COLLISION[rid]) return false

        var reqs = []
        var outputs = []

        // ---- 普通 ingredient 列表 ----
        if (j.ingredients && j.ingredients.length) {
            for (var i = 0; i < j.ingredients.length; i++) {
                addItemObj(reqs, j.ingredients[i], null)
            }
        }

        // ---- 普通 result / results ----
        if (j.result) addOutputItem(outputs, j.result)
        if (j.results && j.results.length) {
            for (var i = 0; i < j.results.length; i++) addOutputItem(outputs, j.results[i])
        }

        // ---- 流体输入 ----
        if (j.fluid) {
            var fid = fluidId(j.fluid)
            var amount = j.consume || (j.fluid && j.fluid.amount) || 1000
            addFluid(reqs, fid, amount)
        }

        // ---- 流体输出（solid_liquid 的 transform） ----
        if (j.transform) {
            addOutputFluid(outputs, j.transform.id || j.transform.fluid, j.transform.amount || 1000)
        }

        // ---- multiblock：把结构图案拆成输入物品 ----
        if (type === 'anvilcraft:multiblock' && j.pattern && j.pattern.grid && j.pattern.mapping) {
            var counts = {}
            var grid = j.pattern.grid
            for (var layer = 0; layer < grid.length; layer++) {
                for (var row = 0; row < grid[layer].length; row++) {
                    var line = grid[layer][row]
                    for (var col = 0; col < line.length; col++) {
                        var ch = line.charAt(col)
                        if (ch === ' ' || !j.pattern.mapping[ch]) continue
                        counts[ch] = (counts[ch] || 0) + 1
                    }
                }
            }
            for (var key in counts) {
                var m = j.pattern.mapping[key]
                addItem(reqs, resolveId(m.blocks || m.block), counts[key])
            }
        }

        // ---- anvil_collision：砧 + 命中方块 + 方块转化 ----
        if (type === 'anvilcraft:anvil_collision') {
            if (j.anvil) addItemObj(reqs, j.anvil, null)
            if (j.hitBlock) addItemObj(reqs, j.hitBlock, null)
            if (j.output_items) {
                for (var oi = 0; oi < j.output_items.length; oi++) addOutputItem(outputs, j.output_items[oi])
            }
            if (j.transform_blocks) {
                for (var ti2 = 0; ti2 < j.transform_blocks.length; ti2++) {
                    var tb = j.transform_blocks[ti2]
                    if (tb.input) addItemObj(reqs, tb.input, null)
                    if (tb.output) {
                        addOutputItem(outputs, {
                            id: tb.output.block || tb.output.id,
                            count: tb.max_count || 1
                        })
                    }
                }
            }
        }

        // ---- procedural_process：扁平化，只取外部反应物 ----
        if (type === 'anvilcraft:procedural_process' || type === 'anvilcraft_pigsplus:procedural_process') {
            // 初始方块
            if (j.initial_block) addItemObj(reqs, j.initial_block, null)

            // 先收集所有阶段产生的中间方块，用于排除
            var produced = {}
            if (j.steps) {
                for (var si = 0; si < j.steps.length; si++) {
                    var step = j.steps[si]
                    var content = step.content || step
                    if (content.result && content.result.block) produced[content.result.block] = true
                    if (content.block_result && content.block_result.block) produced[content.block_result.block] = true
                }
            }

            if (j.steps) {
                for (var si = 0; si < j.steps.length; si++) {
                    var content = (j.steps[si].content || j.steps[si])
                    if (content.inputs && content.inputs.length) {
                        for (var ii = 0; ii < content.inputs.length; ii++) {
                            addItemObj(reqs, content.inputs[ii], produced)
                        }
                    }
                    if (content.ingredients && content.ingredients.length) {
                        for (var ii = 0; ii < content.ingredients.length; ii++) {
                            addItemObj(reqs, content.ingredients[ii], produced)
                        }
                    }
                    if (content.block_ingredient) {
                        addItemObj(reqs, content.block_ingredient, produced)
                    }
                }
            }

            // 最终结果方块
            if (j.result_block) {
                addOutputItem(outputs, { id: j.result_block.block || j.result_block.id, count: 1 })
            }
            if (j.result) addOutputItem(outputs, j.result)
        }

        // 过滤掉完全没有输入/输出的配方（例如损坏/空配方）
        var hasInput = false
        for (var i = 0; i < reqs.length; i++) if (reqs[i].type === 'minecraft:item' || reqs[i].type === 'minecraft:fluid') { hasInput = true; break }
        if (!hasInput || outputs.length === 0) return false

        // 催化剂（不消耗）
        addCatalyst(reqs, type)

        // 能量
        reqs.push({
            type: 'neoforge:energy',
            io: 'input',
            fe_per_tick: 50000
        })

        if (ONE_OUTPUT[rid]) {
            for (var oi = 0; oi < outputs.length; oi++) {
                outputs[oi].stack.count = 1
            }
        }

        for (var oi = 0; oi < outputs.length; oi++) {
            var o = outputs[oi]
            if (o.type === 'item') {
                reqs.push({ type: 'minecraft:item', io: 'output', stack: o.stack })
            } else if (o.type === 'fluid') {
                reqs.push({ type: 'minecraft:fluid', io: 'output', stack: o.stack })
            }
        }

        if (rid === 'anvilcraft:multiblock/menger_sponge') return false
        var clean = rid.replace(/[^a-zA-Z0-9_\/-]/g, '_')
        var outId = 'aenx:giant_anvil/' + type.replace(/[^a-zA-Z0-9_\/-]/g, '_') + '/' + clean

        event.custom({
            type: 'mmcr:machine_recipe',
            recipe_pool: 'aenx:giant_anvil',
            tick_time: 2,
            parallelized: false,
            requirements: reqs,
            outputs: outputs
        }).id(outId)
        return true
    }

    var total = 0
    for (var ti = 0; ti < TYPES.length; ti++) {
        var type = TYPES[ti]
        var currentType = type
        var count = 0
        event.forEachRecipe({ type: type }, function (r) {
            try {
                if (convert(r, currentType)) count++
            } catch (e) {
                console.error('[aenx giant_anvil] skipped ' + currentType + ' recipe: ' + e)
            }
        })
        total += count
        console.info('[aenx giant_anvil] ' + type + ' -> ' + count + ' recipes')
    }


    // ── 额外配方 1：过热余烬金属块 + 充能中子素锭 → 3 超越锭 ──
    event.custom({
        type: 'mmcr:machine_recipe',
        recipe_pool: 'aenx:giant_anvil',
        tick_time: 2,
        parallelized: false,
        requirements: [
            { type: 'minecraft:item', io: 'input', item: { item: 'anvilcraft:overheated_ember_metal_block' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { item: 'anvilcraft:charged_neutronium_ingot' }, count: 1 },
            { type: 'neoforge:energy', io: 'input', fe_per_tick: 50000 },
            { type: 'minecraft:item', io: 'output', stack: { id: 'anvilcraft:transcendium_ingot', count: 3 } }
        ],
        outputs: [
            { type: 'item', stack: { id: 'anvilcraft:transcendium_ingot', count: 3 } }
        ]
    }).id('aenx:giant_anvil/custom/transcendium_ingot')

    // ── 额外配方 2：铀锭 → 3 钚粒，催化剂为标签 ──
    event.custom({
        type: 'mmcr:machine_recipe',
        recipe_pool: 'aenx:giant_anvil',
        tick_time: 2,
        parallelized: false,
        requirements: [
            { type: 'minecraft:item', io: 'input', item: { item: 'mekanism:ingot_uranium' }, count: 1 },
            { type: 'minecraft:item', io: 'input', item: { tag: 'anvilcraft:neutronium_cannot_pass_through' }, count: 1, consume_chance: 0.0 },
            { type: 'neoforge:energy', io: 'input', fe_per_tick: 50000 },
            { type: 'minecraft:item', io: 'output', stack: { id: 'anvilcraft:plutonium_nugget', count: 3 } }
        ],
        outputs: [
            { type: 'item', stack: { id: 'anvilcraft:plutonium_nugget', count: 3 } }
        ]
    }).id('aenx:giant_anvil/custom/plutonium_nugget')

    // 明确移除用户指定不要的 6 条旧生成配方（防止旧数据残留）
    ;[
        'aenx:giant_anvil/anvilcraft_anvil_collision/anvilcraft_anvil_collision/anvil_tier_0_and_corrupted_beacon_128',
        'aenx:giant_anvil/anvilcraft_anvil_collision/anvilcraft_anvil_collision/anvil_tier_0_and_corrupted_beacon_32',
        'aenx:giant_anvil/anvilcraft_anvil_collision/anvilcraft_anvil_collision/anvil_tier_0_and_giant_anvil_128',
        'aenx:giant_anvil/anvilcraft_anvil_collision/anvilcraft_anvil_collision/anvil_tier_0_and_giant_anvil_32',
        'aenx:giant_anvil/anvilcraft_anvil_collision/anvilcraft_anvil_collision/anvil_tier_0_and_space_overcompressor_128',
        'aenx:giant_anvil/anvilcraft_anvil_collision/anvilcraft_anvil_collision/anvil_tier_0_and_space_overcompressor_32'
    ].forEach(function (id) { event.remove({ id: id }) })

    console.info('[aenx giant_anvil] total converted recipes: ' + total)
})
