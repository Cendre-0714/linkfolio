# LinkFolio

一个零依赖、开箱即用的个人主页 / 项目导航页，适合直接部署到 **GitHub Pages**，手机端自适应，支持深浅色模式切换。

## 预览效果

- 顶部头像、昵称、简介、社交按钮
- 项目作品卡片展示（名称、简介、标签、跳转链接）
- 常用链接列表
- 自动记住访客选择的深色 / 浅色主题

## 本地预览

无需安装任何依赖，直接用浏览器打开 `index.html`，或者：

```bash
python3 -m http.server 8000
# 浏览器访问 http://localhost:8000
```

## 改成你自己的信息

打开 `script.js`，修改最上面的 `CONFIG` 对象（昵称、简介、GitHub 地址、项目列表、常用链接），保存即可。所有文本通过 `textContent` 渲染，安全防注入。

## 部署到 GitHub Pages

### 方式一：普通仓库

1. 在 GitHub 新建一个公开仓库（比如 `linkfolio`）。
2. 推送代码：

   ```bash
   git remote add origin https://github.com/<你的用户名>/linkfolio.git
   git branch -M main
   git push -u origin main
   ```

3. 进入仓库 **Settings → Pages**，Source 选 `Deploy from a branch`，Branch 选 `main / (root)`，保存。
4. 约 1 分钟后访问 `https://<你的用户名>.github.io/linkfolio/`。

### 方式二：个人专属主页

仓库名直接命名为 `<你的用户名>.github.io`，推送后无需额外设置，访问 `https://<你的用户名>.github.io/` 即可。

## License

MIT
