// 让 Mekanism Utilities(V1) 的液体经验被 AE2 Lightning Tech++ 等模组识别
// 注意：ae2ltpp:experience 的原始标签文件里已经引用了 #c:experience（required=false），
// 所以直接把 mekut 的液体经验加进 c:experience 就能被 ae2ltpp 继承；这里两处都补，双保险。
ServerEvents.tags('fluid', event => {
  event.add('c:experience', 'mekanism_utilities:xp')
  event.add('ae2ltpp:experience', 'mekanism_utilities:xp')
})
