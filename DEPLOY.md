# 预览部署

本项目当前采用本地构建产物 `dist/` 发布到 Vercel 预览环境。

## 常用命令

```bash
npm run deploy:preview
```

如果只想重新发布已经构建好的 `dist/`：

```bash
npm run deploy:preview:dist
```

## 说明

- `deploy:preview` 会先执行构建，再上传 `dist/`
- 成功后会返回：
  - `Preview URL`
  - `Claim URL`
- 当前还没有接 git remote 和正式的 Vercel 项目绑定，所以这是“本地一键发布预览版”的方案
