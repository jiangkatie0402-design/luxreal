// ---------- English / 中文 ----------
// The pages are written in Chinese; English lives here, keyed by the Chinese text (whitespace
// collapsed). Switching walks the text nodes and the aria-label / alt / placeholder attributes and
// swaps each one found in the table, keeping the original so switching back restores it exactly.
// Elements whose copy mixes markup (the hero title, headings with <br>) carry data-i18n="<key>"
// and swap their innerHTML from EN_HTML instead. The choice is kept per viewer and can be set
// with ?lang=en / ?lang=zh.
const EN = {
  // document
  'LuxReal｜电影级 AI 影像创作平台': 'LuxReal | Cinematic AI Filmmaking Platform',
  'LuxReal 是新一代 AI 影像创作平台，融合顶级摄影美学与智能生成技术，为高端品牌打造电影质感的视觉内容。': 'LuxReal is a next-generation AI filmmaking platform that pairs cinematic craft with generative AI to create film-quality visuals.',
  '关于我们｜LuxReal': 'About Us | LuxReal',
  '了解 LuxReal 的品牌故事、核心价值观与发展历程。': 'The story, values and milestones behind LuxReal.',
  '隐私政策｜LuxReal': 'Privacy Policy | LuxReal',
  'LuxReal 隐私政策：了解我们如何收集、使用与保护你的信息。': 'LuxReal Privacy Policy: how we collect, use and protect your information.',

  // nav, mobile menu
  '跳到主要内容': 'Skip to main content',
  '首页': 'Home',
  '应用场景': 'Use Cases',
  '用户反馈': 'Capabilities',
  '常见问题': 'FAQ',
  '开始创作': 'Start Creating',
  '关于我们': 'About Us',
  '隐私政策': 'Privacy Policy',
  '菜单': 'Menu',
  '切换语言': 'Language',
  '切换语言，当前': 'Language, current:',
  '中文': 'English',

  // hero
  '创作自由，生产有序。支持故事板拆镜、3D 控镜与资产跨镜复用，高效交付 AI 影视、营销视频与互动影游作品。': 'Create freely. Produce seamlessly. Break scripts into storyboards, control shots in 3D, and reuse assets across every shot to deliver AI films, marketing videos, and interactive films with ease.',
  '暂停背景视频': 'Pause background video',
  '播放背景视频': 'Play background video',

  // use cases
  'LuxReal，你的故事，由你导演': 'Your story. You direct it.',
  '三种创作形态': 'Three ways to create',
  '营销视频': 'Marketing Videos',
  'AI 影视': 'AI Films',
  '面向短片、短剧与动画制作': 'For short films, short dramas, and animation',
  '案例': 'Case',
  '导入港城打斗剧本后，短剧 Agent 拆出环境交代、人物对峙与动作交锋三组镜头，并复用同一套角色与海天倒悬场景设定。': 'After importing a fight script set in a port city, Drama Agent broke it into three groups of shots—establishing the setting, the standoff, and the clash—reusing the same characters and the same inverted sea-and-sky set throughout.',
  '批量制作 TVC、电商营销素材': 'Batch-produce TV commercials and e-commerce marketing content',
  '降噪耳机 TVC 广告': 'Noise-Canceling Headphones TV Commercial',
  '输入“主动降噪”卖点后，系统规划出这组声画反差镜头：牛仔戴上耳机前身处喧闹片场，戴上后环境声瞬间归零。': 'Given the selling point "active noise cancellation," the system planned a set of shots built on contrast between sound and picture: a cowboy stands on a noisy film set, puts on the headphones, and the background noise instantly drops to silence.',
  '适用于多分支互动影游与剧情向互动内容': 'For branching interactive films and story-driven interactive content',
  '在剧情里设置选择节点，分别生成「留在清晨」与「踏入裂缝」两段分支画面，观众做出选择后即可衔接不同结局。': 'Choice points are placed in the story, and two branches are generated: "Stay in the Morning" and "Step Into the Rift." Once viewers make a choice, each branch leads to a different ending.',
  '东方神话': 'Eastern Mythology',
  '《封神》': 'Fengshen',
  '殷商城下战火未熄，神兽睁开双眼，一场人神之战就此拉开。': 'War still smolders below the walls of Shang. A divine beast opens its eyes, and the battle between gods and men begins.',
  '下一个视频': 'Next video',
  '互动影游': 'Interactive Films',

  // capabilities
  '输入剧本，批量生成全剧': 'Turn your script into a full series',
  '上传剧本或大纲，短剧 Agent 自动梳理角色设定、场景与对白，拆解为可编辑的 AI 故事板。确认分镜构图后一键批量生成，需要调整的镜头可以单独重做。': 'Upload a script or outline, and Drama Agent organizes the characters, scenes, and dialogue into an editable AI storyboard. Confirm the composition of each shot, then generate everything in one batch, and redo any shot that needs adjusting.',
  '从卖点到广告': 'From selling point to finished ad',
  '无论是产品广告、品牌短片还是社媒营销视频，告诉 Agent 你想突出的卖点与目标，自动规划脚本，创作广告片。': 'Whether it\'s a product ad, a brand film, or a social media marketing video, tell the Agent the selling points and goals you want to highlight. It plans the script and produces the ad for you.',
  '精准控制运镜': 'Precise camera control',
  '无需专业建模经验，像搭积木一样在三维空间拖放人物站位、布景与相机轨迹，提前预演角色动作与相机运镜。导出预演参考视频，为 AI 生成提供精准参考。': 'No 3D modeling experience needed. Drag and drop characters, sets, and camera paths in 3D space like building blocks, and preview character actions and camera moves before you generate. Export a previs reference video to guide AI generation with precision.',
  '全能视频 Agent': 'All-in-One Video Agent',
  '3D 片场': '3D Stage',

  // core capabilities (tabbed list beside the picture)
  '核心能力': 'Core Capabilities',
  '无限画布': 'Infinite Canvas',
  '你给方向，Agent 帮你操作画布': 'You set the direction, the Agent works the canvas',
  '把灵感与参考图交给 Agent，AI 会自动编辑无限画布生成分镜素材并推进成片制作。你可以随时在同一画布内调整任意场景与镜头。': 'Hand the Agent your ideas and reference images, and it edits the infinite canvas to create storyboard assets and move production toward the final cut. Adjust any scene or shot on the same canvas at any time.',
  '智能镜头': 'Control Shot',
  '长片一致性的秘籍': 'The secret to long-form consistency',
  '统一规划整组分镜，保持跨片段画面一致性。': 'Plan an entire sequence of shots together to keep visuals consistent across clips.',
  '预演关键镜头': 'Preview key shots',
  '先预览并确认关键画面，再生成整组动态镜头，生成提前心里有数。': 'Preview and confirm key frames before generating the full sequence of moving shots, so you know what you\'ll get.',
  '修改局部镜头': 'Revise individual shots',
  '局部画面需要调整时，只重做对应镜头，不用整段推翻重来。': 'When part of a scene needs work, redo only that shot instead of starting the whole sequence over.',
  '团队协作': 'Team Collaboration',
  '多人协同创作，项目资产统一管理': 'Create together, manage project assets in one place',
  '在共享项目空间里协同制作，支持权限与积分额度管理，项目资产直接留存团队内。': 'Produce together in a shared Team Space, with permission and credit management, and keep every project asset within your team.',
  '项目协作': 'Project collaboration',
  '在同一画布项目里实时接力创作，让队友无缝接手后续分镜。': 'Work in relay on the same canvas project in real time, so teammates can seamlessly pick up the next shots.',
  '积分管理': 'Credit management',
  '按成员灵活设置积分上限，清晰追踪团队算力消耗。': 'Set credit limits for each member and track your team\'s usage at a glance.',
  '素材共享': 'Asset sharing',
  '角色设定、参考素材与成片片段全部留在项目空间，交接零损耗。': 'Character settings, references, and finished clips all stay in the project space, so nothing gets lost in a handoff.',

  // creators
  '创作者说': 'From Our Creators',
  '他们用 LuxReal 完成了自己的作品，也想把真实的创作体验分享给你。': 'They made their work with LuxReal, and want to tell you what it was really like.',
  '邵进': 'Shao Jin',
  '知名电影导演 · 琥珀影业团队': 'Renowned film director, Hupo Pictures',
  'LuxReal 的“一键生成”模式大大降低了操作门槛，生成单条 15 秒视频仅耗时 6 分钟。在保证同等甚至更优成片质量的前提下，相比其他产品，我们用更短的耗时和更简单的操作就实现了高质量产出。': 'LuxReal\'s one-click generation mode makes it much easier to get started. A single 15-second video takes just six minutes to generate. Compared with other products, we get the same or even better quality in less time and with simpler operation.',
  '瀚博金达': 'Hanbo Jinda',
  '爆款短剧创作团队': 'Hit short drama production team',
  'LuxReal 的剧本解析和资产提取功能非常好用，尤其是资产生成的图片质量非常高。': 'LuxReal\'s script analysis and asset extraction features are really useful, and the image quality of the generated assets is excellent.',
  '追风少年团队': 'Zhuifeng Shaonian Team',
  '新锐出海短剧工作室': 'Emerging short drama studio for global markets',
  '「智能镜头库」的功能很实用，配合 Seedance 2.0 出片非常稳定；团队可以多端登录，非常方便协作。': 'The Smart Shot Library is really practical. Paired with Seedance 2.0, the output is very stable, and our team can log in from multiple devices, which makes collaboration easy.',
  '李思思': 'Li Sisi',
  '营销负责人 · 消费品牌': 'Head of Marketing, consumer brand',
  'LuxReal 的全能视频 Agent 帮助我们的广告视频产能提升了 50%，同时把前期拍摄与制作成本降低了 30%。现在团队能更快地测试创意卖点，批量生成不同版本的镜头，用实际投放数据判断哪些创意值得加预算。': 'The All-in-One Video Agent changed how we make ads. We\'re putting out 50% more videos and spending 30% less on shoots and production. Now we can test new selling points fast, spin up different versions in batches, and let the real campaign numbers tell us which ideas deserve more budget.',
  '周远': 'Zhou Yuan',
  '制片人 · 短剧工作室': 'Producer, short drama studio',
  '用短剧 Agent 拆镜并锁定角色参考后，我们把单集短剧的制作周期从 5 天缩短到了 3 天。遇到打斗动作或人物表情不满意的镜头，直接单独重做，已经通过的镜头可以接着用。': 'Once we started using Drama Agent to break down shots and lock in our characters, an episode went from five days to three. If a fight scene or an expression looks off, we just redo that one shot. Everything we\'ve already approved stays put.',
  '阿哲': 'A Zhe',
  '独立导演': 'Independent director',
  '终于不用靠抽卡赌运气了。在 3D 片场先摆好站位和运镜，人物什么时候入画、镜头从哪边绕过去，都能在生成前定下来。': 'I\'m done gambling on retries. I block everything out in 3D Stage first—when a character walks into frame, which way the camera swings around—so it\'s all set before I hit generate.',
  '顾知行': 'Gu Zhixing',
  '制作人 · 互动影游工作室': 'Producer, interactive film studio',
  'LuxReal 让我们把各条剧情线放在同一个项目里。做后续镜头时可以沿用人物和场景参考，审片时也能顺着玩家的选择检查每个分支接得顺不顺。': 'Having every storyline in one project is a lifesaver. We reuse the same characters and sets for later shots, and when we review, we just follow each player choice and check that the branches actually connect.',
  '创作者': 'Creators',
  '暂停轮播': 'Pause rotation',
  '继续轮播': 'Resume rotation',

  // FAQ

  // closing CTA
  '关于 LuxReal 创作的常见问题': 'Frequently Asked Questions About Creating With LuxReal',
  'LuxReal 是什么？': 'What is LuxReal?',
  'LuxReal 是面向 AI 短剧、营销视频与互动影游的影视级 Agent 创作平台。它打通了从剧本拆镜、3D 预演到无限画布协作与成片生成的全流程，让创作者像导演一样掌控每一个镜头。': 'LuxReal is a cinematic AI agent platform for AI short dramas, marketing videos, and interactive films. It connects the full workflow, from script breakdown and 3D previs to infinite canvas collaboration and final video generation, so creators can direct every shot.',
  'LuxReal 和普通 AI 视频生成工具有什么区别？': 'How is LuxReal different from typical AI video generators?',
  '普通工具大多停留在单次提示词“抽卡”出片段，镜头之间缺乏关联。LuxReal 以故事板和无限画布为核心，支持角色与场景跨镜头复用、3D 机位预演以及局部镜头单独重做，更适合制作连续剧情和商业成片。': 'Most tools stop at generating clips from a single prompt, by trial and error, with no connection between shots. LuxReal is built around storyboards and an infinite canvas. You can reuse characters and scenes across shots, preview camera positions in 3D, and redo individual shots on their own, which makes it better suited to continuous storytelling and commercial-grade videos.',
  '没有影视或 3D 基础，能用 LuxReal 做视频吗？': 'Can I make videos without any film or 3D experience?',
  '可以。输入剧本大纲或产品卖点后，短剧 Agent 和全能视频 Agent 会自动规划分镜脚本；3D 片场也采用可视化拖放交互，不需要建模经验就能完成机位与运镜预演。': 'Yes. Enter a script outline or your product\'s selling points, and Drama Agent or the All-in-One Video Agent plans the storyboard script for you. 3D Stage uses visual drag-and-drop controls, so you can preview camera positions and moves without any modeling experience.',
  '专业导演或进阶创作者能精细控制画面细节吗？': 'Can professional directors and advanced creators control the fine details?',
  '可以。你可以在无限画布里随时调整分镜脚本、替换角色与场景参考图、在 3D 片场精确设定相机轨迹，也可以先确认关键画面再生成动态镜头，并对不满意的局部镜头单独重做。': 'Yes. On the infinite canvas, you can adjust the storyboard script, swap character and scene references, and set precise camera paths in 3D Stage at any time. You can also confirm key frames before generating moving shots, and redo any individual shot you\'re not happy with.',
  '短剧 Agent 如何保证多集剧情的角色和场景一致？': 'How does Drama Agent keep characters and scenes consistent across episodes?',
  '短剧 Agent 会先梳理剧本中的角色与场景设定并锁定为参考资产，在拆解故事板和批量生成时全程沿用同一套设定，确保跨镜头、跨集数的人物形象与美术风格稳定统一。': 'Drama Agent first identifies the characters and scenes in your script and locks them in as reference assets. It uses the same setup throughout storyboard breakdown and batch generation, keeping character appearance and art style consistent across shots and episodes.',
  '支持上传参考素材来统一或复刻画面风格吗？': 'Can I upload references to unify or recreate a visual style?',
  '支持。你可以将参考图片或视觉设定放进无限画布，Agent 会基于参考素材生成场景方案与分镜画面，确保成片贴合你预期的视觉风格。': 'Yes. Add reference images or visual guidelines to the infinite canvas, and the Agent generates scene concepts and storyboard frames based on them, so your final video matches the look you have in mind.',
  '适合个人创作者还是团队协同制作？': 'Is LuxReal for individual creators or teams?',
  '两者都支持。个人创作者可独立完成从创意到成片的全流程；营销团队、创意机构和短剧工作室则可通过团队项目空间共同编辑画布、共享参考素材与片段，并按成员设置积分上限。': 'Both. Individual creators can take a project from idea to final video on their own. Marketing teams, creative agencies, and short drama studios can work in a shared Team Space to edit the canvas together, share references and clips, and set credit limits for each member.',
  '准备好拍出你的下一部作品了吗？': 'Ready to make your next film?',
  '用 LuxReal 把想法变成成片。': 'Turn your ideas into finished videos with LuxReal.',
  '免费体验': 'Try It Free',
  '免费开始创作': 'Start for Free',

  // footer
  'LuxReal 是新一代 AI 影像创作平台，为高端品牌打造电影质感的视觉内容。': 'LuxReal is a next-generation AI filmmaking platform that creates film-quality visuals for premium brands.',
  '产品': 'Product',
  'AI 视频生成器': 'AI Video Generator',
  '短剧 Agent': 'Drama Agent',
  '产品广告视频': 'Product Ad Videos',
  '电商广告': 'E-commerce Ads',
  'FMV 游戏制作': 'FMV Game Production',
  '资源': 'Resources',
  '新手指南': 'Getting Started',
  '法律条款': 'Legal',
  '使用条款': 'Terms of Use',
  '© 2026 LuxReal 版权所有': '© 2026 LuxReal. All rights reserved.',
  '为懂差异化的品牌而生': 'Made for brands that stand apart.',

  // sign-in dialog
  '关闭': 'Close',
  '登录': 'Log in',
  '注册': 'Sign up',
  '欢迎回来': 'Welcome back',
  '登录以继续你的创作': 'Log in to keep creating',
  '创建账户': 'Create account',
  '注册 LuxReal，开启电影级影像创作': 'Join LuxReal and start making cinematic films',
  '品牌 / 姓名': 'Brand / name',
  '你的品牌或姓名': 'Your brand or name',
  '邮箱地址': 'Email address',
  '密码': 'Password',
  '演示环境 · 表单交互已就绪，实际账户系统即将上线': 'Demo only: the form works, and real accounts are coming soon.',
  '继续即表示你同意 LuxReal 的': 'By continuing, you agree to LuxReal’s',

  // about
  '品牌故事': 'Our Story',
  'LuxReal 成立的初衷很简单——让每一个拥有出色产品的品牌，都不必再为影像制作的门槛而妥协。我们把电影摄制团队的审美标准，交给了 AI。': 'LuxReal started with a simple idea: no brand with a great product should have to compromise because film production is out of reach. So we handed a film crew’s eye to AI.',
  '"技术应该是隐形的。真正被记住的，永远是画面背后那份未经修饰的情感与质感。"': '“Technology should be invisible. What people remember is the raw emotion and texture behind the image.”',
  '—— LuxReal 创作团队': '— The LuxReal creative team',
  '我们的价值观': 'Our Values',
  '驱动我们前行的四件事': 'Four things that drive us',
  '极致美学': 'Uncompromising craft',
  '对光影、色彩与节奏的每一处细节，抱以近乎苛刻的追求。': 'We obsess over every detail of light, color and rhythm.',
  '技术信任': 'Trusted technology',
  '以企业级的安全标准，守护每一份品牌资产与创作内容。': 'Enterprise-grade security protects every brand asset and every piece of work.',
  '真实表达': 'Authentic expression',
  '拒绝千篇一律的模板感，让每个品牌保有独一无二的声音。': 'No cookie-cutter templates: every brand keeps a voice of its own.',
  '持续创新': 'Constant invention',
  '保持对新技术、新表达方式的敏感，不断突破生成的边界。': 'We stay alert to new technology and new forms, and keep pushing what generation can do.',
  '发展历程': 'Milestones',
  '从一个想法，到品牌的创作伙伴': 'From one idea to a creative partner for brands',
  'LuxReal 成立': 'LuxReal is founded',
  '由一群来自影像与人工智能领域的创作者共同发起，希望重新定义品牌视觉内容的生产方式。': 'Started by filmmakers and AI researchers who wanted to rethink how brand visuals get made.',
  '服务突破千家品牌': 'Over 1,000 brands served',
  '核心生成引擎完成三次迭代，画面质感与品牌调性还原度获得客户广泛认可。': 'Three generations of the core engine, with image quality and brand fidelity that customers rely on.',
  '全球化扩展': 'Going global',
  '上线多语言支持与本地化模板库，服务范围拓展至亚洲、欧洲与北美市场。': 'Multilingual support and localized templates bring LuxReal to Asia, Europe and North America.',
  '新一代影像引擎发布': 'Next-generation engine',
  '推出面向高端场景的电影级渲染引擎，进一步缩短创作到发布的时间。': 'A cinematic rendering engine for premium work that shortens the path from idea to release.',
  '创作团队': 'The Team',
  '来自影像、设计与技术的跨界组合': 'Film, design and engineering under one roof',
  '创意总监': 'Creative Director',
  '技术负责人': 'Head of Engineering',
  '视觉美学顾问': 'Visual Aesthetics Advisor',
  '品牌策略负责人': 'Head of Brand Strategy',
  '无论是加入团队，还是成为我们的下一位客户，我们都期待与你对话。': 'Whether you want to join the team or become our next customer, we’d love to talk.',
  '联系我们': 'Contact Us',

  // privacy
  '法律政策': 'Legal',
  '我们重视你的信任。本政策说明 LuxReal 如何收集、使用、存储与保护你的信息。': 'Your trust matters to us. This policy explains how LuxReal collects, uses, stores and protects your information.',
  '信息的收集': 'Information we collect',
  '信息的使用': 'How we use information',
  'Cookie 与追踪技术': 'Cookies and tracking',
  '信息共享与披露': 'Sharing and disclosure',
  '数据安全': 'Data security',
  '你的权利与选择': 'Your rights and choices',
  '未成年人隐私': 'Children’s privacy',
  '政策变更': 'Changes to this policy',
  '最近更新时间：2026 年 3 月 1 日': 'Last updated: March 1, 2026',
  '当你访问 LuxReal 网站、注册账户或使用我们的创作平台时，我们可能会收集以下类型的信息：': 'When you visit the LuxReal website, create an account or use our platform, we may collect the following:',
  '账户信息：姓名、邮箱地址、品牌名称及登录凭证。': 'Account information: your name, email address, brand name and login credentials.',
  '创作内容：你上传的品牌素材、链接及生成过程中产生的方案与作品。': 'Creative content: brand assets and links you upload, and the plans and works produced while generating.',
  '使用数据：访问时间、设备类型、浏览器信息及操作行为等技术数据。': 'Usage data: technical data such as visit times, device type, browser details and in-app actions.',
  '沟通记录：你通过客服、表单或邮件与我们联系时提供的信息。': 'Communications: what you tell us when you contact support, fill in a form or email us.',
  '我们收集的信息将用于以下目的：': 'We use this information to:',
  '提供、维护并优化 LuxReal 的核心创作功能与用户体验。': 'Provide, maintain and improve LuxReal’s creative tools and experience.',
  '处理账户注册、身份验证与客户支持请求。': 'Handle sign-ups, verification and support requests.',
  '分析产品使用情况，以改进算法效果与界面设计。': 'Understand how the product is used, to improve our models and interface.',
  '在获得你同意的前提下，向你发送产品更新与营销信息。': 'Send product updates and marketing, with your consent.',
  '我们使用 Cookie 及类似技术来记住你的偏好设置、维持登录状态，并了解网站的整体使用情况。你可以通过浏览器设置管理或禁用 Cookie，但这可能会影响部分功能的正常使用。': 'We use cookies and similar technologies to remember your preferences, keep you signed in and understand how the site is used overall. You can manage or disable cookies in your browser settings, though some features may not work as expected.',
  '除以下情形外，我们不会将你的个人信息出售或出租给第三方：': 'We never sell or rent your personal information to third parties, except:',
  '经你明确同意后，与第三方服务商共享以完成特定服务。': 'With your explicit consent, to service providers who help deliver a specific service.',
  '为遵守法律法规、司法程序或政府部门的合法要求。': 'To comply with laws, legal process or lawful requests from authorities.',
  '在企业合并、收购或资产转让等情形下，作为交易的一部分。': 'As part of a merger, acquisition or asset transfer.',
  '我们采用符合行业标准的加密技术、访问控制与安全审计机制，全面保护你的信息安全。所有创作内容与账户数据均在传输与存储过程中进行加密处理。尽管如此，任何互联网传输方式都无法保证绝对安全，我们将持续投入以降低相关风险。': 'We protect your information with industry-standard encryption, access controls and security audits. All creative content and account data is encrypted in transit and at rest. Even so, no transmission over the internet is completely secure, and we keep investing to reduce the risk.',
  '根据适用的法律法规，你有权：': 'Subject to applicable law, you have the right to:',
  '访问、更正或删除我们持有的与你相关的个人信息。': 'Access, correct or delete the personal information we hold about you.',
  '随时撤回此前给予的同意，或要求限制信息处理范围。': 'Withdraw consent at any time, or ask us to limit how we process your information.',
  '要求导出你的账户数据副本。': 'Request a copy of your account data.',
  '取消订阅营销类通讯，同时不影响服务类通知的接收。': 'Unsubscribe from marketing while still receiving service notices.',
  '如需行使上述权利，请通过下方联系方式与我们取得联系。': 'To exercise any of these rights, contact us using the details below.',
  'LuxReal 的服务面向企业与专业创作者，不面向 18 周岁以下的未成年人。我们不会在明知的情况下收集未成年人的个人信息；如发现此类情况，将采取合理措施尽快删除相关数据。': 'LuxReal is built for businesses and professional creators and is not intended for anyone under 18. We do not knowingly collect personal information from minors; if we learn that we have, we will take reasonable steps to delete it promptly.',
  '我们可能会不定期更新本隐私政策，以反映产品功能、法律要求或业务实践的变化。重大变更将通过网站公告或邮件方式通知你，并更新页面顶部的生效日期。': 'We may update this policy from time to time to reflect changes in our product, legal requirements or practices. We will announce significant changes on the site or by email and update the date at the top of this page.',
  '如果你对本隐私政策有任何疑问或建议，欢迎通过以下方式联系我们：': 'If you have any questions or suggestions about this policy, get in touch:',
};
const EN_HTML = {
  'hero-title': 'From Script to Screen:<br>The AI Film Studio Built for Scale',
  'case-tianhai': '<em>Sky Sea</em> — Narrative Short',
  'case-rift': '<em>Time Rift</em> — Interactive Game',
  'about-title': 'We believe that <em class="serif grad-text">authenticity</em><br>is the highest form of beauty',
  'about-cta': 'Let’s redefine<br>brand filmmaking together',
};

