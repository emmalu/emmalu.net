import { createApp } from './app'
import { initRouter } from './router'
import { Home } from './pages/home'
import { About } from './pages/about'
import { Note, Notes } from './pages/notes'
import { Portfolio } from './pages/portfolio'

const appContainer = document.getElementById('app')
if (appContainer) {
  const app = createApp()
  appContainer.appendChild(app)

  const routerView = app.querySelector('#router-view') as HTMLElement | null
  if (routerView) {
    initRouter(
      {
        '/': Home,
        '/about': About,
        '/portfolio': Portfolio,
        '/notes': Notes,
        '/notes/': Note,
      },
      routerView
    )
  }
}
