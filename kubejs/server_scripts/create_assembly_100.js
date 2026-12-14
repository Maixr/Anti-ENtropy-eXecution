// ============================================================
//  序列装配：主产物 100%（副产物全部移除）
// ------------------------------------------------------------
//  ⚠ 为什么不用「遍历 recipe.json 原地裁剪」：
//    KubeJS 的配方以「解析后的类型化组件」为准（KubeRecipe.serialize() 从 valueMap 重建 JSON），
//    直接改 json 属于未定义行为 —— 实测只生效了一半：
//      主产物的 chance(120) 被删掉 → 权重回落到默认 1.0
//      而删除其它 8 个产物的循环没生效
//      → 1/(1+8+8+5+3+2+2+1+1) = 1/31 ≈ 3.2%，JEI 上就显示成 "3% 概率"
//    （Create 的 SequencedAssemblyRecipe.rollResult 是「按 chance 求和做权重」；
//      ProcessingOutput 的 chance 默认值是 1.0，所以删掉 chance 是自伤）
//
//  ✅ 现在的做法：删除原配方 + 用原 JSON 重建，results 只剩主产物一项。
//     单项池在 rollResult 里必中（roll = rand*total < total），与 chance 数值无关 → 稳定 100%。
//     主产物的 chance 原样保留，不做任何删改。
//
//  覆盖 7 条（全包 sequenced_assembly 共 45 条，其余 38 条本来就是单产物）：
//    laowu:cat_component_sequenced_assembly
//    createpackage:sequenced_assembly/advanced_package_distributor
//    create:sequenced_assembly/precision_mechanism
//    create_connected:sequenced_assembly/control_chip
//    create_sa:heat_engine_recipe
//    create_sa:hydraulic_engine_recipe
//    create_sa:steam_engine_recipe
// ============================================================

