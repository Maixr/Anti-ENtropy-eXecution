// ============================================================
//  集成工作站（neoecoae:integrated_working_station）：绿晶矩阵 ×32
// ------------------------------------------------------------
//  输入：4 种粉各 1 + 100 mB 冰激凌
//  输出：neoecoprototype:simplify_green_crystal_matrix ×32
//  能耗：20000（可自行调整）
// ------------------------------------------------------------
//  格式依据 neoecoae 的 IntegratedWorkingStationRecipe：
//    inputItems = SizedIngredient 列表 { count, item }
//    inputFluid = SizedFluidIngredient 扁平格式 { fluid, amount }
//    itemOutput = ItemStack { count, id }
// ============================================================

ServerEvents.recipes(event => {
    event.custom({
        type: 'neoecoae:integrated_working_station',
        energy: 20000,
        inputItems: [
            { count: 1, item: 'mekanismelements:dust_beryllium' },
            { count: 1, item: 'neoecoae:energized_crystal_dust' },
            { count: 1, item: 'mekanism_utilities:golden_redstone' },
            { count: 1, item: 'neoecoae:aluminum_alloy_dust' }
        ],
        inputFluid: { fluid: 'neoecoprototype:cryotheum_ice_cream', amount: 100 },
        itemOutput: { count: 32, id: 'neoecoprototype:simplify_green_crystal_matrix' }
    }).id('maixr:green_crystal_matrix_iws')
})
