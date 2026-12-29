/**
 * 全局品牌与单向提交配置
 * - 前端零暴露个人邮箱；如已开通专属域名邮箱，填入 officialDomainEmail 即可在表单旁展示。
 * - 将 vis-sov-audit 推送至公开 GitHub 仓库后，更新 githubAuditRepo 即可一键切换源码审查入口。
 */
export const siteConfig = {
  brandCn: 'JAHE Protocol',
  brandEn: 'JAHE Protocol',
  brandSubtitle: '物理 AI 全生命周期安全合规底座',
  web3formsAccessKey: '9cbb6ffe-02e1-4b01-ad0e-faaea6698e59',
  officialDomainEmail: '', // 绑定域名后填入专属邮箱，留空则仅显示单向表单
  githubAuditRepo: 'https://github.com/jahe-protocol/vis-sov-audit',
  locationZh: '中国',
  copyright: '© 2026 JAHE PROTOCOL. ALL RIGHTS RESERVED.',
};
