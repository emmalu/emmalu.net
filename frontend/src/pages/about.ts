import { createAwards } from '../components/awards'
import { createTimeline } from '../components/timeline'
import { awards, certifications } from '../content/awards'
import { loadMarkdown } from '../markdown'

export async function About(): Promise<HTMLElement> {
  const container = document.createElement('div')
  container.className = 'page'

  try {
    const html = await loadMarkdown('/content/about.md')
    container.innerHTML = html
  } catch {
    container.innerHTML = '<h2>About</h2><p>Loading about page...</p>'
  }

  container.append(
    createTimeline(),
    createAwards('Awards', awards),
    createAwards('Certifications', certifications),
  )

  try {
    const media = document.createElement('section')
    media.innerHTML = await loadMarkdown('/content/media.md')
    for (const link of media.querySelectorAll('a')) {
      link.target = '_blank'
      link.className = 'underline decoration-1 underline-offset-4'
    }
    // Lines the text up with the awards above
    media.querySelector('ul')?.classList.add('max-md:ml-0')
    container.append(media)
  } catch {
    // The rest of the page still works without this section
  }

  return container
}