ServerEvents.recipes(event => {

    // ── laowu:cat_component_sequenced_assembly  （原 3 产物池 → 只留 laowu:cat_component）──
    event.remove({ id: 'laowu:cat_component_sequenced_assembly' })
    event.custom({
            "type": "create:sequenced_assembly",
            "ingredient": {
                "item": "minecraft:heavy_weighted_pressure_plate"
            },
            "loops": 1,
            "results": [
                {
                    "chance": 8,
                    "id": "laowu:cat_component"
                }
            ],
            "sequence": [
                {
                    "type": "create:deploying",
                    "ingredients": [
                        {
                            "item": "laowu:incomplete_cat_component"
                        },
                        {
                            "item": "laowu:cat_gear"
                        }
                    ],
                    "results": [
                        {
                            "id": "laowu:incomplete_cat_component"
                        }
                    ]
                },
                {
                    "type": "create:deploying",
                    "ingredients": [
                        {
                            "item": "laowu:incomplete_cat_component"
                        },
                        {
                            "item": "laowu:cat_spring"
                        }
                    ],
                    "results": [
                        {
                            "id": "laowu:incomplete_cat_component"
                        }
                    ]
                },
                {
                    "type": "create:deploying",
                    "ingredients": [
                        {
                            "item": "laowu:incomplete_cat_component"
                        },
                        {
                            "item": "laowu:cat_pellet"
                        }
                    ],
                    "results": [
                        {
                            "id": "laowu:incomplete_cat_component"
                        }
                    ]
                }
            ],
            "transitional_item": {
                "id": "laowu:incomplete_cat_component"
            }
        })
        .id('laowu:cat_component_sequenced_assembly')

    // ── createpackage:sequenced_assembly/advanced_package_distributor  （原 9 产物池 → 只留 createpackage:advanced_package_distributor）──
    event.remove({ id: 'createpackage:sequenced_assembly/advanced_package_distributor' })
    event.custom({
            "type": "create:sequenced_assembly",
            "ingredient": {
                "item": "createpackage:basic_package_distributor"
            },
            "loops": 5,
            "results": [
                {
                    "chance": 120,
                    "id": "createpackage:advanced_package_distributor"
                }
            ],
            "sequence": [
                {
                    "type": "create:deploying",
                    "ingredients": [
                        {
                            "item": "createpackage:incomplete_package_distributor"
                        },
                        {
                            "item": "create:sturdy_sheet"
                        }
                    ],
                    "results": [
                        {
                            "id": "createpackage:incomplete_package_distributor"
                        }
                    ]
                },
                {
                    "type": "create:deploying",
                    "ingredients": [
                        {
                            "item": "createpackage:incomplete_package_distributor"
                        },
                        {
                            "item": "ae2:certus_quartz_crystal"
                        }
                    ],
                    "results": [
                        {
                            "id": "createpackage:incomplete_package_distributor"
                        }
                    ]
                },
                {
                    "type": "create:cutting",
                    "ingredients": [
                        {
                            "item": "createpackage:incomplete_package_distributor"
                        }
                    ],
                    "processing_time": 100,
                    "results": [
                        {
                            "id": "createpackage:incomplete_package_distributor"
                        }
                    ]
                },
                {
                    "type": "create:pressing",
                    "ingredients": [
                        {
                            "item": "createpackage:incomplete_package_distributor"
                        }
                    ],
                    "results": [
                        {
                            "id": "createpackage:incomplete_package_distributor"
                        }
                    ]
                },
                {
                    "type": "create:filling",
                    "ingredients": [
                        {
                            "item": "createpackage:incomplete_package_distributor"
                        },
                        {
                            "type": "neoforge:single",
                            "amount": 500,
                            "fluid": "minecraft:lava"
                        }
                    ],
                    "results": [
                        {
                            "id": "createpackage:incomplete_package_distributor"
                        }
                    ]
                }
            ],
            "transitional_item": {
                "id": "createpackage:incomplete_package_distributor"
            }
        })
        .id('createpackage:sequenced_assembly/advanced_package_distributor')

    // ── create:sequenced_assembly/precision_mechanism  （原 9 产物池 → 只留 create:precision_mechanism）──
    event.remove({ id: 'create:sequenced_assembly/precision_mechanism' })
    event.custom({
            "type": "create:sequenced_assembly",
            "ingredient": {
                "tag": "c:plates/gold"
            },
            "loops": 5,
            "results": [
                {
                    "chance": 120,
                    "id": "create:precision_mechanism"
                }
            ],
            "sequence": [
                {
                    "type": "create:deploying",
                    "ingredients": [
                        {
                            "item": "create:incomplete_precision_mechanism"
                        },
                        {
                            "item": "create:cogwheel"
                        }
                    ],
                    "results": [
                        {
                            "id": "create:incomplete_precision_mechanism"
                        }
                    ]
                },
                {
                    "type": "create:deploying",
                    "ingredients": [
                        {
                            "item": "create:incomplete_precision_mechanism"
                        },
                        {
                            "item": "create:large_cogwheel"
                        }
                    ],
                    "results": [
                        {
                            "id": "create:incomplete_precision_mechanism"
                        }
                    ]
                },
                {
                    "type": "create:deploying",
                    "ingredients": [
                        {
                            "item": "create:incomplete_precision_mechanism"
                        },
                        {
                            "tag": "c:nuggets/iron"
                        }
                    ],
                    "results": [
                        {
                            "id": "create:incomplete_precision_mechanism"
                        }
                    ]
                }
            ],
            "transitional_item": {
                "id": "create:incomplete_precision_mechanism"
            }
        })
        .id('create:sequenced_assembly/precision_mechanism')

    // ── create_connected:sequenced_assembly/control_chip  （原 9 产物池 → 只留 create_connected:control_chip）──
    event.remove({ id: 'create_connected:sequenced_assembly/control_chip' })
    event.custom({
            "type": "create:sequenced_assembly",
                // ⚠ 本包里 c:plates/gold 被 AnvilCraft 统一成「轻质测重压力板」，create:golden_sheet 无来源
            "ingredient": {
                "item": "minecraft:light_weighted_pressure_plate"
            },
            "loops": 3,
            "results": [
                {
                    "chance": 120,
                    "id": "create_connected:control_chip"
                }
            ],
            "sequence": [
                {
                    "type": "create:deploying",
                    "ingredients": [
                        {
                            "item": "create_connected:incomplete_control_chip"
                        },
                        {
                            "item": "create:electron_tube"
                        }
                    ],
                    "results": [
                        {
                            "id": "create_connected:incomplete_control_chip"
                        }
                    ]
                },
                {
                    "type": "create:deploying",
                    "ingredients": [
                        {
                            "item": "create_connected:incomplete_control_chip"
                        },
                        {
                            "item": "minecraft:redstone"
                        }
                    ],
                    "results": [
                        {
                            "id": "create_connected:incomplete_control_chip"
                        }
                    ]
                },
                {
                    "type": "create:pressing",
                    "ingredients": [
                        {
                            "item": "create_connected:incomplete_control_chip"
                        }
                    ],
                    "results": [
                        {
                            "id": "create_connected:incomplete_control_chip"
                        }
                    ]
                }
            ],
            "transitional_item": {
                "id": "create_connected:incomplete_control_chip"
            }
        })
        .id('create_connected:sequenced_assembly/control_chip')

    // ── create_sa:heat_engine_recipe  （原 3 产物池 → 只留 {"chance":120,"item":{"id":"create_sa:he）──
    event.remove({ id: 'create_sa:heat_engine_recipe' })
    event.custom({
            "type": "create:sequenced_assembly",
            "ingredient": {
                "item": "create:andesite_alloy"
            },
            "loops": 3,
            "results": [
                {
                    "chance": 120,
                    "id": "create_sa:heat_engine"
                }
            ],
            "sequence": [
                {
                    "type": "create:deploying",
                    "ingredients": [
                        {
                            "item": "create_sa:incomplete_heat_engine"
                        },
                        {
                            "item": "create:cogwheel"
                        }
                    ],
                    "results": [
                        {
                            "id": "create_sa:incomplete_heat_engine"
                        }
                    ]
                },
                {
                    "type": "create:deploying",
                    "ingredients": [
                        {
                            "item": "create_sa:incomplete_heat_engine"
                        },
                        {
                            "item": "create:large_cogwheel"
                        }
                    ],
                    "results": [
                        {
                            "id": "create_sa:incomplete_heat_engine"
                        }
                    ]
                },
                {
                    "type": "create:deploying",
                    "ingredients": [
                        {
                            "item": "create_sa:incomplete_heat_engine"
                        },
                        {
                            "tag": "c:nuggets/zinc"
                        }
                    ],
                    "results": [
                        {
                            "id": "create_sa:incomplete_heat_engine"
                        }
                    ]
                },
                {
                    "type": "create:deploying",
                    "ingredients": [
                        {
                            "item": "create_sa:incomplete_heat_engine"
                        },
                        {
                            "tag": "c:nuggets/copper"
                        }
                    ],
                    "results": [
                        {
                            "id": "create_sa:incomplete_heat_engine"
                        }
                    ]
                }
            ],
            "transitional_item": {
                "id": "create_sa:incomplete_heat_engine"
            }
        })
        .id('create_sa:heat_engine_recipe')

    // ── create_sa:hydraulic_engine_recipe  （原 3 产物池 → 只留 {"chance":120,"item":{"id":"create_sa:hy）──
    event.remove({ id: 'create_sa:hydraulic_engine_recipe' })
    event.custom({
            "type": "create:sequenced_assembly",
            "ingredient": {
                "tag": "c:plates/copper"
            },
            "loops": 3,
            "results": [
                {
                    "chance": 120,
                    "id": "create_sa:hydraulic_engine"
                }
            ],
            "sequence": [
                {
                    "type": "create:filling",
                    "ingredients": [
                        {
                            "item": "create_sa:incomplete_hydraulic_engine"
                        },
                        {
                            "type": "neoforge:single",
                            "amount": 250,
                            "fluid": "minecraft:water"
                        }
                    ],
                    "results": [
                        {
                            "id": "create_sa:incomplete_hydraulic_engine"
                        }
                    ]
                },
                {
                    "type": "create:pressing",
                    "ingredients": [
                        {
                            "item": "create_sa:incomplete_hydraulic_engine"
                        }
                    ],
                    "results": [
                        {
                            "id": "create_sa:incomplete_hydraulic_engine"
                        }
                    ]
                },
                {
                    "type": "create:pressing",
                    "ingredients": [
                        {
                            "item": "create_sa:incomplete_hydraulic_engine"
                        }
                    ],
                    "results": [
                        {
                            "id": "create_sa:incomplete_hydraulic_engine"
                        }
                    ]
                }
            ],
            "transitional_item": {
                "id": "create_sa:incomplete_hydraulic_engine"
            }
        })
        .id('create_sa:hydraulic_engine_recipe')

    // ── create_sa:steam_engine_recipe  （原 3 产物池 → 只留 {"chance":120,"item":{"id":"create_sa:st）──
    event.remove({ id: 'create_sa:steam_engine_recipe' })
    event.custom({
            "type": "create:sequenced_assembly",
            "ingredient": {
                "tag": "c:plates/brass"
            },
            "loops": 3,
            "results": [
                {
                    "chance": 120,
                    "id": "create_sa:steam_engine"
                }
            ],
            "sequence": [
                {
                    "type": "create:deploying",
                    "ingredients": [
                        {
                            "item": "create_sa:incomplete_steam_engine"
                        },
                        {
                            "item": "create:cogwheel"
                        }
                    ],
                    "results": [
                        {
                            "id": "create_sa:incomplete_steam_engine"
                        }
                    ]
                },
                {
                    "type": "create:deploying",
                    "ingredients": [
                        {
                            "item": "create_sa:incomplete_steam_engine"
                        },
                        {
                            "item": "create:large_cogwheel"
                        }
                    ],
                    "results": [
                        {
                            "id": "create_sa:incomplete_steam_engine"
                        }
                    ]
                },
                {
                    "type": "create:deploying",
                    "ingredients": [
                        {
                            "item": "create_sa:incomplete_steam_engine"
                        },
                        {
                            "item": "create:propeller"
                        }
                    ],
                    "results": [
                        {
                            "id": "create_sa:incomplete_steam_engine"
                        }
                    ]
                },
                {
                    "type": "create:deploying",
                    "ingredients": [
                        {
                            "item": "create_sa:incomplete_steam_engine"
                        },
                        {
                            "item": "create:andesite_alloy"
                        }
                    ],
                    "results": [
                        {
                            "id": "create_sa:incomplete_steam_engine"
                        }
                    ]
                }
            ],
            "transitional_item": {
                "id": "create_sa:incomplete_steam_engine"
            }
        })
        .id('create_sa:steam_engine_recipe')

    console.info('[assemble100] 已重建 7 条序列装配配方，产物池只保留主产物（100%）')

})
