export interface ToolInfo {
  slug: string;
  name: string;
  icon: string;
  desc: string;
  keywords: string;
  /** AI 工具：需联网调用服务端生成；本地工具不传此字段 */
  ai?: boolean;
}

export const TOOLS: ToolInfo[] = [
  { slug: "ai-weekly-report", name: "AI周报生成器", icon: "📝", desc: "在线免费AI周报生成：流水账一键整理成规范周报，本周完成与下周计划自动成文。", keywords: "ai周报生成器,周报生成器,免费周报,ai写周报,在线周报", ai: true },
  { slug: "ai-title", name: "AI标题生成器", icon: "💡", desc: "在线免费AI标题生成：输入主题一次生成多个标题，公众号、小红书、头条都适用。", keywords: "ai标题生成器,标题生成器,免费标题生成,公众号标题,小红书标题", ai: true },
  { slug: "ai-polish", name: "AI文案润色", icon: "✨", desc: "在线免费AI文案润色：原文一键改得更通顺专业，汇报、邮件、通知、朋友圈都能用。", keywords: "ai文案润色,文案润色,免费润色,ai改写,在线润色", ai: true },
  { slug: "ai-resume", name: "AI简历优化", icon: "🎯", desc: "在线免费AI简历优化：工作经历改写成量化成果表述，突出亮点提高通过率。", keywords: "ai简历优化,简历优化,免费简历修改,ai改简历,简历润色", ai: true },
  { slug: "image-compress", name: "图片压缩", icon: "🗜️", desc: "在线免费压缩 JPG/PNG/WebP 图片，可调质量与尺寸，浏览器本地处理不上传。", keywords: "图片压缩,在线压缩图片,免费图片压缩,jpg压缩,png压缩" },
  { slug: "image-convert", name: "图片格式转换", icon: "🔄", desc: "在线免费转换图片格式，JPG、PNG、WebP 互转，本地处理不上传服务器。", keywords: "图片格式转换,在线转换,png转jpg,jpg转png,webp转换" },
  { slug: "pdf-merge", name: "PDF合并", icon: "📄", desc: "在线免费合并多个 PDF 文件为一个，浏览器本地合并，文件不上传。", keywords: "pdf合并,在线合并pdf,免费pdf合并,pdf拼接" },
  { slug: "qrcode", name: "二维码生成器", icon: "🔳", desc: "在线免费生成二维码，支持网址、文本、WiFi，可自定义颜色并下载 PNG。", keywords: "二维码生成器,在线生成二维码,免费二维码,qr code生成" },
  { slug: "json-format", name: "JSON格式化", icon: "🧩", desc: "在线免费 JSON 格式化、压缩与校验，快速定位语法错误。", keywords: "json格式化,在线json,json校验,json压缩,json美化" },
  { slug: "word-count", name: "字数统计", icon: "🔢", desc: "在线免费字数统计，统计汉字、英文单词、字符、行数与段落数。", keywords: "字数统计,在线字数统计,字符统计,汉字计数" },
  { slug: "salary-tax", name: "工资个税计算器", icon: "💰", desc: "在线免费计算税后工资与个人所得税，含五险一金与专项附加扣除。", keywords: "工资个税计算器,税后工资计算,个人所得税计算,在线计算器" },
  { slug: "mortgage", name: "房贷计算器", icon: "🏠", desc: "在线免费房贷计算器，等额本息与等额本金月供、总利息一键算清。", keywords: "房贷计算器,月供计算,等额本息,等额本金,在线计算器" },
  { slug: "password", name: "密码生成器", icon: "🔐", desc: "在线免费生成高强度随机密码，本地生成不上传，支持批量生成。", keywords: "密码生成器,随机密码,在线生成密码,强密码" },
  { slug: "base64", name: "Base64编解码", icon: "🔡", desc: "在线免费 Base64 编码与解码，支持中文 UTF-8 与文件转 Base64。", keywords: "base64编码,base64解码,在线base64,base64转换" },
  { slug: "image-crop", name: "图片裁剪缩放", icon: "✂️", desc: "在线免费裁剪缩放图片，拖框选区域、常用比例、指定输出尺寸，本地处理不上传。", keywords: "图片裁剪,在线裁剪图片,图片缩放,头像裁剪,尺寸调整" },
  { slug: "pdf-split", name: "PDF拆分", icon: "📑", desc: "在线免费拆分 PDF，按页码范围提取或逐页拆分，浏览器本地处理不上传。", keywords: "pdf拆分,在线拆分pdf,提取pdf页面,pdf分页" },
  { slug: "timestamp", name: "时间戳转换", icon: "⏱️", desc: "在线免费 Unix 时间戳与日期互转，自动识别秒/毫秒，实时显示当前时间戳。", keywords: "时间戳转换,unix时间戳,在线时间戳,时间戳转日期" },
  { slug: "url-encode", name: "URL编解码", icon: "🔗", desc: "在线免费 URL 编码与解码，中文链接百分号编码互转，本地处理。", keywords: "url编码,url解码,在线urlencode,百分号编码" },
  { slug: "hash", name: "MD5/SHA哈希计算", icon: "🧮", desc: "在线免费计算 MD5、SHA-1、SHA-256、SHA-512，支持文本与文件校验。", keywords: "md5计算,sha256计算,哈希计算,文件校验,在线md5" },
  { slug: "color-convert", name: "颜色转换", icon: "🎨", desc: "在线免费 HEX、RGB、HSL 颜色互转，带取色器与实时预览。", keywords: "颜色转换,hex转rgb,rgb转hex,hsl转换,在线取色" },
  { slug: "qrcode-decode", name: "二维码解码", icon: "📷", desc: "在线免费识别二维码图片，上传截图即可解码网址与文本，本地识别不上传。", keywords: "二维码解码,二维码识别,在线扫码,识别二维码图片" },
  { slug: "text-dedupe", name: "文本去重排序", icon: "🧹", desc: "在线免费文本行去重、排序，去空行去空格，按拼音/字母/长度排序。", keywords: "文本去重,行去重,文本排序,去除重复行" },
  { slug: "unit-convert", name: "单位换算", icon: "📐", desc: "在线免费单位换算：长度、重量、温度、数据、面积、体积实时互转。", keywords: "单位换算,在线换算,英寸转厘米,磅转公斤,温度换算" },
  { slug: "age-calculator", name: "年龄日期计算", icon: "🎂", desc: "在线免费算周岁虚岁、活了多少天，任意两日期间隔与工作日数。", keywords: "年龄计算器,周岁计算,日期间隔,天数计算,虚岁" },
];
