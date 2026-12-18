type RouteHandler = (path: string) => HTMLElement | Promise<HTMLElement>
type Routes = Record<string, RouteHandler>

let routes: Routes = {}
let container: HTMLElement | null = null

export function initRouter(
  routesMap: Routes,
  routeContainer: HTMLElement
) {
  routes = routesMap
  container = routeContainer

  window.addEventListener('popstate', render)
  render()
}

export function navigate(path: string) {
  window.history.pushState(null, '', path)
  render()
}

async function render() {
  if (!container) return

  const path = window.location.pathname
  markCurrentPage(path)

  // '/notes/my-note' falls back to the '/notes/' route
  const parent = path.slice(0, path.lastIndexOf('/') + 1)
  const handler = routes[path] || routes[parent] || routes['/']

  if (handler) {
    const content = await handler(path)
    container.innerHTML = ''
    container.appendChild(content)
  }
}

function markCurrentPage(path: string) {
  // '/notes/my-note' keeps the '/notes' button selected
  const section = `/${path.split('/')[1]}`
  for (const button of document.querySelectorAll<HTMLElement>('nav [data-path]')) {
    if (button.dataset.path === section) {
      button.setAttribute('aria-current', 'page')
    } else {
      button.removeAttribute('aria-current')
    }
  }
}
