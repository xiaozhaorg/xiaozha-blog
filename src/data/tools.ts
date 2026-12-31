export interface ToolInfo {
  slug: string;
  name: string;
  icon: string;
  desc: string;
  keywords: string;
}

export const TOOLS: ToolInfo[] = [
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
];
