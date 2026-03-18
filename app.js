// Slide Data
const slides = [
    // Slide 1: Cover
    {
        type: 'cover',
        title: '🦞 AI Agent原理简介\n以OpenClaw为例',
        subtitle: '从"能说"到"能做"',
        author: '数据分析中心/用户体验分析组 柳紫涵\n基于<a href="https://www.youtube.com/watch?v=2rcJdFuNbZQ" target="_blank" rel="noopener noreferrer">李宏毅教授课程</a>整理'
    },
    
    // Slide 2: LLM vs Agent
    {
        title: '🤖 LLM vs Agent：核心差异',
        bullets: [
            '<strong>💬 普通 LLM</strong>：只动口不动手 - 只能给建议，无法创建Docs文档/上传',
            '<strong>⚡ AI Agent</strong>：真的会做事 - 创建新的Docs文档、写入本地文本、返回Docs文档链接',
            'Agent 的关键不在于"是不是 AI"，而在于<strong>如何把模型能力接到现实世界</strong>'
        ],
        flowDiagram: `
            <svg viewBox="0 0 1000 330" xmlns="http://www.w3.org/2000/svg" font-family="'Microsoft JhengHei', 'Noto Sans TC', sans-serif">
                <!-- Left: 普通 LLM -->
                <rect x="40" y="40" width="420" height="250" rx="18" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>
                <text x="250" y="80" text-anchor="middle" font-size="22" font-weight="800" fill="#334155">💬 普通 LLM</text>

                <!-- User -> LLM prompt -->
                <rect x="70" y="110" width="160" height="60" rx="12" fill="#dbeafe" stroke="#3b82f6" stroke-width="2"/>
                <text x="150" y="140" text-anchor="middle" font-size="16" font-weight="700" fill="#1e40af">👤 用户</text>
                <text x="150" y="160" text-anchor="middle" font-size="12" fill="#1e40af">把本地文件写入 Docs</text>

                <path d="M 230 140 L 270 140" stroke="#64748b" stroke-width="2" marker-end="url(#arrowhead)"/>
                <text x="250" y="130" text-anchor="middle" font-size="12" fill="#64748b">Prompt</text>

                <rect x="270" y="110" width="150" height="60" rx="12" fill="#e0e7ff" stroke="#6366f1" stroke-width="2"/>
                <text x="345" y="145" text-anchor="middle" font-size="16" font-weight="700" fill="#4338ca">🧠 LLM</text>

                <path d="M 345 170 L 345 215" stroke="#64748b" stroke-width="2" marker-end="url(#arrowhead)"/>
                <rect x="240" y="215" width="210" height="60" rx="12" fill="#fff7ed" stroke="#fb923c" stroke-width="2"/>
                <text x="345" y="245" text-anchor="middle" font-size="14" font-weight="700" fill="#9a3412">只能输出文字</text>
                <text x="345" y="265" text-anchor="middle" font-size="12" fill="#9a3412">无法写入/上传 Docs</text>

                <!-- Right: AI Agent -->
                <rect x="540" y="40" width="420" height="250" rx="18" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>
                <text x="750" y="80" text-anchor="middle" font-size="22" font-weight="800" fill="#334155">⚡ AI Agent</text>

                <!-- User -> Agent -->
                <rect x="570" y="110" width="160" height="60" rx="12" fill="#dbeafe" stroke="#3b82f6" stroke-width="2"/>
                <text x="650" y="140" text-anchor="middle" font-size="16" font-weight="700" fill="#1e40af">👤 用户</text>
                <text x="650" y="160" text-anchor="middle" font-size="12" fill="#1e40af">把本地文件写入 Docs</text>

                <path d="M 730 140 L 770 140" stroke="#64748b" stroke-width="2" marker-end="url(#arrowhead)"/>
                <text x="750" y="130" text-anchor="middle" font-size="12" fill="#64748b">指令</text>

                <!-- Agent box -->
                <rect x="770" y="110" width="160" height="60" rx="12" fill="#fef3c7" stroke="#f59e0b" stroke-width="2"/>
                <text x="850" y="145" text-anchor="middle" font-size="16" font-weight="700" fill="#92400e">🦞 Agent</text>

                <!-- Tool call -->
                <path d="M 850 170 L 850 205" stroke="#64748b" stroke-width="2" marker-end="url(#arrowhead)"/>
                <rect x="770" y="205" width="160" height="50" rx="12" fill="#e0f2fe" stroke="#0ea5e9" stroke-width="2"/>
                <text x="850" y="235" text-anchor="middle" font-size="13" font-weight="700" fill="#075985">🧰 调用工具</text>

                <!-- Success -->
                <path d="M 850 255 L 850 285" stroke="#16a34a" stroke-width="2" marker-end="url(#arrowheadGreen)"/>
                <rect x="740" y="285" width="220" height="40" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
                <text x="850" y="310" text-anchor="middle" font-size="13" font-weight="800" fill="#166534">✅ 写入成功（返回 Docs 链接）</text>

                <!-- Arrow markers -->
                <defs>
                    <marker id="arrowhead" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                        <polygon points="0 0, 10 3, 0 6" fill="#64748b"/>
                    </marker>
                    <marker id="arrowheadGreen" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                        <polygon points="0 0, 10 3, 0 6" fill="#16a34a"/>
                    </marker>
                </defs>
            </svg>
        `
    },
    
    // Slide 3: OpenClaw Position (with flow diagram)
    {
        title: '🔌 OpenClaw 是什么',
        subtitle: '人-模型-工具的接口层',
        bullets: [
            '<strong>核心定位</strong>：OpenClaw 不是语言模型，而是运行在你电脑上的 <strong>Agent 框架/中间层（interface）</strong>',
            '💬 人通过通讯软件（Kim / 微信 / 飞书 等）对 OpenClaw 下指令',
            '🧩 OpenClaw 把指令加工成合适的上下文（prompt），交给后端语言模型（Claude / GPT / Gemini / 本地模型）',
            '🛠️ 模型输出后，OpenClaw 负责“落地”：写文件、执行命令、回传结果到通讯软件'
        ],
        flowDiagram: `
            <svg viewBox="0 0 900 240" xmlns="http://www.w3.org/2000/svg">
                <!-- Person -->
                <rect x="20" y="80" width="160" height="80" rx="12" fill="#dbeafe" stroke="#3b82f6" stroke-width="2"/>
                <text x="100" y="125" text-anchor="middle" font-size="18" font-weight="bold" fill="#1e40af">👤 用户</text>
                
                <!-- Arrow: user -> OpenClaw -->
                <path d="M 180 120 L 250 120" stroke="#64748b" stroke-width="2" marker-end="url(#arrowhead)"/>
                <text x="215" y="110" text-anchor="middle" font-size="14" fill="#64748b">指令</text>
                
                <!-- OpenClaw -->
                <rect x="250" y="80" width="190" height="80" rx="12" fill="#fef3c7" stroke="#f59e0b" stroke-width="2"/>
                <text x="345" y="125" text-anchor="middle" font-size="18" font-weight="bold" fill="#92400e">🦞 OpenClaw</text>
                
                <!-- LLM -->
                <rect x="560" y="80" width="160" height="80" rx="12" fill="#e0e7ff" stroke="#6366f1" stroke-width="2"/>
                <text x="640" y="125" text-anchor="middle" font-size="18" font-weight="bold" fill="#4338ca">🧠 LLM</text>

                <!-- Multi-round interaction arrows between OpenClaw and LLM -->
                <!-- Round 1: OpenClaw -> LLM -->
                <path d="M 440 110 L 560 110" stroke="#64748b" stroke-width="2" marker-end="url(#arrowhead)"/>
                <text x="500" y="100" text-anchor="middle" font-size="14" fill="#64748b">Prompt</text>

                <!-- Round 1: LLM -> OpenClaw -->
                <path d="M 560 140 L 440 140" stroke="#64748b" stroke-width="2" marker-end="url(#arrowhead)"/>
                <text x="500" y="160" text-anchor="middle" font-size="14" fill="#64748b">工具调用/中间结果</text>

                <!-- Round 2: OpenClaw -> LLM (slightly lower) -->
                <path d="M 440 170 L 560 170" stroke="#64748b" stroke-width="2" marker-end="url(#arrowhead)"/>
                <text x="500" y="190" text-anchor="middle" font-size="14" fill="#64748b">…多轮…</text>

                <!-- Final return: OpenClaw -> user -->
                <path d="M 250 170 L 100 170 L 100 160" stroke="#16a34a" stroke-width="2" marker-end="url(#arrowhead)" fill="none"/>
                <text x="175" y="190" text-anchor="middle" font-size="14" fill="#16a34a">回传结果</text>

                <!-- Arrow marker -->
                <defs>
                    <marker id="arrowhead" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                        <polygon points="0 0, 10 3, 0 6" fill="#64748b"/>
                    </marker>
                </defs>
            </svg>
        `
    },
    
    // Slide 4: LLM Working Mode (with flow diagram)
    {
        title: '🎯 LLM 到底在做什么',
        subtitle: '文字接龙机器',
        bullets: [
            '<strong>📝 Prompt</strong>：输入的未完成句子/上下文',
            '<strong>🔤 Token</strong>：模型生成的最小单位（字/词/子词）',
            '<strong>💬 Response</strong>：不断生成 token 拼起来的最终输出',
            '语言模型本质上<strong>只是在做文字接龙</strong>'
        ],
        flowDiagram: `
            <svg viewBox="0 100 1000 650" xmlns="http://www.w3.org/2000/svg" font-family="'Microsoft JhengHei', 'Noto Sans TC', sans-serif">
                <!-- Person icon (left) -->
                <g transform="translate(55, 180)">
                    <!-- head -->
                    <circle cx="0" cy="0" r="18" fill="#1e293b"/>
                    <!-- body -->
                    <line x1="0" y1="18" x2="0" y2="70" stroke="#1e293b" stroke-width="5"/>
                    <!-- arms raised -->
                    <line x1="0" y1="35" x2="-30" y2="20" stroke="#1e293b" stroke-width="5"/>
                    <line x1="0" y1="35" x2="30" y2="20" stroke="#1e293b" stroke-width="5"/>
                    <!-- legs -->
                    <line x1="0" y1="70" x2="-20" y2="105" stroke="#1e293b" stroke-width="5"/>
                    <line x1="0" y1="70" x2="20" y2="105" stroke="#1e293b" stroke-width="5"/>
                </g>

                <!-- Dotted arrow from person to text row 1 -->
                <line x1="105" y1="255" x2="170" y2="255" stroke="#3b82f6" stroke-width="2.5" stroke-dasharray="6,4"/>
                <polygon points="170,250 182,255 170,260" fill="#3b82f6"/>

                <!-- Row 1: Text label -->
                <text x="190" y="265" font-size="22" fill="#1e293b" font-weight="500">快手用户的昵称？</text>

                <!-- Arrow row 1 to LM box -->
                <line x1="400" y1="255" x2="460" y2="255" stroke="#64748b" stroke-width="2.5" marker-end="url(#arrow2)"/>

                <!-- LM Box Row 1 -->
                <rect x="465" y="210" width="180" height="90" rx="14" ry="14" fill="#e0e7ff" stroke="#6366f1" stroke-width="2.5"/>
                <text x="555" y="252" font-size="24" fill="#4338ca" text-anchor="middle" font-weight="bold">语言</text>
                <text x="555" y="282" font-size="24" fill="#4338ca" text-anchor="middle" font-weight="bold">模型</text>

                <!-- Arrow LM box row 1 to response -->
                <line x1="645" y1="255" x2="700" y2="255" stroke="#64748b" stroke-width="2.5" marker-end="url(#arrow2)"/>

                <!-- Row 2: Text label -->
                <text x="160" y="410" font-size="22" fill="#1e293b" font-weight="500">快手用户的昵称？老</text>

                <!-- Arrow row 2 to LM box -->
                <line x1="400" y1="400" x2="460" y2="400" stroke="#64748b" stroke-width="2.5" marker-end="url(#arrow2)"/>

                <!-- LM Box Row 2 -->
                <rect x="465" y="355" width="180" height="90" rx="14" ry="14" fill="#e0e7ff" stroke="#6366f1" stroke-width="2.5"/>
                <text x="555" y="397" font-size="24" fill="#4338ca" text-anchor="middle" font-weight="bold">语言</text>
                <text x="555" y="427" font-size="24" fill="#4338ca" text-anchor="middle" font-weight="bold">模型</text>

                <!-- Arrow LM box row 2 to response -->
                <line x1="645" y1="400" x2="700" y2="400" stroke="#64748b" stroke-width="2.5" marker-end="url(#arrow2)"/>

                <!-- Row 3: Text label -->
                <text x="135" y="555" font-size="22" fill="#1e293b" font-weight="500">快手用户的昵称？老铁</text>

                <!-- Arrow row 3 to LM box -->
                <line x1="400" y1="545" x2="460" y2="545" stroke="#64748b" stroke-width="2.5" marker-end="url(#arrow2)"/>

                <!-- LM Box Row 3 -->
                <rect x="465" y="500" width="180" height="90" rx="14" ry="14" fill="#e0e7ff" stroke="#6366f1" stroke-width="2.5"/>
                <text x="555" y="542" font-size="24" fill="#4338ca" text-anchor="middle" font-weight="bold">语言</text>
                <text x="555" y="572" font-size="24" fill="#4338ca" text-anchor="middle" font-weight="bold">模型</text>

                <!-- Arrow LM box row 3 to response -->
                <line x1="645" y1="545" x2="700" y2="545" stroke="#64748b" stroke-width="2.5" marker-end="url(#arrow2)"/>

                <!-- Response box (dashed) -->
                <rect x="705" y="215" width="140" height="410" rx="10" ry="10" fill="rgba(241, 245, 249, 0.5)" stroke="#64748b" stroke-width="2.5" stroke-dasharray="10,5"/>

                <!-- Response label top -->
                <text x="775" y="185" font-size="20" fill="#475569" text-anchor="middle" font-weight="600">回应</text>
                <text x="775" y="208" font-size="16" fill="#64748b" text-anchor="middle">(response)</text>

                <!-- Response items -->
                <text x="775" y="275" font-size="32" fill="#1e293b" text-anchor="middle" font-weight="bold">老</text>
                <text x="775" y="410" font-size="32" fill="#1e293b" text-anchor="middle" font-weight="bold">铁</text>
                <text x="775" y="560" font-size="22" fill="#475569" text-anchor="middle" font-weight="600">[END]</text>

                <!-- Dotted arrow from response to right person -->
                <line x1="845" y1="400" x2="895" y2="400" stroke="#3b82f6" stroke-width="2.5" stroke-dasharray="6,4"/>
                <polygon points="895,395 907,400 895,405" fill="#3b82f6"/>

                <!-- Person icon (right) -->
                <g transform="translate(880, 340)">
                    <circle cx="60" cy="0" r="18" fill="#1e293b"/>
                    <line x1="60" y1="18" x2="60" y2="70" stroke="#1e293b" stroke-width="5"/>
                    <line x1="60" y1="35" x2="30" y2="50" stroke="#1e293b" stroke-width="5"/>
                    <line x1="60" y1="35" x2="90" y2="50" stroke="#1e293b" stroke-width="5"/>
                    <line x1="60" y1="70" x2="40" y2="105" stroke="#1e293b" stroke-width="5"/>
                    <line x1="60" y1="70" x2="80" y2="105" stroke="#1e293b" stroke-width="5"/>
                </g>

                <!-- Arrow marker definition -->
                <defs>
                    <marker id="arrow2" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#64748b"/>
                    </marker>
                </defs>
            </svg>
        `
    },
    
    // Slide 5: Context Window
    {
        title: '📊 Context Window',
        subtitle: '长度限制与能力退化',
        bullets: [
            '模型输入+输出长度有上限，称为 <strong>Context Window</strong>',
            '📉 即使支持百万 token，<strong>输入越长能力越差</strong>',
            '⚠️ 理解 Agent 原理后会发现：<strong>百万 token 也嫌少</strong>'
        ],
        metrics: [
            { label: '典型上限', value: '📏 100K-1M tokens' },
            { label: '实际问题', value: '📉 能力随长度退化' },
            { label: 'Agent 消耗', value: '💰 4000+ tokens/次' }
        ]
    },
    
    // Slide 6: System Prompt
    {
        title: '⚙️ System Prompt',
        subtitle: '身份/规则/工具/记忆拼装',
        bullets: [
            '🧠 语言模型本身<strong>没有长期记忆与自我设定</strong>',
            '🧩 Agent 的做法：每次调用模型前，把一大段"背景说明"拼进 prompt',
            '📦 System Prompt 通常包含：<strong>身份设定</strong>、<strong>工具说明</strong>、<strong>行为准则</strong>、<strong>重要记忆</strong>（以及记忆从哪里检索）',
            '📄 OpenClaw 在本地维护多份 <strong>.md 文本文件</strong>（人可读可编辑），每次对话时读取并塞入 system prompt'
        ],
        metrics: [
            { label: 'SOUL.md', value: '🎯 身份目标' },
            { label: 'IDENTITY.md', value: '🪪 角色设定' },
            { label: 'USER.md', value: '👤 用户信息' },
            { label: 'MEMORY.md', value: '🧠 记忆偏好' },
            { label: 'AGENTS.md', value: '📋 行为准则' }
        ]
    },
    
    // Slide 7: History Replay
    {
        title: '📚 历史对话与记忆',
        subtitle: '短期记忆（history）vs 长期记忆（external memory）',
        bullets: [
            '🤔 因为<strong>模型没有记忆</strong>：不把过去的对话记录一并提供，模型就不知道前情',
            '🎬 类比《我的失忆女友》：每次“重启”都要读日记；Agent 每次对话都像重新开始，只能靠“把历史贴回去”维持连续性',
            '🧠 对话历史是<strong>短期记忆</strong>（受上下文窗口限制）：会话越长，越容易丢早期信息；点「New Session」等于清空当前上下文',
            '💾 想跨 Session 连续：把关键事实写到外部记忆（如 `MEMORY.md` / `memory/`），对话前再读回；典型做法是 <strong>RAG</strong>（`memory.search` / `memory.get`）召回相关 chunk',
            '⚠️ 重要提醒：不要只听模型说“我记住了”，要看它<strong>是否真的调用工具</strong>、记忆文件是否更新；也不建议手改 `.md`，容易改一半漏一半'
        ],
        highlight: '🔄 一次对话 = System Prompt + 历史对话（短期） + 记忆检索结果（长期） + 当前输入'
    },
    
    // Slide 8: Tool Use (with flow diagram)
    {
        title: '🔧 Tool Use 工作流',
        subtitle: 'read / write / execute',
        bullets: [
            '把模型输出从"文字回答"变成<strong>"动作"</strong>',
            '<strong>📖 read</strong>：读文件 | <strong>✍️ write</strong>：写文件 | <strong>⚡ execute</strong>：执行 shell 命令',
            '🦞 OpenClaw 本身<strong>没有智慧</strong>，只会按模型输出的指令去做'
        ],
        flowDiagram: `
            <svg viewBox="0 0 1100 560" xmlns="http://www.w3.org/2000/svg" font-family="'Microsoft JhengHei', 'Noto Sans TC', sans-serif">
                <!-- Columns -->
                <text x="110" y="40" text-anchor="middle" font-size="18" font-weight="800" fill="#1e40af">👤 用户</text>
                <text x="430" y="40" text-anchor="middle" font-size="18" font-weight="800" fill="#92400e">🦞 OpenClaw</text>
                <text x="760" y="40" text-anchor="middle" font-size="18" font-weight="800" fill="#4338ca">🧠 LLM</text>
                <text x="1030" y="40" text-anchor="middle" font-size="18" font-weight="800" fill="#065f46">🧰 Tools</text>

                <!-- Lifelines -->
                <line x1="110" y1="55" x2="110" y2="540" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="6,6"/>
                <line x1="430" y1="55" x2="430" y2="540" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="6,6"/>
                <line x1="760" y1="55" x2="760" y2="540" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="6,6"/>
                <line x1="1030" y1="55" x2="1030" y2="540" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="6,6"/>

                <!-- Tools lane: read/write boxes -->
                <rect x="960" y="185" width="140" height="80" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
                <text x="1030" y="210" text-anchor="middle" font-size="14" font-weight="800" fill="#166534">📖 read</text>

                <rect x="960" y="335" width="140" height="80" rx="12" fill="#e0f2fe" stroke="#0ea5e9" stroke-width="2"/>
                <text x="1030" y="360" text-anchor="middle" font-size="14" font-weight="800" fill="#075985">✍️ write</text>

                <!-- Step boxes helper: small labels on OpenClaw -->
                <rect x="370" y="65" width="120" height="26" rx="10" fill="#fef3c7" stroke="#f59e0b" stroke-width="2"/>
                <text x="430" y="83" text-anchor="middle" font-size="13" font-weight="800" fill="#92400e">System Prompt 组装</text>

                <!-- 1) user -> OpenClaw -->
                <path d="M 140 95 L 400 95" stroke="#3b82f6" stroke-width="2.5" marker-end="url(#arrowBlue)"/>
                <text x="270" y="74" text-anchor="middle" font-size="13" fill="#1e40af">1. 读取 question.txt</text>
                <text x="270" y="92" text-anchor="middle" font-size="13" fill="#1e40af">并写入 answer.txt</text>

                <!-- 2) OpenClaw -> LLM (System Prompt + 用户输入) -->
                <path d="M 460 130 L 730 130" stroke="#6366f1" stroke-width="2.5" marker-end="url(#arrowIndigo)"/>
                <text x="595" y="121" text-anchor="middle" font-size="13" fill="#4338ca">2. System Prompt + 用户输入</text>

                <!-- 3) LLM -> OpenClaw tool_use read -->
                <path d="M 730 165 L 460 165" stroke="#ec4899" stroke-width="2.5" marker-end="url(#arrowPink)"/>
                <text x="595" y="156" text-anchor="middle" font-size="13" fill="#9f1239">3. [tool_use] read('question.txt')</text>

                <!-- 4) OpenClaw -> Tools (read box) + return -->
                <path d="M 460 205 L 945 205" stroke="#16a34a" stroke-width="2.5" marker-end="url(#arrowGreen)"/>
                <text x="700" y="196" text-anchor="middle" font-size="13" fill="#065f46">4. 执行 read</text>

                <path d="M 945 240 L 460 240" stroke="#16a34a" stroke-width="2.5" marker-end="url(#arrowGreen)"/>
                <text x="700" y="231" text-anchor="middle" font-size="13" fill="#065f46">read 结果：question.txt 内容</text>

                <!-- 5) OpenClaw -> LLM (加上 read 记录 + 文件内容) -->
                <path d="M 460 280 L 730 280" stroke="#6366f1" stroke-width="2.5" marker-end="url(#arrowIndigo)"/>
                <text x="595" y="271" text-anchor="middle" font-size="13" fill="#4338ca">5. + [tool_use]read + 文件内容</text>

                <!-- 6) LLM -> OpenClaw tool_use write -->
                <path d="M 730 315 L 460 315" stroke="#ec4899" stroke-width="2.5" marker-end="url(#arrowPink)"/>
                <text x="595" y="306" text-anchor="middle" font-size="13" fill="#9f1239">6. [tool_use] write('answer.txt', 'answer')</text>

                <!-- 7) OpenClaw -> Tools (write box) + return done -->
                <path d="M 460 355 L 945 355" stroke="#0ea5e9" stroke-width="2.5" marker-end="url(#arrowCyan)"/>
                <text x="700" y="346" text-anchor="middle" font-size="13" fill="#075985">7. 执行 write</text>

                <path d="M 945 390 L 460 390" stroke="#0ea5e9" stroke-width="2.5" marker-end="url(#arrowCyan)"/>
                <text x="700" y="381" text-anchor="middle" font-size="13" fill="#075985">write 结果：done</text>

                <!-- 8) OpenClaw -> LLM (加上 write 记录 + done) -->
                <path d="M 460 430 L 730 430" stroke="#6366f1" stroke-width="2.5" marker-end="url(#arrowIndigo)"/>
                <text x="595" y="421" text-anchor="middle" font-size="13" fill="#4338ca">8. + [tool_use]write + done</text>

                <!-- 9) LLM -> OpenClaw END -->
                <path d="M 730 465 L 460 465" stroke="#6366f1" stroke-width="2.5" marker-end="url(#arrowIndigo)"/>
                <text x="595" y="456" text-anchor="middle" font-size="13" fill="#4338ca">9. 任务完成 [END]</text>

                <!-- 10) OpenClaw -> user -->
                <path d="M 400 505 L 140 505" stroke="#3b82f6" stroke-width="2.5" marker-end="url(#arrowBlue)"/>
                <text x="270" y="496" text-anchor="middle" font-size="13" fill="#1e40af">10. 回传：任务完成</text>

                <!-- Arrow markers -->
                <defs>
                    <marker id="arrowBlue" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                        <polygon points="0 0, 10 3, 0 6" fill="#3b82f6"/>
                    </marker>
                    <marker id="arrowIndigo" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                        <polygon points="0 0, 10 3, 0 6" fill="#6366f1"/>
                    </marker>
                    <marker id="arrowPink" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                        <polygon points="0 0, 10 3, 0 6" fill="#ec4899"/>
                    </marker>
                    <marker id="arrowGreen" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                        <polygon points="0 0, 10 3, 0 6" fill="#10b981"/>
                    </marker>
                    <marker id="arrowCyan" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                        <polygon points="0 0, 10 3, 0 6" fill="#0ea5e9"/>
                    </marker>
                </defs>
            </svg>
        `
    },
    
    // Slide 9: Risk & Defense
    {
        title: '⚠️ 风险：execute 与 Prompt Injection',
        bullets: [
            '<strong>💥 execute 危险性</strong>：可执行任意 shell 命令（如 rm -rf）',
            '<strong>🎯 Prompt Injection</strong>：网页/评论/用户输入中植入指令，劫持模型',
            '<strong>🛡️ 防御层 1（模型侧）</strong>：在 memory 写规则，但模型可能被绕过',
            '<strong>🔒 防御层 2（Agent 侧）</strong>：开启"执行前人工批准"，硬限制骗不过',
            '<strong>🚫 终极防御</strong>：干脆禁止某些高风险输入源（如 YouTube 评论）'
        ],
        metrics: [
            { label: '案例', value: '🧨 Claw Hub 恶意 Skill' },
            { label: 'API Key 泄漏', value: '🔑 推到公开 repo' }
        ]
    },
    
    // Slide 10: Subagent (with flow diagram)
    {
        title: '🌳 Subagent / Spawn',
        subtitle: '并行与上下文节省',
        bullets: [
            '📚 大任务（如比较论文 A/B）会消耗大量上下文',
            '🌿 主 Agent <strong>spawn 子 Agent</strong>：分别读论文并摘要',
            '📦 子 Agent 完成中间步骤，只把<strong>摘要结果</strong>回传给主 Agent',
            '💾 节省 Context Window = <strong>Context Engineering</strong>',
            '🚫 递归风险：禁止子代理再生成子代理（硬限制）'
        ],
        flowDiagram: `
            <svg viewBox="0 0 800 300" xmlns="http://www.w3.org/2000/svg">
                <!-- Main Agent -->
                <rect x="330" y="20" width="140" height="60" rx="8" fill="#fef3c7" stroke="#f59e0b" stroke-width="3"/>
                <text x="400" y="55" text-anchor="middle" font-size="16" font-weight="bold" fill="#92400e">🦞 主 Agent</text>
                
                <!-- Arrow left -->
                <path d="M 350 80 L 180 120" stroke="#64748b" stroke-width="2" marker-end="url(#arrow4)"/>
                <text x="250" y="95" text-anchor="middle" font-size="12" fill="#64748b">spawn</text>
                
                <!-- Arrow right -->
                <path d="M 450 80 L 620 120" stroke="#64748b" stroke-width="2" marker-end="url(#arrow4)"/>
                <text x="550" y="95" text-anchor="middle" font-size="12" fill="#64748b">spawn</text>
                
                <!-- Sub Agent 1 -->
                <rect x="110" y="120" width="140" height="60" rx="8" fill="#dbeafe" stroke="#3b82f6" stroke-width="2"/>
                <text x="180" y="145" text-anchor="middle" font-size="14" font-weight="bold" fill="#1e40af">🦐 子 Agent 1</text>
                <text x="180" y="165" text-anchor="middle" font-size="12" fill="#1e40af">读论文 A</text>
                
                <!-- Sub Agent 2 -->
                <rect x="550" y="120" width="140" height="60" rx="8" fill="#dbeafe" stroke="#3b82f6" stroke-width="2"/>
                <text x="620" y="145" text-anchor="middle" font-size="14" font-weight="bold" fill="#1e40af">🦐 子 Agent 2</text>
                <text x="620" y="165" text-anchor="middle" font-size="12" fill="#1e40af">读论文 B</text>
                
                <!-- Processing -->
                <text x="180" y="200" text-anchor="middle" font-size="12" fill="#64748b">搜索→下载→阅读...</text>
                <text x="620" y="200" text-anchor="middle" font-size="12" fill="#64748b">搜索→下载→阅读...</text>
                
                <!-- Results -->
                <rect x="110" y="220" width="140" height="50" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
                <text x="180" y="250" text-anchor="middle" font-size="14" font-weight="bold" fill="#166534">摘要 A</text>
                
                <rect x="550" y="220" width="140" height="50" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
                <text x="620" y="250" text-anchor="middle" font-size="14" font-weight="bold" fill="#166534">摘要 B</text>
                
                <!-- Arrows back -->
                <path d="M 250 245 L 360 70" stroke="#16a34a" stroke-width="2" marker-end="url(#arrow4)"/>
                <path d="M 550 245 L 440 70" stroke="#16a34a" stroke-width="2" marker-end="url(#arrow4)"/>
                
                <!-- Arrow marker -->
                <defs>
                    <marker id="arrow4" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                        <polygon points="0 0, 10 3, 0 6" fill="#64748b"/>
                    </marker>
                </defs>
            </svg>
        `
    },
    
    // Slide 11: Skill
    {
        title: '📚 Skill：SOP 文本化',
        bullets: [
            '<strong>📄 Skill 不是代码</strong>，是工作 SOP/流程说明的文本表达（.md 文件）',
            '🎯 作用：固化复杂任务步骤（总结项目技术文档.md→生成draw.io流程图→创建Docs文档→写入文本→插入流程图）',
            '<strong>⚡ 按需加载（渐进式披露）</strong>：System Prompt 只放 skill 列表+路径，需要时再 read',
            '🔄 Skill 是文本文件，可直接交换 - 有专门交换平台（Claw Hub）'
        ],
        metrics: [
            { label: '示例', value: '🎬 项目文档生成 Skill' },
            { label: '生态', value: '🌐 Claw Hub 共享' }
        ]
    }
];