const I18N_ATTRS = ['aria-label', 'alt', 'placeholder'];
const norm = s => s.replace(/\s+/g, ' ').trim();
let currentLang = 'zh';

function translateText(node, en) {
  if (en) {
    const key = norm(node.nodeValue);
    if (!key || !(key in EN)) return;
    const value = node.nodeValue;
    node.__zh = value;
    node.nodeValue = value.replace(key, EN[key]);
    node.__en = node.nodeValue;
  } else if (node.__zh != null && node.nodeValue === node.__en) {
    node.nodeValue = node.__zh;
  }
}
function translateAttrs(el, en) {
  el.__zhAttrs = el.__zhAttrs || {};
  I18N_ATTRS.forEach(name => {
    if (!el.hasAttribute(name)) return;
    if (en) {
      const key = norm(el.getAttribute(name));
      if (!(key in EN)) return;
      el.__zhAttrs[name] = el.getAttribute(name);
      el.setAttribute(name, EN[key]);
    } else if (name in el.__zhAttrs) {
      el.setAttribute(name, el.__zhAttrs[name]);
    }
  });
}
// translate (or restore) everything under root to the current language
function applyLang(root) {
  const en = currentLang === 'en';
  root.querySelectorAll('[data-i18n]').forEach(el => {
    if (en) {
      if (el.__zhHtml == null) el.__zhHtml = el.innerHTML;
      el.innerHTML = EN_HTML[el.dataset.i18n];
    } else if (el.__zhHtml != null) {
      el.innerHTML = el.__zhHtml;
    }
  });
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode: n => n.parentElement && n.parentElement.closest('script, style, [data-i18n]') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT,
  });
  for (let n = walker.nextNode(); n; n = walker.nextNode()) translateText(n, en);
  root.querySelectorAll(I18N_ATTRS.map(a => `[${a}]`).join(',')).forEach(el => translateAttrs(el, en));
}
function setLang(lang) {
  // fired before the copy is swapped, for anything that needs to restore plain text first
  document.dispatchEvent(new CustomEvent('lang:before'));
  currentLang = lang === 'en' ? 'en' : 'zh';
  const en = currentLang === 'en';
  document.documentElement.lang = en ? 'en' : 'zh-CN';
  applyLang(document.body);
  const title = document.querySelector('title');
  if (title) translateText(title.firstChild, en);
  const desc = document.querySelector('meta[name="description"]');
  if (desc) {
    if (desc.__zh == null) desc.__zh = desc.content;
    desc.content = en ? (EN[norm(desc.__zh)] || desc.__zh) : desc.__zh;
  }
  document.querySelectorAll('.lang-list [data-lang]').forEach(b => {
    const on = b.dataset.lang === currentLang;
    b.classList.toggle('active', on);
    b.setAttribute('aria-checked', on ? 'true' : 'false');
  });
  try { localStorage.setItem('luxreal-lang', currentLang); } catch (e) {}
  document.dispatchEvent(new CustomEvent('lang:change', { detail: currentLang }));
}
// script.js calls this after rewriting copy (the sign-in dialog swaps its title per mode)
window.luxI18n = { apply: root => { if (currentLang === 'en') applyLang(root); }, get lang() { return currentLang; } };

