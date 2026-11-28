# 林雨熙 · 关卡策划作品集

零依赖、零构建工具的纯静态网站。内容全部写在 `js/data.js` 一个文件里，改完刷新就能看到效果。

当前状态：已导入简历和 5 个项目，含 B 站 / YouTube 演示视频、设计文档下载与工作经历。作品集仍在整理中，本地大视频尚未上线。

## 1. 本地预览

任选一种：

- 直接双击打开 `index.html`（最简单）
- 推荐用本地服务器，行为更接近线上：

```bash
cd portfolio
python -m http.server 8000
```

然后访问 `http://localhost:8000`。

## 2. 改成你自己的内容

打开 `js/data.js`：

- `SITE`：名字、职位、简介、邮箱、任职优势、教育背景、工作经历
- `PROJECTS`：作品列表，一个对象就是一个项目

新增项目就复制一整个 `{ ... }` 块，修改里面的字段。每个字段旁边都有注释说明。删掉不用的字段时，保留字段名、把值清空即可（例如 `webgl: ""`）。

主要字段速查：

| 字段 | 作用 |
|---|---|
| `id` | 详情页地址用的英文短名，不能有空格 |
| `cover` | 封面图路径；留空会自动生成渐变占位封面 |
| `webgl` | Unity WebGL 入口路径，填了才会出现「试玩」区 |
| `videos` | 视频数组，每项 `{ title, url, source }`，url 填 B 站/YouTube 的 embed 地址 |
| `clips` | 本地大视频文件名清单，会在详情页列出来但不会上传文件 |
| `attachments` | 可下载资料数组，每项 `{ title, file }`，文件放 `docs/` |
| `screenshots` | 截图路径数组，例如 `["images/shot-1.webp"]` |
| `accent` | 项目主题色，影响占位封面和详情页强调色 |

图片放进 `images/` 目录，建议用 WebP 格式，单张控制在 200 KB 以内。简历是独立的 `resume.html`，改简历内容直接编辑这个文件（注意它是只读来源，编辑前可能要先取消只读属性）。

## 2.1 隐私提醒

`resume.html` 里的电话号码目前是打码状态（`150****5899`）。如果要对外公开完整号码，直接编辑该文件里「电话 / PHONE」那一行；不想公开就保持现状。邮箱是公开联系方式，保留完整。

## 2.2 本地大视频怎么处理

桌面作品集目录有 9.7 GB 视频，单个最大 1.7 GB，直接放进网站会导致加载极慢甚至部署失败。当前做法是：

- 已有 B 站 / YouTube 链接的视频 → 填进 `videos` 字段，用嵌入播放器展示
- 没有在线链接的原始视频 → 文件名列进 `clips` 字段，详情页显示清单，不上传文件

等视频整理压缩后，推荐传到 B 站（设成不公开也能嵌入）或 YouTube，再把 embed 地址填进 `videos`，同时把对应条目从 `clips` 里删掉。

## 3. 部署到 Cloudflare Pages（免费）

1. 把 `portfolio` 整个目录推到 GitHub 仓库
2. 登录 Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git
3. 选中仓库，构建设置：
   - Framework preset: **None**
   - Build command: 留空
   - Build output directory: `/`（如果文件在子目录就填 `/portfolio`）
4. 点 Save and Deploy，几十秒后会得到一个 `xxx.pages.dev` 的免费网址
5. 以后每次 `git push`，网站自动更新

备选：GitHub Pages（仓库 Settings → Pages，选 main 分支根目录），或把文件夹直接拖进 Netlify。

## 4. 放 Unity WebGL 试玩

1. Unity 里 File → Build Settings → 切到 **WebGL** → Build，输出到 `webgl/项目id/`
2. 在 `js/data.js` 里给对应项目填：

```js
webgl: "webgl/starfall-arena/index.html"
```

3. 首页卡片会自动出现「▶ 试玩」，详情页出现嵌入窗口和全屏按钮

注意事项：

- **首包体积**：WebGL 加载慢多半是因为包大。开启 Compression Format 为 Brotli 或 Gzip，压缩后首包尽量控制在 20～30 MB
- **服务器配置**：Cloudflare Pages 和 GitHub Pages 默认能正确处理 `.wasm` 的 MIME 类型；如果试玩白屏，先按 F12 看 Network 里是不是 `.unityweb` / `.wasm` 返回了错误的 Content-Type
- **加载提示**：Unity 默认加载页在嵌入窗口里会显得很小，可以点详情页的「全屏」按钮获得完整体验
- 没有 WebGL 构建也没关系，把 `webgl` 留空，其他部分照常工作

## 5. 演示视频怎么填

B 站：打开视频页 → 分享 → 嵌入代码，取 `src` 里的地址，例如：

```js
video: "//player.bilibili.com/player.html?bvid=BV1xx411c7mD&autoplay=0"
```

YouTube：分享 → 嵌入，取 `https://www.youtube.com/embed/视频ID`。

## 6. 自定义域名（可选）

在 Cloudflare Pages 项目的 Custom domains 里添加你买的域名，按提示改 DNS 记录，HTTPS 证书会自动签发。不买域名也完全能用免费送的 `xxx.pages.dev`。

## 目录结构

```
portfolio/
├── index.html          首页
├── project.html        项目详情页（通过 ?id=xxx 读取项目）
├── css/style.css       样式，改 :root 变量可换整体色调
├── js/data.js          ★ 所有内容都在这里改
├── js/main.js          渲染逻辑，通常不用动
├── resume.html         完整简历页（原简历，手机号已打码）
├── images/             封面和截图
├── docs/               可下载的设计文档（xlsx / xmind）
└── webgl/              Unity WebGL 构建产物（当前为空）
```
