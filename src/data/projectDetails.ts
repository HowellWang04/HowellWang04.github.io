export type ProjectText = { en: string; zh: string };

export type ProjectDetails = {
  role?: ProjectText;
  team?: ProjectText;
  duration?: ProjectText;
  stack?: { name: string; use: ProjectText }[];
  contributionGroups?: { title: ProjectText; tools: string; summary?: ProjectText; details: ProjectText[] }[];
  contributions?: ProjectText[];
  links?: { label: ProjectText; url: string }[];
  photos?: { src: string; alt: string; caption: ProjectText }[];
};

// Add only confirmed personal responsibilities, tools, and results.
// Describe contributions as an action, the work you owned, and its impact.
export const projectDetails: Record<string, ProjectDetails> = {
  "project-fireflies": {
    role: { en: "Interaction design, hardware build, firmware & Unity sound", zh: "交互设计、硬件搭建、固件与 Unity 声音" },
    team: { en: "Solo project", zh: "个人独立完成" },
    duration: { en: "June 2026", zh: "2026 年 6 月" },
    contributionGroups: [
      {
        title: { en: "Kuramoto synchronization", zh: "Kuramoto 藏本同步" },
        tools: "C/C++ · Arduino · FireflySwarm.cpp",
        summary: {
          en: "Gave each simulated firefly its own flashing rhythm, then used Kuramoto coupling to draw the two interactive groups toward a shared phase.",
          zh: "让每只模拟萤火虫拥有独立的闪烁节奏，再通过藏本耦合把两组互动灯群拉向共同的相位。",
        },
        details: [
          {
            en: "Each firefly follows its own phase. Following the Kuramoto phase coupling formula, FireflySwarm.cpp sums the sine of the phase differences between fireflies, scales it by coupling strength and divides it by the swarm count, pulling active fireflies toward a shared rhythm. A disruption term adds each firefly's own phase drift.",
            zh: "每只萤火虫按自己的相位闪烁。FireflySwarm.cpp 按藏本相位耦合公式累加个体间相位差的正弦值，乘以耦合强度并除以群体数量，把活跃的萤火虫拉向共同节奏。另有一项相位扰动为每只萤火虫加入各自的相位漂移。",
          },
          {
            en: "The lights move between three states. When independent, each point follows its own phase. When synchronized, coupling draws the interactive groups together. When disturbed, points dim, disperse and fall out of step. The background strip keeps its independent rhythm.",
            zh: "灯光在三种状态之间变化。独立时每个光点按自己的相位闪烁，同步时耦合把互动灯群拉到一起，受扰时光点变暗、散开并失去同步。背景灯带始终保持独立的节奏。",
          },
        ],
      },
      {
        title: { en: "Sensing & disturbance mapping", zh: "传感与扰动映射" },
        tools: "ESP32-WROOM · HLK-LD2410B · TEMT6000",
        summary: {
          en: "The firmware turns radar and light input from two interactive zones into a shared response across motion, brightness and rhythm.",
          zh: "固件把两个互动区的雷达与光照输入转化为同一套响应，同时作用于移动、亮度与节奏。",
        },
        details: [
          {
            en: "The mmWave radar reports motion, presence and distance, and the light sensor reports brightness as an ADC reading. The firmware smooths the disturbance of each interactive swarm and maps it to effect strength, with effect = disturbance^0.70.",
            zh: "毫米波雷达上报移动、存在与距离，光照传感器以 ADC 读数上报亮度。固件对每组互动灯群的扰动值做平滑，再映射为效果强度，effect = disturbance^0.70。",
          },
          {
            en: "As the effect rises, fewer points stay visible (count − effect × 4), travel along the strip quickens (1.5 + effect × 4.5), the overall light fades (1 − effect × 0.90), phase alignment weakens, and the rhythm spreads out.",
            zh: "效果越强，可见的光点越少（count − effect × 4），沿灯带移动越快（1.5 + effect × 4.5），整体亮度越低（1 − effect × 0.90），相位对齐越弱，节奏也随之散开。",
          },
          {
            en: "Distance lets visitors discover the trigger by walking, as radar turns physical presence into a local change they can see. Bright light carries the same idea to a larger scale and can raise disturbance even when a visitor keeps their distance.",
            zh: "距离让参与者在走动中自己发现触发方式，雷达把人的在场变成看得见的局部变化。强光把同一想法放大，即使参与者保持距离，亮光也会提高扰动。",
          },
        ],
      },
      {
        title: { en: "LED swarms & installation build", zh: "LED 灯群与装置搭建" },
        tools: "WS2812B · ESP32-WROOM · Firefly.cpp",
        summary: {
          en: "Laid out three swarms on addressable LED strips. Two interactive zones each run 8 simulated fireflies on 60 LEDs, and a background of 35 fireflies on 300 LEDs flickers slower and dimmer, independent of visitor input.",
          zh: "在可寻址 LED 灯带上布置三组灯群。左右两个互动区各用 60 颗 LED 模拟 8 只萤火虫，背景用 300 颗 LED 模拟 35 只，闪烁更慢更暗，不受参与者影响。",
        },
        details: [
          {
            en: "Each simulated firefly cycles through a lit and an off window, and a brightness envelope makes it brighten and fade within the lit window. Individually addressed pixels let the fireflies move, flicker and disappear. The ESP32-WROOM reads the sensors, updates firefly states and drives the strips, coded in C/C++ with the Arduino framework.",
            zh: "每只模拟萤火虫在亮灯窗口与熄灭窗口之间循环，亮度包络让它在亮灯窗口内渐亮渐暗。逐颗寻址的像素让萤火虫可以移动、闪烁和消失。ESP32-WROOM 读取传感器、更新萤火虫状态并驱动灯带，用 C/C++ 与 Arduino 框架编写。",
          },
          {
            en: "Bench tests of the sensor wiring came before installation. The lights are routed against black fabric, which hides the strip path and the wiring so each LED reads as a separate point of light in the dark room.",
            zh: "安装前先在桌面上测试传感器接线，再把灯带沿黑布布置。黑布遮住灯带走线与接线，让每颗 LED 在暗室里都像一个独立的光点。",
          },
        ],
      },
      {
        title: { en: "Unity soundscape", zh: "Unity 声音环境" },
        tools: "Unity · UDP",
        summary: {
          en: "The ESP32 sends a disturbance value to the installation computer over UDP on the local network, and Unity uses it to crossfade the soundscape between nature and city.",
          zh: "ESP32 通过局域网 UDP 把扰动值发送到装置电脑，Unity 据此在自然声与城市声之间做交叉渐变。",
        },
        details: [
          {
            en: "The soundscape starts with water, wind and insects. As disturbance increases, city audio rises and the nature track recedes.",
            zh: "声音从水声、风声和虫鸣开始。扰动升高时，城市声渐强，自然声退后。",
          },
          {
            en: "Unity sets target volumes for the nature and city tracks from the disturbance value, and the fade follows those targets.",
            zh: "Unity 根据扰动值设定自然声与城市声的目标音量，渐变跟随这些目标音量进行。",
          },
        ],
      },
    ],
    links: [
      { label: { en: "GitHub repository", zh: "GitHub 仓库" }, url: "https://github.com/HowellWang04/Vanishing-Fireflies" },
      { label: { en: "Firmware documentation", zh: "固件文档" }, url: "https://github.com/HowellWang04/Vanishing-Fireflies/blob/main/firmware/fireflies_main/README.md" },
      { label: { en: "Kuramoto model reference", zh: "藏本模型参考文献" }, url: "https://arxiv.org/html/2602.20505v1#S3" },
    ],
  },
  "project-sand": {
    role: { en: "Gameplay systems, C# programming & art direction", zh: "玩法系统、C# 编程与美术指导" },
    team: { en: "Solo project", zh: "个人独立完成" },
    duration: { en: "January 2026", zh: "2026 年 1 月" },
    contributionGroups: [
      {
        title: { en: "Economy & ecological tradeoffs", zh: "经济与生态取舍" },
        tools: "Unity 6 · C#",
        summary: {
          en: "Put mining, factories and tree planting on the same land. Mining makes quick money, factories pay over time, and planting commits money before the landscape recovers.",
          zh: "让采矿、工厂与植树发生在同一片土地上。采矿快速回款，工厂持续产出收入，植树则要先投入资金，之后土地才慢慢恢复。",
        },
        details: [
          {
            en: "By default, mining costs 450 and pays out 900 in three stages, a factory costs 1,000, and planting costs 2 per tree. Factory income starts at 1.5 per second for the first factory with a soft cap of 6 per second, so diminishing returns limit income while the ecological cost keeps growing.",
            zh: "默认参数下，采矿花费 450，分三个阶段共返还 900，建厂花费 1,000，植树每棵花费 2。第一座工厂每秒产出 1.5，总收入的软上限为每秒 6，边际收益递减限制了收入，生态代价却持续增长。",
          },
          {
            en: "Each factory's pollution removes 0.6 trees per second by default, even with the economy toggle off. A timer batches tree removal and refreshes the environment. Removing factories stops their pollution so vegetation can recover.",
            zh: "默认每座工厂每秒因污染移除 0.6 棵树，即使关闭经济开关也照常进行。计时器把树木移除分批处理并刷新环境状态。拆除工厂会停止其污染，让植被得以恢复。",
          },
        ],
      },
      {
        title: { en: "Placement & land use", zh: "放置与土地利用" },
        tools: "Unity 6 · C# · Inspector",
        summary: {
          en: "Planting, construction and mining change the same map. Trees occupy free terrain cells, factories reserve a footprint, and mining clears trees in a circular area.",
          zh: "植树、建厂与采矿改变的是同一张地图。树木占用空闲的地形格，工厂预留占地范围，采矿清除圆形区域内的树木。",
        },
        details: [
          {
            en: "DesertEnvironmentUI sends plant, build and mine actions to the simulation layer, which covers environment, economy and placement and tracks money, pollution and the environment index.",
            zh: "DesertEnvironmentUI 把植树、建厂和采矿操作发送给模拟层。模拟层负责环境、经济与放置，跟踪资金、污染和环境指数。",
          },
          {
            en: "Tree, factory and mining parameters are tuned in Unity inspectors.",
            zh: "树木、工厂与采矿的参数都在 Unity 的 Inspector 中调节。",
          },
        ],
      },
      {
        title: { en: "Environment index & feedback", zh: "环境指数与反馈" },
        tools: "C# · DesertFxAPI · FxSnapshot",
        summary: {
          en: "A weighted environment index built from tree, factory and mining counts drives wind, airborne sand, heat haze and the sky.",
          zh: "由树木、工厂和采矿数量加权得到环境指数，驱动风、空中扬沙、热浪与天空的变化。",
        },
        details: [
          {
            en: "E = clamp(0.55t − 0.30f − 0.25m + 0.50, 0, 1), where t, f and m are the normalized tree, factory and mining counts. A higher E weakens wind and heat haze and makes airborne sand sparser and slower, and blue sky emerges as vegetation grows. By default 15,000 trees give full sky clearing, and the HUD shows the score and the sky blend separately.",
            zh: "E = clamp(0.55t − 0.30f − 0.25m + 0.50, 0, 1)，其中 t、f、m 分别是归一化后的树木、工厂与采矿数量。E 越高，风和热浪越弱，扬沙越稀越慢，蓝天随植被增长而出现。默认 15,000 棵树对应天空完全放晴，HUD 分别显示环境分数与天空混合程度。",
          },
          {
            en: "FxSnapshot stores wind, sand, heat distortion and sky settings. DesertFxAPI captures the current values and supplies the target state, and a smoothstep curve eases the progress while each setting interpolates between snapshots, so several effects respond to the same change together.",
            zh: "FxSnapshot 保存风、沙、热浪扭曲与天空的设置。DesertFxAPI 捕获当前数值并给出目标状态，各项设置在快照之间插值，进度由 smoothstep 曲线缓动，让多个视觉效果对同一变化一起响应。",
          },
        ],
      },
      {
        title: { en: "Sand & heat rendering", zh: "风沙与热浪渲染" },
        tools: "Unity 6 · URP · Shader · Renderer Feature",
        summary: {
          en: "Wrote ground sand, airborne sand and heat distortion effects that respond to the wind and the state of the environment.",
          zh: "编写了地表流沙、空中扬沙和热浪扭曲三种效果，随风和环境状态变化。",
        },
        details: [
          {
            en: "Ground sand uses one wind vector and three parallax layers. Far, middle and near layers move at different rates, scrolled by GPU time without accumulating UV offsets on the CPU. The shader blends them and clips low alpha areas before output.",
            zh: "地表流沙用一个风向向量驱动三层视差。远、中、近三层以不同速度移动，滚动由 GPU 时间驱动，不在 CPU 上累加 UV 偏移。着色器混合三层，并在输出前裁掉低透明度区域。",
          },
          {
            en: "Airborne sand is drawn as near, middle and far sheets. Dual noise varies density within each sheet, scene depth fading softens intersections with the ground, and camera distance and edge fades soften the boundaries.",
            zh: "空中扬沙由近、中、远三层面片构成。双重噪声改变每层面片内的浓度，场景深度淡出柔化与地面的交界，相机距离淡出与边缘淡出柔化面片边界。",
          },
          {
            en: "Heat distortion is a masked fullscreen pass enqueued by a URP renderer feature, with exposed strength, noise and scroll controls. Two noise samples offset the scene color lookup, and depth and world height mask the distortion so it stays within the intended range.",
            zh: "热浪扭曲是一个带遮罩的全屏 Pass，由 URP Renderer Feature 加入渲染队列，强度、噪声与滚动参数均可调节。两次噪声采样偏移场景颜色的采样位置，深度与世界高度遮罩把扭曲限制在预期范围内。",
          },
        ],
      },
    ],
    links: [
      { label: { en: "Design document PDF", zh: "设计文档 PDF" }, url: "/design-docs/desert-restoration-simulator-design-doc.pdf" },
      { label: { en: "GitHub repository", zh: "GitHub 仓库" }, url: "https://github.com/HowellWang04/Desert-Restoration-Simulator" },
    ],
  },
  "coal-echoes": {
    role: { en: "Story & level design, gameplay systems, scene & terrain build", zh: "叙事与关卡设计、玩法系统、场景与地形搭建" },
    team: { en: "Solo project", zh: "个人独立完成" },
    duration: { en: "August 2026", zh: "2026 年 8 月" },
    contributionGroups: [
      {
        title: { en: "Follow Grandpa Up the Mountain", zh: "跟着外公上山" },
        tools: "Four levels · Diary · Camera · Scrapbook",
        // The emotional curve on the page tells this part, so it has no paragraphs of its own.
        details: [],
      },
      {
        title: { en: "Shoot What Grandpa Saw", zh: "拍下外公看过的地方" },
        tools: "Unity 6 · CameraStateMachine · EchoTargetDetector · EchoNoteReveal",
        summary: {
          en: "Some photos capture an Echo, a place or object from Grandpa's story. When one fills the center of the shot and nothing blocks it, the frame turns yellow. When the player adds that photo to the scrapbook, a handwritten note from the protagonist comes with it.",
          zh: "有些照片会拍到回响，也就是外公故事里出现过的地方或物件。回响在画面中央、足够大并且没有被挡住时，取景框会变黄。玩家把这张照片放进手账，旁边会带出一张主角写的手写便签。",
        },
        // The page shows this part in clips; the full breakdown is in the portfolio PDF.
        details: [],
      },
      {
        title: { en: "Tune the Camera", zh: "调好你的相机" },
        tools: "CameraTweakUIManager · HDRP Volume",
        summary: {
          en: "Gave the camera settings of its own. In the fullscreen view the player sets the focal length, aperture, focus and a framing grid, then turns to vignette, exposure, bloom and saturation, so they can take the photo the way they like it.",
          zh: "给相机做了一套可以自己调的参数。全屏取景时，玩家可以调焦距、光圈、对焦和构图网格，再切到后期调暗角、曝光、泛光和饱和度，拍出自己喜欢的照片。",
        },
        // The page shows this part in clips; the full breakdown is in the portfolio PDF.
        details: [],
      },
      {
        title: { en: "Make the Scrapbook Yours", zh: "把手账变成你的" },
        tools: "ScrapBookCanvas · JSON · persistentDataPath",
        summary: {
          en: "Built the album and scrapbook that carry each photo forward. Every Echo photo comes with a handwritten note from the protagonist, and in the scrapbook you can rotate, resize and arrange photos, stickers and notes freely, across as many pages as you like.",
          zh: "实现了承接每张照片的相册与手账。每张回响照片都附带一张主角的手写便签；在手账里，照片、贴纸和便签都能随意旋转、缩放、摆放，还可以新建更多页面继续拼贴。",
        },
        // The page shows this part in clips; the full breakdown is in the portfolio PDF.
        details: [],
      },
      {
        title: { en: "Walk Real Mountains", zh: "走进真实的山" },
        tools: "USGS 1 m DEM · Poisson solver · MapMagic 2",
        summary: {
          en: "Turned a real 1 m elevation survey of Nevada's Sheep Range into the game's enclosed valley, to recreate the feel of Shitanjing's bare stone ridges.",
          zh: "把内华达州 Sheep Range 的 1 米实测高程数据做成游戏里的封闭山谷，营造出石炭井裸露石山的感觉。",
        },
        // The page shows this part in clips; the full breakdown is in the portfolio PDF.
        details: [],
      },
      {
        title: { en: "Stand Where They Stood", zh: "站在他们站过的地方" },
        tools: "Unity · Claude Code · Codex MCP",
        summary: {
          en: "One gate, two eras. A staged photograph gives the player a viewpoint to find again.",
          zh: "同一座大门，两个年代。一张摆拍的合影，给玩家留下一个要重新找到的视角。",
        },
        // The page shows this part in clips; the full breakdown is in the portfolio PDF.
        details: [],
      },
      {
        title: { en: "Step Out of the Newspaper", zh: "从报纸里走进厂区" },
        tools: "HDRP · HLSL",
        summary: {
          en: "The menu photograph uses the actual plant view and carries the player from newsprint into the scene.",
          zh: "菜单上的照片用的是真实的厂区视角，把玩家从报纸带进场景。",
        },
        // The page shows this part in clips; the full breakdown is in the portfolio PDF.
        details: [],
      },
    ],
    links: [
      { label: { en: "GitHub repository", zh: "GitHub 仓库" }, url: "https://github.com/HowellWang04/Coal-Echoes" },
      { label: { en: "Technical documentation", zh: "技术栈文档" }, url: "https://github.com/HowellWang04/Coal-Echoes/blob/main/Docs/tech-stack.en.md" },
      { label: { en: "Halftone algorithm source", zh: "半调算法来源" }, url: "https://github.com/daniel-ilett/shaders-halftone" },
    ],
  },
  "against-the-current": {
    role: { en: "Environment art", zh: "环境美术" },
    team: { en: "Solo project", zh: "个人独立完成" },
    duration: { en: "March 2026", zh: "2026 年 3 月" },
    stack: [
      {
        name: "Unreal Engine",
        use: {
          en: "Scene assembly from a canyon environment pack and library models, cinematic cameras, height fog, sky atmosphere, and color grading.",
          zh: "用峡谷环境资源包和资源库模型组装场景，电影摄像机取景，高度雾、天空大气与调色。",
        },
      },
    ],
    contributions: [
      {
        en: "Assembled a 3D environment study of the Three Gorges and the river trackers who hauled wooden boats upstream, combining a canyon environment pack with library models for the boat and pier. It began on a visit to Chongqing with my mother, where I watched performers haul towropes and sing trackers' work songs.",
        zh: "以三峡和拉着木船逆流而上的纤夫为题材组装三维环境习作，结合峡谷环境资源包和资源库里的船与码头模型。起因是和母亲去重庆时，看到表演者拉着纤绳、唱着纤夫号子。",
      },
      {
        en: "Told the story through the space itself. A narrow bank leaves little room to move, the figures lean in the direction of the pull, and the towline gives the eye a path from the workers on land to the boat on the water.",
        zh: "用空间本身讲故事。狭窄的河岸几乎没有活动的余地，人物朝着拉纤的方向前倾，纤绳把视线从岸上的纤夫引向水面上的船。",
      },
      {
        en: "Arranged the scene around three large shapes, the cliffs, the open river and the boat, and checked them in high contrast views so each silhouette reads before the warmer grade is introduced.",
        zh: "围绕崖壁、开阔的江面和船三个大形体布置场景，先在高对比的视角下检查每个剪影，之后才加入偏暖的调色。",
      },
      {
        en: "Studied the pack's cliff material, which projects a texture in world space masked by vertex color, then adds a detail pass and a distance overlay. Added scanned cliffs from Megascans and Fab. At river level, small plants and uneven ground mark the transition from water to rock.",
        zh: "研究资源包自带的崖壁材质，它以世界空间投射纹理、用顶点色作遮罩，再叠加细节层与远景叠加层。另外加入了 Megascans 和 Fab 的扫描崖壁。在江面高度，小型植物与起伏的地面衔接水面和岩石。",
      },
      {
        en: "Explored the tracker through pose studies and AI-assisted character exploration. A forward lean and bent knees suggest the weight of the pull, and the head wrap and rope give the figure a clear silhouette against the rock.",
        zh: "通过姿态研究和 AI 辅助的角色探索推敲纤夫形象。身体前倾、膝盖弯曲表现拉纤的重量，头巾和纤绳让人物在岩石背景前有清晰的剪影。",
      },
      {
        en: "Lowered global saturation and adjusted gamma and gain separately to control the tonal range. Height fog and sky atmosphere shape the far bank so distant cliffs recede behind the foreground, and a color review called out a bank that looked too green.",
        zh: "降低全局饱和度，并分别调整 gamma 与 gain 来控制影调范围。高度雾与天空大气塑造远岸，让远处的崖壁退到前景之后。调色评审中还指出了一处偏绿的河岸。",
      },
    ],
    links: [
      { label: { en: "Design document PDF", zh: "设计文档 PDF" }, url: "/design-docs/against-the-current-design-doc.pdf" },
    ],
  },
  "mask": {
    role: { en: "Programming, Level 2", zh: "程序，负责第二关" },
    team: { en: "Team of five", zh: "五人团队" },
    duration: { en: "January 2026 · Global Game Jam 2026", zh: "2026 年 1 月 · Global Game Jam 2026" },
    contributions: [
      {
        en: "Built the subway commute level, where phone messages from coworkers, HR, a boss, and a friend interrupt the player on a timed run to work.",
        zh: "制作地铁通勤关卡，玩家在限时赶去上班的途中，不断被同事、HR、上司和朋友的手机消息打断。",
      },
      {
        en: "Built the phone dialogue system: branching chat conversations are stored as editable ScriptableObject assets and shown as chat bubbles with choices.",
        zh: "开发手机对话系统，分支聊天对话以可编辑的 ScriptableObject 资源存储，以聊天气泡和选项的形式呈现。",
      },
      {
        en: "Later migrated the project from Tuanjie Engine to Unity 6 and published a web build with an English and Chinese language toggle.",
        zh: "之后将项目从团结引擎迁移到 Unity 6，并发布带中英文切换的网页版。",
      },
    ],
    links: [
      {
        label: { en: "Play on itch.io", zh: "在 itch.io 试玩" },
        url: "https://hawang2004.itch.io/mask",
      },
      { label: { en: "GitHub repository", zh: "GitHub 仓库" }, url: "https://github.com/HowellWang04/GGJ-2026-MASK" },
      {
        label: { en: "Jam submission", zh: "参赛页面" },
        url: "https://globalgamejam.org/games/2026/mask-6-4",
      },
    ],
  },
  "seafloor-revival": {
    role: { en: "UI development", zh: "UI 开发" },
    team: { en: "6 credited creators", zh: "6 位署名作者" },
    duration: {
      en: "July 30 to August 3, 2025 · Jam window",
      zh: "2025 年 7 月 30 日至 8 月 3 日 · 赛事制作期",
    },
    stack: [
      {
        name: "Unity",
        use: {
          en: "UI layout, component configuration, and reference binding.",
          zh: "UI 布局、组件配置与引用绑定。",
        },
      },
      {
        name: "C#",
        use: { en: "UI data interfaces and an animated clock.", zh: "UI 数据接口与动态时钟。" },
      },
    ],
    contributions: [
      {
        en: "Configured Unity UI layouts, components, and references for the resource bar, population display, and time panel.",
        zh: "完成 Unity UI 布局、组件配置与引用绑定，整合资源栏、人口信息区及时间面板。",
      },
      {
        en: "Implemented UI data interfaces to synchronize five resource counts, the sea hare count, and the shelter population with the display.",
        zh: "编写 UI 数据接口，将五类资源数量、海兔数量和避难所人口同步至界面。",
      },
      {
        en: "Developed an animated UI clock that maps cycle timing to hand rotation, providing a visual indicator of progress through the current cycle.",
        zh: "开发动态 UI 时钟，将循环计时进度映射为指针旋转，直观呈现当前周期的时间进度。",
      },
    ],
    links: [
      {
        label: { en: "Play on itch.io", zh: "在 itch.io 试玩" },
        url: "https://nikolai16.itch.io/seafloor-revival",
      },
      { label: { en: "GitHub repository", zh: "GitHub 仓库" }, url: "https://github.com/HowellWang04/Game-Toolkit-2025-Seafloor-Revival" },
      {
        label: { en: "Jam submission", zh: "参赛页面" },
        url: "https://itch.io/jam/gmtk-2025/rate/3783873",
      },
    ],
  },
  "la-luna": {
    role: { en: "Gameplay & card design", zh: "游戏玩法与卡牌设计" },
    team: { en: "3 person team", zh: "三人团队" },
    stack: [
      {
        name: "Figma",
        use: { en: "Designing and laying out the guidebook together with the team.", zh: "与团队协作设计和排版游戏说明书。" },
      },
    ],
    contributions: [
      { en: "Designed one third of the game's cards.", zh: "设计了游戏中三分之一的卡牌。" },
      { en: "Drafted the first version of the gameplay.", zh: "制定了最初版本的游戏玩法。" },
      { en: "Made the guidebook in Figma together with the team.", zh: "与团队合作，使用 Figma 制作游戏说明书。" },
    ],
    links: [
      { label: { en: "Guidebook PDF", zh: "说明书 PDF" }, url: "/la-luna-guidebook.pdf" },
    ],
    photos: [
      {
        src: "/la-luna-prototype.jpg",
        alt: "La Luna: Star Sweeper paper prototype with the guidebook, moon board, cards, pawns and stones",
        caption: {
          en: "The printed paper prototype we playtested, with the guidebook, moon board, action and special cards, pawns, and black and white stones.",
          zh: "我们用于试玩的纸质原型，包括说明书、月面棋盘、行动卡与特殊卡、棋子，以及黑白棋子。",
        },
      },
    ],
  },
  "qna-rag": {
    role: { en: "Student & staff frontends, production deployment, CI & measurement", zh: "学生端与助教端前端、生产部署、CI 与性能测量" },
    team: { en: "2 person team, course project for COMPSCI 639 AI-Assisted Full Stack Software Development", zh: "两人团队，COMPSCI 639 AI-Assisted Full Stack Software Development 课程项目" },
    duration: { en: "Fall 2026 · Completed", zh: "2026 年秋季 · 已完成" },
    contributionGroups: [
      {
        title: { en: "AI answers & citations", zh: "AI 回答与引用来源" },
        tools: "React · TypeScript · Vite · Tailwind CSS",
        summary: {
          en: "Built how AI answers appear to students and staff: an AI-generated badge and warning, a numbered source list, and live updates while an answer is being written.",
          zh: "负责 AI 回答在学生端与助教端的呈现，包括 AI 生成标识与提示、编号来源列表，以及回答生成期间的实时更新。",
        },
        details: [
          {
            en: "Post bodies render as plain text, so citations became a structured field. Past threads open inside the same app through a course-scoped link, uploaded files are fetched with the login token and opened as non-HTML files, and other sources open at their exact line, page, or quoted text.",
            zh: "帖子正文按纯文本显示，因此引用来源设计为结构化字段。历史帖子通过带课程参数的链接在应用内打开，上传文件携带登录令牌获取并以非 HTML 方式打开，其他来源直接定位到对应行号、页码或引用文字。",
          },
          {
            en: "Built the staff pages for registering course resources and comparing configurations against the design document's contract before the backend existed, so nothing had to change when it landed. The question page polls every 5 seconds while an answer is pending.",
            zh: "在后端完成之前，依据设计文档约定的接口开发了助教端的课程资料登记与配置对比页面，后端上线后前端无需改动。问题页面在回答生成期间每 5 秒轮询一次状态。",
          },
        ],
      },
      {
        title: { en: "Production deployment & CI", zh: "生产部署与 CI" },
        tools: "Docker Compose · Nginx · Google Cloud · GitLab CI",
        summary: {
          en: "Wrote the production stack and deploy pipeline that run the board, a vector database, a local language model, and two embedding servers on a single 4 vCPU cloud VM.",
          zh: "编写生产环境编排与部署流水线，在一台 4 核云服务器上同时运行问答平台、向量数据库、本地大语言模型与两个嵌入模型服务。",
        },
        details: [
          {
            en: "The AI services expose no public ports, and the backend does not wait for them to start, so the board stays usable while models load. Deploys run from a protected production branch through GitLab CI.",
            zh: "AI 服务不对外开放端口，后端也不依赖它们启动完成，因此模型加载期间平台仍可正常使用。部署通过 GitLab CI 从受保护的 production 分支执行。",
          },
          {
            en: "Measured memory on the VM itself: with every model loaded the stack peaked at 10.5 of 15.6 GiB, enough to keep the large gte-Qwen2 embedding model resident. The same test showed its default warmup never finishes on CPU, so it is turned off.",
            zh: "在服务器上实测内存，所有模型加载后峰值为 10.5 GiB（共 15.6 GiB），足以让大型 gte-Qwen2 嵌入模型常驻。同一测试还发现其默认预热在 CPU 上永远无法完成，因此将其关闭。",
          },
        ],
      },
      {
        title: { en: "Concurrency fix & code review", zh: "并发修复与代码审查" },
        tools: "FastAPI · SQLAlchemy · MySQL",
        summary: {
          en: "Reviewed every backend merge request and found a database connection leak that only appears at production speed.",
          zh: "审查了所有后端合并请求，并发现一个只在生产环境速度下才会出现的数据库连接耗尽问题。",
        },
        details: [
          {
            en: "Each answer takes about 28 seconds on the VM, and queued automatic answers each held a database connection while waiting. Fifteen of them would empty the pool and every page would fail. A 16 session probe confirmed it, and running automatic answers one at a time cut peak connections from 16 to 7.",
            zh: "服务器上每条回答约需 28 秒，排队中的自动回答各自占用一个数据库连接，15 条即可耗尽连接池，导致所有页面报错。通过 16 个会话的并发探测确认了该问题，改为逐条生成自动回答后，峰值连接数从 16 降至 7。",
          },
          {
            en: "Review also caught a chunker that dropped words at window boundaries, damaged ZIP uploads returning server errors instead of a clear upload error, and a successful index build being marked as failed.",
            zh: "审查中还发现了分块器在窗口边界丢失词语、损坏的 ZIP 上传返回服务器错误而非明确的上传错误，以及成功的索引构建被误标为失败等问题。",
          },
        ],
      },
      {
        title: { en: "RAG configuration evaluation", zh: "RAG 配置评估" },
        tools: "Ollama · qwen2.5 · MiniLM · gte-Qwen2 · Chroma",
        summary: {
          en: "Compared eight configurations across chunking, embedding model, threshold, prompt, and generation model on 14 ground truth questions against the deployed system.",
          zh: "在已部署的系统上，用 14 道标准答案问题对比了分块方式、嵌入模型、阈值、提示词与生成模型共八组配置。",
        },
        details: [
          {
            en: "Type-tailored chunking was the best single change, raising retrieval hits from 77% to 85% while cutting average generation time from 23.5 to 15.5 seconds. A stricter threshold and a larger 3B model both made answers worse.",
            zh: "按资料类型分块是效果最好的单项改动，检索命中率从 77% 提升到 85%，平均生成时间从 23.5 秒降到 15.5 秒。更严格的阈值和更大的 3B 模型反而让回答质量下降。",
          },
          {
            en: "The 0.35 threshold was calibrated from measured similarity scores, keeping out-of-scope questions unanswered in every run. Also wrote one of the three hardening system prompts.",
            zh: "0.35 的相似度阈值依据实测分数校准，在所有配置中都能正确拒答课程范围外的问题。另外编写了三种加固系统提示词中的一种。",
          },
        ],
      },
    ],
    links: [
      { label: { en: "Course website", zh: "课程网站" }, url: "https://aicoding.cs.wisc.edu/fa26/schedule.html" },
      { label: { en: "Email me for repository access", zh: "邮件申请仓库访问" }, url: "mailto:gwang284@wisc.edu?subject=QnA%20source%20code%20access" },
    ],
  },
  "course-copilot": {
    role: { en: "Agent dependency resolution, MCP server, Deadline Prep agent & page", zh: "智能体依赖调度、MCP 服务器、Deadline Prep 智能体与页面" },
    team: { en: "2 person team, course project for COMPSCI 639 AI-Assisted Full Stack Software Development", zh: "两人团队，COMPSCI 639 AI-Assisted Full Stack Software Development 课程项目" },
    duration: { en: "Fall 2026 · Completed", zh: "2026 年秋季 · 已完成" },
    contributionGroups: [
      {
        title: { en: "Agent dependency resolution", zh: "智能体依赖调度" },
        tools: "Python · FastAPI · SQLAlchemy · Redis/RQ",
        summary: {
          en: "Extended the harness so agents can build on each other's verified output: it runs them in dependency order, rejects cycles, and reruns whatever a change makes stale.",
          zh: "扩展调度框架，让智能体可以基于彼此已验证的输出继续工作。框架按依赖顺序运行智能体，拒绝循环依赖，并重新运行因资料变化而过期的部分。",
        },
        details: [
          {
            en: "A depth first topological sort orders the upstream agents, and a cycle becomes a failed run that names the loop instead of a queued job. Staleness flows down the chain, so an agent is stale when its own input fingerprint changes or anything upstream is stale. When a resource changes, its tags are matched against each agent's own tags plus every tag upstream of it, and the matches are queued in dependency order.",
            zh: "上游智能体按深度优先拓扑排序，出现循环依赖时直接生成一条写明循环路径的失败记录，而不会入队。过期状态沿依赖链向下传递，智能体自身的输入指纹变化或任一上游过期，都会被视为过期。资料变化时，其标签会与每个智能体自身及其所有上游的标签匹配，命中的智能体按依赖顺序入队。",
          },
          {
            en: "End to end runs on the real job queue exposed a race no unit test showed. A middle agent already queued by a resource change ran a second time inline for its downstream agent. A second cache check at execution time fixed it, and the duplicate run became a cache hit.",
            zh: "在真实任务队列上的端到端测试暴露了一个单元测试发现不了的竞态问题。已被资料变化排入队列的中间智能体，又被下游任务内联运行了一次。在执行阶段增加第二次缓存检查后，重复运行变成了缓存命中。",
          },
        ],
      },
      {
        title: { en: "Deadline Prep agent & page", zh: "Deadline Prep 智能体与页面" },
        tools: "Python · React · TypeScript · Tailwind CSS",
        summary: {
          en: "Designed and built the team's own agent. For each upcoming deadline it picks the passages in the student's slides, readings and notes worth reviewing, and lays them out on a /prep page.",
          zh: "设计并实现团队自选的智能体。它为每个即将到来的截止日期挑出学生课件、阅读材料与笔记中值得复习的段落，并在 /prep 页面上呈现。",
        },
        details: [
          {
            en: "Each entry makes two claims and cites both: the deadline, whose verified citation is copied unchanged from the Deadline agent instead of extracting dates again, and the passage to review. The prompt forbids study times, effort estimates and dates, since none of them can be cited, and plain code drops entries that point at an unknown deadline or an item the agent was never given before any judge call is spent.",
            zh: "每条复习建议包含两个论断，且都附有引用。一是截止日期本身，其已验证的引用直接沿用 Deadline 智能体的结果，不再重新提取日期；二是需要复习的段落。提示词禁止生成学习时长、工作量估计和日期，因为这些都无法引用。指向未知截止日期或未提供资料的条目，会在调用评审之前由普通代码过滤掉。",
          },
          {
            en: "The /prep page groups entries by deadline with a countdown, a reviewed checkbox kept in the browser, a progress bar, and the cited excerpts on expand. A stale badge appears when the upstream deadlines change, and Refresh plan reruns the agent and polls until it finishes.",
            zh: "/prep 页面按截止日期分组，显示倒计时、保存在浏览器中的已复习勾选框和进度条，展开后可查看引用原文。上游截止日期变化时会出现过期标记，点击 Refresh plan 会重新运行智能体并轮询直到完成。",
          },
        ],
      },
      {
        title: { en: "MCP server", zh: "MCP 服务器" },
        tools: "MCP Python SDK · MCP Inspector · Docker",
        summary: {
          en: "Opened Course Copilot to any MCP client over stdio, so another program or model can ask what is due this week the same way it calls its own tools.",
          zh: "通过 stdio 将 Course Copilot 开放给任意 MCP 客户端，让其他程序或模型像调用自身工具一样查询本周有哪些截止任务。",
        },
        details: [
          {
            en: "Three tools and one resource read through the same models and orchestrator as the API. Two tools are marked read only, the third can only queue a quiz run the way the Quiz page does, and nothing returns a credential or raw repository files, only verified output with short cited excerpts.",
            zh: "三个工具和一个资源复用 API 的数据模型与调度器。其中两个工具标注为只读，第三个只能像测验页面一样排队一次测验运行。返回内容不包含任何凭证或仓库原始文件，只有附带简短引用的已验证输出。",
          },
          {
            en: "Checked every tool with the MCP Inspector, which surfaced two SDK details. A returned list is split into separate content blocks, so an empty list came back as no content until it was wrapped in an object, and the stdio client passes a minimal environment, so Docker was not found until the server was given the full one.",
            zh: "使用 MCP Inspector 逐一检查每个工具，发现了两处 SDK 细节。返回的列表会被拆成多个内容块，空列表因此没有任何内容返回，包装成对象后才解决；stdio 客户端只传递最少的环境变量，导致找不到 Docker，传入完整环境后才恢复。",
          },
        ],
      },
      {
        title: { en: "Real model evaluation & prompt safety", zh: "真实模型评估与提示词安全" },
        tools: "Gemini · Vertex AI · MySQL",
        summary: {
          en: "Moved from the scripted mock model to a real Gemini session that cost about two cents, and traced every run through the database to see where grounding held and where it did not.",
          zh: "从脚本化的模拟模型切换到真实的 Gemini，用约 0.02 美元完成一次完整测试，并在数据库中逐条追踪运行记录，确认引用验证在哪些地方有效、哪些地方失效。",
        },
        details: [
          {
            en: "The session found a correct deadline dropped because its excerpt lacked the date, a wrong claim that passed only when the judge was asked a second time, and a plan that missed the next day's midterm because the upstream summary had dropped the lecture range. Retrying once assumes a rejection is noise, and grounded text is not the same as complete advice.",
            zh: "这次测试发现了三个问题。一个正确的截止日期因引用片段中没有日期而被丢弃；一个错误的论断在评审第二次判断时才被放行；一份复习计划漏掉了第二天的期中考试，原因是上游摘要丢掉了考试覆盖的讲次范围。“失败重试一次”的策略默认首次否决只是噪声，而有引用也不等于建议完整。",
          },
          {
            en: "Reviewed my teammate's security merge request inside the Linux backend image to separate real failures from Windows only ones, then routed Deadline Prep's slide text through the untrusted content markers, with a test that feeds a slide trying to close the marker early.",
            zh: "在 Linux 后端镜像中审查队友的安全相关合并请求，区分真实问题与仅在 Windows 上出现的测试失败；随后让 Deadline Prep 的课件文本经过不可信内容标记包装，并编写测试，用一份试图提前闭合标记的课件验证防护效果。",
          },
        ],
      },
    ],
    links: [
      { label: { en: "Course website", zh: "课程网站" }, url: "https://aicoding.cs.wisc.edu/fa26/schedule.html" },
      { label: { en: "Email me for repository access", zh: "邮件申请仓库访问" }, url: "mailto:gwang284@wisc.edu?subject=Course%20Copilot%20source%20code%20access" },
    ],
  },
  "mooncake": {
    role: { en: "Particle effects developer", zh: "粒子特效开发" },
    team: { en: "Team of four", zh: "四人团队" },
    duration: { en: "April 2025 · Online computer graphics course", zh: "2025 年 4 月 · 线上计算机图形学课程" },
    stack: [
      { name: "Three.js", use: { en: "The 3D scene, camera and particles", zh: "三维场景、相机与粒子" } },
      { name: "JavaScript", use: { en: "Scene and animation logic", zh: "场景与动画逻辑" } },
      { name: "lil-gui", use: { en: "The on-page control panel", zh: "页面上的调节面板" } },
    ],
    contributions: [
      {
        en: "Implemented the particle effects, with randomized, gently floating motion.",
        zh: "实现粒子特效，粒子以随机、轻缓的方式漂浮。",
      },
      {
        en: "Added GUI controls for the particles' amount, size and speed.",
        zh: "加入调节面板，可以控制粒子的数量、大小与速度。",
      },
      {
        en: "Published the project page.",
        zh: "发布项目页面。",
      },
    ],
    links: [
      { label: { en: "Open the 3D scene", zh: "打开三维场景" }, url: "https://howellwang04.github.io/Mooncake-Project-Demo/" },
      { label: { en: "Project files", zh: "项目资料" }, url: "https://howellwang04.github.io/Mooncake-Webpage/" },
    ],
  },
};
