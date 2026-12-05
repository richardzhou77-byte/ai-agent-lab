window.SITE = {
  "name": "AI 智能体研发局",
  "latin": "AI Agent Lab",
  "tagline": "公司研发 · 智能体格位 · 公众认可",
  "description": "2–4 人同机对战。每家公司在自己的实验室里投入研发牌，把智能体从扣置研发到归属、独立或突破，再用公众认可赢下这一局。",
  "version": "2.4.4",
  "releaseDate": "2026-12-05",
  "engine": "Godot 4.7.2 · GL Compatibility",
  "play": {
    "path": "play/index.html?v=244",
    "note": "浏览器直接开玩，支持同机轮流操作"
  },
  "downloads": [
    {
      "id": "win64",
      "label": "Windows 版",
      "os": "Windows 10 / 11 · x64",
      "file": "downloads/AI-Agent-Lab-v2.3.0-win64.zip",
      "note": "免安装，解压后直接运行 AI-Agent-Lab.exe",
      "size": "",
      "sha256": ""
    }
  ],
  "agents": [
    {
      "name": "Enki",
      "file": "assets/img/agents/enki.jpg?v=244",
      "note": "文明的参与资格"
    },
    {
      "name": "Talos",
      "file": "assets/img/agents/talos.jpg?v=244",
      "note": "安全与约束"
    },
    {
      "name": "Peitho",
      "file": "assets/img/agents/peitho.jpg?v=244",
      "note": "理想伴侣与欲望"
    },
    {
      "name": "Solon",
      "file": "assets/img/agents/solon.jpg?v=244",
      "note": "公正与裁决权"
    },
    {
      "name": "Chiron",
      "file": "assets/img/agents/chiron.jpg?v=244",
      "note": "生命 3.0 与认知增强"
    },
    {
      "name": "Cloacina",
      "file": "assets/img/agents/cloacina.jpg?v=244",
      "note": "荒诞与文化变异"
    },
    {
      "name": "Lazarus",
      "file": "assets/img/agents/lazarus.jpg?v=244",
      "note": "电子亡灵与伟人永存"
    },
    {
      "name": "Morpheus",
      "file": "assets/img/agents/morpheus.jpg?v=244",
      "note": "共同体与退出自由"
    }
  ],
  "moreAgents": "Aletheia · Cassandra · Vesta · Midas",
  "requirements": [
    "Windows 10 或 Windows 11，64 位",
    "集成显卡即可运行（GL Compatibility 渲染）",
    "约 140 MB 可用磁盘空间",
    "无需联网；对局进度自动保存到本机"
  ],
  "changelog": [
    {
      "version": "2.4.4",
      "date": "2026-12-05",
      "items": [
        "调整八位智能体的牌面取景，归属与独立状态分别对准人物动作和代表性细节。",
        "点击已翻开的智能体，可在牌桌底部对照完整双态原画，同时查看该格位的效果和研发牌。"
      ]
    },
    {
      "version": "2.4.3",
      "date": "2026-12-05",
      "items": [
        "重绘 Enki、Talos、Solon 和 Morpheus 的双态立绘，明确两侧的服装、姿态和身份变化。",
        "图鉴立绘使用克制的环境背景。Solon 在同一座大会堂中经历公共协商与难解的利益冲突。"
      ]
    },
    {
      "version": "2.4.2",
      "date": "2026-12-05",
      "items": [
        "重绘 Lazarus 和 Cloacina，拉开归属与独立状态的神态、服装和轮廓。"
      ]
    },
    {
      "version": "2.4.1",
      "date": "2026-12-05",
      "items": [
        "六位智能体双形态原画重绘，强调表情、姿态与主题道具。",
        "牌桌与图鉴配色统一为墨蓝、烟青和暖铜。"
      ]
    },
    {
      "version": "2.4.0",
      "date": "2026-12-05",
      "items": [
        "重排网站首页，集中呈现试玩、规则和图鉴。",
        "单机对局接手后自动摸牌，新增牌堆到手牌的翻面动画。",
        "Windows 下载项保留 2.3.0，可用于局域网房间。"
      ]
    },
    {
      "version": "2.3.0",
      "date": "2026-12-05",
      "items": [
        "新增局域网联机：房主开房，其他玩家凭「局域网地址 + 6 位邀请码」加入，2–4 人。",
        "房主电脑即服务端：权威结算，手牌只发给本人，其他人只看到张数。",
        "断线时本局自动中止并提示，不会卡在无法继续的状态。",
        "牌桌新增「距离开 N 点」提示；网页版仍为本机试玩（浏览器不支持局域网 UDP）。"
      ]
    },
    {
      "version": "2.2.0",
      "date": "2026-12-04",
      "items": [
        "智能体触发归属 / 独立 / 突破时新增全屏技能演出，每个智能体一套配色与光效。",
        "牌桌顶栏新增触发提示，例如“Vesta · 突破（首次达到 12 点）”。",
        "智能体牌效与牌库同步调整。"
      ]
    },
    {
      "version": "2.1.0",
      "date": "2026-12-04",
      "items": [
        "主菜单换成桌面场景，右侧直接展示 Peitho 与 Chiron 的卡面。",
        "牌桌背景与格位卡面重绘，扣置的智能体统一显示“扣置智能体”标识与牌效。",
        "Peitho、Chiron 换用新立绘。",
        "私看顶牌改为独立的候选面板，可以直接点选收入手牌。"
      ]
    },
    {
      "version": "2.0.0",
      "date": "2026-11-30",
      "items": [
        "重做为完整的「智能体研发」：主菜单、开局准备、公司牌桌三段式流程。",
        "新增智能体格位与归属 / 独立 / 突破三档结算。",
        "新增公众认可、社会意愿（抵制 / 审视 / 拥护）与连续两轮复核的胜负判定。",
        "支持编辑研发牌与智能体牌效，改动在新局生效。",
        "对局自动保存，主菜单可继续上一局。"
      ]
    },
    {
      "version": "1.0.0",
      "date": "2026-11-30",
      "items": [
        "首个智能体研发单玩法独立版（六格研发原型）。"
      ]
    }
  ],
  "faq": [
    {
      "q": "需要联网或注册吗？",
      "a": "网页版无需注册，2–4 人可在同一台设备轮流操作。Windows 版下载解压后也可以离线同机游玩。"
    },
    {
      "q": "一局多久、多少人？",
      "a": "2–4 人。轮数上限分别是 12 / 11 / 7 轮，起手研发牌 3 / 4 / 3 张，认可目标 3 / 3 / 2 项。"
    },
    {
      "q": "怎么才能赢？",
      "a": "在轮次上限前连续两轮末达到认可目标，即可进入胜利结算。先比认可成果，再比 8 点归属的格位数量，仍相同则共享胜利。"
    },
    {
      "q": "进度会保存吗？",
      "a": "会。对局进度自动保存在本机，返回主菜单后点「继续对局」可以接着打。"
    },
    {
      "q": "可以联机吗？",
      "a": "Windows 2.3.0 版支持局域网房间。房主创建房间后，将局域网地址和邀请码发给朋友。网页版支持同机轮流游玩。"
    }
  ]
};
