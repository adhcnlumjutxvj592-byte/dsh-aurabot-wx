/**
 * dsh-aurabot-wx — 动作与能力声明（骨架 / 只声明，不执行）
 *
 * 本文件只做三件事：
 *   1. 声明参照 QQ 侧对话能力归一化后的动作名与方向；
 *   2. 记录微信侧当前观察到的能力边界（含缺口）；
 *   3. 所有 handler 固定为 null，禁止在骨架阶段接线、联网或读取凭证。
 *
 * 不含任何真实账号、群号、Key、凭证、私人路径或聊天原文。
 */

export const CAPABILITIES = Object.freeze({
  inboundText: Object.freeze({
    supported: true,
    note: '文本消息进入 DSH 会话：QQ 侧走 source.kind=aurabot；微信侧按 v4 要求走 producer-owned source.kind=plugin:wechat-clawbot。'
  }),
  inboundImage: Object.freeze({
    supported: true,
    note: '微信侧已有图片下载/解密落盘路径；仅说明能力存在，本骨架不实现。'
  }),
  inboundFile: Object.freeze({
    supported: true,
    note: '微信侧已有文件下载/解密落盘路径；仅说明能力存在，本骨架不实现。'
  }),
  inboundVoice: Object.freeze({
    supported: false,
    note: '微信侧语音转写依赖外部转码与本机能力，本骨架未接。'
  }),
  inboundVideo: Object.freeze({
    supported: false,
    note: '微信侧当前对视频消息只返回“收到视频消息，暂不支持处理。”，不落盘视频文件；这是已知缺口。'
  }),
  outboundText: Object.freeze({
    supported: true,
    note: '归一化后的文本发送动作占位；微信侧实际发送通道仍需按既有实现接入，本骨架为空。'
  }),
  outboundMedia: Object.freeze({
    supported: false,
    note: '图片/文件/语音/表情等发送属于后续实现范围，本骨架未声明可执行 handler。'
  }),
  sourceAttribution: Object.freeze({
    supported: true,
    note: '消息来源归属只读约定：QQ 侧固定 source.kind=aurabot；微信侧 v4 要求 producer-owned source.kind=plugin:wechat-clawbot，messageOrigin 依赖该值；本骨架不改动。'
  }),
  publicPosting: Object.freeze({
    supported: false,
    note: '公域发布（说说什么的）不在本项目范围；不写、不发、不点发表。'
  })
});

export const ACTIONS = Object.freeze([
  Object.freeze({ name: 'describe_status', direction: 'read', capability: 'sourceAttribution', handler: null, status: 'declared-only' }),
  Object.freeze({ name: 'send_text', direction: 'outbound', capability: 'outboundText', handler: null, status: 'declared-only' }),
  Object.freeze({ name: 'receive_text', direction: 'inbound', capability: 'inboundText', handler: null, status: 'declared-only' }),
  Object.freeze({ name: 'receive_image', direction: 'inbound', capability: 'inboundImage', handler: null, status: 'declared-only' }),
  Object.freeze({ name: 'receive_file', direction: 'inbound', capability: 'inboundFile', handler: null, status: 'declared-only' }),
  Object.freeze({ name: 'receive_voice', direction: 'inbound', capability: 'inboundVoice', handler: null, status: 'gap-declared-only' }),
  Object.freeze({ name: 'receive_video', direction: 'inbound', capability: 'inboundVideo', handler: null, status: 'gap-declared-only' }),
  Object.freeze({ name: 'send_media', direction: 'outbound', capability: 'outboundMedia', handler: null, status: 'gap-declared-only' })
]);

export function describeActions() {
  return ACTIONS.map((a) => ({ ...a, executable: a.handler !== null }));
}

export function describeCapabilities() {
  return Object.fromEntries(Object.entries(CAPABILITIES).map(([k, v]) => [k, { supported: v.supported, note: v.note }]));
}
