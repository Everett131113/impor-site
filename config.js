/* Impor 社区：后端配置
 *
 * 已接上 Supabase 项目 impor-language-center（新加坡节点）。
 * 这张 publishable key 是公开给浏览器用的，放在网页源码里不算泄露；
 * 真正管权限的是数据库里的 RLS 策略（人人可读、人人可发、不可改不可删）。
 *
 * 想切回演示模式：把两个值清空即可。
 *
 * githubClientId：想开「用 GitHub 登录」，填这一行就行（免费，两分钟，不需要 Secret）
 *   1. github.com → Settings → Developer settings → OAuth Apps → New OAuth App
 *   2. Homepage URL 填 https://everett131113.github.io/impor-site/
 *   3. 勾上 Enable Device Flow → Register application
 *   4. 把 Client ID 粘到下面，刷新页面即可
 */
window.IMPOR_COMMUNITY = {
  url: "https://jhokvecijauczbojumdn.supabase.co",
  key: "sb_publishable_YSZaLTEMGb639cUPUIgSqg_NSxY0gV0",
  githubClientId: ""
};