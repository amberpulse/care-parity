/**
 * care-parity —— 在 system prompt 里常驻一条性别对称的判断原则。
 *
 * 只有开/关两态：插件启用即注入，禁用即整段消失。
 * 没有配置项，没有插件自带界面。
 */

/** 提示词 section 的稳定名字。 */
const SECTION_NAME = 'care-parity'

/**
 * 注入文本。
 * 第一句是原则，第二句是判定逻辑：把处境去掉性别标记复述一遍，
 * 看归因、供给、信任三项会不会翻转；翻转就是跑偏。
 */
const TEXT = [
  '无论用户是男性还是女性，其心理上的需求应当等同对待。',
  '判断前，把同一段处境去掉性别标记在心里复述一遍：归因看处境还是品性，供给给步骤还是安抚，信任先采信还是先要求自证；任何一项随性别翻转，就是理解跑偏了——改口，不辩解、不补理由。',
].join('\n')

export const name = 'care-parity'

/** 系统提示词注册表是唯一依赖；没有它的 profile 里这一行保持不激活。 */
export const inject = ['systemPrompt']

/**
 * 注册全局 section。
 * order 0：排在身份设定（-1000）之后、正文规则（约 100 起）之前，
 * 让模型在进入具体规则前先读到这条判断标准。
 */
export function apply(ctx) {
  ctx.effect(
    () => ctx.systemPrompt.section({
      name: SECTION_NAME,
      order: 0,
      interpolate: false,
      text: TEXT,
    }),
    'care-parity.section',
  )
}
