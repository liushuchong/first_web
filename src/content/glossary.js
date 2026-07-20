// AI 名词解释 · 费曼学习法
// 数据层：categories = 分类（用于顶部筛选），terms = 术语（费曼四层字段）。
// 字段说明：
//   id        唯一 slug，用作 mermaid 渲染容器 id 与 v-for 的 key
//   term      中文术语名
//   alias     英文/缩写别名数组（参与搜索）
//   category  对应 categories[].id
//   tags      额外关键词（参与搜索）
//   oneLiner  ① 一句话讲清（费曼：用最简单的语言说清）
//   analogy   ② 生活类比（费曼第四步：用比喻建立连接）
//   diagram   ③ 图解，mermaid 字符串；无图解放空字符串 ''
//   advanced  ④ 进阶说明，markdown 字符串（卡片内用 renderMarkdown 渲染）
// 释义风格：费曼通俗中文，参考火山引擎大模型术语宝典、CSDN 底层逻辑解析等公开资料整理。

export const categories = [
  { id: 'basic', label: '基础概念', color: '#6366f1' },
  { id: 'arch', label: '模型架构', color: '#0ea5e9' },
  { id: 'train', label: '训练方法', color: '#10b981' },
  { id: 'apply', label: '应用落地', color: '#f59e0b' }
]

