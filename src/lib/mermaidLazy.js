// mermaid 懒加载单例：首次调用才动态 import 并 initialize 一次，
// 之后所有卡片/页面复用同一实例，避免重复初始化告警，且被 Vite 拆成独立 chunk。
let mermaidPromise = null

export function getMermaid() {
  if (!mermaidPromise) {
    mermaidPromise = import('mermaid').then((mod) => {
      const mermaid = mod.default
      mermaid.initialize({
        startOnLoad: false,
        securityLevel: 'strict',
        theme: 'base',
        themeVariables: {
          fontFamily: '"PingFang SC","Microsoft YaHei",sans-serif',
          fontSize: '15px',
          primaryColor: '#eef2ff',
          primaryTextColor: '#1e293b',
          primaryBorderColor: '#a5b4fc',
          lineColor: '#94a3b8',
          secondaryColor: '#f1f5f9',
          tertiaryColor: '#ffffff'
        }
      })
      return mermaid
    })
  }
  return mermaidPromise
}
