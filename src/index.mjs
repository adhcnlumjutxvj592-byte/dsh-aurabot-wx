/**
 * dsh-aurabot-wx — 入口骨架（skeleton-only）
 *
 * 独立开源研究项目，非 DSH 插件市场条目；未注册、未启用、不接管消息、不替换 wechat-clawbot。
 * 本文件不联网、不读取凭证、不启动服务、不注册任何钩子，仅提供只读状态与空实现占位。
 */
import { pathToFileURL } from 'node:url';
import { ACTIONS, CAPABILITIES, describeActions, describeCapabilities } from './actions.mjs';

export const PROJECT = Object.freeze({
  name: 'dsh-aurabot-wx',
  version: '0.0.0-skeleton',
  kind: 'independent-open-source-skeleton',
  pluginMarketEntry: false,
  registered: false,
  enabled: false,
  takesOverMessages: false,
  replacesWechatClawbot: false
});

export function getStatus() {
  return {
    project: PROJECT,
    actionCount: ACTIONS.length,
    actions: describeActions(),
    capabilities: describeCapabilities()
  };
}

/**
 * 空实现占位：只返回“骨架阶段不执行”，不会调用任何网络、文件、凭证或消息通道。
 */
export function planAction(name, payload = {}) {
  const action = ACTIONS.find((a) => a.name === name);
  if (!action) {
    throw new Error(`unknown action: ${name}`);
  }
  return {
    action: action.name,
    direction: action.direction,
    capability: action.capability,
    executable: false,
    accepted: false,
    reason: 'skeleton-only: no adapter registered, message is not handled',
    payloadKeys: Object.keys(payload || {})
  };
}

export { ACTIONS, CAPABILITIES };

const isMain = process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href;
if (isMain) {
  console.log(JSON.stringify(getStatus(), null, 2));
}