export const terms = [
  // ===================== 基础概念 =====================
  {
    id: 'ai',
    term: '人工智能',
    alias: ['AI', 'Artificial Intelligence'],
    category: 'basic',
    tags: ['入门', '总览'],
    oneLiner: '让机器学会像人一样去感知、理解、判断和做事的一门技术。',
    analogy:
      '想象你要教一个从没见过世界的学徒。你不用把"猫长什么样、什么是红色"逐条写进说明书，而是带他看很多例子，他慢慢就自己总结出了规律——人工智能干的就是这事。',
    diagram:
      'flowchart LR\n  A[输入：图像/文字/声音] --> B[智能模型]\n  B --> C[输出：识别/回答/决策]',
    advanced:
      '人工智能是个大概念。它底下有**机器学习**（让机器从数据里学规律），机器学习里"层数堆得很深"的那支叫**深度学习**，而今天火遍全网的大语言模型（LLM）就是深度学习在文字上的集大成者。\n\n所以它们是一层层包含的关系：**AI ⊃ 机器学习 ⊃ 深度学习 ⊃ LLM**。'
  },
  {
    id: 'machine-learning',
    term: '机器学习',
    alias: ['ML', 'Machine Learning'],
    category: 'basic',
    tags: ['入门', '基础'],
    oneLiner: '不写死规则，而是给机器大量例子，让它自己从数据里总结规律。',
    analogy:
      '教小孩认猫：你不必背"猫有尖耳朵、长胡须"的定义，而是给他看成千上万张猫的照片，他自己就归纳出了"猫长这样"。',
    diagram:
      'flowchart LR\n  A[一堆数据] --> B[模型从数据中学规律]\n  B --> C[面对新数据做预测]',
    advanced:
      '三大主流范式：\n\n- **监督学习**：给带"标准答案"的例题（如标注好"这是猫/这是狗"的图片），模型照着学。\n- **无监督学习**：只给数据不给答案，让模型自己发现结构（比如把相似的用户聚成一群）。\n- **强化学习**：让模型在"试错—拿奖励"中变强，像训练小狗做对动作就给零食。\n\n它们本质都干一件事：用一个**模型**把"输入"映射到"输出"。'
  },
  {
    id: 'deep-learning',
    term: '深度学习',
    alias: ['DL', 'Deep Learning'],
    category: 'basic',
    tags: ['神经网络'],
    oneLiner: '机器学习里的一种做法——把"神经网络"一层层叠很深，让模型自己长出复杂的理解力。',
    analogy:
      '普通机器学习像让学徒只过一道工序就出师；深度学习像让他进流水线，从"认边缘"到"认形状"再到"认整只猫"，一道道工序往上叠，越深越能看懂复杂的东西。',
    diagram:
      'flowchart TD\n  A[输入像素] --> B[第1层：识别边缘]\n  B --> C[第2层：识别形状]\n  C --> D[第3层：识别部件]\n  D --> E[第N层：识别整个物体]',
    advanced:
      '"深度"指网络层数多。浅模型只能拟合简单关系；层数多了，模型能组合出极其复杂的模式，这正是它能识别人脸、听懂语音、画出逼真图片的原因。\n\nGPT、Stable Diffusion、AlphaFold 背后都是深度学习。'
  },
  {
    id: 'neural-network',
    term: '神经网络',
    alias: ['Neural Network', 'NN'],
    category: 'basic',
    tags: ['模型', '基础'],
    oneLiner: '模仿人脑神经元搭出来的一堆"数学小开关"，层层传递、加工信息。',
    analogy:
      '像工厂的流水线：原料（数据）从最底层进，每一层工人（神经元）做一点简单加工，一层层传上去，最后从顶层吐出"这是猫""下一句该写啥"这样的结果。',
    diagram:
      'graph LR\n  I((输入层)) --> H1((隐藏层1))\n  H1 --> H2((隐藏层2))\n  H2 --> O((输出层))',
    advanced:
      '每个"神经元"做一个很简单的运算：`加权求和 + 偏置`，再过一个激活函数决定"要不要往下传"。亿万个这样的小运算叠在一起，就构成了能学习的模型。\n\n**参数（权重）**就是这些"加权"的具体数值——训练的过程，就是不断微调这些数值，让输出越来越准。'
  },
  {
    id: 'llm',
    term: '大语言模型',
    alias: ['LLM', 'Large Language Model', '大模型'],
    category: 'basic',
    tags: ['核心', '文本'],
    oneLiner: '在海量文本上训出来的超大规模模型，最本职的活儿就是"猜下一个字/词"。',
    analogy:
      '它像个读过几乎整个互联网的人。你写上半句，他凭借读过的海量内容，猜"下一个最可能出现的字"——猜着猜着，写作、翻译、答题、写代码这些本事就都顺带长出来了。',
    diagram:
      'flowchart LR\n  A["你写的上文"] --> B["模型预测下一个 Token"]\n  B --> C["把猜到的接在后面"]\n  C --> B',
    advanced:
      '大语言模型（Large Language Model）的底层目标朴素得惊人：根据前面的内容，预测下一个 token。\n\n真正厉害的地方在于**规模**：模型够大、数据够多、训练够久，"预测下一个字"的能力会外溢成理解、推理、编程等高级能力。它先"学会说话"，才慢慢像"学会思考"。'
  },

  // ===================== 模型架构 =====================
  {
    id: 'transformer',
    term: 'Transformer',
    alias: ['注意力架构', 'Attention Is All You Need'],
    category: 'arch',
    tags: ['大模型', '基石'],
    oneLiner: '现代大模型的骨架，靠"注意力机制"一次性看清整句话里谁和谁相关。',
    analogy:
      '你读一句话时，不是从左到右死记，而是边读边想"这个词和前面哪个词关系最大"。Transformer 就是让模型学会这种"哪几个字最相关"的眼光。',
    diagram:
      'flowchart LR\n  A[输入句子] --> B[自注意力：算词与词的相关性]\n  B --> C[前馈网络加工]\n  C --> D[堆叠 N 层]\n  D --> E[输出表征/下一个词]',
    advanced:
      '2017 年 Google 论文《Attention Is All You Need》提出，**彻底抛弃 RNN/卷积**，只靠自注意力（Self-Attention）并行处理整段序列。\n\n关键公式：`Attention(Q,K,V)=softmax(QKᵀ/√d)V`。\n\n优势：可以并行训练、擅长捕捉远距离词之间的关系，现在几乎所有主流大模型（GPT、Claude、Gemini、Llama）都建立在它之上。'
  },
  {
    id: 'attention',
    term: '注意力机制',
    alias: ['Attention', '自注意力', 'Self-Attention'],
    category: 'arch',
    tags: ['核心'],
    oneLiner: '让模型在处理每个词时，自动决定"该多关注前面哪些词"。',
    analogy:
      '翻译"它把苹果吃了"里的"它"时，你大脑会自动回看前文找指代。注意力机制就是给模型装上这种"回看并加权"的能力，而不是一视同仁地看待每个字。',
    diagram:
      'flowchart LR\n  Q["查询 Query：我在看谁?"] --> M[和每个词的 Key 比一比]\n  K["键 Key：我是谁?"] --> M\n  M --> W[得到权重]\n  W --> V["值 Value：取回相关信息"]',
    advanced:
      '每个 token 会生成三个向量：**Q（我想找什么）**、**K（我提供什么）**、**V（我携带的信息）**。用 Q 去和所有词的 K 算相似度，得到"该关注谁"的权重，再按权重把各词的 V 加起来——于是每个词都融合进了全局上下文。这就是"注意力"。'
  },
  {
    id: 'multi-head-attention',
    term: '多头注意力',
    alias: ['Multi-Head Attention', 'MHA'],
    category: 'arch',
    tags: ['进阶', 'Transformer'],
    oneLiner: '同时开好几组注意力，各看各的角度，再把结果拼起来，理解更全面。',
    analogy:
      '就像几个人同时审一份合同：有人专盯法律条款，有人专盯数字，有人专盯风险提示。多头注意力就是让模型"分头看"，有人关注语法、有人关注语义、有人关注指代。',
    diagram: '',
    advanced:
      '单个注意力只能学到一种"关联视角"。多头（Multi-Head）把 Q/K/V 切成多组，并行算多套注意力，再拼回一起——有的头捕捉语法结构，有的头捕捉语义关联，合起来模型对一句话的理解就立体得多。它是 Transformer 的标准配置，详见「注意力机制」。'
  },
  {
    id: 'token',
    term: 'Token',
    alias: ['词元', '令牌'],
    category: 'arch',
    tags: ['基础', '计量'],
    oneLiner: '模型眼里真正的"字"——不是汉字或单词，而是算法切出来的最小语义块。',
    analogy:
      '你看到的是"句子"，模型看到的是"被切碎的一串符号"。就像同样一句话，有人按词切、有人按字切，模型也有自己的一套切法。',
    diagram:
      'flowchart LR\n  A["大模型 三个字"] --> B["Token1: 大"]\n  A --> C["Token2: 模型"]\n  A --> D["Token3: (可能再切)"]',
    advanced:
      'Token 可能是字、词根或常见组合。中文里一个字常对应一个 token；英文 "Transformer" 可能被切成 "Trans""form""er"。\n\n为什么重要？**计费、上下文长度、生成速度**都按 token 算。比如上下文窗口"128K tokens"就是模型一次能"看"的篇幅上限。'
  },
  {
    id: 'embedding',
    term: 'Embedding 嵌入',
    alias: ['向量化', 'Vector', '词向量'],
    category: 'arch',
    tags: ['语义', '基础'],
    oneLiner: '把词变成一串数字（向量），让"意思相近的词"在数里也离得近。',
    analogy:
      '给每个词在地图上标个坐标：猫和狗位置挨着，北京和上海挨着，苹果（水果）和苹果（公司）离得远。模型靠这套"坐标"来理解语义，而不是死记字面。',
    diagram:
      'flowchart LR\n  W["猫"] --> E["向量 [0.2, -0.5, ...]"]\n  D["狗"] --> F["向量 [0.25, -0.48, ...]"]\n  E --> S[语义空间：相近 = 意思近]\n  F --> S',
    advanced:
      '神经网络只认数字，不认字。Embedding（嵌入）就是把离散的文字映射到一个高维向量空间，**语义相近的内容在空间里也相近**——这正是"猫 − 狗 ≈ 老虎 − 狮子"这类关系能被算出来的原因。\n\n它是文字进入模型世界的第一道门，也是语义搜索、RAG、推荐系统的地基。'
  },
  {
    id: 'decoder-only',
    term: '解码器架构',
    alias: ['Decoder-only', '自回归', 'GPT 架构'],
    category: 'arch',
    tags: ['结构', '生成'],
    oneLiner: '现在主流大模型（如 GPT）只保留 Transformer 的"解码器"部分，靠"续写"来生成。',
    analogy:
      '编码器像"阅读理解"（把一段话压缩成要点），解码器像"写作文"（一个字一个字往外写）。GPT 这类模型只留"写作文"的部分，所以特别擅长生成。',
    diagram:
      'flowchart LR\n  A[输入上文] --> B[Decoder-only 逐字预测下一个]\n  B --> C[输出回答]',
    advanced:
      'Transformer 原本有**编码器（理解输入）**和**解码器（生成输出）**两块。\n\n- **Encoder-Decoder**（如翻译模型）：先读懂原文，再写出译文。\n- **Decoder-only**（如 GPT 系列）：只用解码器，以自回归方式"猜下一个 token"，结构简单、扩展性好，是当今大模型的主流选择。'
  },

  // ===================== 训练方法 =====================
  {
    id: 'pretraining',
    term: '预训练',
    alias: ['Pre-training', '基础模型训练'],
    category: 'train',
    tags: ['阶段', '烧钱'],
    oneLiner: '让模型先"啃"下海量文本，练成什么都懂一点的"通才"。',
    analogy:
      '像让小孩先上完九年义务教育，语文数学历史地理都沾点边——还没专攻任何职业，但已经有了底子。预训练干的就是这"通识教育"。',
    diagram:
      'flowchart LR\n  A[海量文本] --> B[预训练：学通用语言规律]\n  B --> C[基础模型：通才]',
    advanced:
      '预训练阶段模型在互联网级文本上反复练习"预测下一个 token"，把语法、常识、世界知识都"背"进了参数里。\n\n这一步最烧钱（百万到千万美元级算力），且通常只做一次。产出的"基础模型"啥都会一点，但还不会乖乖听指令——需要后面的**微调**和**对齐**来调教。'
  },
  {
    id: 'sft',
    term: '指令微调',
    alias: ['SFT', '微调', 'Supervised Fine-Tuning', 'Fine-tuning'],
    category: 'train',
    tags: ['阶段', '对齐'],
    oneLiner: '在预训练模型上加一小撮"指令—回答"范例，教它学会"听人话"。',
    analogy:
      '通才毕业生很聪明，但还不会按公司规矩干活。你给他看几十份"老板这样吩咐、员工这样答"的范例，他很快就成了能上岗的助手。',
    diagram:
      'flowchart LR\n  B[基础模型] --> P["喂入 指令-回答 配对数据"]\n  P --> A[会听指令的助手模型]',
    advanced:
      'SFT（Supervised Fine-Tuning，监督微调）用大量 `{指令, 期望输出}` 配对数据继续训练。\n\n比如指令"把这句话翻译成英文"→ 输出 "Translate this into English."。经过 SFT，模型才从"续写文本"变成"回答问题"的助手。它是预训练之后、对齐之前的关键一步。'
  },
  {
    id: 'rlhf',
    term: 'RLHF',
    alias: ['人类反馈强化学习', 'Reinforcement Learning from Human Feedback'],
    category: 'train',
    tags: ['对齐', '进阶'],
    oneLiner: '用"人类偏好"当老师，让模型的回答更 helpful、honest、harmless。',
    analogy:
      '预训练后的模型像有才但没分寸的天才。你让他说几句话，再告诉他"这句好、那句冒犯人"，他慢慢就学会了什么叫"得体"——这就是人教它品味。',
    diagram:
      'flowchart LR\n  Q[问题] --> G[模型生成几个回答]\n  G --> R[奖励模型打分：哪个更好?]\n  R --> P[用强化学习 PPO 奖优罚劣]\n  P --> Q',
    advanced:
      'RLHF（Reinforcement Learning from Human Feedback）= **基于人类反馈的强化学习**。\n\n流程：让模型对同问题生成多个答案 → 由人或"奖励模型"评判哪个更优 → 用强化学习（如 PPO）训练模型趋向高分回答。\n\n这是 ChatGPT 显得"贴心、无害"的关键，让模型从"能说"变成"会好好说"。'
  },

  // ===================== 应用落地 =====================
  {
    id: 'inference',
    term: '推理',
    alias: ['Inference', '预测', '部署'],
    category: 'apply',
    tags: ['上线', '成本'],
    oneLiner: '模型训好后，你拿它来真正干活、出答案的过程。',
    analogy:
      '训练像"上学考试前苦读"，推理像"毕业后上岗干活"——前者贵且只做一次，后者便宜且每天发生亿万次。',
    diagram:
      'flowchart LR\n  T[训练：啃数据 调参数 贵/一次性] --> M[训练好的模型]\n  M --> I[推理：输入问题 输出答案 便宜/高频]',
    advanced:
      '**训练（Training）**：模型从数据里学规律，算力贵、通常一轮。\n\n**推理（Inference）**：用训好的模型去预测/生成，单次成本低、调用极频繁。\n\n今天 AI 公司拼命优化的，大多是**推理成本**——毕竟真正服务用户的是这一步。你每次问 ChatGPT，走的就是推理。'
  },
  {
    id: 'hallucination',
    term: '幻觉',
    alias: ['Hallucination', '胡说', '编造'],
    category: 'apply',
    tags: ['风险', '坑'],
    oneLiner: '模型一本正经地编出看似合理、其实根本不对或没影儿的内容。',
    analogy:
      '就像没复习的考生，遇到不会的题也不说"我不知道"，而是凭感觉编一套听起来特像那么回事的答案——还特别自信。',
    diagram:
      'flowchart LR\n  Q[问题] --> M{模型知道答案?}\n  M -- 不知道 --> F[硬编一个 看起来对]\n  M -- 知道 --> R[如实回答]',
    advanced:
      '大模型本质是"按概率续写"，并没有真正的"事实数据库"。当它不确定时，仍会按"最可能的下一个 token"往下写，于是产出**事实错误却文风流畅**的内容。\n\n缓解办法：给它接 **RAG** 外部知识库、明确允许它说"不确定"、对关键结论做事实核查。所以别盲目信模型说的每一个数字和引用。'
  },
  {
    id: 'rag',
    term: 'RAG',
    alias: ['检索增强生成', 'Retrieval-Augmented Generation'],
    category: 'apply',
    tags: ['落地', '知识库'],
    oneLiner: '让模型先去"查资料"再回答，从源头减少瞎编。',
    analogy:
      '像开卷考试：不让考生只靠脑子硬答，而是先允许他翻书找相关段落，再据此写答案，准确率自然高，还能标出出处。',
    diagram:
      'flowchart LR\n  Q[用户提问] --> R[向量检索知识库]\n  R --> C[召回相关片段]\n  C --> P[拼进 Prompt]\n  P --> L[大模型生成带出处的回答]',
    advanced:
      'RAG = **Retrieval（检索）+ Generation（生成）**。\n\n流程：把你的私有文档切块 → 用 **Embedding** 转成向量存进向量库；提问时把问题也向量化，检索最相近的片段，拼进提示词交给大模型。\n\n价值：缓解**幻觉**、能用上私有/实时知识、答案可溯源。是企业落地的标配。'
  },
  {
    id: 'multimodal',
    term: '多模态',
    alias: ['Multimodal', '跨模态'],
    category: 'apply',
    tags: ['感知', '进阶'],
    oneLiner: '让模型同时"看、听、读"多种信息，像人一样跨文字/图片/声音理解。',
    analogy:
      '单模态模型像只会读书的学霸；多模态模型像又能看图又能听声音的普通人——你给它一张图加一句问，它能图文结合地答上来。',
    diagram:
      'flowchart LR\n  T[文字] --> F[统一表征]\n  I[图片] --> F\n  A[声音] --> F\n  F --> O[跨模态理解与回答]',
    advanced:
      '模态（modality）就是信息的"种类"：文字、图像、音频、视频。多模态模型把这些不同来源的信息编码进同一个语义空间，于是能"看图说话""听音辨情""文生图"。\n\nGPT-4V、Gemini、Stable Diffusion 等都属于这一方向，是 AI 从"读懂字"走向"理解世界"的关键一步。'
  },
  {
    id: 'diffusion',
    term: '扩散模型',
    alias: ['Diffusion Model', '去噪生成'],
    category: 'apply',
    tags: ['图像', '生成'],
    oneLiner: '图像生成模型的核心思路：先往图里加噪变乱，再学"怎么一步步去噪还原"。',
    analogy:
      '像橡皮章反着用：先拿一张干净画，一点点撒沙子把它糊成噪点；模型学的就是"怎么把沙子一点点拂掉，还原成画"。生成时，它就从一团纯噪声开始，逐步拂出一张新图。',
    diagram:
      'flowchart LR\n  N[纯噪声] --> D1[去一点噪]\n  D1 --> D2[再去一点噪]\n  D2 --> Img[清晰图片]',
    advanced:
      '训练时分两步走：把清晰图逐步加噪到全噪，让模型学"给定带噪图和第几步，预测去掉的那点噪"。\n\n生成时反过来：从随机噪声出发，模型反复预测并减去噪声，几十步后"浮现"出一张图。Stable Diffusion、Midjourney 背后都是这套机制。'
  },
  {
    id: 'agent',
    term: '智能体',
    alias: ['Agent', 'AI Agent', '数字员工'],
    category: 'apply',
    tags: ['趋势', '自动化'],
    oneLiner: '不只"问答"，还能自己规划、调用工具、动手完成任务的数字员工。',
    analogy:
      '普通模型像顾问（你问它答）；Agent 像助理——你给个目标"帮我订周五的票"，它会自己拆步骤、查日历、调订票接口、遇到坑再调整，直到事办成。',
    diagram:
      'flowchart LR\n  G[目标] --> P[规划步骤]\n  P --> A[调用工具/行动]\n  A --> O[观察结果]\n  O --> P',
    advanced:
      'Agent（智能体）= 大模型 + 记忆 + 规划 + 工具调用。\n\n它在一个"感知→思考→行动→观察"的循环里工作，能自己决定下一步调哪个工具（搜索、写代码、发邮件），而不是等人类一步步下指令。\n\n这是当前最被看好的落地形态：让 AI 从"聊天"走向"干活"。'
  },
  {
    id: 'prompt',
    term: '提示词',
    alias: ['Prompt', '提示工程', 'Prompt Engineering'],
    category: 'apply',
    tags: ['上手', '技巧'],
    oneLiner: '你写给模型的"任务说明书"——怎么说，直接决定它答得怎么样。',
    analogy:
      '同样一道菜，食谱写得含糊（"放点盐"）和写得清楚（"盐 3 克、中火 5 分钟"），做出来天差地别。Prompt 就是你给 AI 的食谱。',
    diagram: '',
    advanced:
      'Prompt（提示词）是你输入给模型的全部上下文：问题、角色设定、格式要求、示例等。\n\n写好它的几个心法：**给角色**（"你是资深编辑"）、**给清任务与格式**、**给示例（Few-shot）**、**分步说**。好的 Prompt 往往比换模型更立竿见影——这也是为什么"提示词工程"能成为一门手艺。'
  }
]
