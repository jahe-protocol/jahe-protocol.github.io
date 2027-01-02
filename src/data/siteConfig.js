/**
 * 全局品牌与单向提交配置
 * - 品牌对外统一为 Tesseal（契鉴），官网域名 https://tesseal.com/
 * - Jahe 仅保留作为发起人个人署名与个人商务邮箱前缀（jahe@tesseal.com）
 * - GitHub 外部开源仓库链接保持原样不变，避免外链 404
 */
export const siteConfig = {
  brandCn: 'Tesseal（契鉴）',
  brandEn: 'Tesseal',
  brandSubtitle: '物理 AI 可验证安全与合规取证底座',
  // TODO: 请将下方 web3formsAccessKey 替换为绑定至 jahe@tesseal.com 的正式 Web3Forms Access Key
  web3formsAccessKey: '9cbb6ffe-02e1-4b01-ad0e-faaea6698e59',
  officialDomainEmail: 'jahe@tesseal.com',
  githubAuditRepo: 'https://github.com/jahe-protocol/vis-sov-audit',
  locationZh: '中国',
  copyright: '© 2027 TESSEAL. ALL RIGHTS RESERVED.',
};
