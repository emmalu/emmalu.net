import { marked } from 'marked'

export async function loadMarkdown(filePath: string): Promise<string> {
  const response = await fetch(filePath)
  if (!response.ok) {
    throw new Error(`Failed to load markdown: ${filePath}`)
  }
  return renderMarkdown(await response.text())
}

export function renderMarkdown(content: string): string {
  let html = marked(content) as string

  // Post-process to handle image attributes like ![alt](url){width=300 radius=50}
  html = html.replace(
    /!\[([^\]]*)\]\(([^)]+)\)\s*\{([^}]+)\}/g,
    (_match, alt, src, attrs) => {
      const properties: Record<string, string> = {}

      attrs.split(/\s+/).forEach((attr: string) => {
        if (attr.includes('=')) {
          const [key, value] = attr.split('=')
          if (key === 'radius') {
            const borderRadius = value.endsWith('%') ? value : `${value}%`
            properties.style = `${properties.style || ''}border-radius: ${borderRadius};`.trim()
          } else if (key === 'width' || key === 'height') {
            properties[key] = value
          } else if (key === 'style') {
            properties.style = `${properties.style || ''}${value}`.trim()
          } else {
            properties[key] = value
          }
        }
      })

      const styleAttr =
        properties.style ? ` style="${properties.style}"` : ''
      const widthAttr = properties.width ? ` width="${properties.width}"` : ''
      const heightAttr = properties.height ? ` height="${properties.height}"` : ''

      return `<img src="${src}" alt="${alt}"${widthAttr}${heightAttr}${styleAttr} />`
    }
  )

  return html
}