// State
let currentSlide = 0;
const totalSlides = slides.length;

// DOM Elements
const slideContent = document.getElementById('slide-content');
const currentPageEl = document.getElementById('current-page');
const totalPagesEl = document.getElementById('total-pages');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const progressFill = document.getElementById('progress-fill');

// Initialize
function init() {
    totalPagesEl.textContent = totalSlides;
    renderSlide(currentSlide);
    updateControls();
}

// Helper function to separate emoji from text in title
function formatTitle(title) {
    // Match emoji at the start of the title
    // 注意：标题可能包含换行，(.*) 默认不匹配 \n，这里用 [\s\S]* 捕获全部剩余文本
    const emojiRegex = /^([\p{Emoji}\u200d]+)\s*([\s\S]*)/u;
    const match = title.match(emojiRegex);

    const withLineBreaks = (s) => String(s).replace(/\n/g, '<br/>');
    
    if (match) {
        const emoji = match[1];
        const text = match[2];
        return `<span class="emoji">${emoji}</span> <span class="text">${withLineBreaks(text)}</span>`;
    }
    
    return `<span class="text">${withLineBreaks(title)}</span>`;
}

// Render Slide
function renderSlide(index) {
    const slide = slides[index];
    let html = '';
    
    if (slide.type === 'cover') {
        html = `
            <div class="cover-slide">
                <h1 class="slide-title">${formatTitle(slide.title)}</h1>
                <p class="slide-subtitle">${slide.subtitle}</p>
                <p class="author">${String(slide.author).replace(/\n/g, '<br/>')}</p>
            </div>
        `;
    } else {
        html = `
            <h1 class="slide-title">${formatTitle(slide.title)}</h1>
            ${slide.subtitle ? `<p class="slide-subtitle">${slide.subtitle}</p>` : ''}
            <div class="slide-content-body">
                ${slide.bullets ? `
                    <ul class="bullet-list">
                        ${slide.bullets.map(bullet => `<li>${bullet}</li>`).join('')}
                    </ul>
                ` : ''}
                
                ${slide.flowDiagram ? `
                    <div class="flow-diagram">
                        ${slide.flowDiagram}
                    </div>
                ` : ''}
                
                ${slide.code ? `
                    <div class="code-example">${slide.code}</div>
                ` : ''}
                
                ${slide.highlight ? `
                    <div class="highlight-box">${slide.highlight}</div>
                ` : ''}
                
                ${slide.metrics ? `
                    <div class="metrics">
                        ${slide.metrics.map(metric => `
                            <div class="metric-chip">
                                ${metric.label ? `<span class="label">${metric.label}</span>` : ''}
                                <span class="value">${metric.value}</span>
                            </div>
                        `).join('')}
                    </div>
                ` : ''}
            </div>
        `;
    }
    
    slideContent.innerHTML = html;
    slideContent.scrollTop = 0;
    
    // Re-trigger animation
    slideContent.style.animation = 'none';
    setTimeout(() => {
        slideContent.style.animation = 'slideIn 0.5s ease-out';
    }, 10);
}

