// ============================================================
//  Create Stuff 'N Additions (create_sa) 配方格式修复
// ------------------------------------------------------------
//  create_sa 2.1.4b 的配方仍用旧版 ProcessingOutput 格式：
//    "results": [ { "chance": 120, "item": { "id": "xxx" } } ]
//  Create 6.0.10 要求：
//    "results": [ { "chance": 120, "id": "xxx" } ]
//  否则解析报错：No key id in MapLike[...] → 整条配方丢失。
//
//  本脚本只做「格式转换后重新注册」，不改动任何数值。
//  自动生成，共 22 条。
// ============================================================

ServerEvents.recipes(event => {

    // ── create_sa:blazing_axe_recipe  [create:mixing]
    event.remove({ id: 'create_sa:blazing_axe_recipe' })
    event.custom({
        "type": "create:mixing",
        "heat_requirement": "heated",
        "ingredients": [
            {
                "item": "minecraft:golden_axe"
            },
            {
                "item": "create:powdered_obsidian"
            }
        ],
        "results": [
            {
                "id": "create_sa:blazing_axe",
                "count": 1
            }
        ]
    })
        .id('create_sa:blazing_axe_recipe')

    // ── create_sa:blazing_pickaxe_recipe  [create:mixing]
    event.remove({ id: 'create_sa:blazing_pickaxe_recipe' })
    event.custom({
        "type": "create:mixing",
        "heat_requirement": "heated",
        "ingredients": [
            {
                "item": "minecraft:golden_pickaxe"
            },
            {
                "item": "create:powdered_obsidian"
            }
        ],
        "results": [
            {
                "id": "create_sa:blazing_pickaxe",
                "count": 1
            }
        ]
    })
        .id('create_sa:blazing_pickaxe_recipe')

    // ── create_sa:blazing_shovel_recipe  [create:mixing]
    event.remove({ id: 'create_sa:blazing_shovel_recipe' })
    event.custom({
        "type": "create:mixing",
        "heat_requirement": "heated",
        "ingredients": [
            {
                "item": "minecraft:golden_shovel"
            },
            {
                "item": "create:powdered_obsidian"
            }
        ],
        "results": [
            {
                "id": "create_sa:blazing_shovel",
                "count": 1
            }
        ]
    })
        .id('create_sa:blazing_shovel_recipe')

    // ── create_sa:blazing_sword_recipe  [create:mixing]
    event.remove({ id: 'create_sa:blazing_sword_recipe' })
    event.custom({
        "type": "create:mixing",
        "heat_requirement": "heated",
        "ingredients": [
            {
                "item": "minecraft:golden_sword"
            },
            {
                "item": "create:powdered_obsidian"
            }
        ],
        "results": [
            {
                "id": "create_sa:blazing_cleaver",
                "count": 1
            }
        ]
    })
        .id('create_sa:blazing_sword_recipe')

    // ── create_sa:book_and_quill_haunting  [create:haunting]
    event.remove({ id: 'create_sa:book_and_quill_haunting' })
    event.custom({
        "type": "create:haunting",
        "ingredients": [
            {
                "item": "minecraft:writable_book"
            }
        ],
        "results": [
            {
                "id": "minecraft:name_tag"
            }
        ]
    })
        .id('create_sa:book_and_quill_haunting')

    // ── create_sa:brain_tube_coral_revive  [create:filling]
    event.remove({ id: 'create_sa:brain_tube_coral_revive' })
    event.custom({
        "type": "create:filling",
        "ingredients": [
            {
                "item": "minecraft:dead_brain_coral_block"
            },
            {
                "type": "neoforge:components",
                "amount": 25,
                "components": {
                    "create:potion_fluid_bottle_type": "regular",
                    "minecraft:potion_contents": {
                        "potion": "minecraft:healing"
                    }
                },
                "fluids": "create:potion"
            }
        ],
        "results": [
            {
                "id": "minecraft:brain_coral_block"
            }
        ]
    })
        .id('create_sa:brain_tube_coral_revive')

    // ── create_sa:dead_bubble_coral_revive  [create:filling]
    event.remove({ id: 'create_sa:dead_bubble_coral_revive' })
    event.custom({
        "type": "create:filling",
        "ingredients": [
            {
                "item": "minecraft:dead_bubble_coral_block"
            },
            {
                "type": "neoforge:components",
                "amount": 25,
                "components": {
                    "create:potion_fluid_bottle_type": "regular",
                    "minecraft:potion_contents": {
                        "potion": "minecraft:healing"
                    }
                },
                "fluids": "create:potion"
            }
        ],
        "results": [
            {
                "id": "minecraft:bubble_coral_block"
            }
        ]
    })
        .id('create_sa:dead_bubble_coral_revive')

    // ── create_sa:dead_fire_coral_revive  [create:filling]
    event.remove({ id: 'create_sa:dead_fire_coral_revive' })
    event.custom({
        "type": "create:filling",
        "ingredients": [
            {
                "item": "minecraft:dead_fire_coral_block"
            },
            {
                "type": "neoforge:components",
                "amount": 25,
                "components": {
                    "create:potion_fluid_bottle_type": "regular",
                    "minecraft:potion_contents": {
                        "potion": "minecraft:healing"
                    }
                },
                "fluids": "create:potion"
            }
        ],
        "results": [
            {
                "id": "minecraft:fire_coral_block"
            }
        ]
    })
        .id('create_sa:dead_fire_coral_revive')

    // ── create_sa:dead_horn_coral_revive  [create:filling]
    event.remove({ id: 'create_sa:dead_horn_coral_revive' })
    event.custom({
        "type": "create:filling",
        "ingredients": [
            {
                "item": "minecraft:dead_horn_coral_block"
            },
            {
                "type": "neoforge:components",
                "amount": 25,
                "components": {
                    "create:potion_fluid_bottle_type": "regular",
                    "minecraft:potion_contents": {
                        "potion": "minecraft:healing"
                    }
                },
                "fluids": "create:potion"
            }
        ],
        "results": [
            {
                "id": "minecraft:horn_coral_block"
            }
        ]
    })
        .id('create_sa:dead_horn_coral_revive')

    // ── create_sa:dead_tube_coral_revive  [create:filling]
    event.remove({ id: 'create_sa:dead_tube_coral_revive' })
    event.custom({
        "type": "create:filling",
        "ingredients": [
            {
                "item": "minecraft:dead_tube_coral_block"
            },
            {
                "type": "neoforge:components",
                "amount": 25,
                "components": {
                    "create:potion_fluid_bottle_type": "regular",
                    "minecraft:potion_contents": {
                        "potion": "minecraft:healing"
                    }
                },
                "fluids": "create:potion"
            }
        ],
        "results": [
            {
                "id": "minecraft:tube_coral_block"
            }
        ]
    })
        .id('create_sa:dead_tube_coral_revive')

    // ── create_sa:deepslate_pressing_recipe  [create:compacting]
    event.remove({ id: 'create_sa:deepslate_pressing_recipe' })
    event.custom({
        "type": "create:compacting",
        "ingredients": [
            {
                "item": "minecraft:flint"
            },
            {
                "item": "minecraft:flint"
            },
            {
                "item": "minecraft:flint"
            },
            {
                "type": "neoforge:single",
                "amount": 250,
                "fluid": "minecraft:lava"
            }
        ],
        "results": [
            {
                "id": "minecraft:deepslate"
            }
        ]
    })
        .id('create_sa:deepslate_pressing_recipe')

    // ── create_sa:incomplete_book_recipe  [create:sequenced_assembly]
    event.remove({ id: 'create_sa:incomplete_book_recipe' })
    event.custom({
        "type": "create:sequenced_assembly",
        "ingredient": {
            "item": "minecraft:leather"
        },
        "loops": 3,
        "results": [
            {
                "id": "minecraft:book",
                "chance": 100,
                "count": 3
            }
        ],
        "sequence": [
            {
                "type": "create:deploying",
                "ingredients": [
                    {
                        "item": "create_sa:incomplete_book"
                    },
                    {
                        "item": "minecraft:paper"
                    }
                ],
                "results": [
                    {
                        "id": "create_sa:incomplete_book"
                    }
                ]
            }
        ],
        "transitional_item": {
            "id": "create_sa:incomplete_book"
        }
    })
        .id('create_sa:incomplete_book_recipe')

    // ── create_sa:incomplete_web_recipe  [create:sequenced_assembly]
    event.remove({ id: 'create_sa:incomplete_web_recipe' })
    event.custom({
        "type": "create:sequenced_assembly",
        "ingredient": {
            "item": "minecraft:string"
        },
        "loops": 4,
        "results": [
            {
                "id": "minecraft:cobweb",
                "chance": 100
            }
        ],
        "sequence": [
            {
                "type": "create:deploying",
                "ingredients": [
                    {
                        "item": "create_sa:incomplete_web"
                    },
                    {
                        "item": "minecraft:string"
                    }
                ],
                "results": [
                    {
                        "id": "create_sa:incomplete_web"
                    }
                ]
            }
        ],
        "transitional_item": {
            "id": "create_sa:incomplete_web"
        }
    })
        .id('create_sa:incomplete_web_recipe')

    // ── create_sa:iron_boots_haunting  [create:haunting]
    event.remove({ id: 'create_sa:iron_boots_haunting' })
    event.custom({
        "type": "create:haunting",
        "ingredients": [
            {
                "item": "minecraft:iron_boots"
            }
        ],
        "results": [
            {
                "id": "minecraft:chainmail_boots"
            }
        ]
    })
        .id('create_sa:iron_boots_haunting')

    // ── create_sa:iron_chestplate_haunting  [create:haunting]
    event.remove({ id: 'create_sa:iron_chestplate_haunting' })
    event.custom({
        "type": "create:haunting",
        "ingredients": [
            {
                "item": "minecraft:iron_chestplate"
            }
        ],
        "results": [
            {
                "id": "minecraft:chainmail_chestplate"
            }
        ]
    })
        .id('create_sa:iron_chestplate_haunting')

    // ── create_sa:iron_helmet_haunting  [create:haunting]
    event.remove({ id: 'create_sa:iron_helmet_haunting' })
    event.custom({
        "type": "create:haunting",
        "ingredients": [
            {
                "item": "minecraft:iron_helmet"
            }
        ],
        "results": [
            {
                "id": "minecraft:chainmail_helmet"
            }
        ]
    })
        .id('create_sa:iron_helmet_haunting')

    // ── create_sa:iron_leggings_haunting  [create:haunting]
    event.remove({ id: 'create_sa:iron_leggings_haunting' })
    event.custom({
        "type": "create:haunting",
        "ingredients": [
            {
                "item": "minecraft:iron_leggings"
            }
        ],
        "results": [
            {
                "id": "minecraft:chainmail_leggings"
            }
        ]
    })
        .id('create_sa:iron_leggings_haunting')

    // ── create_sa:magma_cream_recipe  [create:mixing]
    event.remove({ id: 'create_sa:magma_cream_recipe' })
    event.custom({
        "type": "create:mixing",
        "heat_requirement": "heated",
        "ingredients": [
            {
                "item": "minecraft:slime_ball"
            }
        ],
        "results": [
            {
                "id": "minecraft:magma_cream",
                "count": 1
            }
        ]
    })
        .id('create_sa:magma_cream_recipe')

    // ── create_sa:netherrack_recipe  [create:filling]
    event.remove({ id: 'create_sa:netherrack_recipe' })
    event.custom({
        "type": "create:filling",
        "ingredients": [
            {
                "item": "minecraft:cobblestone"
            },
            {
                "type": "neoforge:components",
                "amount": 25,
                "components": {
                    "create:potion_fluid_bottle_type": "regular",
                    "minecraft:potion_contents": {
                        "potion": "minecraft:healing"
                    }
                },
                "fluids": "create:potion"
            }
        ],
        "results": [
            {
                "id": "minecraft:netherrack"
            }
        ]
    })
        .id('create_sa:netherrack_recipe')

    // ── create_sa:obsidian_haunting  [create:haunting]
    event.remove({ id: 'create_sa:obsidian_haunting' })
    event.custom({
        "type": "create:haunting",
        "ingredients": [
            {
                "item": "minecraft:obsidian"
            }
        ],
        "results": [
            {
                "id": "minecraft:crying_obsidian"
            }
        ]
    })
        .id('create_sa:obsidian_haunting')

    // ── create_sa:quartz_gem_crushing  [create:crushing]
    event.remove({ id: 'create_sa:quartz_gem_crushing' })
    event.custom({
        "type": "create:crushing",
        "ingredients": [
            {
                "tag": "c:gems/quartz"
            }
        ],
        "processing_time": 100,
        "results": [
            {
                "id": "create:experience_nugget",
                "chance": 0.3,
                "count": 1
            }
        ]
    })
        .id('create_sa:quartz_gem_crushing')

    // ── create_sa:sponge_filling  [create:filling]
    event.remove({ id: 'create_sa:sponge_filling' })
    event.custom({
        "type": "create:filling",
        "ingredients": [
            {
                "item": "minecraft:sponge"
            },
            {
                "type": "neoforge:single",
                "amount": 1000,
                "fluid": "minecraft:water"
            }
        ],
        "results": [
            {
                "id": "minecraft:wet_sponge"
            }
        ]
    })
        .id('create_sa:sponge_filling')

    console.info('[create_sa fix] 已重新注册 22 条 create_sa 配方（Create 6 新格式）')
})
