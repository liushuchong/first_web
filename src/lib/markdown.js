import MarkdownIt from 'markdown-it'
import anchor from 'markdown-it-anchor'

// 中文友好的 slug：保留中文与字母数字，其余替换为连字符
function slugify(s) {
  return String(s)
    .trim()
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[^\w一-龥-]/g, '')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
}

const md = new MarkdownIt({
  html: false,
  linkify: true,
  typographer: true,
  breaks: false
})

// 外链统一新窗口打开，内链保持站内跳转
const defaultLinkOpen =
  md.renderer.rules.link_open ||
  function (tokens, idx, options, env, self) {
    return self.renderToken(tokens, idx, options)
  }
md.renderer.rules.link_open = function (tokens, idx, options, env, self) {
  const href = tokens[idx].attrGet('href')
  if (href && /^https?:\/\//i.test(href)) {
    tokens[idx].attrSet('target', '_blank')
    tokens[idx].attrSet('rel', 'noopener noreferrer')
  }
  return defaultLinkOpen(tokens, idx, options, env, self)
}

md.use(anchor, {
  level: [2, 3],
  slugify
})

// 渲染并返回 HTML
export function renderMarkdown(text) {
  return md.render(text || '')
}

// 从渲染后的 HTML 中提取 h2/h3 目录（含 id），用于 TOC 与 scroll-spy
export function extractToc(html) {
  const toc = []
  const re = /<h([23])\s+id="([^"]+)"[^>]*>(.*?)<\/h\1>/g
  let m
  while ((m = re.exec(html)) !== null) {
    const level = Number(m[1])
    const id = m[2]
    const text = m[3].replace(/<[^>]+>/g, '').trim()
    if (text) toc.push({ level, id, text })
  }
  return toc
}

export { slugify }
