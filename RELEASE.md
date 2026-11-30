# 发布新版本

发布通过 GitHub Actions 自动完成，触发条件是创建 GitHub Release。

## 操作步骤

```bash
# 在仓库根目录执行：

# 1. 确保全部通过
pnpm run typecheck && pnpm run lint && pnpm test

# 2. 升级版本号并打 tag（tag 必须与 package.json 的 version 一致）
pnpm version <新版本号>

# 3. 推送
git push origin main --tags

# 4. 创建 GitHub Release（触发发布）
gh release create v<新版本号> --title "v<新版本号>" --notes ""
```

创建 Release 后，`.github/workflows/publish.yml` 响应 `release: published` 事件，依次执行：

1. 校验 release tag 与 `package.json` 的 `version` 一致（不一致直接失败，避免用新 tag 发旧版本号）
2. `pnpm install --frozen-lockfile` + `pnpm run lint` + `pnpm run typecheck` + `pnpm run test`
3. `pnpm pack` 后检查 tarball 里确实有 `package/dist/cli.js`（防止发出空包）
4. `pnpm publish --provenance`（OIDC 认证，无需本地 npm token）

`prepack` 钩子会在打包前跑一次 `pnpm run build`，所以 npm 包里不会缺少构建产物。

发布走 npm trusted publishing（OIDC），由 pnpm 自己换取短命令牌。不要给 workflow 加
`registry-url` 或 `NPM_TOKEN`：前者会把 `_authToken` 写进 `.npmrc`，让 pnpm 跳过 OIDC 交换
（pnpm#11495）。npm 包页面的 Trusted Publisher 需已注册本仓库的 `publish.yml`。

发布到：`pi-feishu-cli@X.Y.Z`（public access）
