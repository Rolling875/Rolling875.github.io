/* ============================================================
   作品集内容配置 —— 只需要改这个文件
   所有文字、链接、作品都在下面，改完刷新页面即可看到效果
   ============================================================ */

// 个人信息与页面文案
const SITE = {
  name: "林雨熙",
  // 顶栏显示的英文名，留空则取中文姓名前两字
  brand: "Linyuxi",
  role: "关卡策划 / Level Designer",
  tagline: "开放世界、大地图与战斗关卡设计。这里放着我参与过的项目和能公开的设计资料。",
  intro: "关卡策划，本科毕业于吉林动画学院数字媒体技术（游戏开发方向）。做过客户端程序，也带过关卡小组；从零研发到上线、从关卡底层搭建到编辑工具设计都有实际经验。擅长从程序、美术、策划多方面考虑问题，能独立完成游戏 Demo。",
  location: "中国",
  email: "linyuxiwangyi@163.com",
  // 微信二维码图片（放在 images/ 目录，留空则不显示加微信按钮）
  wechatQr: "images/wechat-qr.jpg",
  // 社交链接，没有就留空数组 []
  links: [],
  // 任职优势（来自简历）
  advantages: [
    "拥有从零研发到上线项目的开发和维护经验。",
    "曾担任关卡组组长，可以合理规划组内成员工作进度，并按组员特点分配工作。",
    "游戏开发方向专业出身，有技术认知，各种游戏引擎上手较快，具备独立完成游戏 Demo 的能力。",
    "27 年电子游戏龄，接触过数千款不同平台的游戏。"
  ],
  education: {
    school: "吉林动画学院",
    degree: "本科",
    major: "数字媒体技术（游戏开发方向）",
    period: "2013.9 – 2017.6",
    note: "在校期间于三维游戏开发工作室担任程序、策划，并创立独立游戏团队；带领团队制作多款独立游戏，其中两个项目分别获「金翎奖」学生组三等奖、大创独立游戏设计省级二等奖。"
  },
  // 完整工作经历（简历第二页），作品集未整理完时也能看到全貌
  experience: [
    { period: "2023.11 – 至今", company: "卓越工坊", project: "Gangstar Mirage City（GSTM）", role: "大地图二组组长", detail: "UE4 类 GTA 开放世界手游。负责大地图郊区山区、大世界 PVP 及 PVPVE 玩法（世界事件、战场、据点）、车辆刷新规则与铺量、路网与表演点铺量，部分运营活动（世界杯、斋月）在开放世界的玩法设计，NPC 战前行为树制作。" },
    { period: "2021.5 – 2023.11", company: "畅游", project: "代号：山海（PSH）", role: "关卡负责人", detail: "自创 IP 科幻山海经背景的世界探索 + 战棋手游。参与立项选型，负责战斗关卡底层搭建、关卡编辑工具设计与跟进、怪物战斗 AI 底层、关卡机制设计与审核、内容开放节奏规划、模板关与演示关制作。" },
    { period: "2020.10 – 2021.5", company: "畅游", project: "灵笼", role: "关卡负责人", detail: "IP 改 MMORPG 手游。负责关卡底层搭建、编辑工具设计、Demo 关与演示关、关卡机制，游戏内全部场景规划，副本设计案模板制定。" },
    { period: "2019.5 – 2020.10", company: "完美世界", project: "我的起源", role: "关卡策划", detail: "腾讯发行的半开放世界沙盒 MMORPG 手游。负责大地图地形、生态、资源分布、解谜玩法，各类 PVE 副本，节日与运营活动关卡，全部 PVP 活动关卡部分，怪物 NPC 行为树，公会据点模块化模板（至今在完美内部复用，有专利）。" },
    { period: "2018.6 – 2019.5", company: "华清飞扬", project: "时之痕 / 罪恶之域", role: "关卡策划", detail: "高自由度开放世界 MMOARPG 手游。负责 PVE 副本与活动玩法关卡、怪物脚本与战斗、BOSS 模板、关卡流程与怪物 AI 脚本接口维护，部分大地图生态。" },
    { period: "2017.7 – 2018.5", company: "赛亚人", project: "灵域 2", role: "UI / 系统 / 关卡策划", detail: "国风玄幻 MMORPG 手游。负责项目 UI、UE 设计与制作、2D 资源管理、活动优化、付费时装、装备与挑战副本、BOSS 与小怪行为、过场动画。" },
    { period: "2016.12 – 2017.5", company: "网易", project: "天谕手游", role: "客户端程序（实习）", detail: "端游 IP 开发的 3D 幻想 MMORPG 手游。维护资源统计与监测工具并做更新优化，维护打包机，检测并协助改善游戏性能消耗。" }
  ]
};

