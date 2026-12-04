/* 由 tools/build.ps1 于 2026-12-05 00:03:41 生成，请勿手工编辑；改 data/site.json 后重新运行。 */
window.SITE = {
    "name":  "AI 智能体研发局",
    "latin":  "AI Agent Lab",
    "tagline":  "公司研发 · 智能体格位 · 公众认可",
    "description":  "2–4 人同机对战。每家公司在自己的实验室里投入研发牌，把智能体从扣置研发到归属、独立或突破，再用公众认可赢下这一局。",
    "version":  "2.3.0",
    "releaseDate":  "2026-12-05",
    "engine":  "Godot 4.7.2 · GL Compatibility",
    "play":  {
                 "path":  "play/index.html",
                 "note":  "浏览器直接开玩，首次加载约 60 MB"
             },
    "downloads":  [
                      {
                          "id":  "win64",
                          "label":  "Windows 版",
                          "os":  "Windows 10 / 11 · x64",
                          "file":  "downloads/AI-Agent-Lab-v2.3.0-win64.zip",
                          "note":  "免安装，解压后直接运行 AI-Agent-Lab.exe",
                          "size":  "52.8 MB",
                          "sha256":  "C670F109B56342028220D643A942CBEF07FC92A32A5B2BA676D562F4F5845FB3"
                      }
                  ],
    "agents":  [
                   {
                       "name":  "Enki",
                       "file":  "assets/img/agents/enki.jpg",
                       "note":  "授权 · 继承与托付"
                   },
                   {
                       "name":  "Talos",
                       "file":  "assets/img/agents/talos.jpg",
                       "note":  "执行 · 切顶与展示"
                   },
                   {
                       "name":  "Peitho",
                       "file":  "assets/img/agents/peitho.jpg",
                       "note":  "授权 · 交换研发牌"
                   },
                   {
                       "name":  "Solon",
                       "file":  "assets/img/agents/solon.jpg",
                       "note":  "抉择 · 摸牌或私看"
                   },
                   {
                       "name":  "Chiron",
                       "file":  "assets/img/agents/chiron.jpg",
                       "note":  "授权 · 校准研发值"
                   },
                   {
                       "name":  "Cloacina",
                       "file":  "assets/img/agents/cloacina.jpg",
                       "note":  "授权 · 播种顶牌"
                   },
                   {
                       "name":  "Lazarus",
                       "file":  "assets/img/agents/lazarus.jpg",
                       "note":  "执行 · 回收牌堆底"
                   },
                   {
                       "name":  "Morpheus",
                       "file":  "assets/img/agents/morpheus.jpg",
                       "note":  "授权 · 移动顶牌"
                   }
               ],
    "moreAgents":  "Aletheia · Cassandra · Vesta · Midas",
    "requirements":  [
                         "Windows 10 或 Windows 11，64 位",
                         "集成显卡即可运行（GL Compatibility 渲染）",
                         "约 140 MB 可用磁盘空间",
                         "无需联网；对局进度自动保存到本机"
                     ],
    "changelog":  [
                      {
                          "version":  "2.3.0",
                          "date":  "2026-12-05",
                          "items":  [
                                        "新增局域网联机：房主开房，其他玩家凭「局域网地址 + 6 位邀请码」加入，2–4 人。",
                                        "房主电脑即服务端：权威结算，手牌只发给本人，其他人只看到张数。",
                                        "断线时本局自动中止并提示，不会卡在无法继续的状态。",
                                        "牌桌新增「距离开 N 点」提示；网页版仍为本机试玩（浏览器不支持局域网 UDP）。"
                                    ]
                      },
                      {
                          "version":  "2.2.0",
                          "date":  "2026-12-04",
                          "items":  [
                                        "智能体触发归属 / 独立 / 突破时新增全屏技能演出，每个智能体一套配色与光效。",
                                        "牌桌顶栏新增触发提示，例如“Vesta · 突破（首次达到 12 点）”。",
                                        "智能体牌效与牌库同步调整。"
                                    ]
                      },
                      {
                          "version":  "2.1.0",
                          "date":  "2026-12-04",
                          "items":  [
                                        "主菜单换成桌面场景，右侧直接展示 Peitho 与 Chiron 的卡面。",
                                        "牌桌背景与格位卡面重绘，扣置的智能体统一显示“扣置智能体”标识与牌效。",
                                        "Peitho、Chiron 换用新立绘。",
                                        "私看顶牌改为独立的候选面板，可以直接点选收入手牌。"
                                    ]
                      },
                      {
                          "version":  "2.0.0",
                          "date":  "2026-11-30",
                          "items":  [
                                        "重做为完整的「智能体研发」：主菜单、开局准备、公司牌桌三段式流程。",
                                        "新增智能体格位与归属 / 独立 / 突破三档结算。",
                                        "新增公众认可、社会意愿（抵制 / 审视 / 拥护）与连续两轮复核的胜负判定。",
                                        "支持编辑研发牌与智能体牌效，改动在新局生效。",
                                        "对局自动保存，主菜单可继续上一局。"
                                    ]
                      },
                      {
                          "version":  "1.0.0",
                          "date":  "2026-11-30",
                          "items":  [
                                        "首个智能体研发单玩法独立版（六格研发原型）。"
                                    ]
                      }
                  ],
    "faq":  [
                {
                    "q":  "需要联网或注册吗？",
                    "a":  "不需要。下载后双击运行即可，2–4 人在同一台电脑上轮流操作。"
                },
                {
                    "q":  "一局多久、多少人？",
                    "a":  "2–4 人。轮数上限分别是 12 / 11 / 7 轮，起手研发牌 3 / 4 / 3 张，认可目标 3 / 3 / 2 项。"
                },
                {
                    "q":  "怎么才能赢？",
                    "a":  "在轮次上限前连续两轮末达到认可目标，即可进入胜利结算。先比认可成果，再比 8 点归属的格位数量，仍相同则共享胜利。"
                },
                {
                    "q":  "进度会保存吗？",
                    "a":  "会。对局进度自动保存在本机，返回主菜单后点「继续对局」可以接着打。"
                },
                {
                    "q":  "和原版“纸上牌桌”是什么关系？",
                    "a":  "现在是只保留智能体研发玩法的独立版本，原版的卡组编辑、通用牌桌与局域网联机没有打包进来。"
                }
            ]
};
