export interface BlogPost {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  category: string;
  readTime: string;
  publishedAt: string;
  author: string;
  relatedToolSlug: string;
  relatedToolName: string;
  sections: {
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'why-client-side-conversion-matters',
    title: '为什么企业与专业人士正在抛弃“云端文件转换”？',
    subtitle: '深度解析传统在线文档转换的隐私泄露链路与浏览器沙盒替代方案',
    description:
      '市面上大多数免费在线 PDF/Word 转换网站要求用户将文件上传至远程服务器，带来严重的数据泄密与模型抓取风险。本文深度拆解纯前端 WebAssembly 本地计算如何彻底消除安全隐患。',
    category: '数据隐私与安全',
    readTime: '6 分钟阅读',
    publishedAt: '2026-11-10',
    author: 'LocalDoc Security Lab',
    relatedToolSlug: 'pdf-to-markdown',
    relatedToolName: 'PDF 转 Markdown',
    sections: [
      {
        heading: '一、“免费在线转换”背后隐藏的数据链路',
        paragraphs: [
          '当你在搜索引擎输入“PDF 转 Word”或“Excel 转 CSV”，排在前几页的绝大多数网站都采用同一套服务端架构：浏览器通过 HTTP Multipart 表单将原始文件完整上传到云端对象存储（如 S3 或 OSS），随后由后端的 LibreOffice、Ghostscript 或 Python 脚本队列进行异步处理，最后再把结果文件回传给你下载。',
          '这套架构在技术上虽然成熟，但在隐私与合规层面存在三个难以自证清白的盲区：第一，文件在公网传输与云端落盘过程中，用户无法验证服务商是否真正执行了“24小时后自动删除”；第二，许多免费站点会利用用户上传的非公开财报、法律合同或学术论文作为语料库喂给大语言模型；第三，一旦该站点遭遇数据库拖库或配置失误（如未设权限的存储桶），海量敏感文档将直接暴露在公网上。',
        ],
      },
      {
        heading: '二、浏览器沙盒与 WebAssembly：把算力还给本地设备',
        paragraphs: [
          '过去受限于浏览器 JavaScript 的单线程性能与内存上限，复杂的二进制文档解析只能在后端完成。但随着现代浏览器全面普及 WebAssembly (Wasm)、TypedArray 二进制流处理以及 OffscreenCanvas 硬件加速，个人电脑与手机的本地算力已经完全足以胜任绝大部分文档渲染与转换任务。',
          '以 LocalDoc 的运行机制为例，当你把一份 50MB 的公司财务 PDF 拖入网页时，浏览器内核直接通过 FileReader API 在本地 RAM 内存中读取字节流，没有任何一个字节会触发网络请求。打开浏览器的开发者工具（Network 面板），你会看到整个转换过程的网络发包量为绝对的 0 KB。',
        ],
        bullets: [
          '零服务器落盘：文件只存在于当前标签页的临时内存沙盒中，关闭页面即刻彻底销毁。',
          '无视网络环境：首次加载静态资源后，即使拔掉网线或开启飞行模式，转换引擎依然 100% 正常运行。',
          '无人工队列限制：无需等待云端排队，直接调用本机多核 CPU，毫秒级完成解析。',
        ],
      },
      {
        heading: '三、哪些场景必须坚持使用纯本地离线工具？',
        paragraphs: [
          '对于个人日常公开资料，云端工具或许足够方便；但在涉密与专业办公场景下，零上传应当成为一条不可妥协的红线。特别是律师事务所审阅的并购协议、财务部门导出的银行流水与工资表、研发团队的 API 配置文件（JSON/YAML）以及尚未发表的科研论文手稿。',
          '选择纯前端工具不仅保护了商业秘密，也天然符合 GDPR、ISO 27001 等企业信息安全审计要求，免去了繁琐的内部软件采购审批流程。',
        ],
      },
    ],
  },
  {
    slug: 'pdf-to-markdown-algorithm',
    title: '从二进制流到结构化大纲：纯前端 PDF 转 Markdown 的几何排版还原原理',
    subtitle: '为什么直接提取 PDF 文本总是乱码？拆解字号聚类与行距合并算法',
    description:
      'PDF 本质上是一组绝对坐标的绘图指令，而非结构化文档。本文详细介绍如何在浏览器中利用 PDF.js 的 TextContent 坐标矩阵还原标题层级、段落与列表。',
    category: '核心技术原理',
    readTime: '8 分钟阅读',
    publishedAt: '2026-11-12',
    author: 'LocalDoc Engineering',
    relatedToolSlug: 'pdf-to-markdown',
    relatedToolName: 'PDF 转 Markdown',
    sections: [
      {
        heading: '一、为什么 PDF 是“最难逆向还原”的格式之一？',
        paragraphs: [
          '与 Word (.docx) 或 HTML 不同，PDF（Portable Document Format）在设计之初的目标是“在任何打印机与屏幕上呈现完全一致的像素位置”。因此，PDF 内部并不存在“这是一个一级标题”或“这是一个自然段”的语义标签，它只记录了诸如“在坐标 (72, 680) 处使用 16pt 字体绘制字符 A”的底层指令。',
          '如果只是简单调用基础文本提取接口，结果往往是灾难性的：页眉页脚混入正文、每一行末尾都被硬生生加上换行符、标题和普通正文混为一谈，导致无法直接导入 Obsidian、Notion 或喂给 RAG 知识库。',
        ],
      },
      {
        heading: '二、纯前端几何还原的三步核心流水线',
        paragraphs: [
          '为了在浏览器端高保真重构 Markdown 大纲，LocalDoc 的解析引擎对 PDF.js 输出的每一个 TextItem 进行了三层空间几何分析：',
        ],
        bullets: [
          '第一步：字号分布统计与基准正文字号识别。遍历整份文档所有文本块的 transform[0] / transform[3] 缩放矩阵，统计出现频率最高的字号作为 Body Font Size，显著大于基准字号的文本块按阶梯映射为 H1、H2、H3 标题。',
          '第二步：Y 轴行合并与连字符修复。根据同一行的基线 Y 坐标容差将碎片化的字符拼接成完整行；当相邻两行的垂直间距接近标准单倍行距且上一行未以句号结束时，自动合并为连续的自然段。',
          '第三步：列表符号与代码块检测。识别行首的 •、-、1. 等项目符号并规范化为 Markdown 列表语法；对使用等宽字体（Monospace）且具有统一左缩进的区块包裹为代码块。',
        ],
      },
      {
        heading: '三、对 AI 知识库与 RAG 构建的价值',
        paragraphs: [
          '如今大量开发者和研究者需要将动辄上百页的行业白皮书、技术手册导入本地大模型或向量数据库。相比直接切片纯文本，拥有清晰 H1/H2/H3 语义锚点的 Markdown 文档能显著提升文本分块（Chunking）的上下文完整度，减少模型幻觉。',
        ],
      },
    ],
  },
  {
    slug: 'excel-csv-json-data-cleaning',
    title: '财务与数据分析师指南：如何在不安装 Office 的情况下安全互转 Excel、CSV 与 JSON',
    subtitle: '告别编码乱码与千万行表格卡顿，纯前端 SheetJS 数据清洗工作流',
    description:
      '遇到微信发来的 .xlsx 表格想转成 Markdown 贴进文档，或者把后端导出的 JSON 转成 Excel 发给业务方？本文分享零上传的纯本地表格互转方案。',
    category: '办公效率实战',
    readTime: '5 分钟阅读',
    publishedAt: '2026-11-15',
    author: 'LocalDoc Editorial',
    relatedToolSlug: 'xlsx-to-markdown',
    relatedToolName: 'Excel 转 Markdown',
    sections: [
      {
        heading: '一、日常跨部门协作中的表格格式撕裂',
        paragraphs: [
          '在日常研发与业务协作中，不同岗位偏好的数据格式截然不同：财务与运营人员习惯使用 Excel (.xlsx)，数据分析师偏好轻量的 CSV，而前后端工程师则离不开 JSON 和 Markdown 表格。每次格式转换如果都要打开动辄数 GB 的桌面 Office 套件，不仅启动缓慢，在 Linux 或平板设备上更是寸步难行。',
          '更常见的问题是直接用 Excel 打开 UTF-8 编码的 CSV 时经常出现中文乱码，或者需要把一份几十行的 Excel 指标快速转换成 Markdown 表格贴进 GitHub Issue 或飞书/Notion 文档里。',
        ],
      },
      {
        heading: '二、如何做到极速且不泄露业务数据的表格互转？',
        paragraphs: [
          '借助基于浏览器的纯前端电子表格引擎，现在你可以直接在网页端完成 Excel (.xlsx/.xls)、CSV、JSON 与 Markdown 表格之间的双向无损转换：',
        ],
        bullets: [
          'Excel 转 Markdown 表格：自动读取首个工作表，精准对齐表头与分隔符，生成即贴即用的标准 GFM Markdown 表格。',
          'JSON 转 Excel (.xlsx)：将接口返回的 JSON 数组自动解析字段名作为首行表头，一键打包下载为原生 .xlsx 工作簿，彻底告别逗号转义与中文乱码。',
          'Excel 转 JSON / CSV：快速将多列业务配置表导出为结构化 JSON 数组，直接用于前端 Mock 数据或配置文件。',
        ],
      },
      {
        heading: '三、安全提示：严禁将包含客户手机号与交易流水的表格传给第三方',
        paragraphs: [
          '业务表格往往包含客户姓名、联系方式、订单金额等核心隐私。使用纯本地内存中运行的转换工具，可以确保数据在导出前绝对不经过任何外部服务器。',
        ],
      },
    ],
  },
  {
    slug: 'pdf-merge-split-without-acrobat',
    title: '告别臃肿付费软件：如何用浏览器沙盒安全合并与拆分敏感合同 PDF',
    subtitle: '无需订阅昂贵的 Acrobat，零上传完成多份 PDF 合并与逐页拆分打包',
    description:
      '合并扫描件、拆分大型标书或提取特定页码，不再需要安装几百兆的客户端或把合同传到云端。了解纯前端 pdf-lib 如何无损重构 PDF 页面流。',
    category: '办公效率实战',
    readTime: '5 分钟阅读',
    publishedAt: '2026-11-18',
    author: 'LocalDoc Engineering',
    relatedToolSlug: 'pdf-merge',
    relatedToolName: 'PDF 多文件合并',
    sections: [
      {
        heading: '一、为什么合并 PDF 总是被迫“开会员”或“冒风险上传”？',
        paragraphs: [
          '把几张发票、身份证正反面扫描件和合同正文合并成一份 PDF，或者从一份 100 页的标书中拆分出前 10 页，这是职场最高频的需求之一。然而，专业桌面软件价格高昂且安装包极其臃肿；而搜索引擎上的所谓“免费合并 PDF”网站往往限制只能免费合并 2 个文件、限制 5MB 大小，甚至在导出时强行打上水印。',
        ],
      },
      {
        heading: '二、无损底层重组：不重新压缩图片的 PDF 合并与拆分',
        paragraphs: [
          '与某些“先将 PDF 转成图片再重新打印合成”导致文件模糊变大的劣质工具不同，基于纯前端 PDF 对象树操作库（pdf-lib）的合并与拆分引擎直接操作 PDF 内部的 Page Object 与流引用：',
        ],
        bullets: [
          '多文件无损合并：支持一次性选中或拖入多个 PDF 文件，原封不动地拷贝原始页面矢量字形与高清图像，合并后文字依然可以正常选中复制。',
          '按页拆分与 ZIP 一键打包：对于需要逐页分发或单独归档的大型 PDF，引擎会在本地内存将其拆分为独立的单页 PDF，并通过本地 JSZip 引擎直接打包成一个 .zip 压缩包下载，无需手动点击几十次保存。',
        ],
      },
    ],
  },
  {
    slug: 'webp-avif-png-image-optimization',
    title: 'WebP、PNG 与 JPG 深度对比：网站提速与图片体积无损压缩最佳实践',
    subtitle: '什么时候该用 WebP，什么时候必须转回 PNG/JPG？一篇讲透图像编码取舍',
    description:
      '网页保存的图片打不开怎么办？网站加载慢如何通过图片格式转换提速 60%？本文对比主流图像格式的压缩算法与兼容边界。',
    category: '前端与设计优化',
    readTime: '6 分钟阅读',
    publishedAt: '2026-11-20',
    author: 'LocalDoc Design Lab',
    relatedToolSlug: 'png-to-webp',
    relatedToolName: 'PNG 转 WebP',
    sections: [
      {
        heading: '一、为什么从网页保存的图片经常是 .webp？',
        paragraphs: [
          '如今打开 Chrome 或 Edge 从电商平台、资讯网站保存图片，后缀名往往是 .webp。这是 Google 主导开发的现代图像格式，它同时支持有损压缩、无损压缩以及 Alpha 透明通道。在同等主观画质下，WebP 的文件体积比传统 JPG 小 25%~34%，比 PNG 小 30%~70%。',
          '然而，WebP 的优势在跨软件协作时却经常变成痛点：部分旧版 Photoshop、Windows 7 自带看图工具、老旧企业 OA 审批系统或特定排版软件仍然只识别 .jpg 和 .png。',
        ],
      },
      {
        heading: '二、三种核心格式的黄金使用法则',
        paragraphs: [
          '在实际工作流中，我们建议根据使用场景做精准的双向转换：',
        ],
        bullets: [
          '网页部署与博客配图（首选 WebP）：将所有展示用 PNG/JPG 转为 WebP，能够立竿见影地降低首屏 LCP（最大内容绘制）耗时，提升 Google SEO 排名。',
          '设计二次加工与透明图标（首选 PNG）：需要将 WebP 图标导入设计稿时，使用无损解码转为 PNG，完整保留边缘锯齿平滑与透明背景。',
          '证件照、社交分享与系统表单（首选 JPG）：JPG 兼容全人类几乎所有软硬件，转换透明背景图时务必自动填充纯白底色，避免在老旧查看器中出现黑色背景异常。',
        ],
      },
    ],
  },
  {
    slug: 'how-to-convert-pdf-offline-pwa',
    title: '无网环境下如何处理紧急文档？利用浏览器 PWA 与 WebAssembly 实现断网办公',
    subtitle: '出差航班、高铁隧道与内网隔离环境下的高效离线工具搭建指南',
    description:
      '当你在飞机上或公司内网没有外网权限时，如何处理格式转换需求？了解渐进式 Web 应用 (PWA) 如何让网页变成断网可用的本地软件。',
    category: '核心技术原理',
    readTime: '5 分钟阅读',
    publishedAt: '2026-11-22',
    author: 'LocalDoc Engineering',
    relatedToolSlug: 'images-to-pdf',
    relatedToolName: '多图合并 PDF',
    sections: [
      {
        heading: '一、传统 Web 应用在断网面前的脆弱性',
        paragraphs: [
          '绝大多数在线生产力工具高度依赖云端 API。一旦遇到飞机航程、高铁过隧道或者处于物理隔离的企业内网，网页就会直接报错无法响应。许多人不得不在电脑里安装十几个体积庞大且充满广告弹窗的传统桌面客户端作为备用。',
        ],
      },
      {
        heading: '二、Service Worker 如何把网页变成“免安装本地 App”？',
        paragraphs: [
          '渐进式 Web 应用（PWA）的核心是运行在浏览器后台的 Service Worker 代理线程。当你第一次正常联网打开 LocalDoc 时，Service Worker 会静默将核心前端页面、样式表以及关键的 pdf.worker.min.mjs 解析引擎缓存在浏览器的 Cache Storage 中。',
          '下次无论你的设备处于离线飞行模式还是网络波动状态，浏览器都会直接从本地硬盘缓存毫秒级拉起整个应用界面。由于全部转换计算本身就不经过后端 API，因此离线体验与在线状态毫无二致，甚至你还可以点击浏览器地址栏右侧的“安装”图标，把它直接固定到桌面或任务栏独立运行。',
        ],
      },
    ],
  },
  {
    slug: 'markdown-workflow-obsidian-notion',
    title: '构建现代知识库：Word、HTML 网页如何无损清洗并导入 Obsidian 与 Notion',
    subtitle: '摆脱富文本冗余样式污染，打造纯粹、可跨平台迁移的双链笔记体系',
    description:
      '从 Word 文档或网页剪藏中复制文字总是带有乱七八糟的字体颜色与行内样式？本文介绍纯本地 HTML/DOCX 转干净 Markdown 的最佳实践。',
    category: '知识管理',
    readTime: '6 分钟阅读',
    publishedAt: '2026-11-24',
    author: 'LocalDoc Editorial',
    relatedToolSlug: 'docx-to-markdown',
    relatedToolName: 'Word 转 Markdown',
    sections: [
      {
        heading: '一、富文本格式为何是长期知识沉淀的敌人？',
        paragraphs: [
          '许多人在做技术积累或项目管理时，手头积累了大量历史遗留的 Word (.docx) 说明书或从网页保存下来的 .html 教程。如果直接复制粘贴到笔记软件中，往往会带入大量隐藏的 CSS 字体大小、背景色和嵌套 div 标签，导致深色模式下文字看不清，日后迁移平台也极其困难。',
        ],
      },
      {
        heading: '二、纯本地清洗为标准 Markdown 的关键细节',
        paragraphs: [
          'Markdown 之所以成为 Obsidian、Notion、Logseq 等现代知识库的通用语言，在于它用纯文本表达结构。通过纯前端转换器将 DOCX 和 HTML 清洗为 Markdown 时，最关键的是剥离无意义的样式标签，同时保留真实的文档骨架：',
        ],
        bullets: [
          '保留语义层级：将 Word 的“标题 1/2/3”和 HTML 的 h1-h3 准确映射为 # / ## / ###。',
          '保留超链接与强调：将 <a> 标签还原为 [文本](链接) 语法，加粗与斜体完整保留。',
          '本地批量处理：公司内部的技术方案 Word 文档往往涉及架构机密，使用零上传本地转换器可以放心清洗后直接纳入私有 Git 仓库或本地 Obsidian Vault。',
        ],
      },
    ],
  },
  {
    slug: 'gdpr-compliance-document-tools',
    title: 'GDPR 与商业保密合规视角下，研发团队应如何选择在线效率工具？',
    subtitle: '数据不出域（Zero Data Egress）原则与前端工具的安全审计清单',
    description:
      '随着企业信息安全合规日趋严格，盲目使用来路不明的在线转换网站已成为研发与法务团队的高危漏洞。本文提供一份团队工具选型安全自查清单。',
    category: '数据隐私与安全',
    readTime: '7 分钟阅读',
    publishedAt: '2026-11-26',
    author: 'LocalDoc Security Lab',
    relatedToolSlug: 'json-to-yaml',
    relatedToolName: 'JSON 转 YAML',
    sections: [
      {
        heading: '一、容易被忽视的“影子 IT”泄密通道',
        paragraphs: [
          '在软件开发与日常行政中，团队成员经常需要临时把一段 JSON 配置转成 YAML、把一份客户名单 CSV 转成表格、或者把 PDF 报告转成图片。很多员工会随手搜一个网页工具粘贴进去——如果那段 JSON 里恰好包含数据库连接串、JWT 密钥或客户个人身份信息（PII），一次随手的粘贴就已经构成了实质性的数据外泄。',
        ],
      },
      {
        heading: '二、技术团队工具安全审计的三项硬标准',
        paragraphs: [
          '在评估一个 Web 工具是否允许团队在内部日常工作中使用时，安全负责人应当通过浏览器开发者工具检验以下三点：',
        ],
        bullets: [
          'Network 零负载上传：在执行核心转换或格式化操作时，XHR/Fetch 请求列表中绝对不能出现携带用户内容载荷的 POST 请求。',
          '开源可审计代码：优先选择代码公开、构建链路透明的开源项目，确保不存在暗中埋点的统计脚本窃取剪贴板或表单内容。',
          '支持纯静态内网私有化部署：基于 Next.js 静态导出或纯客户端逻辑的应用，甚至可以直接拉取源码部署在公司内网环境中，实现物理级零外部通信。',
        ],
      },
    ],
  },
];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}