/* ------------------------------------------------------------
   视频文件下载：腾讯云 SMH 媒体库（只读令牌，无上传/删除权限）
   token 有效期 10 年，且每次访问后自动续期；如需手动吊销可在腾讯云控制台重置媒体库密钥
   ------------------------------------------------------------ */
const SMH_DOWNLOAD = {
  host: "https://smh2nd0ry11yifb1.api.tencentsmh.cn",
  library: "smh2nd0ry11yifb1",
  token: "acctk021b7e351fmx0210nywjrnz9serx8tpjad3mpkjvaqymmtutqf3756cc5zxkqpexjxg7flgsfgvd74mnga2a78rflqffln2brjuyxc2uxu43wcu289xa399ae0c",
  note: "点击链接直接下载视频，视频文件较大，建议电脑端操作，手机请注意流量。"
};

/* ------------------------------------------------------------
   作品列表
   每个 {...} 是一个项目，复制一整块就能新增项目

   字段说明：
   id          —— 英文短名，用于详情页链接，不要有空格
   title       —— 项目名
   category    —— 分类，例如「开放世界 / UE4 手游」
   year        —— 年份
   summary     —— 首页卡片上的一句话亮点
   tags        —— 技术/玩法标签数组
   accent      —— 主题色（十六进制），用于占位封面和详情页强调色
   cover       —— 封面图路径，留空 "" 则自动生成渐变占位封面
   role        —— 你在项目中的职责
   duration    —— 开发周期
   description —— 详情页正文段落数组
   screenshots —— 截图路径数组
   videos      —— 在线视频链接数组：{ title, url, source }，url 填可打开的观看页
                  B 站："https://www.bilibili.com/video/BVxxx"
                  YouTube："https://www.youtube.com/watch?v=视频ID"
   downloads   —— 可下载的视频文件数组：{ title, file, size }，file 为 SMH 媒体库内路径
   attachments —— 可下载的设计文档数组：{ title, file }
   ------------------------------------------------------------ */