(function initLang() {
  let lang = new URLSearchParams(location.search).get('lang');
  if (!lang) { try { lang = localStorage.getItem('luxreal-lang'); } catch (e) {} }
  if (lang === 'en') setLang('en');

  // the globe in the nav opens a short menu of languages
  document.querySelectorAll('.lang-menu').forEach(menu => {
    const btn = menu.querySelector('.lang-btn');
    const items = [...menu.querySelectorAll('.lang-list [data-lang]')];
    const setOpen = (open, focusItem) => {
      menu.classList.toggle('open', open);
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (open && focusItem) (items.find(b => b.classList.contains('active')) || items[0]).focus();
    };
    btn.addEventListener('click', () => setOpen(!menu.classList.contains('open'), true));
    items.forEach((item, k) => {
      item.addEventListener('click', () => {
        if (item.dataset.lang !== currentLang) setLang(item.dataset.lang);
        setOpen(false); btn.focus();
      });
      item.addEventListener('keydown', e => {
        if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
          e.preventDefault();
          items[(k + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length].focus();
        }
      });
    });
    menu.addEventListener('keydown', e => { if (e.key === 'Escape' && menu.classList.contains('open')) { e.stopPropagation(); setOpen(false); btn.focus(); } });
    document.addEventListener('click', e => { if (!menu.contains(e.target)) setOpen(false); });
    menu.addEventListener('focusout', e => { if (e.relatedTarget && !menu.contains(e.relatedTarget)) setOpen(false); });
  });
})();