// Update Controls
function updateControls() {
    currentPageEl.textContent = currentSlide + 1;
    prevBtn.disabled = currentSlide === 0;
    nextBtn.disabled = currentSlide === totalSlides - 1;
    
    const progress = ((currentSlide + 1) / totalSlides) * 100;
    progressFill.style.width = `${progress}%`;
}

// Navigation Functions
function nextSlide() {
    if (currentSlide < totalSlides - 1) {
        currentSlide++;
        renderSlide(currentSlide);
        updateControls();
    }
}

function prevSlide() {
    if (currentSlide > 0) {
        currentSlide--;
        renderSlide(currentSlide);
        updateControls();
    }
}

function goToSlide(index) {
    if (index >= 0 && index < totalSlides) {
        currentSlide = index;
        renderSlide(currentSlide);
        updateControls();
    }
}

// Event Listeners
prevBtn.addEventListener('click', prevSlide);
nextBtn.addEventListener('click', nextSlide);

// Keyboard Navigation
document.addEventListener('keydown', (e) => {
    switch(e.key) {
        case 'ArrowRight':
        case ' ':
        case 'PageDown':
            e.preventDefault();
            nextSlide();
            break;
        case 'ArrowLeft':
        case 'PageUp':
            e.preventDefault();
            prevSlide();
            break;
        case 'Home':
            e.preventDefault();
            goToSlide(0);
            break;
        case 'End':
            e.preventDefault();
            goToSlide(totalSlides - 1);
            break;
    }
});

// Touch/Swipe Support
let touchStartX = 0;
let touchEndX = 0;

slideContent.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
});

slideContent.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
});

function handleSwipe() {
    const swipeThreshold = 50;
    const diff = touchStartX - touchEndX;
    
    if (Math.abs(diff) > swipeThreshold) {
        if (diff > 0) {
            nextSlide();
        } else {
            prevSlide();
        }
    }
}

// Initialize on load
init();