const PROJECTS = [
  {
    id: "gstm",
    title: "Gangstar Mirage City（GSTM）",
    category: "开放世界 / UE4 手游",
    year: "2023.11 – 至今",
    summary: "由 UE4 引擎进行开发的类 GTA 开放世界手游项目。",
    tags: ["上线项目", "大地图", "PVP / PVPVE", "世界事件", "车辆刷新", "行为树", "战场", "据点", "路网", "支线剧情任务", "运营活动关卡"],
    accent: "#ff5c9e",
    cover: "images/covers/gstm.webp",
    role: "大地图二组组长",
    duration: "2023.11 – 至今",
    description: [
      "本项目是在卓越工坊 GST 项目组任职期间参与的由 UE4 引擎进行开发的类 GTA 开放世界手游项目。",
      "我曾在项目中担任大地图二组组长，主要负责大地图郊区、山区部分的设计及跟进，大世界 PVP 及 PVPVE 玩法（世界事件、战场、据点）的设计及跟进，大世界静置车辆刷新规则设计及铺量，大世界部分路网的铺量及维护，大世界部分表演点的铺量，部分运营活动（世界杯、斋月）在大世界上的玩法设计和跟进，NPC 战前行为树的需求收口及行为树制作。",
      "项目前中期大地图二组成员的工作内容分配和审核。后续因项目组工作制度变动，工作方式不再为小组制，变为 PO 制后，不再负责组员的工作内容分配和审核，职责变更为模块设计、推进以及相关成员负责内容的验收。"
    ],
    screenshots: ["images/gst-ai-spawn.png", "images/gst-ai-config.png"],
    screenshotTitle: "利用AI配表、种怪",
    videos: [
      { title: "足球场", url: "https://www.youtube.com/watch?v=85SlX9gIgWs", source: "YouTube" },
      { title: "大世界战场PVP玩法-断点都市", url: "https://www.youtube.com/watch?v=S8WLU7mJf9A", source: "YouTube" },
      { title: "世界事件-押运车豪劫", url: "https://www.youtube.com/watch?v=zcsMNMIFZzo", source: "YouTube" }
    ],
    downloads: [
      { title: "大地图 · 郊区第一部分", file: "GST（2023-2026）/GST大地图-郊区第一部分.mp4", size: "1.60 GB" },
      { title: "大地图 · 郊区第二部分 + 足球场", file: "GST（2023-2026）/GST大地图-郊区第二部分+足球场.mp4", size: "1.09 GB" },
      { title: "大世界战场 PVP · 断点都市", file: "GST（2023-2026）/GST大世界战场PVP玩法-断点都市.mp4", size: "1.17 GB" },
      { title: "大据点", file: "GST（2023-2026）/GST大据点.mp4", size: "0.77 GB" },
      { title: "小据点", file: "GST（2023-2026）/GST小据点.mp4", size: "0.30 GB" },
      { title: "支线剧情任务 · 家庭作坊", file: "GST（2023-2026）/GST支线剧情任务-家庭作坊.mp4", size: "1.69 GB" }
    ],
    attachments: [
      { title: "大世界-郊区-大湿地TheSwamp", file: "大世界-郊区-大湿地TheSwamp.xlsx", saveName: "大世界-郊区-大湿地TheSwamp.xlsx", size: "196 MB" },
      { title: "大世界战场PVP玩法-断点都市", file: "大世界战场PVP玩法-断点都市.xlsx", saveName: "大世界战场PVP玩法-断点都市.xlsx", size: "31 MB" }
    ]
  },
  {
    id: "psh",
    title: "代号：山海（PSH）",
    category: "世界探索 + 战棋手游",
    year: "2021.5 – 2023.11",
    summary: "自创 IP 科幻山海经为背景的世界探索 + 战棋手游。",
    tags: ["关卡负责人", "关卡编辑工具", "底层搭建", "工作流搭建", "产出审核和修改方案"],
    accent: "#5aa9ff",
    cover: "images/covers/psh.webp",
    role: "关卡负责人",
    duration: "2021.5 – 2023.11",
    description: [
      "本项目是在畅游天龙工作室任职期间参与的自创 IP 科幻山海经为背景的世界探索 + 战棋手游。",
      "我在项目中担任关卡负责人，参与立项选型，负责多种关卡战斗选型 Demo 的制作。",
      "立项成功后主要负责战斗关卡底层搭建、关卡编辑工具的设计和跟进、怪物战斗 AI 底层的搭建、关卡内玩法机制的设计跟进及设计审核、关卡内容开放节奏规划、模板关卡的设计和制作，演示关卡的设计和跟进制作。",
      "程序、美术及其他模块和关卡策划沟通工作流程的搭建。",
      "关卡策划工作内容安排，进度管理。关卡策划组工作内容审核，修改方案提出。"
    ],
    screenshots: [],
    videos: [],
    downloads: [
      { title: "立体战棋场景展示关 · 多区域无限移动距离版本", file: "PSH（2021-2023）/PSH立体战棋场景展示关-多区域无限移动距离版本.mp4", size: "0.28 GB" },
      { title: "立体战棋场景展示关 · 传统战棋版本", file: "PSH（2021-2023）/PSH立体战棋场景展示关-传统战棋版本.mp4", size: "0.54 GB" },
      { title: "战棋版本 · 断桥大鸟", file: "PSH（2021-2023）/PSH战棋版本-断桥大鸟.wmv", size: "0.65 GB" },
      { title: "战棋转传统回合制版本 · 断桥大鸟", file: "PSH（2021-2023）/PSH战棋转传统回合制版本-断桥大鸟.wmv", size: "0.37 GB" },
      { title: "剧情关 · 沙漠", file: "PSH（2021-2023）/PSH-剧情关-沙漠.wmv", size: "0.95 GB" }
    ],
    attachments: [
      { title: "战棋版-关卡编辑器", file: "战棋版-关卡编辑器.xlsx", saveName: "战棋版-关卡编辑器.xlsx", size: "225 KB" },
      { title: "PSH关卡难度二维表", file: "PSH关卡难度二维表.xlsx", saveName: "PSH关卡难度二维表.xlsx", size: "13 KB" },
      { title: "PSH关卡设计备忘辅助书", file: "PSH关卡设计备忘辅助书.xmind", saveName: "PSH关卡设计备忘辅助书.xmind", size: "229 KB" }
    ]
  },
  {
    id: "linglong",
    title: "灵笼",
    category: "IP 改 MMORPG 手游",
    year: "2020.10 – 2021.5",
    summary: "IP 改 MMORPG 手游。",
    tags: ["关卡负责人", "关卡底层", "场景规划", "副本模板", "工作流搭建"],
    accent: "#7c6cff",
    cover: "images/covers/linglong.webp",
    role: "关卡负责人",
    duration: "2020.10 – 2021.5",
    description: [
      "本项目是在畅游天龙工作室任职期间参与的 IP 改 MMORPG 手游。",
      "我在项目中担任关卡负责人，主要负责关卡底层的搭建、关卡编辑工具的设计和跟进、Demo 关卡、演示关卡的设计和跟进制作、关卡机制的设计和跟进。",
      "游戏内全部场景规划。美术和关卡策划沟通工作流程的搭建。副本设计案模板制定。",
      "关卡策划工作内容安排，进度管理。关卡策划组工作内容审核。"
    ],
    screenshots: [],
    videos: [],
    downloads: [
      { title: "飞船探索副本 Demo", file: "灵笼-飞船探索副本Demo.mp4", size: "1.11 GB" }
    ],
    clips: [],
    attachments: []
  },
  {
    id: "genesis",
    title: "我的起源",
    category: "半开放世界沙盒 MMORPG 手游",
    year: "2019.5 – 2020.10",
    summary: "半开放世界沙盒 MMORPG 手游。",
    tags: ["上线项目", "大地图", "生态", "PVE 副本", "PVP玩法", "AI 行为树", "据点模板", "运营活动"],
    accent: "#f9d77e",
    cover: "images/covers/genesis.webp",
    role: "关卡策划",
    duration: "2019.5 – 2020.10",
    description: [
      "本项目是在完美世界乐逍遥工作室我的起源项目组任职期间参与研发的、腾讯发行的半开放世界沙盒 MMORPG 手游。",
      "我在项目中担任关卡策划，负责部分大地图地形、生态、资源分布、解谜玩法等内容的设计与制作。负责各类 PVE 副本的设计与制作。节日活动、运营活动关卡玩法的设计与制作。",
      "竞技场、公会战、跨服战中游戏所有 PVP 活动中关卡部分的设计与制作。",
      "怪物 NPC 的 AI 行为树的设计与制作。",
      "大世界公会据点模版的设计、制作和维护。至今还有可复用模块化关卡完美内部专利。"
    ],
    screenshots: [],
    videos: [
      { title: "副本-教派之巢", url: "https://www.bilibili.com/video/BV1UJ41167d6", source: "B 站" },
      { title: "副本-变节者要塞", url: "https://www.bilibili.com/video/BV1gt411G7ms", source: "B 站" },
      { title: "副本-荣光竞技场", url: "https://www.bilibili.com/video/BV1Sk4y1i7Kj", source: "B 站" },
      { title: "大世界-祈望谷391年", url: "https://www.bilibili.com/video/BV1eN4y117ja", source: "B 站" },
      { title: "大世界-祈望谷459年", url: "https://www.bilibili.com/video/BV1NJ411v7Tw", source: "B 站" },
      { title: "大世界-祈望谷1506年", url: "https://www.bilibili.com/video/BV1Lu41187eg", source: "B 站" },
      { title: "大世界-祈望谷1860年", url: "https://www.bilibili.com/video/BV1Kf421S74m", source: "B 站" },
      { title: "公会战", url: "https://www.bilibili.com/video/BV1AJ411R7Ks", source: "B 站" },
      { title: "跨服战", url: "https://www.bilibili.com/video/BV1e34y1T76K", source: "B 站" },
      { title: "1v1竞技场", url: "https://www.bilibili.com/video/BV1B44y187LF", source: "B 站" }
    ],
    clips: [],
    attachments: []
  },
  {
    id: "shizhihen",
    title: "时之痕 / 罪恶之域",
    category: "高自由度开放世界 MMOARPG 手游",
    year: "2018.6 – 2019.5",
    summary: "高自由度开放世界 MMOARPG 手游。",
    tags: ["PVE 副本", "大地图生态", "怪物设计", "怪物脚本", "BOSS 模板"],
    accent: "#4dd6c1",
    cover: "images/covers/shizhihen.webp",
    role: "关卡策划",
    duration: "2018.6 – 2019.5",
    description: [
      "本项目是在华清飞扬 MMORPG 部任职期间参与的高自由度开放世界 MMOARPG 手游。",
      "我在项目中担任关卡策划，主要负责 PVE 副本的设计与制作，PVE 活动玩法关卡部分的设计与制作，怪物脚本，怪物战斗的设计与制作，BOSS 模板设计，关卡流程和怪物 AI 使用的脚本接口的跟进更新维护。",
      "部分大地图生态设计。"
    ],
    screenshots: [],
    videos: [],
    clips: [],
    attachments: [
      { title: "罪恶之域BOSS模板分析", file: "罪恶之域BOSS模板分析.xlsx", saveName: "罪恶之域BOSS模板分析.xlsx", size: "11 MB" }
    ]
  },
  {
    id: "lingyu2",
    title: "灵域 2",
    category: "国风玄幻 MMORPG 手游",
    year: "2017.7 – 2018.5",
    summary: "由灵域小说、动漫 IP 授权改编的国风玄幻 MMORPG 手游。",
    tags: ["上线项目", "装备副本", "挑战副本", "UIUE", "运营活动", "时装"],
    accent: "#ff9f6e",
    cover: "images/covers/lingyu2.webp",
    role: "UI 策划、系统策划、关卡策划",
    duration: "2017.7 – 2018.5",
    description: [
      "本项目是在赛亚人任职期间，主要参与的项目。该项目是由灵域小说、动漫 IP 授权改编的国风玄幻 MMORPG 手游。",
      "我在项目中担任 UI 策划、系统策划、关卡策划。负责整个项目的 UI、UE 设计与版本中 UE 内容制作，2D 资源管理。充值、留存活动的优化设计、制作与跟进。付费时装设计。",
      "装备副本和挑战副本的设计与制作，BOSS 及小怪行为的设计与制作，过场动画的设计与制作。"
    ],
    screenshots: [],
    videos: [],
    clips: [],
    attachments: []
  },
  {
    id: "tianyu",
    title: "天谕手游",
    category: "3D 幻想 MMORPG 手游",
    year: "2016.12 – 2017.5",
    summary: "由端游 IP 开发的 3D 幻想 MMORPG 手游作品。",
    tags: ["上线项目", "客户端程序", "资源监测工具", "性能优化"],
    accent: "#8ad1ff",
    cover: "images/covers/tianyu.webp",
    role: "客户端程序",
    duration: "2016.12 – 2017.5",
    description: [
      "本项目是在网易杭州盘古工作室实习期间参与的，由端游 IP 开发的 3D 幻想 MMORPG 手游作品。",
      "我在项目中担任客户端程序。我的主要任务是维护资源统计和资源监测工具，同时对该工具做更新和优化。",
      "维护打包机正常运作，检测游戏性能消耗，协助改善游戏性能消耗等。"
    ],
    screenshots: [],
    videos: [],
    clips: [],
    attachments: []
  }
];
