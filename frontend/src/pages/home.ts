import { loadMarkdown } from '../markdown'

export async function Home(): Promise<HTMLElement> {
  const container = document.createElement('div')
  container.className = 'page'

  try {
    const html = await loadMarkdown('/content/home.md')
    container.innerHTML = html
  } catch {
    container.innerHTML = '<h1>Welcome</h1><p>Loading home page...</p>'
  }

  return container
}
