/**
 * JAHE 全局品牌与单向提交配置
 * - 前端零暴露个人邮箱；如已开通专属域名邮箱（如 briefings@jahe.org），填入 officialDomainEmail 即可在表单旁展示。
 * - 将 vis-sov-audit 推送至公开 GitHub 仓库后，更新 githubAuditRepo 即可一键切换源码审查入口。
 */
export const siteConfig = {
  brandCn: '视觉合规',
  brandEn: 'JAHE',
  brandSubtitle: '新一代视觉数据合规与防泄密基础设施',
  web3formsAccessKey: '9cbb6ffe-02e1-4b01-ad0e-faaea6698e59',
  officialDomainEmail: '', // 绑定域名后填入如 'briefings@jahe.org'，留空则仅显示单向表单
  githubAuditRepo: 'https://github.com/literal29675-max/vis-sov-audit',
  locationZh: '中国 · 武汉',
  copyright: '© 2026 JAHE. ALL RIGHTS RESERVED.',
};
